/**
 * Chemistry helpers: substance lookup, unit conversions (mol ↔ mL/g/mL gas), mixing, transfer, pH, reactions.
 * Internal unit: mol. Water is a normal substance (mol); aqueous solutes are mol dissolved in that water.
 */
import type { EquipmentKind, ReactionDef, SubstanceDef, SubstanceId } from '../../contracts/types'
import { reactions as contentReactions, substances as contentSubstances } from '../../content/chemistry'
import { FALLBACK_REACTIONS, FALLBACK_SUBSTANCES } from './fallback'
import type { Contents } from './types'

/** Molar volume of an ideal gas at 22 °C, 101.3 kPa (mL/mol) — same as content MOLAR_VOLUME_ML. */
export const GAS_ML_PER_MOL = 24220
export const DROP_ML = 0.05
export const EPS = 1e-12

export function sub(id: SubstanceId): SubstanceDef {
  return contentSubstances[id] ?? FALLBACK_SUBSTANCES[id]
}

let reactionCache: ReactionDef[] | null = null
export function allReactions(): ReactionDef[] {
  if (reactionCache) return reactionCache
  const ids = new Set(contentReactions.map(r => r.id))
  reactionCache = [...contentReactions, ...FALLBACK_REACTIONS.filter(r => !ids.has(r.id))]
  return reactionCache
}

export type Phase = 'water' | 'liquid' | 'aqueous' | 'gas' | 'solid'
export function phaseOf(id: SubstanceId): Phase {
  if (id === 'water') return 'water'
  return sub(id).state
}

/** Default concentration (mol/L) of reagent solutions when the lesson does not give molL. */
export const DEFAULT_MOLL: Partial<Record<SubstanceId, number>> = {
  hcl: 0.1, naoh: 0.1, cuso4: 0.1, nacl: 0.1, na2so4: 0.1,
  phenolphthalein: 0.03, litmus: 0.01, 'universal-indicator': 0.01,
}

export function molFromSpec(spec: { substance: SubstanceId; ml?: number; g?: number; molL?: number }): Contents {
  const s = sub(spec.substance)
  const out: Contents = {}
  const ph = phaseOf(spec.substance)
  if (ph === 'water') {
    const ml = spec.ml ?? (spec.g ?? 0)
    out.water = (ml * (s.density ?? 1)) / s.molarMass
  } else if (ph === 'aqueous') {
    if (spec.ml) {
      out.water = (spec.ml * (sub('water').density ?? 1)) / sub('water').molarMass
      out[spec.substance] = ((spec.molL ?? DEFAULT_MOLL[spec.substance] ?? 0.1) * spec.ml) / 1000
    } else if (spec.g) out[spec.substance] = spec.g / s.molarMass
  } else if (ph === 'gas') {
    if (spec.ml) out[spec.substance] = spec.ml / GAS_ML_PER_MOL
    else if (spec.g) out[spec.substance] = spec.g / s.molarMass
  } else if (ph === 'liquid') {
    if (spec.ml) out[spec.substance] = (spec.ml * (s.density ?? 1)) / s.molarMass
    else if (spec.g) out[spec.substance] = spec.g / s.molarMass
  } else {
    if (spec.g) out[spec.substance] = spec.g / s.molarMass
    else if (spec.ml) out[spec.substance] = (spec.ml * (s.density ?? 2)) / s.molarMass
  }
  return out
}

export function addInto(target: Contents, add: Contents, scale = 1): void {
  for (const k in add) {
    const id = k as SubstanceId
    const v = (add[id] ?? 0) * scale
    if (!v) continue
    target[id] = (target[id] ?? 0) + v
  }
}

export function cleanup(c: Contents): void {
  for (const k in c) {
    const id = k as SubstanceId
    if ((c[id] ?? 0) < 1e-11) delete c[id]
  }
}

export function grams(id: SubstanceId, mol: number): number {
  return mol * sub(id).molarMass
}

/** Volume of the liquid phase (water + other liquids) in mL. */
export function liquidMl(c: Contents): number {
  let ml = 0
  for (const k in c) {
    const id = k as SubstanceId
    const ph = phaseOf(id)
    if (ph === 'water' || ph === 'liquid') ml += grams(id, c[id] ?? 0) / (sub(id).density ?? 1)
  }
  return ml
}

export function waterMl(c: Contents): number {
  return c.water ? grams('water', c.water) / (sub('water').density ?? 1) : 0
}

export function gasMl(c: Contents): number {
  let ml = 0
  for (const k in c) {
    const id = k as SubstanceId
    if (phaseOf(id) === 'gas') ml += (c[id] ?? 0) * GAS_ML_PER_MOL
  }
  return ml
}

