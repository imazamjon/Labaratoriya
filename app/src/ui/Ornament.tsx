/**
 * National ornament primitives (girih geometry + islimi floral line). All colour comes from
 * `currentColor`, so tone is controlled with token text-* classes. Purely decorative в†’ aria-hidden.
 */
import type { CSSProperties, ReactNode } from 'react'
import { GIRIH_RATIO, starPath, starPoints } from '../assets/geometry'
import { useSvgId } from '../assets/useSvgId'
import { cn } from './cn'

export type OrnamentTone = 'brand' | 'gold' | 'accent' | 'terracotta' | 'ink' | 'white'
const toneText: Record<OrnamentTone, string> = {
  brand: 'text-brand',
  gold: 'text-gold-bright',
  accent: 'text-accent-bright',
  terracotta: 'text-terracotta',
  ink: 'text-ink',
  white: 'text-white',
}

/* в”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђ GirihPattern в”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђ */
export interface GirihPatternProps {
  /** 0..1, default 0.08 вЂ” keep it subtle. */
  opacity?: number
  /** Tile size in px (default 64). */
  size?: number
  tone?: OrnamentTone
  /** Fade the pattern out towards an edge (CSS mask). */
  fade?: 'none' | 'left' | 'right' | 'bottom' | 'radial'
  className?: string
  style?: CSSProperties
}

const fadeMask: Record<NonNullable<GirihPatternProps['fade']>, string | undefined> = {
  none: undefined,
  left: 'linear-gradient(to left, #000 35%, transparent)',
  right: 'linear-gradient(to right, #000 35%, transparent)',
  bottom: 'linear-gradient(to bottom, #000 30%, transparent)',
  radial: 'radial-gradient(ellipse at 70% 40%, #000 20%, transparent 75%)',
}

