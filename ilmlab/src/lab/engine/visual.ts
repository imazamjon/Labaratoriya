/**
 * Contents + physics → VesselVisual (what equipment art draws).
 * Colours: water base + aqueous solutes weighted by concentration + pH-dependent indicators + suspended precipitate.
 */
import type { SubstanceId, VesselVisual } from '../../contracts/types'
import { capacityMl } from './geometry'
import { concentration, GAS_ML_PER_MOL, gasMl, grams, liquidMl, phaseOf, phOf, solidGrams, sub } from './chemistry'
import type { LabItem } from './types'
import { lookOf } from './precipitateLook'

type RGBA = [number, number, number, number]

const colorCache = new Map<string, RGBA>()
export function parseColor(css: string): RGBA {
  const hit = colorCache.get(css)
  if (hit) return hit
  let out: RGBA = [255, 255, 255, 0]
  const s = css.trim().toLowerCase()
  const m = s.match(/^rgba?\(([^)]+)\)$/)
  if (m) {
    const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number)
    out = [p[0] ?? 255, p[1] ?? 255, p[2] ?? 255, p[3] ?? 1]
  } else if (s.startsWith('#')) {
    const h = s.slice(1)
    const full = h.length === 3 || h.length === 4 ? h.split('').map(ch => ch + ch).join('') : h
    const n = (i: number) => parseInt(full.slice(i, i + 2), 16)
    out = [n(0), n(2), n(4), full.length >= 8 ? n(6) / 255 : 1]
  } else if (s === 'transparent' || s === 'none' || s === '') {
    out = [255, 255, 255, 0]
  }
  if (out.some(v => Number.isNaN(v))) out = [255, 255, 255, 0]
  colorCache.set(css, out)
  return out
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t
function scale(stops: [number, RGBA][], x: number): RGBA {
  if (x <= stops[0][0]) return stops[0][1]
  for (let i = 1; i < stops.length; i++) {
    const [x1, c1] = stops[i]
    const [x0, c0] = stops[i - 1]
    if (x <= x1) {
      const t = (x - x0) / (x1 - x0)
      return [lerp(c0[0], c1[0], t), lerp(c0[1], c1[1], t), lerp(c0[2], c1[2], t), lerp(c0[3], c1[3], t)]
    }
  }
  return stops[stops.length - 1][1]
}

const LITMUS: [number, RGBA][] = [[4.5, [205, 35, 50, 0.7]], [6.5, [135, 60, 150, 0.6]], [8.3, [45, 80, 200, 0.7]]]
const UNIVERSAL: [number, RGBA][] = [
  [1, [215, 30, 35, 0.75]], [3, [240, 105, 30, 0.75]], [5, [238, 196, 40, 0.75]], [7, [60, 160, 65, 0.72]],
  [9, [35, 110, 190, 0.75]], [11, [70, 50, 160, 0.78]], [13, [105, 30, 125, 0.8]],
]

/** Colour an indicator shows at a given pH (content `indicatorColors` bands first, built-in scale as fallback). */
export function indicatorColor(id: SubstanceId, ph: number): RGBA | null {
  const bands = sub(id).indicatorColors
  if (bands && bands.length) {
    const band = bands.find(b => ph <= b.upToPH) ?? bands[bands.length - 1]
    if (band.color === sub('water').color) return [255, 255, 255, 0]
    return parseColor(band.color)
  }
  if (id === 'phenolphthalein') {
    if (ph < 8.2) return [255, 255, 255, 0]
    const t = Math.min(1, (ph - 8.2) / 1.8)
    return [228, 38, 138, 0.15 + 0.65 * t]
  }
  if (id === 'litmus') return scale(LITMUS, ph)
  if (id === 'universal-indicator') return scale(UNIVERSAL, ph)
  return null
}
export const INDICATORS: SubstanceId[] = ['phenolphthalein', 'litmus', 'universal-indicator']

const APPARENT_ML_PER_G: Partial<Record<SubstanceId, number>> = { cuoh2: 60, cuo: 14, mno2: 8, zn: 2 }

function rgba(c: RGBA): string {
  return `rgba(${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2])},${Math.round(c[3] * 1000) / 1000})`
}

