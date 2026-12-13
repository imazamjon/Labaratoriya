/**
 * Gas burners (added by coder). A gas burner has a gas valve (`flags.open`), an ignition state (`flags.on`)
 * and a flame level 0..1 (`flags.intensity`, shown as 0–100 %). Heating power scales with the level.
 * The Bunsen burner also has an air-hole collar (`flags.airHole`: yellow ↔ blue flame); the micro burner has none.
 */
import type { EquipmentKind } from '../../contracts/types'
import type { LabItem } from './types'

export const GAS_BURNERS: readonly EquipmentKind[] = ['bunsenBurner', 'microBurner']

export function isGasBurner(kind: EquipmentKind): boolean {
  return kind === 'bunsenBurner' || kind === 'microBurner'
}

/** Flame level step per wheel notch / +- key (percent). */
export const LEVEL_STEP = 5

/** Clamp a level (0..1). */
export function clampLevel(v: number): number {
  return Math.round(Math.max(0, Math.min(1, v)) * 100) / 100
}

/** Current flame level in percent (0..100). */
export function levelPercent(it: Pick<LabItem, 'flags'>): number {
  return Math.round((it.flags.intensity ?? 1) * 100)
}

/** Heating power in W at the current level (air hole open = hotter for the Bunsen burner). */
export function burnerPowerW(it: Pick<LabItem, 'kind' | 'flags'>): number {
  const level = it.flags.intensity ?? 1
  if (it.kind === 'microBurner') return 70 * level
  return (120 + 130 * (it.flags.airHole ?? 0)) * level
}