/** Tiled 8-point star-and-cross pattern. Absolutely fills its (relative) parent. */
export function GirihPattern({ opacity = 0.08, size = 64, tone = 'brand', fade = 'none', className, style }: GirihPatternProps) {
  const id = useSvgId('zu-girih')
  const s = size
  const R = s / (2 * Math.SQRT2)
  const r = R * GIRIH_RATIO
  const R2 = R * 0.42
  const mask = fadeMask[fade]
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={cn('pointer-events-none absolute inset-0 h-full w-full', toneText[tone], className)}
      style={{ opacity, WebkitMaskImage: mask, maskImage: mask, ...style }}
    >
      <defs>
        <pattern id={id} width={s} height={s} patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="1" strokeLinejoin="round">
            {[[s / 2, s / 2], [0, 0], [s, 0], [0, s], [s, s]].map(([x, y]) => (
              <polygon key={`${x}-${y}`} points={starPoints(x, y, R, r)} />
            ))}
            <polygon points={starPoints(s / 2, s / 2, R2, R2 * GIRIH_RATIO, 8, 22.5)} />
            {[[0, 0], [s, 0], [0, s], [s, s]].map(([x, y]) => (
              <polygon key={`i${x}-${y}`} points={starPoints(x, y, R2, R2 * GIRIH_RATIO, 8, 22.5)} />
            ))}
          </g>
          {[[s / 2, 0], [0, s / 2], [s, s / 2], [s / 2, s]].map(([x, y]) => (
            <circle key={`c${x}-${y}`} cx={x} cy={y} r={s * 0.035} fill="currentColor" />
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}

/* в”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђ IslimiBorder в”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђ */
export interface IslimiBorderProps {
  /** 'divider' вЂ” centred rosette with fading lines; 'band' вЂ” continuous vine band. */
  variant?: 'divider' | 'band'
  tone?: OrnamentTone
  /** Height in px (band default 14, divider default 18). */
  height?: number
  className?: string
  opacity?: number
}

/** Horizontal decorative divider inspired by islimi (scrolling vine) borders. */
export function IslimiBorder({ variant = 'divider', tone = 'gold', height, className, opacity = 1 }: IslimiBorderProps) {
  const id = useSvgId('zu-islimi')
  if (variant === 'band') {
    const h = height ?? 14
    return (
      <svg aria-hidden="true" focusable="false" className={cn('block w-full', toneText[tone], className)} style={{ height: h, opacity }}>
        <defs>
          <pattern id={id} width="40" height="16" patternUnits="userSpaceOnUse" patternTransform={`scale(${h / 16})`}>
            <g fill="none" stroke="currentColor" strokeLinecap="round">
              <path d="M0 8C7 1.5 13 1.5 20 8S33 14.5 40 8" strokeWidth="1.1" />
              <path d="M0.5 0.6H40M0.5 15.4H40" strokeWidth="0.8" opacity="0.7" />
            </g>
            <g fill="currentColor">
              <path d="M10 3.6C12.4 0.6 15.6 0.4 17.4 1.6C15 3.6 12.6 4.2 10 3.6Z" />
              <path d="M30 12.4C27.6 15.4 24.4 15.6 22.6 14.4C25 12.4 27.4 11.8 30 12.4Z" />
              <circle cx="20" cy="8" r="1.4" />
              <circle cx="5" cy="5.4" r="0.8" />
              <circle cx="35" cy="10.6" r="0.8" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </svg>
    )
  }
  const h = height ?? 18
  return (
    <div aria-hidden="true" className={cn('flex w-full items-center gap-2', toneText[tone], className)} style={{ opacity }}>
      <span className="h-px flex-1 bg-linear-to-r from-transparent to-current opacity-60" />
      <svg viewBox="0 0 88 18" style={{ height: h, width: (h * 88) / 18 }} focusable="false">
        <g fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
          <path d="M34 9C28 3 21 3 16 7C13 9.5 9 9.5 6 7" />
          <path d="M54 9C60 3 67 3 72 7C75 9.5 79 9.5 82 7" />
          <path d="M34 9C28 15 21 15 16 11" opacity="0.6" />
          <path d="M54 9C60 15 67 15 72 11" opacity="0.6" />
        </g>
        <g fill="currentColor">
          <path d={starPath(44, 9, 8, 8 * GIRIH_RATIO)} />
          <path d="M18 4.6C19.6 2 22.6 1.4 24.4 2.4C22.6 4.4 20.4 5 18 4.6Z" />
          <path d="M70 4.6C68.4 2 65.4 1.4 63.6 2.4C65.4 4.4 67.6 5 70 4.6Z" />
          <circle cx="3" cy="7" r="1.2" />
          <circle cx="85" cy="7" r="1.2" />
        </g>
        <path d={starPath(44, 9, 3.4, 3.4 * GIRIH_RATIO, 8, 22.5)} className="fill-surface" />
      </svg>
      <span className="h-px flex-1 bg-linear-to-l from-transparent to-current opacity-60" />
    </div>
  )
}

/* в”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђ CornerMotif в”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђ */
export interface CornerMotifProps {
  position?: 'tl' | 'tr' | 'bl' | 'br'
  size?: number
  tone?: OrnamentTone
  opacity?: number
  className?: string
}

function petal(angleDeg: number, from: number, to: number, width: number): string {
  const a = (angleDeg * Math.PI) / 180
  const ux = Math.cos(a), uy = Math.sin(a)
  const px = -uy, py = ux
  const ax = from * ux, ay = from * uy
  const bx = to * ux, by = to * uy
  const m = (from + to) / 2
  const c1x = m * ux + width * px, c1y = m * uy + width * py
  const c2x = m * ux - width * px, c2y = m * uy - width * py
  const f = (n: number) => Math.round(n * 100) / 100
  return `M${f(ax)} ${f(ay)}Q${f(c1x)} ${f(c1y)} ${f(bx)} ${f(by)}Q${f(c2x)} ${f(c2y)} ${f(ax)} ${f(ay)}Z`
}

/** Quarter rosette for card / hero corners. Place inside a `relative` parent. */
export function CornerMotif({ position = 'tr', size = 88, tone = 'gold', opacity = 0.5, className }: CornerMotifProps) {
  const flip: Record<NonNullable<CornerMotifProps['position']>, string> = {
    tl: 'top-0 left-0',
    tr: 'top-0 right-0 -scale-x-100',
    bl: 'bottom-0 left-0 -scale-y-100',
    br: 'bottom-0 right-0 -scale-x-100 -scale-y-100',
  }
  return (
    <svg
      viewBox="0 0 88 88"
      aria-hidden="true"
      focusable="false"
      className={cn('pointer-events-none absolute', flip[position], toneText[tone], className)}
      style={{ width: size, height: size, opacity }}
    >
      <g fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M0 30A30 30 0 0 0 30 0" />
        <path d="M0 48A48 48 0 0 0 48 0" opacity="0.7" />
        <path d="M0 54A54 54 0 0 0 54 0" opacity="0.45" />
      </g>
      <g fill="currentColor">
        {[22.5, 45, 67.5].map(a => <path key={a} d={petal(a, 4, 26, 5)} opacity={a === 45 ? 1 : 0.75} />)}
        {[11.25, 33.75, 56.25, 78.75].map(a => <path key={a} d={petal(a, 32, 44, 2.6)} opacity="0.6" />)}
        <path d={starPath(46, 46, 7, 7 * GIRIH_RATIO)} />
        <circle cx="66" cy="2" r="1.6" />
        <circle cx="2" cy="66" r="1.6" />
      </g>
    </svg>
  )
}

/* в”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђ StarMedallion в”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђв”Ђ */
export type MedallionTone = 'brand' | 'outline' | 'ok' | 'gold' | 'accent' | 'muted'
export interface StarMedallionProps {
  children?: ReactNode
  size?: number
  tone?: MedallionTone
  className?: string
  /** Accessible label if the medallion conveys information on its own. */
  label?: string
}

const medallionStyle: Record<MedallionTone, { shape: string; inner: string; text: string }> = {
  brand: { shape: 'fill-brand stroke-brand', inner: 'stroke-gold-bright', text: 'text-white' },
  outline: { shape: 'fill-surface stroke-line-strong', inner: 'stroke-line', text: 'text-ink' },
  ok: { shape: 'fill-ok stroke-ok', inner: 'stroke-white/50', text: 'text-white' },
  gold: { shape: 'fill-gold-soft stroke-gold-bright', inner: 'stroke-gold-bright/60', text: 'text-gold' },
  accent: { shape: 'fill-accent stroke-accent', inner: 'stroke-white/50', text: 'text-white' },
  muted: { shape: 'fill-chip stroke-line', inner: 'stroke-line-strong/50', text: 'text-ink-soft' },
}

/** 8-point girih star with content (lesson / step number, icon). */
export function StarMedallion({ children, size = 44, tone = 'brand', className, label }: StarMedallionProps) {
  const st = medallionStyle[tone]
  return (
    <span
      className={cn('relative inline-grid shrink-0 place-items-center font-display font-extrabold leading-none', st.text, className)}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.36) }}
      role={label ? 'img' : undefined}
      aria-label={label}
    >
      <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false" className="absolute inset-0 h-full w-full">
        <path d={starPath(24, 24, 22.5, 22.5 * GIRIH_RATIO)} className={st.shape} strokeWidth="1.5" strokeLinejoin="round" />
        <path d={starPath(24, 24, 18.5, 18.5 * GIRIH_RATIO)} className={st.inner} fill="none" strokeWidth="0.9" strokeLinejoin="round" />
      </svg>
      <span className="relative" aria-hidden={label ? true : undefined}>{children}</span>
    </span>
  )
}

