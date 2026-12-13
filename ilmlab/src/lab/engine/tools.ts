/**
 * Tool interactions ("use" = click / Space / action button) and proximity effects shared by tick + actions.
 */
import type { SubstanceId } from '../../contracts/types'
import { sound } from '../../anim'
import {
  addInto, allReactions, applyExtent, DROP_ML, hasReactants, heatCapacity, limitingExtent, liquidMl,
  phaseOf, sub, takeLiquid, ventGases,
} from './chemistry'
import {
  anchorWorld, capacityMl, dist, distToSegment, flameSegment, HEATERS, restY, SAMPLE_VESSELS, vesselNearPoint,
} from './geometry'
import { liquidColor } from './visual'
import type { LabItem } from './types'
import { clampLevel, isGasBurner } from './burners'
import type { Work } from './work'

export interface UseOpts { zone?: 'valve' | 'collar'; repeat?: boolean; /** gas burner flame level change, percent */ delta?: number }

function mainSolute(c: LabItem['contents']): SubstanceId | null {
  let best: SubstanceId | null = null
  let bestG = -1
  for (const k in c) {
    const id = k as SubstanceId
    if (id === 'water') continue
    const g = (c[id] ?? 0) * sub(id).molarMass
    if (g > bestG) { bestG = g; best = id }
  }
  return best ?? (c.water ? 'water' : null)
}

function checkCorrosive(w: Work, c: LabItem['contents']): void {
  if (w.get('ppe').includes('gloves')) return
  for (const k in c) {
    if (sub(k as SubstanceId).hazards.includes('corrosive')) { w.warn('gloves', 'warn.noGlovesCorrosive'); return }
  }
}

/** Move `ml` of liquid from one vessel to another; tallies per substance for `add` goals. */
export function transfer(w: Work, fromId: string, toId: string, ml: number, drops: number): number {
  const from = w.mut(fromId)
  // settled solids (cloud low) mostly stay behind when the liquid is poured off — decanting (content, intro lab 4)
  const portion = takeLiquid(from.contents, ml, from.kind === 'dropper' || from.kind === 'syringe' ? 1 : from.phys.cloud < 0.3 ? 0.03 : 0.3)
  const moved = liquidMl(portion)
  if (moved <= 1e-9 && Object.keys(portion).length === 0) return 0
  const to = w.mut(toId)
  // temperature mixing (heat capacities)
  const cT = heatCapacity(to.kind, to.contents)
  const cP = heatCapacity('dropper', portion) - 4 * 0.84
  to.tempC = (cT * to.tempC + Math.max(0, cP) * from.tempC) / (cT + Math.max(0, cP))
  if (w.s.lesson?.id === 'table-salt' && fromId === 'beaker' && toId === 'collector' && from.tempC <= 40) {
    // Approximate room-temperature NaCl capacity, in mol salt per mol water.
    const crystals = Math.max(0, (portion.nacl ?? 0) - (portion.water ?? 0) * 0.112)
    portion.nacl = (portion.nacl ?? 0) - crystals
    to.flags.saltOnFilterMol = (to.flags.saltOnFilterMol ?? 0) + crystals
  }
  if (w.s.lesson?.id==='beet-sugar' && fromId==='beaker' && toId==='collector' && from.tempC<=35) {
    const crystals=Math.max(0,(portion.sucrose ?? 0)-(portion.water ?? 0)*18.015*2.3/342.3)
    portion.sucrose=(portion.sucrose ?? 0)-crystals
    to.flags.sugarCollectedMol=(to.flags.sugarCollectedMol ?? 0)+crystals
  }
  if (w.s.lesson?.id==='potassium-sulfate' && fromId==='filtrate' && toId==='collector' && from.tempC<=35) {
    const crystals=Math.max(0,(portion.potassiumSulfate ?? 0)-(portion.water ?? 0)*18.015*.13/174.26)
    portion.potassiumSulfate=(portion.potassiumSulfate ?? 0)-crystals
    to.flags.sulfateCollectedMol=(to.flags.sulfateCollectedMol ?? 0)+crystals
  }
  // clear liquid poured onto an existing sediment stirs it up; it settles again in the tick (content, intro lab 4).
  // Decanting (the source itself holds the sediment) does not stir the receiving vessel.
  const hasSolid = (c: LabItem['contents']) => Object.keys(c).some(k => phaseOf(k as SubstanceId) === 'solid')
  const sediment = hasSolid(to.contents) && !hasSolid(from.contents)
  addInto(to.contents, portion)
  if (sediment && moved > 0.01 && from.kind !== 'dropper') to.phys.cloud = Math.max(to.phys.cloud, 0.8)
  ventGases(to.contents, capacityMl(to.kind))
  for (const k in portion) w.tally(toId, k as SubstanceId, moved, drops)
  if (to.phys) to.phys.sloshV += 0.15
  checkCorrosive(w, portion)
  return moved
}

