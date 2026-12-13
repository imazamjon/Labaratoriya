/**
 * Drip — a single drop released from a dropper tip (owner: animator).
 * Each time `trigger` increases, a drop swells at (x, y) (hanging below the tip), necks, detaches
 * and falls `length` units under gravity, then leaves two ripple rings (+ two tiny droplets)
 * at (x, y + length). Up to 3 drops can be in flight. Idle → nothing is drawn, no clock work.
 * Visibility on the white bench: the drop is filled with the liquid colour, shaded like a lens
 * (darker rim, white highlights), so even clear water reads clearly.
 * Reduced motion: no fall — a static drop sits at the landing point with its ring for 0.4 s.
 */
import { useRef } from 'react'
import type { DripProps } from '../contracts/anim'
import { getTime, usePrefersReducedMotion } from './clock'
import { useBurst, useOnIncrement } from './burst'
import { clamp, f1, num, useSvgId } from './util'

const SLOTS = 3
const FORM = 0.18      // s, drop swells at the tip
const NECK = 0.05      // s, necking before detaching
const SPLASH = 0.45    // s, ripples + droplets
const G = 2600         // units/s² — a 100-unit fall takes ≈ 0.28 s
const R = 3.2          // drop radius (units)
const RIM = 'rgba(25,55,85,0.65)'
// Unit teardrop (radius 1, pointed top), drawn around its round centre.
const DROP = 'M0 -1.7C0.35 -1.05 1 -0.55 1 0.1A1 1 0 0 1 -1 0.1C-1 -0.55 -0.35 -1.05 0 -1.7Z'