/* =====================================================================================
 * Background ornament kit (added for the home page "empty background" pass).
 * All pieces are decorative (aria-hidden), pointer-events-none and coloured with token
 * text-* classes through currentColor. Keep them behind content at low opacity.
 * ===================================================================================== */

const f2 = (n: number) => Math.round(n * 100) / 100

/* ---------- OrnamentBackdrop: repeating girih tile (12-point star + 8-point stars + strapwork) ---------- */
export interface OrnamentBackdropProps {
  /** Tile size in px (default 132). */
  size?: number
  /** Overall opacity. Omit to use the responsive default (subtle on phones, a bit richer on desktop). */
  opacity?: number
  /** 'sides' keeps the middle (content column) lighter; 'none' is uniform; 'top' fades out downwards. */
  fade?: 'sides' | 'none' | 'top'
  className?: string
}

const backdropMask: Record<NonNullable<OrnamentBackdropProps['fade']>, string | undefined> = {
  sides: 'linear-gradient(to right, #000 0%, rgb(0 0 0 / 0.38) 24%, rgb(0 0 0 / 0.38) 76%, #000 100%)',
  none: undefined,
  top: 'linear-gradient(to bottom, #000 0%, rgb(0 0 0 / 0.5) 45%, transparent 100%)',
}

/**
 * Samarkand-style girih field: a 12-point star in the middle of every tile, 8-point stars on the corners,
 * diagonal strapwork joining them and small islimi buds on the edges. Absolutely fills its (relative) parent.
 */