export function lightHeater(w: Work, heater: LabItem): void {
  const m = w.mut(heater.id)
  m.flags.on = true
  m.flags.intensity = 1
  if (isGasBurner(m.kind)) m.flags.open = true
  sound.play('ignite')
  w.log('ok', isGasBurner(heater.kind) ? 'log.burnerLit' : 'log.lampLit')
  if (!w.get('ppe').includes('goggles')) w.warn('goggles-light', 'warn.noGogglesLight')
  w.patch.gasNoFlame = { ...w.get('gasNoFlame'), [heater.id]: 0 }
}

/** Ignite gas mixtures at a vessel mouth (pop test). Returns true if something reacted. */
export function tryIgnite(w: Work, vessel: LabItem): boolean {
  let fired = false
  for (const r of allReactions()) {
    if (!r.conditions.ignition) continue
    // single-gas tests (pure O₂ flares a splint, pure H₂ pops with the air) only when no mixture reaction fired:
    // the gas left over after a mixture explodes must not overwrite that observation
    const v = w.items[vessel.id]
    if (r.reactants.length === 1 && (fired || v.flags.mixIgnited)) continue
    if (!hasReactants(v.contents, r)) continue
    const ext = limitingExtent(v.contents, r)
    if (ext <= 1e-12) continue
    const m = w.mut(vessel.id)
    applyExtent(m.contents, r, ext)
    if (r.reactants.length > 1) m.flags.mixIgnited = true
    const C = heatCapacity(m.kind, m.contents)
    m.tempC = Math.min(m.tempC + (-r.deltaH_kJ * 1000 * ext) / C, 300)
    if (r.effects.includes('condensation')) m.phys.condensation = Math.max(m.phys.condensation, 0.85)
    const mouth = anchorWorld(m, 'mouth') ?? { x: m.x, y: m.y }
    if (r.effects.includes('pop') || r.effects.includes('flash')) {
      w.fxAdd('pop', mouth.x, mouth.y)
      sound.play('pop')
    }
    m.phys.sloshV += 0.6
    w.markReaction(r.id)
    w.noteReaction(r.id)
    w.log('ok', undefined, undefined, r.observation)
    if (!w.get('ppe').includes('goggles')) w.warn('goggles-pop', 'warn.noGogglesPop', undefined, 'danger')
    fired = true
  }
  return fired
}

/** Igniter tip zone radius around a flame column (px). */
export const IGNITE_ZONE = 48

function heaterNear(items: Record<string, LabItem>, p: { x: number; y: number }, radius: number): LabItem | null {
  let best: LabItem | null = null
  let bestD = radius
  for (const k in items) {
    const h = items[k]
    if (!HEATERS.includes(h.kind)) continue
    const seg = flameSegment(h)
    if (!seg) continue
    const d = distToSegment(p, seg[0], seg[1])
    if (d < bestD) { bestD = d; best = h }
  }
  return best
}

