/**
 * The simulation tick. Called once per animation frame with the real dt (s).
 *  - real-time things (tools, valves, gas flow, slosh, sparks) use dtR
 *  - slow physics/chemistry (heating, cooling, boiling, thermal reactions, thermometer lag) use dtS = dtR × timeSpeed
 */
import type { ReactionDef, SubstanceId } from '../../contracts/types'
import { sound } from '../../anim'
import {
  allReactions, applyExtent, COOL_K, GAS_ML_PER_MOL, HEAT_EFF, hasReactants, heatCapacity, limitingExtent,
  liquidMl, solidGrams, ventGases, CELL_CURRENT_A, equilibriumExtent, FARADAY, reverseOf,
} from './chemistry'
import {
  anchorWorld, capacityMl as capacityOf, CYLINDERS, dist, distToSegment, flameSegment, heatCoupling, HEATERS,
  LIQUID_HOLDERS, SAMPLE_VESSELS, vesselNearPoint,
} from './geometry'
import { HELD_POUR_ML_S, POUR_ML_S } from './pose'
import { saveProgress } from './progress'
import { goalMet, thermometerVessel } from './steps'
import { ppeComplete } from './ppe'
import { spillOf, spillStepKeys } from './spill'
import { countPour, lightSplint, outletAtTip, transfer, tryIgnite } from './tools'
import { burnerPowerW, isGasBurner } from './burners'
import type { LabItem, LabState } from './types'
import type { Work } from './work'

const ROOM = 22
const CYLINDER_FLOW_ML_S = 5
const loopLevels = { gasHiss: -1, boil: -1 }

export function stopLoops(): void {
  sound.loop('gasHiss', 0)
  sound.loop('boil', 0)
  loopLevels.gasHiss = 0
  loopLevels.boil = 0
}

const approach = (x: number, target: number, dt: number, tau: number) => x + (target - x) * (1 - Math.exp(-dt / tau))

/** Log + history of a reaction that ran in vessel `id` (same bookkeeping as the ordinary reactions). */
function noteRun(w: Work, id: string, r: ReactionDef): void {
  w.markReaction(r.id)
  w.noteReaction(r.id)
  const key = `${id}:${r.id}`
  const narrated = w.get('narrated')
  if (!narrated.includes(key)) {
    w.patch.narrated = [...narrated, key]
    w.log('ok', undefined, undefined, r.observation)
  }
}

/**
 * Electrolysis (grade 11): the charge 2 A × dt, given through the electrodes of a switched-on electrolyzer,
 * sets the extent of the electrolysis reaction with the lowest priority that can run now (e.g. Cu²⁺ first, water when Cu²⁺ is gone).
 */
function runElectrolysis(w: Work, id: string, dtS: number): void {
  const cur = w.items[id]
  if (!cur.flags.on || dtS <= 0 || liquidMl(cur.contents) < 1) return
  let pick: ReactionDef | null = null
  for (const r of allReactions()) {
    const e = r.conditions.electrolysis
    if (!e || !hasReactants(cur.contents, r)) continue
    if (e.requires && (cur.contents[e.requires] ?? 0) <= 1e-10) continue
    if (!pick || (e.priority ?? 9) < (pick.conditions.electrolysis?.priority ?? 9)) pick = r
  }
  const e = pick?.conditions.electrolysis
  if (!pick || !e) return
  const ext = Math.min(limitingExtent(cur.contents, pick), (CELL_CURRENT_A * dtS) / (FARADAY * e.electrons))
  if (ext <= 1e-15) return
  const m = w.mut(id)
  applyExtent(m.contents, pick, ext)
  m.flags.chargeC = (m.flags.chargeC ?? 0) + ext * e.electrons * FARADAY
  m.phys.bubbling = Math.max(m.phys.bubbling, 0.8)
  noteRun(w, id, pick)
}