export function OrnamentBackdrop({ size = 132, opacity, fade = 'sides', className }: OrnamentBackdropProps) {
  const id = useSvgId('zu-backdrop')
  const s = size
  const c = s / 2
  const R12 = s * 0.23
  const R8 = s * 0.165
  const diag = Math.SQRT2 * c
  const mask = backdropMask[fade]
  // strapwork: from the 12-star tip (radius R12) to the corner 8-star tip, along the diagonals
  const straps = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([dx, dy]) => {
    const u = 1 / Math.SQRT2
    const a = R12, b = diag - R8
    return `M${f2(c + dx * u * a)} ${f2(c + dy * u * a)}L${f2(c + dx * u * b)} ${f2(c + dy * u * b)}`
  }).join('')
  const corners = [[0, 0], [s, 0], [0, s], [s, s]]
  const mids = [[c, 0], [0, c], [s, c], [c, s]]
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={cn(
        'pointer-events-none absolute inset-0 h-full w-full',
        opacity === undefined && 'opacity-[0.14] sm:opacity-[0.22]',
        className,
      )}
      style={{ opacity, WebkitMaskImage: mask, maskImage: mask }}
    >
      <defs>
        <pattern id={id} width={s} height={s} patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" className="text-brand">
            <polygon points={starPoints(c, c, R12, R12 * 0.74, 12, 15)} />
            <polygon points={starPoints(c, c, R12 * 0.62, R12 * 0.62 * 0.74, 12, 0)} />
            <circle cx={c} cy={c} r={R12 * 0.26} />
            <path d={straps} />
            {corners.map(([x, y]) => <polygon key={`o${x}-${y}`} points={starPoints(x, y, R8, R8 * GIRIH_RATIO)} />)}
            {corners.map(([x, y]) => <polygon key={`i${x}-${y}`} points={starPoints(x, y, R8 * 0.5, R8 * 0.5 * GIRIH_RATIO, 8, 22.5)} />)}
          </g>
          <g fill="currentColor" className="text-gold-bright">
            <circle cx={c} cy={c} r={s * 0.02} />
            {mids.map(([x, y]) => <path key={`m${x}-${y}`} d={starPath(x, y, s * 0.04, s * 0.04 * GIRIH_RATIO)} />)}
          </g>
          {/* islimi buds beside the edge stars */}
          <g fill="currentColor" className="text-accent-bright">
            {mids.map(([x, y]) => {
              const horizontal = y === 0 || y === s
              const ang = horizontal ? 0 : 90
              return (
                <g key={`b${x}-${y}`} transform={`translate(${x} ${y})`}>
                  <path d={petal(ang, s * 0.06, s * 0.15, s * 0.03)} />
                  <path d={petal(ang + 180, s * 0.06, s * 0.15, s * 0.03)} />
                </g>
              )
            })}
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}

/* ---------- HoshiyaColumn: vertical border band (islimi vine + girih stars between double rules) ---------- */
export interface HoshiyaColumnProps {
  /** Band width in px (default 44). Height fills the parent. */
  width?: number
  opacity?: number
  /** Fade the band out at the top and bottom (default true). */
  fadeEnds?: boolean
  className?: string
  style?: CSSProperties
}