/** The only places an igniter can light: an open gas burner's outlet or a spirit lamp wick, within the tip zone. */
export function outletAtTip(items: Record<string, LabItem>, ig: LabItem): LabItem | null {
  const tip = anchorWorld(ig, 'tip')
  if (!tip) return null
  const h = heaterNear(items, tip, IGNITE_ZONE)
  if (!h) return null
  if (h.kind === 'spiritLamp') return h
  return isGasBurner(h.kind) && h.flags.open ? h : null
}

/** Igniter tip placed in an open outlet / wick zone lights it by itself (spark + flame). Gas closed: nothing happens. */
export function autoIgniteAtBurner(w: Work, ig: LabItem): void {
  const h = outletAtTip(w.items, ig)
  if (!h || h.flags.on) return
  spark(w, w.items[ig.id])
}

/** How far (px) from an unlit lamp / burner the igniter tip may be for a "bring it closer" hint. */
const IGNITER_HINT_RANGE = 260

/**
 * Immediate feedback when the igniter misses: its tip is near an unlit spirit lamp / gas burner but not at the wick / outlet
 * (e.g. put down beside the lamp, or sparked from the side). Says what to do instead. Returns true if a hint was logged.
 */
export function igniterMissHint(w: Work, ig: LabItem, noTargetHint = false): boolean {
  const tip = anchorWorld(ig, 'tip')
  if (!tip || outletAtTip(w.items, ig)) return false
  const h = heaterNear(w.items, tip, IGNITER_HINT_RANGE)
  if (h?.flags.on) return false
  if (!h) {
    if (noTargetHint) w.log('info', 'hint.igniterNoTarget')
    return noTargetHint
  }
  if (isGasBurner(h.kind) && !h.flags.open) w.log('info', 'hint.gasFirst')
  else w.log('info', h.kind === 'spiritLamp' ? 'hint.igniterToWick' : 'hint.igniterToOutlet')
  return true
}

function spark(w: Work, ig: LabItem): void {
  const m = w.mut(ig.id)
  m.flags.on = true // short flick; physics switches it off again unless the tip is at an outlet / wick
  m.flags.sparkLeft = 0.35
  const tip = anchorWorld(m, 'tip') ?? { x: m.x, y: m.y }
  w.fxAdd('sparks', tip.x, tip.y)
  sound.play('click', { pitch: 1.6 })
  // the flame exists only at a gas outlet or spirit lamp wick; anywhere else the igniter is off (physics clears it)
  const h = heaterNear(w.items, tip, IGNITE_ZONE)
  if (h) {
    if (h.flags.on) return
    if (isGasBurner(h.kind) && !h.flags.open) { w.log('info', 'hint.gasFirst'); return }
    lightHeater(w, h)
    return
  }
  // splint lit by the spark
  for (const k in w.items) {
    const s = w.items[k]
    if (s.kind !== 'splint' || s.flags.on) continue
    const st = anchorWorld(s, 'tip')
    if (st && dist(st, tip) < 30) { lightSplint(w, s); return }
  }
  // nothing lit: tell the user why (tip too far from the wick / outlet, or no flame source at all)
  igniterMissHint(w, m, true)
}

export function lightSplint(w: Work, s: LabItem): void {
  const m = w.mut(s.id)
  m.flags.on = true
  m.flags.burnLeft = 90
  sound.play('ignite', { volume: 0.4 })
  w.log('info', 'log.splintLit', undefined, undefined, false)
}