export function solidGrams(c: Contents): number {
  let g = 0
  for (const k in c) {
    const id = k as SubstanceId
    if (phaseOf(id) === 'solid') g += grams(id, c[id] ?? 0)
  }
  return g
}

/** mol/L of a dissolved substance (null if there is no liquid). */
export function concentration(c: Contents, id: SubstanceId): number | null {
  const ml = liquidMl(c)
  if (ml < 1e-6) return null
  return (c[id] ?? 0) / (ml / 1000)
}

/**
 * Remove `ml` of the liquid phase (solution incl. dissolved solutes + a share of suspended solids).
 * Returns the removed portion; mutates `c`.
 */
export function takeLiquid(c: Contents, ml: number, withSolids = 0.3): Contents {
  const total = liquidMl(c)
  const out: Contents = {}
  if (total < 1e-9 || ml <= 0) return out
  const f = Math.min(1, ml / total)
  for (const k in c) {
    const id = k as SubstanceId
    const ph = phaseOf(id)
    let share = 0
    if (ph === 'water' || ph === 'liquid' || ph === 'aqueous') share = f
    else if (ph === 'solid') share = f * withSolids
    if (!share) continue
    const v = (c[id] ?? 0) * share
    out[id] = v
    c[id] = (c[id] ?? 0) - v
  }
  cleanup(c)
  return out
}

/** Gases beyond the free headspace leave the open vessel (proportional venting). */
export function ventGases(c: Contents, capacity: number): void {
  const head = Math.max(0, capacity - liquidMl(c))
  const g = gasMl(c)
  if (g <= head || g < 1e-9) return
  const f = head / g
  for (const k in c) {
    const id = k as SubstanceId
    if (phaseOf(id) === 'gas') c[id] = (c[id] ?? 0) * f
  }
  cleanup(c)
}

const ACIDS_FALLBACK: Partial<Record<SubstanceId, number>> = { hcl: 1 }
const BASES_FALLBACK: Partial<Record<SubstanceId, number>> = { naoh: 1 }
function acidN(id: SubstanceId): number {
  const ab = sub(id).acidBase
  return ab ? (ab.kind === 'acid' ? ab.n : 0) : (ACIDS_FALLBACK[id] ?? 0)
}
function baseN(id: SubstanceId): number {
  const ab = sub(id).acidBase
  return ab ? (ab.kind === 'base' ? ab.n : 0) : (BASES_FALLBACK[id] ?? 0)
}

/** pH of the liquid (strong acid/base model incl. water autoionisation), null if dry. */
export function phOf(c: Contents): number | null {
  const ml = liquidMl(c)
  if (ml < 1e-6) return null
  const L = ml / 1000
  let acid = 0
  let base = 0
  for (const k in c) {
    const id = k as SubstanceId
    acid += acidN(id) * (c[id] ?? 0)
    base += baseN(id) * (c[id] ?? 0)
  }
  const x = (acid - base) / L
  const h = x / 2 + Math.sqrt((x * x) / 4 + 1e-14)
  let ph = -Math.log10(h)
  if (c.cuso4 && ph > 4.2 && ph < 7.5) ph = Math.min(ph, 4.5) // hydrolysis of Cu²⁺ makes the solution slightly acidic
  return Math.max(0, Math.min(14, ph))
}

// ─── heat ───
/** Effective glass mass (g) that heats together with the contents (thin test-tube wall heats mostly near the liquid). */
const GLASS_G: Partial<Record<EquipmentKind, number>> = {
  testTube: 6, beaker: 100, erlenmeyer: 120, reagentBottle: 150, dropper: 4, washBottle: 40, syringe: 8, electrolyzer: 100,
}
export const COOL_K: Partial<Record<EquipmentKind, number>> = {
  testTube: 0.06, beaker: 0.4, erlenmeyer: 0.35, reagentBottle: 0.3, dropper: 0.02, washBottle: 0.3, syringe: 0.02, electrolyzer: 0.4,
}
/** Fraction of the flame power a vessel absorbs: test tube in the flame ≈ 40 W of 250 W (content request). */
export const HEAT_EFF: Partial<Record<EquipmentKind, number>> = { testTube: 0.16, beaker: 1, erlenmeyer: 0.9 }

export function heatCapacity(kind: EquipmentKind, c: Contents): number {
  let C = (GLASS_G[kind] ?? 30) * 0.84
  for (const k in c) {
    const id = k as SubstanceId
    const ph = phaseOf(id)
    const g = grams(id, c[id] ?? 0)
    if (ph === 'water') C += g * 4.18
    else if (ph === 'liquid') C += g * 2.4
    else if (ph === 'solid') C += g * 0.8
  }
  return C
}