/** Vertical hoshiya (ornamental border) for page margins; tile repeats along the height. */
export function HoshiyaColumn({ width = 64, opacity = 0.9, fadeEnds = true, className, style }: HoshiyaColumnProps) {
  const id = useSvgId('zu-hoshiya-v')
  const k = width / 48
  const mask = fadeEnds ? 'linear-gradient(to bottom, transparent, #000 12%, #000 88%, transparent)' : undefined
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={cn('pointer-events-none block h-full', className)}
      style={{ width, opacity, WebkitMaskImage: mask, maskImage: mask, ...style }}
    >
      <defs>
        <pattern id={id} width="48" height="96" patternUnits="userSpaceOnUse" patternTransform={`scale(${k})`}>
          <g fill="none" stroke="currentColor" strokeLinecap="round" className="text-gold-bright">
            <path d="M1.5 0V96M46.5 0V96" strokeWidth="1.2" />
            <path d="M5 0V96M43 0V96" strokeWidth="0.6" />
          </g>
          <g fill="none" stroke="currentColor" strokeLinecap="round" className="text-brand">
            <path d="M24 0C38 12 38 36 24 48C10 60 10 84 24 96" strokeWidth="1.2" />
            <path d="M33 22C29 16 22 16 20 20" strokeWidth="0.9" />
            <path d="M15 74C19 80 26 80 28 76" strokeWidth="0.9" />
          </g>
          <g fill="currentColor" className="text-accent-bright">
            <path d={petal(-150, 0, 11, 3.2)} transform="translate(34 30)" />
            <path d={petal(30, 0, 11, 3.2)} transform="translate(14 66)" />
            <path d={petal(-40, 0, 9, 2.6)} transform="translate(28 4)" />
            <path d={petal(140, 0, 9, 2.6)} transform="translate(20 52)" />
          </g>
          <g className="text-brand">
            <path d={starPath(14, 22, 6.5, 6.5 * GIRIH_RATIO)} fill="none" stroke="currentColor" strokeWidth="0.9" />
            <path d={starPath(34, 72, 6.5, 6.5 * GIRIH_RATIO)} fill="none" stroke="currentColor" strokeWidth="0.9" />
          </g>
          <g fill="currentColor" className="text-gold-bright">
            <circle cx="14" cy="22" r="1.8" />
            <circle cx="34" cy="72" r="1.8" />
            <circle cx="24" cy="48" r="1.4" />
            <circle cx="24" cy="0" r="1.4" />
            <circle cx="24" cy="96" r="1.4" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}

/* ---------- HoshiyaBand: horizontal tile border (section divider) ---------- */
export interface HoshiyaBandProps {
  /** Band height in px (default 22). */
  height?: number
  /** Show a small kosa rosette in the middle with the band fading out to both ends. */
  medallion?: boolean
  opacity?: number
  className?: string
}

function BandStrip({ h, fade, opacity }: { h: number; fade: 'left' | 'right' | 'both'; opacity: number }) {
  const id = useSvgId('zu-hoshiya-h')
  const mask = fade === 'left'
    ? 'linear-gradient(to right, transparent, #000 60%)'
    : fade === 'right'
      ? 'linear-gradient(to left, transparent, #000 60%)'
      : 'linear-gradient(to right, transparent, #000 15%, #000 85%, transparent)'
  return (
    <svg aria-hidden="true" focusable="false" className="block min-w-0 flex-1" style={{ height: h, opacity, WebkitMaskImage: mask, maskImage: mask }}>
      <defs>
        <pattern id={id} width="32" height="24" patternUnits="userSpaceOnUse" patternTransform={`scale(${h / 24})`}>
          <g fill="none" stroke="currentColor" className="text-gold-bright">
            <path d="M0 1H32M0 23H32" strokeWidth="1.1" />
            <path d="M0 3.6H32M0 20.4H32" strokeWidth="0.5" />
          </g>
          <path d={starPath(16, 12, 6.6, 6.6 * GIRIH_RATIO)} fill="none" stroke="currentColor" strokeWidth="0.9" className="text-brand" />
          <path d="M0 7.5L4.5 12L0 16.5M32 7.5L27.5 12L32 16.5" fill="none" stroke="currentColor" strokeWidth="0.9" className="text-brand" />
          <g fill="currentColor" className="text-accent-bright">
            <path d={starPath(16, 12, 2.6, 2.6 * GIRIH_RATIO, 8, 22.5)} />
          </g>
          <g fill="currentColor" className="text-gold-bright">
            <circle cx="0" cy="12" r="1.3" />
            <circle cx="32" cy="12" r="1.3" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  )
}