export function liquidColor(it: LabItem): string {
  const c = it.contents
  const ml = liquidMl(c)
  if (ml < 1e-4) return ''
  const layers: RGBA[] = []
  const waterCss = sub('water').color
  const water = parseColor(waterCss)
  layers.push(water[3] > 0 ? water : [200, 225, 240, 0.25])
  const ph = phOf(c) ?? 7
  for (const k in c) {
    const id = k as SubstanceId
    if (id === 'water') continue
    const ph0 = phaseOf(id)
    if (ph0 !== 'aqueous' && ph0 !== 'liquid') continue
    const conc = concentration(c, id) ?? 0
    if (INDICATORS.includes(id) || sub(id).indicatorColors) {
      // indicators are intense dyes: full band colour once present (content request)
      const col = indicatorColor(id, ph)
      if (!col || col[3] <= 0 || conc <= 0) continue
      layers.push(col)
      continue
    }
    if (sub(id).color === waterCss) continue          // colourless solute
    const col = parseColor(sub(id).color)
    if (col[3] <= 0.01) continue
    const f = ph0 === 'liquid' ? 1 : Math.min(1.4, conc / 0.1)
    layers.push([col[0], col[1], col[2], Math.min(0.92, col[3] * f)])
  }
  // suspended precipitate tints the liquid
  const sg = solidGrams(c)
  if (sg > 0 && it.phys.cloud > 0.02) {
    const pc = precipitateColor(it)
    const f = Math.min(1, sg / Math.max(0.002, ml * 0.004)) * it.phys.cloud
    layers.push([pc[0], pc[1], pc[2], 0.75 * f])
  }
  let keep = 1
  let wr = 0, wg = 0, wb = 0, wsum = 0
  for (const L of layers) {
    keep *= 1 - L[3]
    wr += L[0] * L[3]; wg += L[1] * L[3]; wb += L[2] * L[3]; wsum += L[3]
  }
  if (wsum <= 0) return rgba([200, 225, 240, 0.25])
  return rgba([wr / wsum, wg / wsum, wb / wsum, Math.min(0.95, 1 - keep)])
}

function precipitateColor(it: LabItem): RGBA {
  let r = 0, g = 0, b = 0, m = 0
  for (const k in it.contents) {
    const id = k as SubstanceId
    if (phaseOf(id) !== 'solid') continue
    const mass = grams(id, it.contents[id] ?? 0)
    const col = parseColor(sub(id).color)
    r += col[0] * mass; g += col[1] * mass; b += col[2] * mass; m += mass
  }
  return m > 0 ? [r / m, g / m, b / m, 1] : [120, 160, 200, 1]
}

/** The solid with the largest mass in the vessel (what the precipitate mostly is). */
export function dominantSolid(it: LabItem): SubstanceId | undefined {
  let best: SubstanceId | undefined
  let bestG = 0
  for (const k in it.contents) {
    const id = k as SubstanceId
    if (phaseOf(id) !== 'solid') continue
    const g = grams(id, it.contents[id] ?? 0)
    if (g > bestG) { bestG = g; best = id }
  }
  return best
}

export function computeVisual(it: LabItem): VesselVisual {
  const cap = capacityMl(it.kind)
  const ml = liquidMl(it.contents)
  const sg = solidGrams(it.contents)
  // ordinary air in a vessel is not shown as a gas tint (only collected gases are)
  const gml = gasMl(it.contents) - (it.contents.air ?? 0) * GAS_ML_PER_MOL
  const v: VesselVisual = {
    fill: Math.max(0, Math.min(1, ml / cap)),
    liquidColor: liquidColor(it),
    gasTint: gml > 0.001 ? rgba([146, 105, 206, 0.14 + 0.2 * Math.min(1, gml / cap)]) : undefined,
    boiling: it.phys.boiling || undefined,
    bubbling: it.phys.bubbling || undefined,
    steam: it.phys.steam || undefined,
    condensation: it.phys.condensation || undefined,
    slosh: it.phys.slosh || undefined,
    label: it.flags.label,
  }
  if (sg > 1e-6) {
    let apparent = 0
    for (const k in it.contents) {
      const id = k as SubstanceId
      if (phaseOf(id) === 'solid') apparent += grams(id, it.contents[id] ?? 0) * (APPARENT_ML_PER_G[id] ?? 20)
    }
    const amount = Math.max(0.03, Math.min(0.5, apparent / cap))
    const main = dominantSolid(it)
    v.precipitate = { color: rgba(precipitateColor(it)), amount, substance: main, texture: lookOf(main).texture }
    v.cloudiness = Math.min(1, it.phys.cloud) || undefined
  }
  return v
}
