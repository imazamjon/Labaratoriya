/**
 * Bubbles — boiling / gas-evolution bubbles inside a liquid (owner: animator).
 * Local box 0..width × surfaceY..height (liquid body). The caller clips to the vessel interior.
 *  boil: bubbles nucleate at a few sites on the bottom, grow and accelerate as they rise, pop at the
 *        surface; at low intensity some collapse before reaching it (sub-cooled boiling, realistic).
 *  gas:  1–3 steady streams of small, evenly spaced bubbles.
 * Positions are normalised (0..1) so the liquid level can change without the layout jumping.
 * One <circle r=1> per bubble, moved with a single `transform` attribute per frame (shared clock).
 */
import { useMemo, useRef } from 'react'
import type { BubblesProps } from '../contracts/anim'
import { useFrame, usePrefersReducedMotion } from './clock'
import { clamp, f1, mulberry32, num, rand, useSvgId } from './util'

const MAX_BOIL = 40
const STREAM_SLOTS = 10
const POP_TIME = 0.12

interface Pool {
  x: Float32Array      // boil: normalised x (0..1 of width)
  p: Float32Array      // boil: progress 0 (bottom) .. 1 (surface); < 0 = waiting to spawn
  rf: Float32Array     // radius factor
  sp: Float32Array     // speed factor
  ph: Float32Array     // wobble phase
  col: Float32Array    // boil: collapse point (> 1 = never) · gas: visibility rank in its stream
  pop: Float32Array    // boil: pop timer (-1 = not popping)
  op: Float32Array     // last written opacity (avoid redundant DOM writes)
  sites: Float32Array  // nucleation sites / stream positions (normalised x)
  streamPhase: Float32Array
  rng: () => number
  active: number
}

function makePool(kind: 'boil' | 'gas', seed: number): Pool {
  const rng = mulberry32((seed | 0) * 7919 + (kind === 'boil' ? 11 : 23))
  const n = kind === 'boil' ? MAX_BOIL : 3 * STREAM_SLOTS
  const sites = new Float32Array(kind === 'boil' ? 9 : 3)
  const streamX = [0.45, 0.66, 0.27]
  for (let s = 0; s < sites.length; s++) sites[s] = kind === 'boil' ? rand(rng, 0.14, 0.86) : streamX[s] + rand(rng, -0.05, 0.05)
  const pool: Pool = {
    rng, sites, active: 0, streamPhase: new Float32Array([rng(), rng(), rng()]),
    x: new Float32Array(n), p: new Float32Array(n), rf: new Float32Array(n), sp: new Float32Array(n),
    ph: new Float32Array(n), col: new Float32Array(n), pop: new Float32Array(n).fill(-1), op: new Float32Array(n).fill(-1),
  }
  if (kind === 'boil') {
    for (let k = 0; k < n; k++) {
      respawnBoil(pool, k, 1)
      pool.p[k] = rng() // spread through the liquid for the first (and the reduced-motion) frame
    }
  } else {
    for (let s = 0; s < 3; s++) {
      // shuffled visibility ranks so low intensity hides random slots, not a contiguous block
      const ranks = Array.from({ length: STREAM_SLOTS }, (_, i) => i)
      for (let i = ranks.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [ranks[i], ranks[j]] = [ranks[j], ranks[i]] }
      for (let i = 0; i < STREAM_SLOTS; i++) {
        const k = s * STREAM_SLOTS + i
        pool.col[k] = ranks[i]
        pool.rf[k] = rand(rng, 0.8, 1.2)
        pool.ph[k] = rand(rng, 0, 6.28)
      }
    }
  }
  return pool
}

function respawnBoil(pool: Pool, k: number, intensity: number) {
  const rng = pool.rng
  const site = pool.sites[Math.floor(rng() * pool.sites.length)]
  pool.x[k] = clamp(site + rand(rng, -0.025, 0.025), 0.08, 0.92)
  pool.p[k] = -rand(rng, 0, 0.35) // short random wait before the next bubble from this slot
  pool.rf[k] = rand(rng, 0.6, 1.25)
  pool.sp[k] = rand(rng, 0.75, 1.3)
  pool.ph[k] = rand(rng, 0, 6.28)
  // Weak boiling: many bubbles collapse on the way up (sub-cooled liquid near the surface).
  pool.col[k] = intensity < 0.45 && rng() < 1 - intensity / 0.45 ? rand(rng, 0.25, 0.85) : 2
  pool.pop[k] = -1
}

export function Bubbles(props: BubblesProps) {
  const intensity = clamp(num(props.intensity))
  if (intensity <= 0 || !(props.width > 0) || !(props.height > 0)) return null
  return <BubblesInner {...props} intensity={intensity} />
}