/** Ornamental section divider: a girih tile band (hoshiya), optionally with a rosette in the middle. */
export function HoshiyaBand({ height = 22, medallion = false, opacity = 0.6, className }: HoshiyaBandProps) {
  if (!medallion) {
    return (
      <div aria-hidden="true" className={cn('pointer-events-none flex w-full', className)}>
        <BandStrip h={height} fade="both" opacity={opacity} />
      </div>
    )
  }
  return (
    <div aria-hidden="true" className={cn('pointer-events-none flex w-full items-center gap-2', className)}>
      <BandStrip h={height} fade="left" opacity={opacity} />
      <Rosette variant="kosa" size={Math.round(height * 2.1)} opacity={Math.min(1, opacity + 0.25)} className="relative shrink-0" />
      <BandStrip h={height} fade="right" opacity={opacity} />
    </div>
  )
}

/* ---------- Rosette: kosa / lagan plate rosette and suzani medallion ---------- */
export interface RosetteProps {
  /** 'kosa' — ceramic plate rosette (12-point star, petal ring); 'suzani' — embroidered medallion with tulip petals. */
  variant?: 'kosa' | 'suzani'
  /** Size in px (default 160). Ignored when className sets size classes and size is omitted. */
  size?: number
  opacity?: number
  /** Very slow rotation (240 s per turn). Switched off under prefers-reduced-motion. */
  spin?: boolean
  className?: string
}

/** Round national rosette. Position it yourself (absolute in a relative parent, or inline). */
export function Rosette({ variant = 'kosa', size, opacity, spin = false, className }: RosetteProps) {
  const dim = size === undefined ? undefined : { width: size, height: size }
  return (
    <svg
      viewBox="-100 -100 200 200"
      aria-hidden="true"
      focusable="false"
      className={cn('pointer-events-none', spin && 'animate-spin-slow', className)}
      style={{ ...dim, opacity }}
    >
      {variant === 'kosa' ? <KosaRosette /> : <SuzaniMedallion />}
    </svg>
  )
}

const range = (n: number, step: number, from = 0) => Array.from({ length: n }, (_, i) => from + i * step)

function KosaRosette() {
  return (
    <>
      <g fill="none" stroke="currentColor" className="text-brand">
        <circle r="96" strokeWidth="1.6" />
        <circle r="78" strokeWidth="0.8" />
        <polygon points={starPoints(0, 0, 70, 70 * 0.74, 12, 15)} strokeWidth="1.3" strokeLinejoin="round" />
        <circle r="44" strokeWidth="0.9" />
      </g>
      <g fill="none" stroke="currentColor" className="text-accent-bright">
        <polygon points={starPoints(0, 0, 62, 62 * 0.74, 12, 0)} strokeWidth="1" strokeLinejoin="round" />
        <circle r="90" strokeWidth="0.8" />
      </g>
      <g fill="currentColor" className="text-gold-bright">
        {range(24, 15).map(a => <path key={a} d={petal(a, 80, 89, 2.6)} />)}
        {range(12, 30, 15).map(a => {
          const r = (a - 90) * Math.PI / 180
          return <circle key={`d${a}`} cx={f2(Math.cos(r) * 73)} cy={f2(Math.sin(r) * 73)} r="2" />
        })}
        {range(8, 45, 22.5).map(a => <path key={`s${a}`} d={petal(a, 16, 36, 4.5)} />)}
      </g>
      <g fill="currentColor" className="text-accent-bright">
        {range(8, 45).map(a => <path key={a} d={petal(a, 13, 42, 9)} opacity="0.75" />)}
      </g>
      <g className="text-brand">
        <path d={starPath(0, 0, 12, 12 * GIRIH_RATIO)} fill="currentColor" />
      </g>
      <circle r="3.4" fill="currentColor" className="text-gold-bright" />
    </>
  )
}

