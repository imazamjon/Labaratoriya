/**
 * Condensation — tiny droplets on the inner glass wall (owner: animator).
 * Local box 0..width × 0..surfaceY (headspace wall above the liquid; default the whole height).
 * Droplet count and size grow with `amount` (0..1); slightly denser near the cooler top.
 * About one droplet in eleven is a "runner": once big enough it slides down in stick-slip
 * spurts, swallows droplets in its path (area-conserving merge), vanishes into the liquid and
 * re-nucleates high up. Swallowed droplets slowly re-grow. Only changed droplets are written per frame.
 */
import { useMemo, useRef } from 'react'
import type { CondensationProps } from '../contracts/anim'
import { useFrame, usePrefersReducedMotion } from './clock'
import { clamp, f1, mulberry32, num, rand, useSvgId } from './util'

const MAX_DROPS = 90
const isRunner = (k: number) => k % 11 === 3

export function Condensation(props: CondensationProps) {
  const amount = clamp(num(props.amount))
  if (amount <= 0 || !(props.width > 0) || !(props.height > 0)) return null
  return <CondensationInner {...props} amount={amount} />
}

function CondensationInner({ width, height, amount, seed = 1, surfaceY }: CondensationProps) {
  const id = useSvgId('zc')
  const reduced = usePrefersReducedMotion()
  const els = useRef<(SVGCircleElement | null)[]>([])
  const s = num(seed, 1)
  const bottom = clamp(num(surfaceY, height), 0, height)
  const sizeScale = clamp(width / 100, 0.6, 1.1) * (0.55 + 0.45 * amount)
  const count = bottom < 4 ? 0 : Math.round(clamp((width * bottom) / 60, 6, MAX_DROPS) * amount)

  const pool = useMemo(() => {
    const rng = mulberry32((s | 0) * 2654435761 + 17)
    const n = MAX_DROPS
    const p = {
      x: new Float32Array(n), y: new Float32Array(n), rb: new Float32Array(n), g: new Float32Array(n),
      rs: new Float32Array(n), ph: new Float32Array(n), dirty: new Uint8Array(n).fill(1), rng,
    }
    for (let k = 0; k < n; k++) {
      p.x[k] = rand(rng, 0.05, 0.95)
      p.y[k] = Math.pow(rng(), 1.35) * 0.97 + 0.015
      const sz = rng()
      p.rb[k] = 0.45 + 1.5 * sz * sz
      p.g[k] = 1
      p.rs[k] = isRunner(k) ? rand(rng, 1.4, 2.2) : 0
      p.ph[k] = rand(rng, 0, 6.28)
    }
    return p
  }, [s])

  useFrame((t, dt) => {
    const force = dt === 0 // after a render: rewrite everything
    const H = Math.max(1, bottom)
    for (let k = 0; k < count; k++) {
      if (isRunner(k) && dt > 0) {
        const r = pool.rs[k] * sizeScale
        if (pool.g[k] < 1) {
          pool.g[k] = Math.min(1, pool.g[k] + dt / 5) // re-nucleating at the top
        } else {
          // stick-slip slide: moves in short spurts, faster when heavier
          const spurt = Math.max(0, Math.sin(t * 0.8 + pool.ph[k]))
          const v = (3 + 4 * r) * spurt * spurt * spurt
          pool.y[k] += (v * dt) / H
          // swallow droplets in the path
          const xk = pool.x[k] * width
          const yk = pool.y[k] * H
          for (let j = 0; j < count; j++) {
            if (j === k || isRunner(j) || pool.g[j] < 0.3) continue
            const rj = pool.rb[j] * pool.g[j] * sizeScale
            const dx = pool.x[j] * width - xk
            const dy = pool.y[j] * H - yk
            const lim = r + rj
            if (dx * dx + dy * dy < lim * lim) {
              const rn = Math.min(3.4, Math.sqrt(pool.rs[k] * pool.rs[k] + pool.rb[j] * pool.g[j] * pool.rb[j] * pool.g[j]))
              pool.rs[k] = rn
              pool.g[j] = 0
              pool.dirty[j] = 1
            }
          }
          if (pool.y[k] > 1.02) {
            // reached the liquid: re-nucleate high on the wall
            pool.y[k] = rand(pool.rng, 0.02, 0.3)
            pool.x[k] = rand(pool.rng, 0.06, 0.94)
            pool.rs[k] = rand(pool.rng, 1.3, 2)
            pool.g[k] = 0
          }
        }
        pool.dirty[k] = 1
      } else if (pool.g[k] < 1 && dt > 0) {
        pool.g[k] = Math.min(1, pool.g[k] + dt / 7) // slow re-growth after being swallowed
        pool.dirty[k] = 1
      }
      if (!force && !pool.dirty[k]) continue
      const el = els.current[k]
      if (!el) continue
      pool.dirty[k] = 0
      const r = (isRunner(k) ? pool.rs[k] * Math.min(1, 0.25 + pool.g[k]) : pool.rb[k] * pool.g[k]) * sizeScale
      // runners are slightly elongated (gravity) while sliding
      const sy = isRunner(k) && pool.g[k] >= 1 ? 1.15 : 1
      el.setAttribute('transform', `translate(${f1(pool.x[k] * width)} ${f1(pool.y[k] * H)}) scale(${Math.max(0.01, r).toFixed(2)} ${Math.max(0.01, r * sy).toFixed(2)})`)
    }
  }, !reduced)

  if (count === 0) return null
  const items = []
  for (let k = 0; k < count; k++) {
    items.push(<circle key={k} r={1} ref={el => { if (els.current[k] !== el) pool.dirty[k] = 1; els.current[k] = el }} fill={`url(#${id})`} />)
  }
  return (
    <g pointerEvents="none">
      <defs>
        <radialGradient id={id} fx="0.38" fy="0.3" r="0.5">
          <stop offset="0" stopColor="#fff" stopOpacity={0.95} />
          <stop offset="0.25" stopColor="#fff" stopOpacity={0.35} />
          <stop offset="0.6" stopColor="#fff" stopOpacity={0.1} />
          <stop offset="0.85" stopColor="rgb(120,150,175)" stopOpacity={0.35} />
          <stop offset="1" stopColor="rgb(86,116,145)" stopOpacity={0.6} />
        </radialGradient>
      </defs>
      {items}
    </g>
  )
}