export function Drip({ x, y, length, color, trigger }: DripProps) {
  const id = useSvgId('zd')
  const reduced = usePrefersReducedMotion()
  const starts = useRef<number[]>(new Array(SLOTS).fill(-1))
  const drops = useRef<(SVGGElement | null)[]>([])
  const rings = useRef<(SVGEllipseElement | null)[]>([])
  const bits = useRef<(SVGCircleElement | null)[]>([])
  const L = Math.max(0, num(length))
  const fallT = Math.sqrt((2 * Math.max(1, L)) / G)
  const total = FORM + NECK + fallT + SPLASH

  const hideAll = (s: number) => {
    drops.current[s]?.setAttribute('display', 'none')
    for (let j = 0; j < 2; j++) {
      rings.current[s * 2 + j]?.setAttribute('display', 'none')
      bits.current[s * 2 + j]?.setAttribute('display', 'none')
    }
  }

  const kick = useBurst((t) => {
    let any = false
    for (let s = 0; s < SLOTS; s++) {
      const start = starts.current[s]
      const drop = drops.current[s]
      const r1 = rings.current[s * 2], r2 = rings.current[s * 2 + 1]
      const b1 = bits.current[s * 2], b2 = bits.current[s * 2 + 1]
      if (!drop || !r1 || !r2 || !b1 || !b2) continue
      const e = start < 0 ? -1 : t - start
      if (e < 0 || e > total) {
        if (start >= 0 && e > total) starts.current[s] = -1
        hideAll(s)
        if (start >= 0 && e < 0) any = true // delayed (queued) drop
        continue
      }
      any = true
      const landY = y + L
      if (reduced) {
        drop.setAttribute('display', 'inline')
        drop.setAttribute('transform', `translate(${f1(x)} ${f1(landY - R)}) scale(${R})`)
        r1.setAttribute('display', 'inline')
        r1.setAttribute('rx', String(R * 2.5)); r1.setAttribute('ry', String(R * 0.7)); r1.setAttribute('opacity', '0.7')
        if (e > 0.4) { starts.current[s] = -1; hideAll(s) }
        continue
      }
      if (e < FORM + NECK + fallT) {
        drop.setAttribute('display', 'inline')
        r1.setAttribute('display', 'none'); r2.setAttribute('display', 'none')
        b1.setAttribute('display', 'none'); b2.setAttribute('display', 'none')
        let cy: number, sc: number, sy: number
        if (e < FORM) {
          const k = e / FORM
          sc = R * (0.35 + 0.65 * Math.sqrt(k))
          sy = 1
          cy = y + sc * 0.9
        } else if (e < FORM + NECK) {
          const k = (e - FORM) / NECK
          sc = R
          sy = 1 + 0.3 * k
          cy = y + R * (0.9 + 0.4 * k)
        } else {
          const tf = e - FORM - NECK
          sc = R
          sy = 1.15
          cy = y + R * 1.3 + 0.5 * G * tf * tf
        }
        cy = Math.min(cy, landY - R * 0.6)
        drop.setAttribute('transform', `translate(${f1(x)} ${f1(cy)}) scale(${sc.toFixed(2)} ${(sc * sy).toFixed(2)})`)
      } else {
        // splash: two ripple rings (the second one starts a little later) + two tiny hopping droplets
        const k = clamp((e - FORM - NECK - fallT) / SPLASH)
        drop.setAttribute('display', 'none')
        const ring = (el: SVGEllipseElement, kk: number, grow: number) => {
          if (kk <= 0 || kk >= 1) { el.setAttribute('display', 'none'); return }
          el.setAttribute('display', 'inline')
          const rx = R * (0.6 + grow * Math.sqrt(kk))
          el.setAttribute('rx', rx.toFixed(2))
          el.setAttribute('ry', (rx * 0.3).toFixed(2))
          el.setAttribute('opacity', ((1 - kk) * 0.9).toFixed(2))
        }
        ring(r1, k, 3.4)
        ring(r2, (k - 0.22) / 0.78, 2.2)
        const bk = clamp(k / 0.6)
        const visible = bk < 1 ? 'inline' : 'none'
        b1.setAttribute('display', visible); b2.setAttribute('display', visible)
        const up = 9 * bk - 11 * bk * bk // small ballistic hop
        b1.setAttribute('transform', `translate(${f1(x - 5 * bk)} ${f1(landY - up)})`)
        b2.setAttribute('transform', `translate(${f1(x + 4.2 * bk)} ${f1(landY - up * 0.8)})`)
      }
    }
    return any
  })

  useOnIncrement(num(trigger), (steps) => {
    const now = getTime()
    for (let i = 0; i < Math.min(steps, SLOTS); i++) {
      let slot = starts.current.findIndex(v => v < 0)
      if (slot < 0) slot = starts.current.reduce((best, v, idx, arr) => (v < arr[best] ? idx : best), 0) // reuse the oldest
      starts.current[slot] = now + i * 0.14
    }
    kick()
  })

  const fill = color || 'rgba(205,228,250,0.6)'
  return (
    <g pointerEvents="none">
      <defs>
        {/* lens shading in the drop's unit space: clear centre, darker edge */}
        <radialGradient id={id} cx="0.5" cy="0.6" r="0.6">
          <stop offset="0" stopColor="#fff" stopOpacity={0.25} />
          <stop offset="0.6" stopColor="#fff" stopOpacity={0} />
          <stop offset="1" stopColor="rgb(20,50,80)" stopOpacity={0.35} />
        </radialGradient>
      </defs>
      {Array.from({ length: SLOTS }, (_, s) => (
        <g key={s}>
          <g ref={el => { drops.current[s] = el }} display="none">
            <path d={DROP} fill={fill} />
            <path d={DROP} fill={`url(#${id})`} stroke={RIM} strokeWidth={0.8} vectorEffect="non-scaling-stroke" />
            <ellipse cx={-0.38} cy={-0.12} rx={0.24} ry={0.34} fill="#fff" opacity={0.95} />
            <circle cx={0.42} cy={0.42} r={0.12} fill="#fff" opacity={0.7} />
          </g>
          {[0, 1].map(j => (
            <ellipse key={j} ref={el => { rings.current[s * 2 + j] = el }} display="none" cx={x} cy={y + L} rx={1} ry={0.3}
              fill="none" stroke={j === 0 ? RIM : fill} strokeWidth={j === 0 ? 0.9 : 1.3} />
          ))}
          {[0.95, 0.75].map((r, j) => (
            <circle key={j} ref={el => { bits.current[s * 2 + j] = el }} display="none" r={r} fill={fill} stroke={RIM} strokeWidth={0.4} />
          ))}
        </g>
      ))}
    </g>
  )
}