function SuzaniMedallion() {
  const scallops = range(16, 22.5).map(a => {
    const r1 = (a * Math.PI) / 180, r2 = ((a + 22.5) * Math.PI) / 180
    return `M${f2(Math.cos(r1) * 84)} ${f2(Math.sin(r1) * 84)}A16 16 0 0 1 ${f2(Math.cos(r2) * 84)} ${f2(Math.sin(r2) * 84)}`
  }).join('')
  return (
    <>
      <g fill="none" stroke="currentColor" className="text-terracotta">
        <circle r="96" strokeWidth="1.4" />
        <path d={scallops} strokeWidth="1.1" />
      </g>
      <g fill="currentColor" className="text-terracotta">
        {range(8, 45).map(a => <path key={a} d={petal(a, 22, 76, 17)} opacity="0.55" />)}
      </g>
      <g fill="none" stroke="currentColor" strokeWidth="0.9" className="text-brand">
        {range(8, 45).map(a => <path key={a} d={petal(a, 30, 66, 8)} />)}
      </g>
      <g fill="currentColor" className="text-accent-bright">
        {range(8, 45, 22.5).map(a => <path key={a} d={petal(a, 46, 70, 6)} />)}
      </g>
      <g fill="currentColor" className="text-gold-bright">
        {range(16, 22.5, 11.25).map(a => {
          const r = (a * Math.PI) / 180
          return <circle key={a} cx={f2(Math.cos(r) * 90)} cy={f2(Math.sin(r) * 90)} r="2.2" />
        })}
        <circle r="18" />
      </g>
      <g fill="currentColor" className="text-brand">
        {range(8, 45, 22.5).map(a => {
          const r = (a * Math.PI) / 180
          return <circle key={a} cx={f2(Math.cos(r) * 26)} cy={f2(Math.sin(r) * 26)} r="2.4" />
        })}
        <path d={starPath(0, 0, 10, 10 * GIRIH_RATIO)} className="text-surface" />
      </g>
    </>
  )
}

/* ---------- PeshtoqArch: portal frame with pointed arch and girih spandrels ---------- */
export interface PeshtoqArchProps {
  opacity?: number
  className?: string
}

/** Peshtoq (portal) outline: rectangular frame with a star band, pointed arch, girih-filled spandrels. */
export function PeshtoqArch({ opacity = 0.5, className }: PeshtoqArchProps) {
  const id = useSvgId('zu-peshtoq')
  const arch = 'M72 460V214C72 150 140 116 200 66C260 116 328 150 328 214V460'
  const archIn = 'M86 460V218C86 160 148 128 200 84C252 128 314 160 314 218V460'
  return (
    <svg viewBox="0 0 400 460" aria-hidden="true" focusable="false" className={cn('pointer-events-none', className)} style={{ opacity }}>
      <defs>
        <pattern id={`${id}-g`} width="30" height="30" patternUnits="userSpaceOnUse">
          {[[15, 15], [0, 0], [30, 0], [0, 30], [30, 30]].map(([x, y]) => (
            <polygon key={`${x}-${y}`} points={starPoints(x, y, 10.6, 10.6 * GIRIH_RATIO)} fill="none" stroke="currentColor" strokeWidth="0.8" />
          ))}
        </pattern>
        <pattern id={`${id}-b`} width="16" height="16" patternUnits="userSpaceOnUse">
          <path d={starPath(8, 8, 5, 5 * GIRIH_RATIO)} fill="currentColor" />
        </pattern>
      </defs>
      {/* star band of the frame */}
      <path d="M6 460V6H394V460H378V22H22V460Z" fill={`url(#${id}-b)`} className="text-accent-bright" opacity="0.7" />
      <g fill="none" stroke="currentColor" className="text-gold-bright">
        <path d="M6 460V6H394V460" strokeWidth="2" />
        <path d="M22 460V22H378V460" strokeWidth="1.2" />
      </g>
      {/* spandrels */}
      <path d={`M22 460V22H378V460Z${arch}Z`} fillRule="evenodd" fill={`url(#${id}-g)`} className="text-brand" opacity="0.8" />
      <g fill="none" stroke="currentColor" strokeLinejoin="round" className="text-gold-bright">
        <path d={arch} strokeWidth="2.4" />
        <path d={archIn} strokeWidth="1" />
      </g>
      <path d={starPath(200, 42, 11, 11 * GIRIH_RATIO)} fill="currentColor" className="text-gold-bright" />
    </svg>
  )
}

