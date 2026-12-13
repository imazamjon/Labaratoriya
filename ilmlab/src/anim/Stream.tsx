/**
 * Stream — continuous pouring stream (bottle tilted over a vessel) (owner: animator).
 * Falls from (x, y) to (x, y + length) while `active`: the front runs down when pouring starts,
 * the stream thins as it accelerates, wobbles slightly, and makes ripple rings where it lands.
 * When `active` turns false the tail detaches from the top and falls away. Filled with the liquid
 * colour + a cylindrical shading (dark edges, white highlight) so clear water reads on white.
 * Reduced motion: a static straight stream while active.
 */
import { useEffect, useRef, useState } from 'react'
import type { StreamProps } from '../contracts/anim'
import { useFrame, usePrefersReducedMotion } from './clock'
import { catmullRom, f1, num, useSvgId } from './util'

const SPEED = 650 // units/s: how fast the front / tail travels
const N = 10

export function Stream({ x, y, length, color, active, width = 2.6 }: StreamProps) {
  const id = useSvgId('zst')
  const reduced = usePrefersReducedMotion()
  const L = Math.max(1, num(length))
  const st = useRef({ head: active ? 1 : 0, tail: 0 })
  const [falling, setFalling] = useState(false)
  const root = useRef<SVGGElement>(null)
  const body = useRef<SVGPathElement>(null)
  const shade = useRef<SVGPathElement>(null)
  const rip = useRef<(SVGEllipseElement | null)[]>([])

  useEffect(() => {
    const s = st.current
    if (active) { if (s.tail > 0) { s.head = 0; s.tail = 0 } }
    else if (s.head > 0) setFalling(true)
  }, [active])

  useFrame((t, dt) => {
    const s = st.current
    const frac = (SPEED / L) * dt
    if (reduced) { s.head = active ? 1 : 0; s.tail = 0 }
    else if (active) { s.tail = 0; s.head = Math.min(1, s.head + frac) }
    else if (s.head > 0 && dt > 0) {
      s.tail = Math.min(1, s.tail + frac)
      if (s.tail >= 1) { s.head = 0; s.tail = 0; setFalling(false) }
    }
    const g = root.current
    if (!g) return
    if (s.head <= s.tail) { g.setAttribute('display', 'none'); return }
    g.setAttribute('display', 'inline')
    const y0 = y + s.tail * L
    const y1 = y + s.head * L
    const left: number[] = []
    const right: number[] = []
    for (let i = 0; i <= N; i++) {
      const yy = y0 + ((y1 - y0) * i) / N
      const u = (yy - y) / L // 0 at the lip … 1 at the landing point
      const wob = reduced ? 0 : (Math.sin(t * 13 + u * 9) * 0.55 + Math.sin(t * 2.1 + u * 3) * 0.45) * u * Math.min(3, width * 0.9)
      const w = (width / 2) * (1 - 0.4 * Math.sqrt(u)) // thins as it accelerates
      left.push(x + wob - w, yy)
      right.push(x + wob + w, yy)
    }
    const pts = left.slice()
    for (let i = N; i >= 0; i--) pts.push(right[i * 2], right[i * 2 + 1])
    const d = `M${f1(pts[0])} ${f1(pts[1])}${catmullRom(pts)}Z`
    body.current?.setAttribute('d', d)
    shade.current?.setAttribute('d', d)
    // ripples where it lands (only once the front has arrived and the stream is still connected)
    const landed = s.head >= 1 && s.tail === 0
    rip.current.forEach((el, j) => {
      if (!el) return
      if (!landed) { el.setAttribute('display', 'none'); return }
      const k = reduced ? 0.5 : ((t * 2.4 + j * 0.5) % 1)
      const rx = width * (1 + 2.6 * k)
      el.setAttribute('display', 'inline')
      el.setAttribute('rx', rx.toFixed(2))
      el.setAttribute('ry', (rx * 0.3).toFixed(2))
      el.setAttribute('opacity', ((1 - k) * 0.8).toFixed(2))
    })
  }, !reduced && (active || falling))

  const fill = color || 'rgba(205,228,250,0.6)'
  return (
    <g ref={root} display="none" pointerEvents="none">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="rgb(20,50,80)" stopOpacity={0.45} />
          <stop offset="0.3" stopColor="#fff" stopOpacity={0.6} />
          <stop offset="0.55" stopColor="#fff" stopOpacity={0} />
          <stop offset="1" stopColor="rgb(20,50,80)" stopOpacity={0.4} />
        </linearGradient>
      </defs>
      <path ref={body} fill={fill} />
      <path ref={shade} fill={`url(#${id})`} />
      {[0, 1].map(j => (
        <ellipse key={j} ref={el => { rip.current[j] = el }} display="none" cx={x} cy={y + L} rx={1} ry={0.3}
          fill="none" stroke={j === 0 ? 'rgba(25,55,85,0.55)' : fill} strokeWidth={0.9} />
      ))}
    </g>
  )
}
