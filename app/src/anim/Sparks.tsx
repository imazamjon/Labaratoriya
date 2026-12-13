/**
 * Sparks — flint / piezo lighter spark (owner: animator).
 * Box 0..size × 0..size, centred at (size/2, size/2) = the flint point. Each time `trigger` increases
 * one strike: a brief warm flash (radial glow, 0.1 s) and a fan of 12–25 hot ember particles thrown
 * forward (local −y, i.e. out of the nozzle) inside a narrow cone. Each particle is a short streak
 * (6–10 px trail along its velocity), starts white-hot, cools to orange and dark red, shrinks, and
 * falls under gravity with light air drag. `tiltDeg` is the item's lean: gravity is kept pointing
 * down in screen space while the cone follows the nozzle. Lifetime 0.25–0.6 s.
 * Deterministic per instance (seeded from the id). Idle → hidden, no clock work.
 * Reduced motion: one static flash for 0.15 s, no particles.
 */
import { useMemo, useRef } from 'react'
import type { SparksProps } from '../contracts/anim'
import { getTime, usePrefersReducedMotion } from './clock'
import { useBurst, useOnIncrement } from './burst'
import { clamp, f1, hashString, mulberry32, num, rand, smoothstep, useSvgId } from './util'

const FLASH = 0.1
const DURATION = 0.6 // longest particle life
const REDUCED_FLASH = 0.15
const MIN_PARTICLES = 12
const MAX_PARTICLES = 25
const CONE = 0.42 // half-angle in radians (~24°)
const GRAVITY = 260 // px/s²
const DRAG = 3.5 // 1/s, light air drag so the fan slows down

interface Particle {
  sx: number; sy: number // small spawn jitter
  dx: number; dy: number // unit launch direction (local frame)
  v0: number; life: number; w: number; trail: number
}

/** Colour along the particle's life: white-hot core → yellow-orange → dark red. */
function heat(k: number): [number, number, number] {
  if (k < 0.12) return [255, 250, 226]
  if (k < 0.45) { const t = (k - 0.12) / 0.33; return [255, Math.round(250 - 100 * t), Math.round(226 - 186 * t)] }
  const t = clamp((k - 0.45) / 0.55)
  return [Math.round(255 - 105 * t), Math.round(150 - 120 * t), Math.round(40 - 30 * t)]
}

const SLOTS = Array.from({ length: MAX_PARTICLES }, (_, i) => i)

export function Sparks({ size, trigger, tiltDeg = 0 }: SparksProps) {
  const id = useSvgId('zsp')
  const reduced = usePrefersReducedMotion()
  const S = Math.max(4, num(size, 30))
  const c = S / 2
  const start = useRef(-1)
  const root = useRef<SVGGElement>(null)
  const glow = useRef<SVGCircleElement>(null)
  const lines = useRef<(SVGLineElement | null)[]>([])
  const parts = useRef<Particle[]>([])
  const seedRng = useMemo(() => mulberry32(hashString(id)), [id])

  /** One strike = a fresh fan of particles drawn from the instance's seeded generator. */
  function spawn() {
    const n = MIN_PARTICLES + Math.floor(seedRng() * (MAX_PARTICLES - MIN_PARTICLES + 1))
    parts.current = Array.from({ length: n }, () => {
      const a = rand(seedRng, -CONE, CONE)
      return {
        sx: rand(seedRng, -0.8, 0.8), sy: rand(seedRng, -0.8, 0.8),
        dx: Math.sin(a), dy: -Math.cos(a),
        v0: rand(seedRng, 70, 190), life: rand(seedRng, 0.25, DURATION),
        w: rand(seedRng, 0.6, 1.8), trail: rand(seedRng, 6, 10),
      }
    })
  }

  const kick = useBurst((t) => {
    const g = root.current
    if (!g || start.current < 0) return false
    const e = t - start.current
    const end = reduced ? REDUCED_FLASH : DURATION
    if (e > end) {
      g.setAttribute('display', 'none')
      start.current = -1
      return false
    }
    g.setAttribute('display', 'inline')
    if (reduced) {
      glow.current?.setAttribute('opacity', '0.6')
      lines.current.forEach(l => l?.setAttribute('opacity', '0'))
      return true
    }
    // flint flash: brief warm glow at the strike point
    glow.current?.setAttribute('opacity', clamp(1 - e / FLASH).toFixed(2))

    // gravity in the item's local frame (screen-down, rotated back by the lean)
    const rad = (tiltDeg * Math.PI) / 180
    const gx = GRAVITY * Math.sin(rad)
    const gy = GRAVITY * Math.cos(rad)
    const ex = Math.exp(-DRAG * e)
    const u = (1 - ex) / DRAG
    const ps = parts.current
    for (let i = 0; i < SLOTS.length; i++) {
      const l = lines.current[i]
      if (!l) continue
      const p = ps[i]
      if (!p || e >= p.life) { l.setAttribute('opacity', '0'); continue }
      // exact solution of a' = g - D·v with v(0) = v0
      const vx0 = p.dx * p.v0
      const vy0 = p.dy * p.v0
      const hx = c + p.sx + vx0 * u + (gx / DRAG) * (e - u)
      const hy = c + p.sy + vy0 * u + (gy / DRAG) * (e - u)
      const vx = gx / DRAG + (vx0 - gx / DRAG) * ex
      const vy = gy / DRAG + (vy0 - gy / DRAG) * ex
      const sp = Math.hypot(vx, vy) || 1
      const k = e / p.life
      const [r, gr, b] = heat(k)
      l.setAttribute('x1', f1(hx - (vx / sp) * p.trail))
      l.setAttribute('y1', f1(hy - (vy / sp) * p.trail))
      l.setAttribute('x2', f1(hx))
      l.setAttribute('y2', f1(hy))
      l.setAttribute('stroke', `rgb(${r},${gr},${b})`)
      l.setAttribute('stroke-width', f1(p.w * (1 - 0.35 * k)))
      l.setAttribute('opacity', (1 - smoothstep(0.4, 1, k)).toFixed(2))
    }
    return true
  })

  useOnIncrement(num(trigger), () => {
    start.current = getTime()
    spawn()
    kick()
  })

  return (
    <g ref={root} display="none" pointerEvents="none">
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor="rgb(255,252,238)" stopOpacity={1} />
          <stop offset="0.3" stopColor="rgb(255,176,80)" stopOpacity={0.65} />
          <stop offset="1" stopColor="rgb(255,120,40)" stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle ref={glow} cx={c} cy={c} r={S * 0.22} fill={`url(#${id})`} opacity={0} />
      {SLOTS.map(i => (
        <line key={i} ref={el => { lines.current[i] = el }} x1={c} y1={c} x2={c} y2={c}
          stroke="rgb(255,250,226)" strokeLinecap="round" opacity={0} />
      ))}
    </g>
  )
}