// ─── reactions ───
export function hasReactants(c: Contents, r: ReactionDef): boolean {
  return r.reactants.every(x => (c[x.substance] ?? 0) > 1e-10)
}

export function limitingExtent(c: Contents, r: ReactionDef): number {
  let m = Infinity
  for (const x of r.reactants) m = Math.min(m, (c[x.substance] ?? 0) / x.coef)
  return Number.isFinite(m) ? m : 0
}

export function applyExtent(c: Contents, r: ReactionDef, extent: number): void {
  for (const x of r.reactants) c[x.substance] = Math.max(0, (c[x.substance] ?? 0) - x.coef * extent)
  for (const x of r.products) {
    if (x.substance === 'steam') continue
    c[x.substance] = (c[x.substance] ?? 0) + x.coef * extent
  }
  cleanup(c)
}

/** Display amount: value + unit key ('ml' | 'g' | 'mg' | 'mlGas' | 'mmol'). */
export function displayAmount(c: Contents, id: SubstanceId): { value: number; unit: 'ml' | 'g' | 'mg' | 'mlGas' | 'mmol'; conc?: number } {
  const mol = c[id] ?? 0
  const ph = phaseOf(id)
  if (ph === 'gas') return { value: mol * GAS_ML_PER_MOL, unit: 'mlGas' }
  if (ph === 'water' || ph === 'liquid') {
    const ml = grams(id, mol) / (sub(id).density ?? 1)
    return ml < 0.05 ? { value: grams(id, mol) * 1000, unit: 'mg' } : { value: ml, unit: 'ml' }
  }
  if (ph === 'aqueous') {
    const conc = concentration(c, id) ?? undefined
    const g = grams(id, mol)
    return g < 0.1 ? { value: g * 1000, unit: 'mg', conc } : { value: g, unit: 'g', conc }
  }
  const g = grams(id, mol)
  return g < 0.1 ? { value: g * 1000, unit: 'mg' } : { value: g, unit: 'g' }
}

/** Short label for a reagent bottle: 'NaOH 0,1 M'. */
export function reagentLabel(id: SubstanceId, molL?: number, decimalComma = true): string {
  const s = sub(id)
  const m = molL ?? DEFAULT_MOLL[id]
  if (!m || phaseOf(id) !== 'aqueous') return s.formula
  const num = String(m).replace('.', decimalComma ? ',' : '.')
  return `${s.formula} ${num} M`
}

// ─── electrolysis and equilibrium (grade 11) ───
/** Faraday constant, C/mol. */
export const FARADAY = 96485
/** Current through the electrolysis cell, A (fixed in the labs). */
export const CELL_CURRENT_A = 2

const REVERSED = new Map<ReactionDef, ReactionDef>()
/** The same reaction written backwards (products → reactants); cached so object identity is stable. */
export function reverseOf(r: ReactionDef): ReactionDef {
  let rev = REVERSED.get(r)
  if (!rev) {
    rev = { ...r, reactants: r.products, products: r.reactants }
    REVERSED.set(r, rev)
  }
  return rev
}

/** Reaction quotient over the aqueous species at extent x (mol); L = liquid volume in litres. */
function quotientAt(c: Contents, r: ReactionDef, x: number, L: number): number {
  let num = 1
  let den = 1
  for (const p of r.products) {
    if (phaseOf(p.substance) !== 'aqueous') continue
    num *= Math.pow(Math.max(0, (c[p.substance] ?? 0) + p.coef * x) / L, p.coef)
  }
  for (const q of r.reactants) {
    if (phaseOf(q.substance) !== 'aqueous') continue
    den *= Math.pow(Math.max(0, (c[q.substance] ?? 0) - q.coef * x) / L, q.coef)
  }
  return den > 0 ? num / den : Infinity
}

/** Extent x (mol, may be negative) at which the reaction quotient equals K. The amounts present bound the search. */
export function equilibriumExtent(c: Contents, r: ReactionDef, K: number): number {
  const L = liquidMl(c) / 1000
  if (L <= 0) return 0
  let lo = -Infinity
  let hi = Infinity
  for (const p of r.products) lo = Math.max(lo, -(c[p.substance] ?? 0) / p.coef)
  for (const q of r.reactants) hi = Math.min(hi, (c[q.substance] ?? 0) / q.coef)
  if (!Number.isFinite(lo) || !Number.isFinite(hi)) return 0
  let a = lo
  let b = hi
  for (let i = 0; i < 80; i++) {
    const m = (a + b) / 2
    if (quotientAt(c, r, m, L) < K) a = m
    else b = m
  }
  return (a + b) / 2
}