function BubblesInner({ width, height, intensity, kind = 'boil', seed = 1, surfaceY = 0 }: BubblesProps) {
  const id = useSvgId('zb')
  const reduced = usePrefersReducedMotion()
  const pool = useMemo(() => makePool(kind, num(seed, 1)), [kind, seed])
  const els = useRef<(SVGCircleElement | null)[]>([])

  const top = clamp(num(surfaceY, 0), 0, height)
  const depth = height - top
  const sizeScale = clamp(width / 110, 0.45, 1.2)
  const streams = clamp(Math.round(width / 45), 1, 3)
  const count = depth < 4 ? 0 : kind === 'boil'
    ? Math.max(1, Math.round(clamp(4 + width / 4.5, 4, MAX_BOIL) * Math.pow(intensity, 0.85)))
    : streams * STREAM_SLOTS
  if (pool.active === 0) pool.active = count

  useFrame((t, dt) => {
    if (kind === 'boil') {
      // Newly activated slots start at the bottom (after a short wait) instead of mid-liquid.
      for (let k = pool.active; k < count; k++) respawnBoil(pool, k, intensity)
      pool.active = count
      const depthFactor = Math.sqrt(Math.max(20, depth) / 80) // deeper liquid → longer trip
      for (let k = 0; k < count; k++) {
        const el = els.current[k]
        if (!el) continue
        if (pool.pop[k] >= 0) {
          pool.pop[k] += dt
          if (pool.pop[k] > POP_TIME) respawnBoil(pool, k, intensity)
        } else if (dt > 0) {
          const pk = pool.p[k]
          const v = (0.55 + 1.25 * intensity) * pool.sp[k] * (0.55 + 0.9 * Math.max(0, pk)) // accelerates as it grows
          pool.p[k] = pk + (dt * v) / depthFactor
          if (pool.p[k] >= 1) pool.pop[k] = 0
          else if (pool.p[k] >= pool.col[k] + 0.12) respawnBoil(pool, k, intensity)
        }
        const p = clamp(pool.p[k])
        const rMax = (1.1 + 3.4 * intensity) * pool.rf[k] * sizeScale
        let r = 0.45 + (rMax - 0.45) * Math.pow(p, 0.75)
        let op = pool.p[k] < 0 ? 0 : 1
        if (pool.col[k] < 1 && p > pool.col[k]) {
          const c = clamp((p - pool.col[k]) / 0.12)
          r *= 1 - c
          op *= 1 - c
        }
        let y = height - p * depth + r * (1 - p) * 0.9
        if (pool.pop[k] >= 0) {
          const q = clamp(pool.pop[k] / POP_TIME)
          r *= 1 + q * 0.6
          op = 1 - q
          y = top + r * 0.15
        }
        const x = pool.x[k] * width + Math.sin(t * 7 + pool.ph[k]) * 0.35 * r * p
        write(el, k, x, y, r, op)
      }
    } else {
      // gas streams: constant speed, evenly spaced slots, slight growth as pressure drops
      const visible = 3 + 7 * intensity
      const rate = (0.35 + 0.55 * intensity) * Math.sqrt(60 / Math.max(20, depth))
      for (let s = 0; s < streams; s++) pool.streamPhase[s] = (pool.streamPhase[s] + dt * rate * (1 + s * 0.13)) % 1
      for (let k = 0; k < count; k++) {
        const el = els.current[k]
        if (!el) continue
        const s = Math.floor(k / STREAM_SLOTS)
        const i = k % STREAM_SLOTS
        const pk = s * STREAM_SLOTS + i
        const p = (pool.streamPhase[s] + i / STREAM_SLOTS) % 1
        const r = (0.65 + 0.6 * intensity) * pool.rf[pk] * sizeScale * (1 + 0.25 * p)
        const x = pool.sites[s] * width + Math.sin(t * 9 + pool.ph[pk] + p * 6) * 0.5 * r
        const y = height - 1.5 - p * (depth - 1.5)
        const edge = p > 0.96 ? (1 - p) / 0.04 : p < 0.04 ? p / 0.04 : 1
        write(el, k, x, y, r, edge * clamp(visible - pool.col[pk]))
      }
    }
  }, !reduced)

  function write(el: SVGCircleElement, k: number, x: number, y: number, r: number, op: number) {
    el.setAttribute('transform', `translate(${f1(x)} ${f1(y)}) scale(${Math.max(0.01, r).toFixed(2)})`)
    const o = Math.round(op * 20) / 20
    if (o !== pool.op[k]) { el.setAttribute('opacity', String(o)); pool.op[k] = o }
  }

  if (count === 0) return null
  const items = []
  for (let k = 0; k < count; k++) {
    items.push(<circle key={k} r={1} ref={el => { if (els.current[k] !== el) pool.op[k] = -1; els.current[k] = el }} fill={`url(#${id})`} />)
  }
  return (
    <g pointerEvents="none">
      <defs>
        <radialGradient id={id} fx="0.36" fy="0.3" r="0.5">
          <stop offset="0" stopColor="#fff" stopOpacity={0.9} />
          <stop offset="0.22" stopColor="#fff" stopOpacity={0.22} />
          <stop offset="0.68" stopColor="#fff" stopOpacity={0.12} />
          <stop offset="0.88" stopColor="rgb(150,176,198)" stopOpacity={0.55} />
          <stop offset="1" stopColor="rgb(98,128,155)" stopOpacity={0.75} />
        </radialGradient>
      </defs>
      {items}
    </g>
  )
}