function dropperUse(w: Work, d: LabItem, repeat: boolean): void {
  const tip = anchorWorld(d, 'tip') ?? { x: d.x, y: d.y }
  const parent = d.attachedTo && d.attachedTo.anchor === 'mouth' ? w.items[d.attachedTo.id] : null
  const target = parent ?? vesselNearPoint(w.items, tip, [d.id], 55)
  const inDropper = liquidMl(d.contents)
  if (!target) {
    if (!repeat) w.log('info', inDropper > 0.01 ? 'hint.dropperAim' : 'hint.dropperEmpty')
    return
  }
  if (inDropper < 0.01) {
    const avail = liquidMl(target.contents)
    if (avail < 0.01) { if (!repeat) w.log('info', 'hint.nothingToDraw'); return }
    const want = Math.min(1, avail, capacityMl('dropper') - inDropper)
    const from = w.mut(target.id)
    const portion = takeLiquid(from.contents, want, 0.2)
    const dm = w.mut(d.id)
    addInto(dm.contents, portion)
    dm.tempC = from.tempC
    sound.play('pour', { volume: 0.35, pitch: 1.4 })
    const s = mainSolute(portion)
    w.log('info', 'log.drawn', { ml: Math.round(liquidMl(portion) * 100) / 100, f: s ? sub(s).formula : '' }, undefined, false)
    checkCorrosive(w, portion)
    return
  }
  const moved = transfer(w, d.id, target.id, Math.min(DROP_ML, inDropper), 1)
  if (moved > 0) {
    sound.play('drip', { volume: 0.6 })
    const drips = w.get('drips')
    const prev = drips[d.id]
    const base = anchorWorld(target, 'base') ?? tip
    const mouth = anchorWorld(target, 'mouth') ?? tip
    const fill = Math.min(1, liquidMl(w.items[target.id].contents) / capacityMl(target.kind))
    const surface = base.y - fill * (base.y - mouth.y) * 0.92
    w.patch.drips = {
      ...drips,
      [d.id]: { trigger: (prev?.trigger ?? 0) + 1, color: liquidColor(w.items[d.id]) || 'rgba(200,225,240,0.6)', length: Math.max(8, surface - tip.y) },
    }
  }
}

const SYRINGE_DRAW_ML = 1      // one click over a reagent bottle draws this much (hold = 0.5 mL steps)
const SYRINGE_DOSE_ML = 0.5    // one click over a vessel doses this much
const round2 = (v: number) => Math.round(v * 100) / 100

/**
 * Graduated syringe (10 mL): over a reagent bottle it draws up (only the same reagent may be topped up);
 * over a vessel it doses 0.5 mL per click. Tallies `add` goals like the other transfers (drops = mL / DROP_ML).
 */
function syringeUse(w: Work, sy: LabItem, repeat: boolean): void {
  const tip = anchorWorld(sy, 'tip') ?? { x: sy.x, y: sy.y }
  const target = vesselNearPoint(w.items, tip, [sy.id], 55)
  const inSyr = liquidMl(sy.contents)
  if (!target) { if (!repeat) w.log('info', inSyr > 0.01 ? 'hint.syringeAim' : 'hint.syringeEmpty'); return }
  if (target.kind === 'reagentBottle') {
    const sameReagent = inSyr < 0.01 || mainSolute(sy.contents) === mainSolute(target.contents)
    if (!sameReagent) { if (!repeat) w.log('info', 'hint.syringeHasLiquid'); return }
    const avail = liquidMl(target.contents)
    if (avail < 0.01) { if (!repeat) w.log('info', 'hint.nothingToDraw'); return }
    const room = capacityMl('syringe') - inSyr
    if (room < 0.01) { if (!repeat) w.log('info', 'hint.syringeFull'); return }
    const want = Math.min(repeat ? SYRINGE_DOSE_ML : SYRINGE_DRAW_ML, avail, room)
    const from = w.mut(target.id)
    const portion = takeLiquid(from.contents, want, 0.2)
    const sm = w.mut(sy.id)
    addInto(sm.contents, portion)
    sm.tempC = from.tempC
    if (!repeat) sound.play('pour', { volume: 0.35, pitch: 1.4 })
    const s = mainSolute(portion)
    if (!repeat) w.log('info', 'log.syringeDrawn', { ml: round2(liquidMl(portion)), f: s ? sub(s).formula : '' }, undefined, false)
    checkCorrosive(w, portion)
    return
  }
  if (inSyr < 0.01) { if (!repeat) w.log('info', 'hint.syringeEmpty'); return }
  const ml = Math.min(SYRINGE_DOSE_ML, inSyr)
  const s = mainSolute(sy.contents)
  const moved = transfer(w, sy.id, target.id, ml, Math.round(ml / DROP_ML))
  if (moved > 0 && !repeat) {
    sound.play('drip', { volume: 0.5 })
    w.log('info', 'log.syringeDispensed', { ml: round2(moved), f: s ? sub(s).formula : '' }, undefined, false)
  }
}

