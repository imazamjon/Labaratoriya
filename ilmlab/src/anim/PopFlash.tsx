/**
 * PopFlash — the hydrogen "pop" at a test-tube mouth (owner: animator).
 * Box 0..size × 0..size, centred at (size/2, size/2). Each time `trigger` increases: a brief
 * bright flash (white core → pale yellow → orange fringe), an expanding thin pressure ring and a
 * few tiny sparks, all gone in ≈ 350 ms. Idle → hidden, no clock work.
 * `color` tints the flash, ring and sparks (e.g. pale blue '#9fd0ff'); default warm yellow-orange.
 * Reduced motion: a static, dimmer flash shown for 0.25 s (no expansion).
 */
import { useMemo, useRef } from 'react'
import type { PopFlashProps } from '../contracts/anim'
import { getTime, usePrefersReducedMotion } from './clock'
import { useBurst, useOnIncrement } from './burst'
import { clamp, f1, hashString, mulberry32, num, rand, useSvgId } from './util'

const DURATION = 0.35
const SPARKS = 9

export function PopFlash({ size, trigger, color }: PopFlashProps) {
  const id = useSvgId('zpf')
  const reduced = usePrefersReducedMotion()
  const S = Math.max(4, num(size, 40))
  const c = S / 2
  const start = useRef(-1)
  const root = useRef<SVGGElement>(null)
  const flash = useRef<SVGCircleElement>(null)
  const ring = useRef<SVGCircleElement>(null)
  const sparks = useRef<(SVGLineElement | null)[]>([])
  const dirs = useMemo(() => {
    const rng = mulberry32(hashString(id))
    return Array.from({ length: SPARKS }, (_, k) => ({ a: (k / SPARKS) * 360 + rand(rng, -14, 14), v: rand(rng, 0.7, 1.1) }))
  }, [id])

  const kick = useBurst((t) => {
    const g = root.current
    if (!g || start.current < 0) return false
    const e = t - start.current
    const end = reduced ? 0.25 : DURATION
    if (e > end) {
      g.setAttribute('display', 'none')
      start.current = -1
      return false
    }
    g.setAttribute('display', 'inline')
    if (reduced) {
      flash.current?.setAttribute('transform', `translate(${f1(c)} ${f1(c)}) scale(${f1(S * 0.38)})`)
      flash.current?.setAttribute('opacity', '0.7')
      ring.current?.setAttribute('opacity', '0')
      sparks.current.forEach(l => l?.setAttribute('opacity', '0'))
      return true
    }
    const k = clamp(e / DURATION)
    // flash: very fast rise (≈ 30 ms), exponential-ish decay
    const rise = clamp(e / 0.03)
    const fl = rise * Math.pow(1 - clamp(e / 0.26), 2)
    flash.current?.setAttribute('transform', `translate(${f1(c)} ${f1(c)}) scale(${f1(S * (0.22 + 0.3 * Math.sqrt(k)))})`)
    flash.current?.setAttribute('opacity', fl.toFixed(2))
    const rr = S * (0.08 + 0.42 * Math.sqrt(k))
    ring.current?.setAttribute('r', f1(rr))
    ring.current?.setAttribute('stroke-width', f1(Math.max(0.4, S * 0.03 * (1 - k))))
    ring.current?.setAttribute('opacity', ((1 - k) * 0.75).toFixed(2))
    dirs.forEach((d, i) => {
      const l = sparks.current[i]
      if (!l) return
      const r0 = S * (0.1 + 0.34 * k * d.v)
      const len = S * 0.07 * (1 - k)
      l.setAttribute('transform', `translate(${f1(c)} ${f1(c)}) rotate(${f1(d.a)}) translate(${f1(r0)} 0)`)
      l.setAttribute('x2', f1(len))
      l.setAttribute('opacity', (1 - k).toFixed(2))
    })
    return true
  })

  useOnIncrement(num(trigger), () => {
    start.current = getTime()
    kick()
  })

  return (
    <g ref={root} display="none" pointerEvents="none">
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor="#fff" stopOpacity={1} />
          <stop offset="0.25" stopColor={color ?? 'rgb(255,245,200)'} stopOpacity={0.95} />
          <stop offset="0.55" stopColor={color ?? 'rgb(255,200,100)'} stopOpacity={0.6} />
          <stop offset="1" stopColor={color ?? 'rgb(255,140,50)'} stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle ref={flash} r={1} fill={`url(#${id})`} opacity={0} />
      <circle ref={ring} cx={c} cy={c} r={1} fill="none" stroke={color ?? 'rgb(255,180,90)'} opacity={0} />
      {dirs.map((_, i) => (
        <line key={i} ref={el => { sparks.current[i] = el }} x1={0} y1={0} x2={1} y2={0}
          stroke={color ?? 'rgb(255,205,110)'} strokeWidth={Math.max(0.6, S * 0.018)} strokeLinecap="round" opacity={0} />
      ))}
    </g>
  )
}
