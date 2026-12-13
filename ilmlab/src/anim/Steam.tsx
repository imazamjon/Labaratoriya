/**
 * Steam — soft translucent wisps rising from the mouth line (owner: animator).
 * Source: the segment x 0..width at y = 0 (put y = 0 on the vessel mouth, outside the liquid clip).
 * Wisps rise UPWARDS into negative y, about `height` units, swelling, swaying and dissipating.
 * intensity 0..1 scales the number of puffs and their opacity.
 * Each puff is an <ellipse> with a soft radial gradient (no SVG filters → cheap). Motion is
 * analytic in time, so no state: a single `transform` + `opacity` write per puff per frame.
 * Colour is a pale blue-grey so it reads on the white bench and on darker backgrounds.
 */
import { useMemo, useRef } from 'react'
import type { SteamProps } from '../contracts/anim'
import { useFrame, usePrefersReducedMotion } from './clock'
import { clamp, f1, hashString, mulberry32, num, rand, useSvgId } from './util'

const MAX_PUFFS = 16

export function Steam(props: SteamProps) {
  const intensity = clamp(num(props.intensity))
  if (intensity <= 0 || !(props.width > 0) || !(props.height > 0)) return null
  return <SteamInner {...props} intensity={intensity} />
}

function SteamInner({ width, height, intensity }: SteamProps) {
  const id = useSvgId('zs')
  const reduced = usePrefersReducedMotion()
  const els = useRef<(SVGEllipseElement | null)[]>([])
  const count = Math.round(clamp((4 + width / 10) * (0.35 + 0.65 * intensity), 2, MAX_PUFFS))

  const puffs = useMemo(() => {
    const rng = mulberry32(hashString(id))
    return Array.from({ length: MAX_PUFFS }, (_, k) => ({
      x0: rand(rng, 0.25, 0.75),
      life: rand(rng, 2.4, 3.6),
      off: k / MAX_PUFFS + rand(rng, -0.03, 0.03),
      ph: rand(rng, 0, 6.28),
      dir: rng() < 0.5 ? -1 : 1,
      size: rand(rng, 0.8, 1.2),
    }))
  }, [id])

  const maxOp = 0.35 + 0.5 * intensity

  useFrame((t) => {
    for (let k = 0; k < count; k++) {
      const el = els.current[k]
      if (!el) continue
      const p = puffs[k]
      const u = ((t / p.life + p.off) % 1 + 1) % 1
      const rise = 1 - Math.pow(1 - u, 1.6) // fast first, then slows as it cools and spreads
      const y = -rise * height
      const sway = Math.sin(u * 3.2 + p.ph + t * 0.35) * width * 0.14 * u
      const x = p.x0 * width + sway + p.dir * u * u * width * 0.12
      const r = Math.max(2, width * (0.1 + 0.3 * u) * p.size)
      const ang = Math.cos(u * 3.2 + p.ph + t * 0.35) * 25 * u
      const op = maxOp * Math.min(1, u / 0.14) * Math.pow(1 - u, 1.4)
      el.setAttribute('transform', `translate(${f1(x)} ${f1(y)}) rotate(${f1(ang)}) scale(${f1(r * 0.75)} ${f1(r * (1.25 - 0.25 * u))})`)
      el.setAttribute('opacity', op.toFixed(2))
    }
  }, !reduced, 1.7)

  const items = []
  for (let k = 0; k < count; k++) {
    items.push(<ellipse key={k} rx={1} ry={1} ref={el => { els.current[k] = el }} fill={`url(#${id})`} />)
  }
  return (
    <g pointerEvents="none">
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor="rgb(198,208,218)" stopOpacity={0.6} />
          <stop offset="0.45" stopColor="rgb(210,218,226)" stopOpacity={0.35} />
          <stop offset="1" stopColor="rgb(225,231,236)" stopOpacity={0} />
        </radialGradient>
      </defs>
      {items}
    </g>
  )
}