/* ---------- CornerBrackets: small girih corner accents for cards ---------- */
export interface CornerBracketsProps {
  size?: number
  /** Distance from the card edge in px (default 8). */
  inset?: number
  corners?: Array<'tl' | 'tr' | 'bl' | 'br'>
  tone?: OrnamentTone
  opacity?: number
}

/** Four (or chosen) tiny bracket ornaments in the corners of a `relative` card. */
export function CornerBrackets({ size = 20, inset = 8, corners = ['tl', 'tr', 'bl', 'br'], tone = 'gold', opacity = 0.6 }: CornerBracketsProps) {
  const pos: Record<'tl' | 'tr' | 'bl' | 'br', { style: CSSProperties; flip: string }> = {
    tl: { style: { top: inset, left: inset }, flip: '' },
    tr: { style: { top: inset, right: inset }, flip: '-scale-x-100' },
    bl: { style: { bottom: inset, left: inset }, flip: '-scale-y-100' },
    br: { style: { bottom: inset, right: inset }, flip: '-scale-x-100 -scale-y-100' },
  }
  return (
    <>
      {corners.map(c => (
        <svg
          key={c}
          viewBox="0 0 24 24"
          aria-hidden="true"
          focusable="false"
          className={cn('pointer-events-none absolute', pos[c].flip, toneText[tone])}
          style={{ ...pos[c].style, width: size, height: size, opacity }}
        >
          <path d="M1.5 23V9Q1.5 1.5 9 1.5H23" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          <path d={starPath(8, 8, 3.6, 3.6 * GIRIH_RATIO)} fill="currentColor" />
          <circle cx="22.5" cy="1.5" r="1.3" fill="currentColor" />
          <circle cx="1.5" cy="22.5" r="1.3" fill="currentColor" />
        </svg>
      ))}
    </>
  )
}

/* ---------- PageOrnaments: one-line background for content pages ---------- */
export interface PageOrnamentsProps {
  /** Width of the centred content column in px (max-w-6xl = 1152). Side panels sit outside it on ≥1280px screens. */
  contentWidth?: number
  /** Large kosa / suzani rosettes peeking from the margins (default true). */
  rosettes?: boolean
  /** Slow rotation of the big kosa rosette (reduced-motion safe). */
  spin?: boolean
}

/**
 * Fills the idle page background: girih field, vertical hoshiya panels in the side margins (xl+),
 * big faint rosettes. Put it as the FIRST child of a `relative isolate overflow-x-clip` page wrapper
 * and give <main> `relative` so content paints above it.
 */
export function PageOrnaments({ contentWidth = 1152, rosettes = true, spin = true }: PageOrnamentsProps) {
  const half = contentWidth / 2
  const side = `max(10px, calc(50% - ${half + 58}px))`
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <OrnamentBackdrop />
      {rosettes && (
        <>
          <Rosette
            variant="kosa"
            spin={spin}
            className="absolute -right-28 top-40 size-64 opacity-[0.16] sm:-right-24 sm:top-28 sm:size-96 sm:opacity-[0.28] xl:right-[calc(50%-760px)] xl:size-[440px]"
          />
          <Rosette
            variant="suzani"
            className="absolute -left-32 bottom-56 size-64 opacity-[0.13] sm:-left-28 sm:bottom-40 sm:size-[360px] sm:opacity-[0.24] xl:left-[calc(50%-740px)]"
          />
        </>
      )}
      <div className="absolute inset-y-0 hidden bg-canvas/85 xl:block" style={{ left: side, width: 64 }}>
        <HoshiyaColumn width={64} />
      </div>
      <div className="absolute inset-y-0 hidden bg-canvas/85 xl:block" style={{ right: side, width: 64 }}>
        <HoshiyaColumn width={64} />
      </div>
    </div>
  )
}
