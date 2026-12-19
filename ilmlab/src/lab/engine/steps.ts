/**
 * StepGoal checker — evaluated every tick for the current lesson step.
 */
import type { StepGoal } from '../../contracts/types'
import { DROP_ML } from './chemistry'
import { isGasBurner } from './burners'
import { def, anchorWorld, HEATERS, vesselNearPoint } from './geometry'
import type { LabItem, LabState } from './types'

function heaterUnder(heater: LabItem, target: LabItem): boolean {
  const tip = anchorWorld(heater, 'flameTip')
  if (!tip) return false
  for (const a of ['top', 'clamp', 'base'] as const) {
    const p = anchorWorld(target, a)
    if (!p) continue
    if (Math.abs(p.x - tip.x) < 45 && tip.y > p.y - 40) return true
  }
  return false
}

/** Vessel a thermometer is measuring (attached at its mouth or bulb inside it). */
export function thermometerVessel(items: Record<string, LabItem>, th: LabItem): LabItem | null {
  if (th.attachedTo) {
    const p = items[th.attachedTo.id]
    if (p && th.attachedTo.anchor === 'mouth') return p
  }
  const tip = anchorWorld(th, 'tip')
  if (!tip) return null
  const v = vesselNearPoint(items, tip, [th.id], 0)
  return v
}

export function goalMet(s: LabState, goal: StepGoal): boolean {
  const items = Object.values(s.items)
  switch (goal.type) {
    case 'wear':
      return goal.items.every(p => s.ppe.includes(p))
    case 'inspect':
      return goal.kinds.every(k => s.inspected.includes(k))
    case 'place': {
      for (const it of items) {
        if (it.kind !== goal.kind) continue
        if (it.attachedTo) {
          const p = s.items[it.attachedTo.id]
          if (p && p.kind === goal.on && (!goal.anchor || it.attachedTo.anchor === goal.anchor)) return true
          // rack slots are interchangeable: 'slot1' in a goal accepts any slot
          if (p && p.kind === goal.on && goal.anchor?.startsWith('slot') && it.attachedTo.anchor.startsWith('slot')) return true
        }
        if (HEATERS.includes(goal.kind)) {
          for (const p of items) if (p.kind === goal.on && heaterUnder(it, p)) return true
        }
        if (goal.kind === 'tongs' && it.flags.holding) {
          const held = s.items[it.flags.holding]
          if (held && held.kind === goal.on) return true
        }
      }
      return false
    }
    case 'burner': {
      const burners = items.filter(i => HEATERS.includes(i.kind))
      if (goal.state === 'gasOn') return burners.some(b => isGasBurner(b.kind) ? !!b.flags.open : !!b.flags.on)
      if (goal.state === 'lit') return burners.some(b => !!b.flags.on)
      if (goal.state === 'blueFlame') return burners.some(b => b.kind === 'bunsenBurner' && !!b.flags.on && (b.flags.airHole ?? 0) >= 0.7)
      return burners.length > 0 && burners.every(b => !b.flags.on && !b.flags.open)
    }
    case 'add': {
      for (const id in s.added) {
        const it = s.items[id]
        if (!it || it.kind !== goal.to) continue
        if (goal.target && id !== goal.target) continue
        const tally = s.added[id][goal.substance]
        if (!tally) continue
        const drops = Math.max(tally.drops, Math.floor(tally.ml / DROP_ML + 1e-6))
        const okMl = goal.minMl == null || tally.ml >= goal.minMl - 1e-6
        const okDrops = goal.minDrops == null || drops >= goal.minDrops
        if (goal.minMl == null && goal.minDrops == null) { if (tally.ml > 0) return true; continue }
        if (okMl && okDrops) return true
      }
      return false
    }
    case 'measure': {
      for (const th of items) {
        if (th.kind !== 'thermometer') continue
        const v = thermometerVessel(s.items, th)
        if (!v) continue
        const r = th.flags.reading ?? 22
        if ((goal.minTempC == null || r >= goal.minTempC) && (goal.maxTempC == null || r <= goal.maxTempC)) return true
      }
      return false
    }
    case 'heat':
      return items.some(i => i.kind === goal.kind && i.tempC >= goal.toC - 0.05)
    case 'reaction':
      return s.reactionsDone.includes(goal.reaction)
    case 'charge':
      return items.some(i => i.kind === 'electrolyzer' && (i.flags.chargeC ?? 0) >= goal.minC - 1e-6)
    case 'hold':
      if (goal.with === 'tongs') return items.some(i => i.kind === goal.kind && i.flags.heldBy === 'tongs')
      return items.some(i => i.kind === goal.kind && (i.flags.heldBy === 'hand' || s.dragId === i.id))
    case 'bring': {
      const tool=s.items[goal.tool], target=s.items[goal.target]
      if (!tool || !target) return false
      const tip=anchorWorld(tool,'tip') ?? {x:tool.x+def(tool.kind).size.w/2,y:tool.y+def(tool.kind).size.h/2}
      const width=def(target.kind).size.w, height=def(target.kind).size.h
      return tip.x>=target.x-10 && tip.x<=target.x+width+10 && tip.y>=target.y-15 && tip.y<=target.y+height
    }
    case 'settle': return s.time-s.stepSimulationStart>=goal.seconds
    case 'coolSample': return !!s.items[goal.vessel] && s.items[goal.vessel].tempC<=goal.maxC && !s.items.burner?.flags.on
    case 'sulfateCollected': return (s.items.collector?.flags.sulfateCollectedMol ?? 0)>0
    case 'sugarPhase': {
      const juice=s.items.beaker
      if (!juice) return false
      if (goal.phase==='beetPositioned') return s.items.beet?.attachedTo?.id==='tripod'
      if (goal.phase==='warm') return s.items.beet?.tempC >= 55
      if (goal.phase==='positioned') return juice.attachedTo?.id==='tripod'
      if (goal.phase==='collected') return (s.items.collector?.flags.sugarCollectedMol ?? 0)>0
      const sugar=(juice.contents.sucrose ?? 0)*342.3
      const water=(juice.contents.water ?? 0)*18.015
      const syrup=water>0 && sugar>2.7*water
      return goal.phase==='syrup' ? syrup && juice.tempC>=99 : syrup && juice.tempC<=35 && !s.items.burner?.flags.on
    }
    case 'saltPhase': {
      const pan = s.items.beaker
      if (!pan) return false
      if (goal.phase === 'collected') return (s.items.collector?.flags.saltOnFilterMol ?? 0) > 0.00001
      if (goal.phase === 'cooled') return pan.tempC <= 40 && !s.items.burner?.flags.on
      const water = pan.contents.water ?? 0
      return pan.tempC >= 99 && water > 0 && (pan.contents.nacl ?? 0) > water * 0.125
    }
    case 'process':
      return s.processedStations.includes(goal.station)
    case 'quizPassed':
      return s.quizPassed
  }
  return false
}