/**
 * Live drop counter for a pour (reagent bottle, or a vessel tipped by tongs): every DROP_ML of poured liquid is one
 * visible drop. A new pour (different source/target, or the previous pour had stopped) starts the count from zero.
 * `trig` only grows, so the Drip animation fires once per counted drop.
 */
export function countPour(w: Work, src: LabItem, to: string, moved: number): void {
  const pc = w.get('pourCount')
  const continuing = pc !== null && pc.active && pc.src === src.id && pc.to === to
  const ml = (continuing ? (pc?.ml ?? 0) : 0) + moved
  const drops = Math.floor(ml / DROP_ML + 1e-6)
  const prevDrops = continuing ? (pc?.drops ?? 0) : 0
  w.patch.pourCount = {
    src: src.id, to, ml, drops, active: true, color: liquidColor(src) || 'rgba(200,225,240,0.6)',
    trig: (pc?.trig ?? 0) + (drops - prevDrops),
  }
  // record the newly counted drops in the `add` tally of the receiving vessel (ml is already tallied by transfer)
  if (drops > prevDrops) for (const k in src.contents) w.tally(to, k as SubstanceId, 0, drops - prevDrops)
}

function squirt(w: Work, wb: LabItem, repeat: boolean): void {
  const tip = anchorWorld(wb, 'tip') ?? { x: wb.x, y: wb.y }
  const target = vesselNearPoint(w.items, tip, [wb.id], 80)
  if (!target) { if (!repeat) w.log('info', 'hint.washAim'); return }
  if (liquidMl(wb.contents) < 0.05) { if (!repeat) w.log('info', 'hint.empty'); return }
  const moved = transfer(w, wb.id, target.id, repeat ? 0.8 : 2, 0)
  if (moved > 0 && !repeat) sound.play('pour', { volume: 0.5 })
}

/** Reagent bottle pours into the vessel below its mouth. */
function pour(w: Work, b: LabItem, repeat: boolean): void {
  const target = pourTarget(w.items, b)
  if (!target) { if (!repeat) w.log('info', 'hint.bottleAim'); return }
  if (liquidMl(b.contents) < 0.05) { if (!repeat) w.log('info', 'hint.empty'); return }
  const moved = transfer(w, b.id, target.id, repeat ? 0.5 : 1, 0)
  if (moved > 0 && !repeat) sound.play('pour', { volume: 0.5 })
}

export function pourTarget(items: Record<string, LabItem>, b: LabItem): LabItem | null {
  const mouth = anchorWorld(b, 'mouth')
  if (!mouth) return null
  let best: LabItem | null = null
  let bestD = 110
  for (const k in items) {
    const v = items[k]
    if (v.id === b.id || !SAMPLE_VESSELS.includes(v.kind)) continue
    const m = anchorWorld(v, 'mouth')
    if (!m || m.y < mouth.y - 20) continue          // target mouth must be below the bottle mouth
    const d = dist(m, mouth)
    if (d < bestD) { bestD = d; best = v }
  }
  return best
}

