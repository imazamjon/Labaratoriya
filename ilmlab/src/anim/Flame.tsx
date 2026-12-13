/**
 * Flame — Bunsen burner / spirit lamp / burning splint flame (owner: animator).
 * Local box 0..width × 0..height; the flame's bottom-centre (its anchor) is (width/2, height).
 *
 * gas    airHole 0 → tall, wavy, luminous yellow-orange flame (small blue root)
 *        airHole 1 → shorter, steady, roaring blue cone with a bright inner cone
 *        values in between cross-fade (blue base + yellow tip), like a real collar.
 * spirit pale, translucent blue flame with a faint yellow tip, gentle sway.
 * splint small orange flame with lively flicker.
 * Paths are rebuilt by the shared clock (no React re-render per frame).
 */
import { useMemo, useRef } from 'react'
import type { FlameProps } from '../contracts/anim'
import { useFrame, usePrefersReducedMotion } from './clock'
import { catmullRom, clamp, f1, hashString, num, smoothstep, useSvgId, wobble } from './util'

interface Shape { base: number; bulge: number; tip: number; sway: number; freq: number; flick: number; flickSpeed: number }

const LUMINOUS: Shape = { base: 0.55, bulge: 0.28, tip: 0.85, sway: 0.07, freq: 1.5, flick: 0.07, flickSpeed: 6 }
const LUM_CORE: Shape = { base: 0.6, bulge: 0.2, tip: 1.1, sway: 0.05, freq: 1.5, flick: 0.05, flickSpeed: 6 }
const BLUE_OUTER: Shape = { base: 0.8, bulge: 0.12, tip: 1.05, sway: 0.008, freq: 9, flick: 0.018, flickSpeed: 26 }
const BLUE_INNER: Shape = { base: 0.85, bulge: 0.08, tip: 1.25, sway: 0.004, freq: 11, flick: 0.012, flickSpeed: 31 }
const SPIRIT: Shape = { base: 0.5, bulge: 0.3, tip: 0.95, sway: 0.045, freq: 1.0, flick: 0.04, flickSpeed: 4 }
const SPIRIT_CORE: Shape = { base: 0.55, bulge: 0.25, tip: 1.2, sway: 0.03, freq: 1.0, flick: 0.03, flickSpeed: 4 }
const SPLINT: Shape = { base: 0.45, bulge: 0.32, tip: 0.8, sway: 0.1, freq: 2.3, flick: 0.11, flickSpeed: 9 }
const SPLINT_CORE: Shape = { base: 0.5, bulge: 0.25, tip: 1.15, sway: 0.07, freq: 2.3, flick: 0.08, flickSpeed: 9 }

const N = 8

/** Closed flame outline with its base centred at (cx, baseY), height h, max half-width halfW. */
function flamePath(cx: number, baseY: number, h: number, halfW: number, sh: Shape, t: number, ph: number): string {
  const hh = h * (1 + sh.flick * wobble(t * sh.flickSpeed, ph))
  const w2 = Math.PI * 2 * sh.freq * t
  const sway = (s: number) => sh.sway * hh * Math.pow(s, 1.5) * (0.65 * Math.sin(w2 - s * 3 + ph) + 0.35 * Math.sin(w2 * 1.73 - s * 5.5 + ph * 1.9))
  const left: number[] = []
  const right: number[] = []
  for (let k = 0; k <= N; k++) {
    const s = k / (N + 1)
    const prof = (sh.base + (1 - sh.base) * Math.sin(Math.min(s / sh.bulge, 1) * Math.PI * 0.5)) * Math.pow(1 - s, sh.tip)
    const w = halfW * prof
    const sw = sway(s)
    const y = baseY - s * hh
    left.push(cx - w + sw, y)
    right.push(cx + w + sw, y)
  }
  const pts = left.slice()
  pts.push(cx + sway(1), baseY - hh)
  for (let k = N; k >= 0; k--) pts.push(right[k * 2], right[k * 2 + 1])
  const bw = halfW * sh.base
  return `M${f1(pts[0])} ${f1(pts[1])}${catmullRom(pts)}Q${f1(cx)} ${f1(baseY + bw * 0.35)} ${f1(pts[0])} ${f1(pts[1])}Z`
}

export function Flame(props: FlameProps) {
  const intensity = clamp(num(props.intensity))
  if (intensity <= 0 || !(props.width > 0) || !(props.height > 0)) return null
  return <FlameInner {...props} intensity={intensity} />
}