/** Reversible reaction (grade 11): the extent moves towards the equilibrium extent, exponentially, never past it. */
function reversibleStep(w: Work, id: string, r: ReactionDef, dtS: number): void {
  const cur = w.items[id]
  const eq = r.conditions.equilibrium
  if (!eq || dtS <= 0 || liquidMl(cur.contents) < 0.005) return
  const target = equilibriumExtent(cur.contents, r, eq.K)
  const ext = target * (1 - Math.exp(-(eq.rate ?? 0.3) * dtS))
  if (Math.abs(ext) < 1e-12) return
  const m = w.mut(id)
  applyExtent(m.contents, ext > 0 ? r : reverseOf(r), Math.abs(ext))
  // the approach is exponential: stop announcing the reaction once the shift is too small to see (< 10 nmol per tick)
  if (Math.abs(ext) > 1e-8) noteRun(w, id, r)
}

export function tick(w: Work, dtRealRaw: number): void {
  const s = w.s
  if (!s.lesson || s.crackedVessel) return
  const dtR = s.paused ? 0 : Math.min(Math.max(dtRealRaw, 0), 0.05)
  const dtS = dtR * s.timeSpeed
  const now = performance.now()
  if (dtS > 0) w.patch.time = s.time + dtS
  const items = () => w.items
  const list = Object.values(w.items)

  // ── tools: igniter sparks, splints ──
  for (const it of list) {
    if (it.kind === 'igniter' && it.flags.on) {
      const left = (it.flags.sparkLeft ?? 0) - dtR
      const m = w.mut(it.id)
      m.flags.sparkLeft = Math.max(0, left)
      // the igniter's flame only lives while its tip is near an open gas outlet or a spirit lamp wick
      if (left <= 0 || !outletAtTip(w.items, it)) { m.flags.on = false; m.flags.sparkLeft = 0 }
    }
    if (it.kind === 'splint') {
      const tip = anchorWorld(it, 'tip')
      if (!tip) continue
      if (it.flags.on) {
        const left = (it.flags.burnLeft ?? 0) - dtR
        if (left <= 0) {
          const m = w.mut(it.id)
          m.flags.on = false
          m.flags.burnLeft = 0
          w.log('info', 'log.splintOut', undefined, undefined, false)
          continue
        }
        if (dtR > 0) w.mut(it.id).flags.burnLeft = left
        const v = vesselNearPoint(items(), tip, [it.id], 34)
        if (v) tryIgnite(w, v)
      } else {
        for (const h of list) {
          if (!HEATERS.includes(h.kind) || !h.flags.on) continue
          const seg = flameSegment(h)
          if (seg && distToSegment(tip, seg[0], seg[1]) < 26) { lightSplint(w, it); break }
        }
      }
    }
  }

  // ── gas: burner valve without flame, cylinders ──
  let gasNoFlame: Record<string, number> | null = null
  const gnf = w.get('gasNoFlame')
  for (const it of list) {
    const isBurnerLeak = isGasBurner(it.kind) && it.flags.open && !it.flags.on
    if (CYLINDERS.includes(it.kind) && it.flags.open && dtR > 0) {
      const nozzle = anchorWorld(it, 'nozzle')
      let target: LabItem | null = null
      for (const c of Object.values(items())) if (c.attachedTo?.id === it.id && c.attachedTo.anchor === 'nozzle') target = c
      if (!target && nozzle) {
        let best = 48
        for (const v of Object.values(items())) {
          if (!SAMPLE_VESSELS.includes(v.kind)) continue
          const m = anchorWorld(v, 'mouth')
          if (!m) continue
          const d = dist(m, nozzle)
          if (d < best) { best = d; target = v }
        }
      }
      const gas: SubstanceId = it.kind === 'gasCylinderH2' ? 'h2' : 'o2'
      if (target) {
        const ml = CYLINDER_FLOW_ML_S * dtR
        const m = w.mut(target.id)
        m.contents[gas] = (m.contents[gas] ?? 0) + ml / GAS_ML_PER_MOL
        ventGases(m.contents, capacityOf(m.kind))
        w.tally(target.id, gas, ml, 0)
        if (liquidMl(m.contents) > 0.5) m.phys.bubbling = Math.max(m.phys.bubbling, 0.5)
        if ((gnf[it.id] ?? 0) !== 0) (gasNoFlame ??= { ...gnf })[it.id] = 0
      } else {
        const t = (gnf[it.id] ?? 0) + dtR
        ;(gasNoFlame ??= { ...gnf })[it.id] = t
        if (t > 6) w.warn('cyl-' + it.id, 'warn.cylinderOpen', { f: gas === 'h2' ? 'H₂' : 'O₂' })
      }
    } else if (isBurnerLeak && dtR > 0) {
      const t = (gnf[it.id] ?? 0) + dtR
      ;(gasNoFlame ??= { ...gnf })[it.id] = t
      if (t > 5) w.warn('gas-' + it.id, 'warn.gasNoFlame', undefined, 'danger')
    } else if ((gnf[it.id] ?? 0) !== 0) {
      (gasNoFlame ??= { ...gnf })[it.id] = 0
    }
  }
  if (gasNoFlame) w.patch.gasNoFlame = gasNoFlame

  // ── pouring: a carried bottle in pouring pose flows into its target ──
  const holder = w.get('dragId') ?? w.get('carryId')
  const pourer = holder ? w.items[holder] : undefined
  let poured = false
  if (pourer?.flags.pour && dtR > 0 && w.items[pourer.flags.pour.target] && liquidMl(pourer.contents) > 0.01) {
    const moved = transfer(w, pourer.id, pourer.flags.pour.target, (POUR_ML_S[pourer.kind] ?? 2) * dtR, 0)
    if (moved > 0) { countPour(w, pourer, pourer.flags.pour.target, moved); poured = true }
  }
  // a vessel tipped over by turned tongs pours into the vessel under its mouth
  if (dtR > 0) {
    for (const k in w.items) {
      const v = w.items[k]
      if (v.flags.heldBy !== 'tongs' || !v.flags.pour || !w.items[v.flags.pour.target] || liquidMl(v.contents) <= 0.01) continue
      const moved = transfer(w, v.id, v.flags.pour.target, (HELD_POUR_ML_S[v.kind] ?? 2) * dtR, 0)
      if (moved > 0) { countPour(w, v, v.flags.pour.target, moved); poured = true }
    }
  }
  // the drop counter stays on screen (dimmed) after a pour; the next pour starts it again from zero
  const pc = w.get('pourCount')
  if (dtR > 0 && !poured && pc?.active) w.patch.pourCount = { ...pc, active: false }
  // open gas cylinder while a burner/lamp burns → danger warning (content request)
  if (list.some(h => HEATERS.includes(h.kind) && h.flags.on)) {
    const cyl = list.find(c => CYLINDERS.includes(c.kind) && c.flags.open)
    if (cyl) w.warn('cyl-flame', 'warn.cylinderFlame', { f: cyl.kind === 'gasCylinderH2' ? 'H₂' : 'O₂' }, 'danger')
  }

  // ── heat sources ──
  const heatW: Record<string, number> = {}
  const tripodHot: Record<string, boolean> = {}
  for (const h of list) {
    if (!HEATERS.includes(h.kind) || !h.flags.on) continue
    const P = isGasBurner(h.kind) ? burnerPowerW(h) : 80
    let best: LabItem | null = null
    let bestK = 0
    for (const v of Object.values(items())) {
      if (!SAMPLE_VESSELS.includes(v.kind)) continue
      const k = heatCoupling(h, v) * (HEAT_EFF[v.kind] ?? 0.5)
      if (k > bestK) { bestK = k; best = v }
    }
    if (best) heatW[best.id] = (heatW[best.id] ?? 0) + P * bestK
    const tip = anchorWorld(h, 'flameTip')
    if (tip) for (const t of list) {
      if (t.kind !== 'tripod') continue
      const top = anchorWorld(t, 'top')
      if (top && Math.abs(top.x - tip.x) < 60 && tip.y - top.y > -90 && tip.y - top.y < 60) tripodHot[t.id] = true
    }
  }
  for (const t of list) {
    if (t.kind !== 'tripod') continue
    const target = tripodHot[t.id] ? 1 : 0
    if (Math.abs(t.phys.hot - target) > 0.002) w.mut(t.id).phys.hot = approach(t.phys.hot, target, dtS, 4)
  }
  const dragId = w.get('dragId')
  if (dragId && heatW[dragId] && w.items[dragId] && SAMPLE_VESSELS.includes(w.items[dragId].kind)) {
    w.warn('hand-heat', 'warn.useTongsHeat')
  }

  // ── thermal update, boiling, reactions, visuals ──
  // Real-time reaction window lets learners intervene even at accelerated simulation speed.
  const currentGoal = s.lesson.steps[s.stepIndex]?.goal
  const shouldStop = currentGoal?.type === 'burner' && currentGoal.state === 'off'
  let heatingWarning: string | null = null
  const reactions = allReactions()
  for (const id0 of Object.keys(w.items)) {
    const v = w.items[id0]
    if (!LIQUID_HOLDERS.includes(v.kind)) continue
    const q = heatW[v.id] ?? 0
    if (SAMPLE_VESSELS.includes(v.kind)) {
      // heating a dry metal powder (copper → copper oxide) is the experiment itself, not a vessel boiled dry
      const dryHeatOk = (v.contents.cu ?? 0) > 1e-9 && liquidMl(v.contents) < 0.01
      const unattended = q > 0 && (shouldStop || ((v.contents.water ?? 0) < 0.0001 && v.tempC >= 100 && !dryHeatOk))
      const seconds = unattended ? (v.flags.unattendedSeconds ?? 0) + dtR : 0
      if (seconds !== (v.flags.unattendedSeconds ?? 0)) w.mut(v.id).flags.unattendedSeconds = seconds
      if (seconds >= 2) heatingWarning = v.id
      if (seconds >= 12) {
        w.patch.crackedVessel = v.id
        const sp = spillOf(v)
        w.patch.spill = sp
        w.log('danger', 'spill.toast', undefined, undefined, true)
        for (const key of spillStepKeys(sp)) w.log('danger', key, { f: sp.formula }, undefined, false)
        w.patch.heatingWarning = null
        w.patch.paused = true
        for (const heater of list.filter(item => HEATERS.includes(item.kind))) {
          const flags = w.mut(heater.id).flags
          flags.on = false
          flags.open = false
          flags.intensity = 0
        }
        return
      }
    }
    const ph = v.phys
    const calm = q === 0 && Math.abs(v.tempC - ROOM) < 0.02 && ph.boiling < 0.002 && ph.steam < 0.002 && ph.bubbling < 0.002
      && ph.heatW === 0 && Math.abs(ph.slosh) < 0.001 && Math.abs(ph.sloshV) < 0.001 && ph.cloud < 0.13 && ph.condensation < 0.002
    const hasContents = Object.keys(v.contents).length > 0
    if (calm && !hasContents) continue

    let T = v.tempC
    let water = v.contents.water ?? 0
    let evapG = 0
    if (dtS > 0) {
      const C = heatCapacity(v.kind, v.contents)
      T += (q * dtS) / C
      const k = COOL_K[v.kind] ?? 0.1
      T = ROOM + (T - ROOM) * Math.exp((-k * dtS) / C)
      if (T > 100 && water > 0) {
        const excess = (T - 100) * C
        evapG = Math.min(excess / 2260, water * 18.015)
        T = 100 + (excess - evapG * 2260) / C
        water -= evapG / 18.015
      }
      if (Math.abs(T - ROOM) < 0.02 && q === 0) T = ROOM
    }
    const boilRate = dtS > 0 ? evapG / dtS : 0
    const boilingT = water > 0 && q > 0 ? (T >= 99.9 ? Math.min(1, 0.35 + q / 300) : T > 85 ? ((T - 85) / 15) * 0.3 : 0) : 0
    const steamT = water > 0 ? (boilingT > 0.3 ? Math.min(1, 0.35 + boilRate * 4) : T > 60 ? ((T - 60) / 40) * 0.3 : 0) : 0
    const solids = solidGrams(v.contents) > 1e-6
    const nb = approach(ph.boiling, boilingT, dtR, 0.5)
    const ns = approach(ph.steam, steamT, dtR, 0.8)
    const nbub = approach(ph.bubbling, 0, dtR, 1.2)
    const ncloud = solids ? approach(ph.cloud, 0.12, dtS, 18) : 0
    const ncond = Math.max(approach(ph.condensation, 0, dtS, 240), ns * 0.45)
    // slosh: damped spring (real time)
    let sx = ph.slosh, sv = ph.sloshV
    if (Math.abs(sx) > 1e-3 || Math.abs(sv) > 1e-3) {
      const sub = Math.max(1, Math.ceil(dtR / 0.016))
      for (let i = 0; i < sub; i++) {
        const h = dtR / sub
        sv += (-90 * sx - 7 * sv) * h
        sx = Math.max(-1, Math.min(1, sx + sv * h))
      }
      if (Math.abs(sx) < 1e-3 && Math.abs(sv) < 1e-3) { sx = 0; sv = 0 }
    }

    const changed = Math.abs(T - v.tempC) > 1e-4 || evapG > 0 || Math.abs(nb - ph.boiling) > 1e-3 || Math.abs(ns - ph.steam) > 1e-3
      || Math.abs(nbub - ph.bubbling) > 1e-3 || Math.abs(ncloud - ph.cloud) > 1e-3 || Math.abs(ncond - ph.condensation) > 1e-3
      || sx !== ph.slosh || sv !== ph.sloshV || q !== ph.heatW
    if (changed) {
      const m = w.mut(v.id)
      m.tempC = T
      if (evapG > 0) {
        if (water > 1e-9) m.contents.water = water
        else delete m.contents.water
      }
      m.phys.boiling = nb < 0.002 ? 0 : nb
      m.phys.steam = ns < 0.002 ? 0 : ns
      m.phys.bubbling = nbub < 0.002 ? 0 : nbub
      m.phys.cloud = ncloud
      m.phys.condensation = ncond < 0.002 ? 0 : ncond
      m.phys.slosh = sx
      m.phys.sloshV = sv
      m.phys.heatW = q
    }

    // reactions (not ignition — those are event driven)
    if (!hasContents) continue
    if (v.kind === 'electrolyzer') runElectrolysis(w, v.id, dtS)
    for (const r of reactions) {
      if (r.conditions.ignition || r.conditions.electrolysis) continue
      if (r.conditions.equilibrium) { reversibleStep(w, v.id, r, dtS); continue }
      const cur = w.items[v.id]
      if (!hasReactants(cur.contents, r)) continue
      const lim = limitingExtent(cur.contents, r)
      let ext = 0
      if (r.conditions.minTempC != null) {
        if (cur.tempC < r.conditions.minTempC || dtS <= 0) continue
        ext = lim < 2e-7 ? lim : lim * (1 - Math.exp(-dtS * (r.conditions.rate ?? 0.08)))
      } else {
        if (liquidMl(cur.contents) < 0.005) continue
        ext = lim
      }
      if (ext <= 0) continue
      const m = w.mut(v.id)
      const C = heatCapacity(m.kind, m.contents)
      applyExtent(m.contents, r, ext)
      m.tempC = Math.max(-20, Math.min(400, m.tempC + (-r.deltaH_kJ * 1000 * ext) / C))
      if (r.effects.includes('precipitate')) m.phys.cloud = 1
      if (r.effects.includes('gas')) m.phys.bubbling = Math.max(m.phys.bubbling, 0.7)
      w.markReaction(r.id)
      w.noteReaction(r.id)
      const key =`${v.id}:${r.id}`
      const narrated = w.get('narrated')
      if (!narrated.includes(key)) {
        w.patch.narrated = [...narrated, key]
        w.log('ok', undefined, undefined, r.observation)
      }
    }
  }

  // ── thermometers (first-order lag, τ = 3 s) ──
  if (dtS > 0) for (const th of Object.values(w.items)) {
    if (th.kind !== 'thermometer') continue
    const v = thermometerVessel(w.items, th)
    const target = v ? v.tempC : ROOM
    const r = th.flags.reading ?? ROOM
    const nr = approach(r, target, dtS, 3)
    if (Math.abs(nr - r) > 0.002) {
      const m = w.mut(th.id)
      m.flags.reading = nr
      m.tempC = nr
    }
  }

  // ── fx / toast expiry ──
  if (s.fx.length && s.fx.some(f => now - f.born > 1500)) w.patch.fx = s.fx.filter(f => now - f.born <= 1500)
  if (s.toasts.length && s.toasts.some(t => now - t.born > 4600)) w.patch.toasts = s.toasts.filter(t => now - t.born <= 4600)

  // ── steps ──
  if (heatingWarning !== s.heatingWarning) w.patch.heatingWarning = heatingWarning
  checkSteps(w, now)

  // ── sound loops ──
  let gasLevel = 0
  let boil = 0
  for (const it of Object.values(w.items)) {
    if (isGasBurner(it.kind) && it.flags.open) gasLevel = Math.max(gasLevel, it.flags.on ? 0.3 : 0.6)
    if (CYLINDERS.includes(it.kind) && it.flags.open) gasLevel = Math.max(gasLevel, 0.5)
    if (it.phys.boiling > boil) boil = it.phys.boiling
  }
  if (s.paused) { gasLevel = 0; boil = 0 }
  if (Math.abs(gasLevel - loopLevels.gasHiss) > 0.04) { loopLevels.gasHiss = gasLevel; sound.loop('gasHiss', gasLevel) }
  const bl = Math.round(boil * 10) / 10
  if (Math.abs(bl - loopLevels.boil) > 0.05) { loopLevels.boil = bl; sound.loop('boil', bl * 0.8) }
}