function toggleValve(w: Work, it: LabItem): void {
  const m = w.mut(it.id)
  m.flags.open = !m.flags.open
  sound.play('click')
  if (isGasBurner(it.kind)) {
    if (!m.flags.open && m.flags.on) {
      m.flags.on = false
      w.log('info', 'log.burnerOff')
    } else if (m.flags.open) {
      w.log('info', 'log.gasOn', undefined, undefined, false)
    }
    w.patch.gasNoFlame = { ...w.get('gasNoFlame'), [it.id]: 0 }
  } else {
    w.log('info', m.flags.open ? 'log.valveOpen' : 'log.valveClosed', { f: it.kind === 'gasCylinderH2' ? 'H₂' : 'O₂' }, undefined, false)
  }
}

/** Flame level of a gas burner: `delta` in percent (wheel notch, +/- key, slider). Heat and flame size follow it. */
function adjustFlame(w: Work, b: LabItem, delta: number): void {
  const m = w.mut(b.id)
  const before = Math.round((m.flags.intensity ?? 1) * 100)
  m.flags.intensity = clampLevel(before / 100 + delta / 100)
  if (Math.round(m.flags.intensity * 100) !== before) sound.play('click', { pitch: 1.2, volume: 0.35 })
}

function cycleAir(w: Work, b: LabItem): void {
  const m = w.mut(b.id)
  const a = m.flags.airHole ?? 0
  m.flags.airHole = a < 0.25 ? 0.5 : a < 0.75 ? 1 : 0
  sound.play('click', { pitch: 0.8 })
  if (m.flags.on) w.log('info', (m.flags.airHole ?? 0) >= 0.7 ? 'log.flameBlue' : 'log.flameYellow', undefined, undefined, false)
}

/** Release whatever the tongs hold (vessel falls into the nearest place or onto the bench). */
export function releaseTongs(w: Work, t: LabItem): void {
  const vid = t.flags.holding
  const tm = w.mut(t.id)
  tm.flags.holding = undefined
  tm.flags.open = true
  if (!vid || !w.items[vid]) return
  const v = w.mut(vid)
  v.attachedTo = undefined
  v.flags.heldBy = undefined
  v.flags.pour = undefined
  v.rot = undefined
  v.y = restY(v.kind)
  w.relayout(v.id)
  sound.play('clink', { volume: 0.5 })
}

export function useItem(w: Work, id: string, opts: UseOpts = {}): void {
  const it = w.items[id]
  if (!it) return
  switch (it.kind) {
    case 'bunsenBurner':
    case 'microBurner':
      if (opts.delta !== undefined) adjustFlame(w, it, opts.delta)
      else if (opts.zone === 'collar' && it.kind === 'bunsenBurner') cycleAir(w, it)
      else toggleValve(w, it)
      return
    case 'spiritLamp':
      if (it.flags.on) {
        const m = w.mut(id)
        m.flags.on = false
        sound.play('click')
        w.log('info', 'log.lampOut')
      } else w.log('info', 'hint.lampIgniter')
      return
    case 'gasCylinderH2':
    case 'gasCylinderO2':
      toggleValve(w, it)
      return
    case 'igniter':
      spark(w, it)
      return
    case 'dropper':
      dropperUse(w, it, !!opts.repeat)
      return
    case 'syringe':
      syringeUse(w, it, !!opts.repeat)
      return
    case 'washBottle':
      squirt(w, it, !!opts.repeat)
      return
    case 'reagentBottle':
      pour(w, it, !!opts.repeat)
      return
    case 'splint':
      if (it.flags.on) {
        const m = w.mut(id)
        m.flags.on = false
        m.flags.burnLeft = 0
        w.log('info', 'log.splintOut', undefined, undefined, false)
      } else w.log('info', 'hint.splintLight')
      return
    case 'tongs':
      if (it.flags.holding) releaseTongs(w, it)
      else {
        const m = w.mut(id)
        m.flags.open = !m.flags.open
        sound.play('click', { pitch: 1.2 })
      }
      return
    default:
      return
  }
}

export function canRepeat(kind: LabItem['kind']): boolean {
  return kind === 'dropper' || kind === 'syringe' || kind === 'washBottle' || kind === 'reagentBottle'
}
