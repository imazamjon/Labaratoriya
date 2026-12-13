/**
 * Spill info for a broken vessel: what was in it, its main hazard class, and the clean-up steps that apply.
 * Used by the engine (store.spill + journal) and the UI (SpillCard, bench puddle).
 * The step list is keys only (i18n `lab.spill.step.*`), so the journal and the card show the same text.
 */
import type { Hazard, SubstanceId } from '../../contracts/types'
import { liquidMl, phaseOf, sub } from './chemistry'
import { liquidColor } from './visual'
import type { LabItem } from './types'

export type SpillKind = 'acid' | 'base' | 'flammable' | 'other'

export interface SpillInfo {
  vesselId: string
  /** formula of the main liquid (water when nothing else was in the vessel) */
  formula: string
  /** liquid volume, mL */
  ml: number
  /** CSS colour of the spilled liquid (puddle) */
  color: string
  /** clean-up class: acid > base > flammable > other */
  kind: SpillKind
  toxic: boolean
  /** hot liquid (> 50 °C) — burn risk */
  hot: boolean
  hazards: Hazard[]
}

/** Below this volume nothing is worth wiping: no puddle, no neutralising step. */
export const SPILL_MIN_ML = 0.05

export function spillOf(it: LabItem): SpillInfo {
  const c = it.contents
  const ml = liquidMl(c)
  let main: SubstanceId | null = null
  let mainScore = -Infinity
  let acid = false
  let base = false
  let flam = false
  const hazards = new Set<Hazard>()
  for (const k in c) {
    const id = k as SubstanceId
    const amt = c[id] ?? 0
    const ph = phaseOf(id)
    if (amt <= 0 || ph === 'gas') continue
    const s = sub(id)
    for (const h of s.hazards) hazards.add(h)
    if (s.acidBase?.kind === 'acid') acid = true
    if (s.acidBase?.kind === 'base') base = true
    if (s.hazards.includes('flammable')) flam = true
    // prefer a dissolved/liquid substance over water when naming the spill
    const score = (id === 'water' ? 0 : 1e6) + amt
    if (ph !== 'solid' && score > mainScore) { mainScore = score; main = id }
  }
  const kind: SpillKind = acid ? 'acid' : base ? 'base' : flam ? 'flammable' : 'other'
  return {
    vesselId: it.id,
    formula: main ? sub(main).formula : sub('water').formula,
    ml,
    color: liquidColor(it) || 'rgba(205,228,250,0.75)',
    kind,
    toxic: hazards.has('toxic'),
    hot: it.tempC > 50,
    hazards: [...hazards],
  }
}

/** Clean-up steps in order, as i18n keys under `lab.` (same list for the card and the journal). */
export function spillStepKeys(sp: SpillInfo): string[] {
  const keys = [
    'spill.step.stop',
    'spill.step.teacher',
    'spill.step.away',
    'spill.step.hands',
    'spill.step.gloves',
    'spill.step.sweep',
  ]
  if (sp.ml >= SPILL_MIN_ML) keys.push(`spill.step.${sp.kind}`)
  if (sp.toxic) keys.push('spill.step.toxic')
  if (sp.hot) keys.push('spill.step.hot')
  keys.push('spill.step.bin', 'spill.step.wash')
  return keys
}