function FlameInner({ width, height, intensity, airHole, color = 'gas' }: FlameProps) {
  const id = useSvgId('zf')
  const reduced = usePrefersReducedMotion()
  const ph = useMemo(() => (hashString(id) % 6283) / 1000, [id])
  const a = clamp(num(airHole, 0))
  const i = intensity
  const cx = width / 2
  const baseY = height

  // Layer visibility (gas): luminous fades out as air is added, blue cone fades in.
  const Ly = color === 'gas' ? 1 - smoothstep(0.15, 0.75, a) : 0
  const Lb = color === 'gas' ? smoothstep(0.1, 0.6, a) : 0
  const Li = color === 'gas' ? smoothstep(0.4, 0.85, a) : 0

  // Geometry per kind.
  const hL = height * (0.3 + 0.7 * i) * (1 - 0.35 * a)
  const wL = width * 0.3 * (0.6 + 0.4 * i)
  const hB = height * (0.22 + 0.42 * i)
  const wB = width * 0.2 * (0.7 + 0.3 * i)
  const hS = height * (0.45 + 0.55 * i)
  const wS = width * (color === 'splint' ? 0.32 : 0.22) * (0.75 + 0.25 * i)

  const refs = {
    haloY: useRef<SVGEllipseElement>(null),
    haloB: useRef<SVGEllipseElement>(null),
    haze: useRef<SVGPathElement>(null),
    body: useRef<SVGPathElement>(null),
    core: useRef<SVGPathElement>(null),
    outer: useRef<SVGPathElement>(null),
    inner: useRef<SVGPathElement>(null),
  }

  useFrame((t) => {
    const set = (r: { current: SVGElement | null }, d: string) => r.current?.setAttribute('d', d)
    if (color === 'gas') {
      if (Ly > 0.005) {
        set(refs.haze, flamePath(cx, baseY, hL * 1.04, wL * 1.25, LUMINOUS, t, ph))
        set(refs.body, flamePath(cx, baseY, hL, wL, LUMINOUS, t, ph))
        set(refs.core, flamePath(cx, baseY, hL * 0.55, wL * 0.62, LUM_CORE, t, ph + 0.4))
      }
      if (Lb > 0.005) set(refs.outer, flamePath(cx, baseY, hB, wB, BLUE_OUTER, t, ph))
      if (Li > 0.005) set(refs.inner, flamePath(cx, baseY, hB * 0.38, wB * 0.72, BLUE_INNER, t, ph + 1.1))
      refs.haloY.current?.setAttribute('opacity', f1(0.85 + 0.15 * wobble(t * 5, ph)))
    } else if (color === 'spirit') {
      set(refs.body, flamePath(cx, baseY, hS, wS, SPIRIT, t, ph))
      set(refs.core, flamePath(cx, baseY, hS * 0.45, wS * 0.6, SPIRIT_CORE, t, ph + 0.5))
    } else {
      set(refs.haze, flamePath(cx, baseY, hS * 1.06, wS * 1.3, SPLINT, t, ph))
      set(refs.body, flamePath(cx, baseY, hS, wS, SPLINT, t, ph))
      set(refs.core, flamePath(cx, baseY, hS * 0.5, wS * 0.6, SPLINT_CORE, t, ph + 0.3))
      refs.haloY.current?.setAttribute('opacity', f1(0.85 + 0.15 * wobble(t * 8, ph)))
    }
  }, !reduced, 0.9)

  const g = (n: string) => `${id}-${n}`
  const url = (n: string) => `url(#${g(n)})`

  if (color === 'spirit') {
    return (
      <g pointerEvents="none">
        <defs>
          <radialGradient id={g('halo')}>
            <stop offset="0" stopColor="rgb(90,125,255)" stopOpacity={0.32} />
            <stop offset="1" stopColor="rgb(90,125,255)" stopOpacity={0} />
          </radialGradient>
          <linearGradient id={g('body')} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="rgb(40,80,255)" stopOpacity={0.8} />
            <stop offset="0.45" stopColor="rgb(90,125,255)" stopOpacity={0.58} />
            <stop offset="0.78" stopColor="rgb(255,185,60)" stopOpacity={0.6} />
            <stop offset="1" stopColor="rgb(255,160,50)" stopOpacity={0} />
          </linearGradient>
          <linearGradient id={g('core')} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="rgb(150,190,255)" stopOpacity={0.55} />
            <stop offset="1" stopColor="rgb(200,220,255)" stopOpacity={0.1} />
          </linearGradient>
        </defs>
        <ellipse cx={cx} cy={baseY - hS * 0.45} rx={wS * 2.6} ry={hS * 0.7} fill={url('halo')} />
        <path ref={refs.body} fill={url('body')} stroke="rgba(50,85,240,0.4)" strokeWidth={0.7} />
        <path ref={refs.core} fill={url('core')} />
      </g>
    )
  }

  if (color === 'splint') {
    return (
      <g pointerEvents="none">
        <defs>
          <radialGradient id={g('halo')}>
            <stop offset="0" stopColor="rgb(255,140,30)" stopOpacity={0.5} />
            <stop offset="0.5" stopColor="rgb(255,140,30)" stopOpacity={0.16} />
            <stop offset="1" stopColor="rgb(255,140,30)" stopOpacity={0} />
          </radialGradient>
          <linearGradient id={g('body')} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="rgb(240,95,15)" stopOpacity={0.85} />
            <stop offset="0.22" stopColor="rgb(255,175,40)" stopOpacity={1} />
            <stop offset="0.6" stopColor="rgb(255,125,20)" stopOpacity={1} />
            <stop offset="0.9" stopColor="rgb(235,80,10)" stopOpacity={0.6} />
            <stop offset="1" stopColor="rgb(220,70,10)" stopOpacity={0} />
          </linearGradient>
          <linearGradient id={g('core')} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0" stopColor="rgb(255,230,140)" stopOpacity={0.5} />
            <stop offset="0.35" stopColor="rgb(255,236,150)" stopOpacity={1} />
            <stop offset="1" stopColor="rgb(255,200,80)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <ellipse ref={refs.haloY} cx={cx} cy={baseY - hS * 0.4} rx={wS * 2.8} ry={hS * 0.8} fill={url('halo')} />
        <path ref={refs.haze} fill="rgb(255,115,20)" opacity={0.3} />
        <path ref={refs.body} fill={url('body')} stroke="rgba(215,85,10,0.45)" strokeWidth={0.6} />
        <path ref={refs.core} fill={url('core')} />
      </g>
    )
  }

  // gas (Bunsen) — saturated colours + soft outer glow so both flames read clearly on a white bench
  return (
    <g pointerEvents="none">
      <defs>
        <radialGradient id={g('haloY')}>
          <stop offset="0" stopColor="rgb(255,170,40)" stopOpacity={0.5} />
          <stop offset="0.55" stopColor="rgb(255,170,40)" stopOpacity={0.17} />
          <stop offset="1" stopColor="rgb(255,170,40)" stopOpacity={0} />
        </radialGradient>
        <radialGradient id={g('haloB')}>
          <stop offset="0" stopColor="rgb(60,100,255)" stopOpacity={0.42} />
          <stop offset="0.55" stopColor="rgb(60,100,255)" stopOpacity={0.14} />
          <stop offset="1" stopColor="rgb(60,100,255)" stopOpacity={0} />
        </radialGradient>
        <linearGradient id={g('body')} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="rgb(45,85,255)" stopOpacity={0.8} />
          <stop offset="0.09" stopColor="rgb(255,215,110)" stopOpacity={1} />
          <stop offset="0.32" stopColor="rgb(255,198,35)" stopOpacity={1} />
          <stop offset="0.62" stopColor="rgb(255,148,20)" stopOpacity={1} />
          <stop offset="0.86" stopColor="rgb(240,95,10)" stopOpacity={0.75} />
          <stop offset="1" stopColor="rgb(225,75,10)" stopOpacity={0} />
        </linearGradient>
        <linearGradient id={g('core')} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="rgb(120,160,255)" stopOpacity={0.6} />
          <stop offset="0.25" stopColor="rgb(255,240,170)" stopOpacity={1} />
          <stop offset="1" stopColor="rgb(255,215,90)" stopOpacity={0} />
        </linearGradient>
        <linearGradient id={g('outer')} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="rgb(25,65,255)" stopOpacity={0.92} />
          <stop offset="0.55" stopColor="rgb(55,85,245)" stopOpacity={0.72} />
          <stop offset="1" stopColor="rgb(115,75,250)" stopOpacity={0.3} />
        </linearGradient>
        <linearGradient id={g('inner')} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="rgb(70,190,255)" stopOpacity={1} />
          <stop offset="0.7" stopColor="rgb(140,222,255)" stopOpacity={1} />
          <stop offset="1" stopColor="rgb(200,242,255)" stopOpacity={0.95} />
        </linearGradient>
      </defs>
      {Ly > 0.005 && (
        <g opacity={Ly}>
          <ellipse ref={refs.haloY} cx={cx} cy={baseY - hL * 0.45} rx={Math.min(width * 0.55, wL * 2.8)} ry={hL * 0.7} fill={url('haloY')} />
          <path ref={refs.haze} fill="rgb(255,130,20)" opacity={0.24} />
          <path ref={refs.body} fill={url('body')} stroke="rgba(230,105,15,0.4)" strokeWidth={0.6} />
          <path ref={refs.core} fill={url('core')} />
        </g>
      )}
      {Lb > 0.005 && (
        <g opacity={Lb}>
          <ellipse ref={refs.haloB} cx={cx} cy={baseY - hB * 0.45} rx={Math.min(width * 0.55, wB * 2.6)} ry={hB * 0.75} fill={url('haloB')} />
          <path ref={refs.outer} fill={url('outer')} stroke="rgba(30,70,235,0.6)" strokeWidth={0.8} />
          {Li > 0.005 && <path ref={refs.inner} opacity={Li} fill={url('inner')} stroke="rgba(180,238,255,1)" strokeWidth={0.7} />}
        </g>
      )}
    </g>
  )
}