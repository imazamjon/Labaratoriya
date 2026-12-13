/**
 * Small shared helpers for the effects (owner: animator): deterministic RNG, ids, maths, path smoothing.
 */
import { useId } from 'react'

/** mulberry32 — tiny deterministic PRNG. Same seed → same sequence (stable layouts between renders). */
export function mulberry32(seed: number): () => number {
  let a = (seed | 0) >>> 0
  return function () {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Uniform random in [a, b) from a generator. */
export const rand = (rng: () => number, a: number, b: number) => a + (b - a) * rng()

/** Hash a string to a 32-bit int (used to give each instance a different flicker phase). */
export function hashString(s: string): number {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) }
  return h >>> 0
}

/** React useId() sanitised for SVG ids / url(#…) references (no ':' '«' '»' etc.). */
export function useSvgId(prefix: string): string {
  const raw = useId()
  return `${prefix}-${raw.replace(/[^A-Za-z0-9_-]/g, '')}`
}

export const clamp = (v: number, a = 0, b = 1) => (v < a ? a : v > b ? b : v)
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t
export function smoothstep(e0: number, e1: number, x: number) {
  const t = clamp((x - e0) / (e1 - e0))
  return t * t * (3 - 2 * t)
}
/** Finite-number guard for props coming from the engine. */
export const num = (v: number | undefined, fallback = 0) => (typeof v === 'number' && Number.isFinite(v) ? v : fallback)

/** Smooth pseudo-noise in about [-1, 1] from incommensurate sines (cheap, deterministic). */
export function wobble(t: number, phase: number): number {
  return 0.5 * Math.sin(t * 1.7 + phase) + 0.3 * Math.sin(t * 3.13 + phase * 2.3) + 0.2 * Math.sin(t * 5.71 + phase * 0.7)
}

/** Format a number with ≤ 1 decimal for SVG attributes (short strings = cheaper DOM writes). */
const f1 = (v: number): string => String(Math.round(v * 10) / 10)

/**
 * Catmull-Rom spline through points → SVG cubic path segments (no leading M).
 * `pts` is a flat array [x0, y0, x1, y1, …]. Endpoints are duplicated as phantom neighbours.
 */
export function catmullRom(pts: number[], closed = false): string {
  const n = pts.length / 2
  if (n < 2) return ''
  const X = (i: number) => (closed ? pts[((i + n) % n) * 2] : pts[clampIdx(i, n) * 2])
  const Y = (i: number) => (closed ? pts[((i + n) % n) * 2 + 1] : pts[clampIdx(i, n) * 2 + 1])
  let d = ''
  const segs = closed ? n : n - 1
  for (let i = 0; i < segs; i++) {
    const c1x = X(i) + (X(i + 1) - X(i - 1)) / 6
    const c1y = Y(i) + (Y(i + 1) - Y(i - 1)) / 6
    const c2x = X(i + 1) - (X(i + 2) - X(i)) / 6
    const c2y = Y(i + 1) - (Y(i + 2) - Y(i)) / 6
    d += `C${f1(c1x)} ${f1(c1y)} ${f1(c2x)} ${f1(c2y)} ${f1(X(i + 1))} ${f1(Y(i + 1))}`
  }
  return d
}
function clampIdx(i: number, n: number) { return i < 0 ? 0 : i >= n ? n - 1 : i }

export { f1 }