export function view(w: Work): LabState {
  return { ...w.s, ...w.patch, items: w.items }
}

export function checkSteps(w: Work, now: number): void {
  const lesson = w.s.lesson
  if (!lesson || w.get('completed')) return
  const idx = w.get('stepIndex')
  const step = lesson.steps[idx]
  if (!step) return
  if (now - w.get('lastStepAt') < 650) return
  // PPE gate: no step (and no lesson) can be completed without goggles + gloves + lab coat
  if (!ppeComplete(w.get('ppe'))) return
  if (!goalMet(view(w), step.goal)) return
  const done = [...w.get('stepDone')]
  done[idx] = true
  const next = idx + 1
  const completed = next >= lesson.steps.length
  w.patch.stepDone = done
  w.patch.stepIndex = completed ? idx : next
  w.patch.observationStep = idx
  w.patch.hintOpen = false
  w.patch.stepSimulationStart = w.get('time')
  w.patch.stepSince = now
  w.patch.lastStepAt = now
  sound.play('success')
  w.log('ok', 'log.stepDone', { n: idx + 1 }, undefined, false)
  if (completed) {
    w.patch.completed = true
    w.log('ok', 'log.lessonDone')
    if (Object.values(w.items).some(i => HEATERS.includes(i.kind) && (i.flags.on || i.flags.open))) {
      w.warn('burner-end', 'warn.burnerLeftOn')
    }
  }
  saveProgress(lesson.id, completed ? lesson.steps.length : next, lesson.steps.length, completed)
}
