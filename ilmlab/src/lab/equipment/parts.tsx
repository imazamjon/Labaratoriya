/**
 * Shared drawing helpers for equipment art (owner: tools agent).
 * Every SVG id is prefixed with the instance `id` so many instances can live in one <svg>.
 */
import type { ReactNode } from 'react'
import type { VesselVisual } from '../../contracts/types'
import { Bubbles, Condensation, LiquidSurface, liquidSurfaceY, Precipitate, Steam, useLod } from '../../anim'

export const BRAND = '#1d4e89'
/** Glass outline colour (thin, never black). */
export const GLASS_EDGE = 'rgba(72,96,116,0.62)'
export const GLASS_EDGE_SOFT = 'rgba(72,96,116,0.32)'
export const GLASS_WALL = 'rgba(118,146,168,0.24)'
export const PRINT = 'rgba(40,56,70,0.82)'
export const FONT = 'Inter Variable, Segoe UI, Roboto, Arial, sans-serif'

export const clamp01 = (v: number | undefined) => Math.max(0, Math.min(1, v ?? 0))
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t

export type Stop = readonly [offset: number, color: string, opacity?: number]

export function Lin({ id, stops, x1 = 0, y1 = 0, x2 = 1, y2 = 0, user }: {
  id: string; stops: readonly Stop[]; x1?: number; y1?: number; x2?: number; y2?: number; user?: boolean
}) {
  return (
    <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={user ? 'userSpaceOnUse' : undefined}>
      {stops.map(([o, c, op], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={op ?? 1} />)}
    </linearGradient>
  )
}

export function Rad({ id, stops, cx = 0.5, cy = 0.5, r = 0.5, fx, fy }: {
  id: string; stops: readonly Stop[]; cx?: number; cy?: number; r?: number; fx?: number; fy?: number
}) {
  return (
    <radialGradient id={id} cx={cx} cy={cy} r={r} fx={fx} fy={fy}>
      {stops.map(([o, c, op], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={op ?? 1} />)}
    </radialGradient>
  )
}

/** Brushed steel, lit from the left: light–dark–light across the part. */
export const STEEL: readonly Stop[] = [
  [0, '#7d868e'], [0.18, '#e9edf0'], [0.38, '#b9c1c7'], [0.62, '#8a949c'], [0.82, '#c9d0d5'], [1, '#6c757d'],
]
export const STEEL_DARK: readonly Stop[] = [
  [0, '#3c4349'], [0.2, '#8d969d'], [0.45, '#5c656c'], [0.75, '#454c52'], [1, '#2c3237'],
]
export const CHROME: readonly Stop[] = [
  [0, '#5f686f'], [0.15, '#f4f6f7'], [0.3, '#aeb6bc'], [0.55, '#6f787f'], [0.78, '#dfe4e7'], [1, '#596168'],
]
export const BRASS: readonly Stop[] = [
  [0, '#7a5a1e'], [0.2, '#e8cf8a'], [0.45, '#b88d3a'], [0.75, '#8d6a26'], [1, '#5e4413'],
]

/** Standard glass gradients: `${id}-gb` back tint, `${id}-ls` liquid shading, `${id}-hv` highlight strip. */
export function GlassDefs({ id }: { id: string }) {
  return (
    <>
      <Lin id={`${id}-gb`} stops={[
        [0, '#6f8aa0', 0.34], [0.1, '#b4c8d6', 0.2], [0.35, '#e8f0f5', 0.13], [0.62, '#ffffff', 0.08],
        [0.86, '#c4d4df', 0.18], [1, '#6f8aa0', 0.38],
      ]} />
      <Lin id={`${id}-ls`} stops={[
        [0, '#0b1a26', 0.26], [0.14, '#0b1a26', 0.06], [0.3, '#ffffff', 0.16], [0.55, '#ffffff', 0.02],
        [0.85, '#0b1a26', 0.1], [1, '#0b1a26', 0.3],
      ]} />
      <Lin id={`${id}-hv`} x2={0} y2={1} stops={[
        [0, '#ffffff', 0], [0.08, '#ffffff', 0.9], [0.7, '#ffffff', 0.65], [1, '#ffffff', 0],
      ]} />
      <Lin id={`${id}-rim`} x2={0} y2={1} stops={[
        [0, '#ffffff', 0.85], [0.45, '#c8d6e0', 0.45], [1, '#7d95a8', 0.55],
      ]} />
    </>
  )
}

/** Hover outline: a soft 2-unit brand-colour ring around the silhouette (40 % opacity). */
export function Item({ id, hover, children }: { id: string; hover?: boolean; children: ReactNode }) {
  return (
    <g>
      {hover && (
        <defs>
          <filter id={`${id}-hl`} x="-10%" y="-10%" width="120%" height="120%" colorInterpolationFilters="sRGB">
            <feComponentTransfer in="SourceAlpha" result="a">
              <feFuncA type="linear" slope={30} />
            </feComponentTransfer>
            <feMorphology in="a" operator="dilate" radius={2} result="d" />
            <feComposite in="d" in2="a" operator="out" result="ring" />
            <feFlood floodColor={BRAND} floodOpacity={0.4} />
            <feComposite in2="ring" operator="in" result="outline" />
            <feMerge>
              <feMergeNode in="SourceGraphic" />
              <feMergeNode in="outline" />
            </feMerge>
          </filter>
        </defs>
      )}
      <g filter={hover ? `url(#${id}-hl)` : undefined}>{children}</g>
    </g>
  )
}

/** PPE "worn" state: the art is greyed out like a ghost in the tray. */
export function Ghost({ worn, children }: { worn?: boolean; children: ReactNode }) {
  if (!worn) return <>{children}</>
  return <g opacity={0.28} style={{ filter: 'grayscale(1)' }}>{children}</g>
}

/** Lighten an rgba()/hex colour towards white for the liquid surface. */
export function surfaceTint(color: string): string {
  const m = color.match(/rgba?\(([^)]+)\)/)
  if (m) {
    const [r, g, b, a] = m[1].split(',').map(s => parseFloat(s))
    const k = 0.35
    const mix = (c: number) => Math.round(c + (255 - c) * k)
    return `rgba(${mix(r)},${mix(g)},${mix(b)},${Math.min(1, (isNaN(a) ? 1 : a) + 0.1)})`
  }
  return color
}

export interface ContentsProps {
  id: string
  /** clipPath id of the interior */
  clipId: string
  /** interior left/right x (widest part) */
  x0: number; x1: number
  /** liquid top y and interior bottom y */
  top: number; bottom: number
  /** interior top (mouth) y — condensation/gas live between mouthY and top */
  mouthY: number
  visual?: VesselVisual
  /** vertical radius of the liquid surface ellipse */
  surfaceRy?: number
  seed?: number
  /** horizontal centre of the mouth for steam (defaults to the middle) */
  mouthX?: number
  mouthW?: number
  /** interior left/right x AT the liquid level (conical vessels); defaults to x0/x1 */
  sx0?: number; sx1?: number
}

/**
 * Everything inside a vessel: gas tint, condensation, liquid with shading + meniscus,
 * precipitate, bubbles, and steam above the mouth. Drawn between back glass and front glass.
 */
export function VesselContents({ id, clipId, x0, x1, top, bottom, mouthY, visual, surfaceRy = 3, seed = 1, mouthX, mouthW, sx0, sx1 }: ContentsProps) {
  const v = visual
  const fill = clamp01(v?.fill)
  const w = x1 - x0
  const cx = (x0 + x1) / 2
  const s0 = sx0 ?? x0, s1 = sx1 ?? x1, sw = s1 - s0
  const slosh = Math.max(-1, Math.min(1, v?.slosh ?? 0))
  const hasLiquid = fill > 0.001 && !!v?.liquidColor
  // liquid body follows the animator's surface function so the tilt matches <LiquidSurface>
  const pts: string[] = []
  for (let i = 0; i <= 8; i++) {
    const x = (sw * i) / 8
    pts.push(`${(s0 + x).toFixed(2)} ${liquidSurfaceY(x, sw, top, slosh).toFixed(2)}`)
  }
  const yl = liquidSurfaceY(0, sw, top, slosh), yr = liquidSurfaceY(sw, sw, top, slosh)
  const liquidPath = `M${x0 - 2} ${yl.toFixed(2)} L${pts.join(' L')} L${x1 + 2} ${yr.toFixed(2)} L${x1 + 2} ${bottom + 4} L${x0 - 2} ${bottom + 4} Z`
  const color = v?.liquidColor || 'transparent'
  const steam = clamp01(v?.steam)
  const mx = mouthX ?? cx
  const mw = mouthW ?? Math.max(30, w)
  const lod = useLod()
  return (
    <>
      <g clipPath={`url(#${clipId})`} pointerEvents="none">
        {v?.gasTint && <rect x={x0 - 2} y={mouthY} width={w + 4} height={Math.max(0, top - mouthY)} fill={v.gasTint} />}
        {/* a dry powder (copper, MnO₂, zinc) lies on the bottom with no liquid column: the layer is a share of the
            whole inner height (Precipitate packs its sediment to 0.32 of the column, hence the division) */}
        {!hasLiquid && v?.precipitate && bottom - mouthY > 4 && (
          <g transform={`translate(${x0} ${mouthY})`}>
            <Precipitate width={w} height={bottom - mouthY} amount={clamp01(v.precipitate.amount / 0.32)}
              cloudiness={0} color={v.precipitate.color} seed={seed} texture={v.precipitate.texture} />
          </g>
        )}
        {hasLiquid && (
          <>
            <path d={liquidPath} fill={color} />
            <path d={liquidPath} fill={`url(#${id}-ls)`} />
            {/* faint top face of the liquid (seen very slightly from above) + animator's meniscus line */}
            <ellipse cx={s0 + sw / 2} cy={(yl + yr) / 2 + surfaceRy * 0.15} rx={sw / 2} ry={surfaceRy * 0.6}
              transform={`rotate(${(Math.atan2(yr - yl, sw) * 180) / Math.PI} ${s0 + sw / 2} ${(yl + yr) / 2})`}
              fill={surfaceTint(color)} opacity={0.55} />
            <g transform={`translate(${s0} 0)`}>
              <LiquidSurface width={sw} y={top} color={color} slosh={v?.slosh ?? 0} />
            </g>
            {lod >= 2 && <LiquidCloseUp id={id} liquidPath={liquidPath} s0={s0} sw={sw} yl={yl} yr={yr} color={color} />}
            <g transform={`translate(${x0} ${top})`}>
              {(v?.precipitate || (v?.cloudiness ?? 0) > 0) && (
                <Precipitate width={w} height={Math.max(1, bottom - top)} amount={clamp01(v?.precipitate?.amount)}
                  cloudiness={clamp01(v?.cloudiness)} color={v?.precipitate?.color ?? color} seed={seed} texture={v?.precipitate?.texture} />
              )}
              {(v?.boiling ?? 0) > 0 && <Bubbles width={w} height={Math.max(1, bottom - top)} intensity={clamp01(v?.boiling)} kind="boil" seed={seed} />}
              {(v?.bubbling ?? 0) > 0 && <Bubbles width={w} height={Math.max(1, bottom - top)} intensity={clamp01(v?.bubbling)} kind="gas" seed={seed + 7} />}
            </g>
          </>
        )}
        {(v?.condensation ?? 0) > 0 && (
          <g transform={`translate(${x0} ${mouthY})`}>
            <Condensation width={w} height={Math.max(1, (hasLiquid ? top : bottom) - mouthY)} amount={clamp01(v?.condensation)} seed={seed} />
          </g>
        )}
      </g>
      {steam > 0 && (
        <g transform={`translate(${mx - mw / 2} ${mouthY - 90})`} pointerEvents="none">
          <Steam width={mw} height={90} intensity={steam} />
        </g>
      )}
    </>
  )
}

/**
 * Close-up detail of a liquid (stage zoom ≥ 2×): concave meniscus creeping up the glass with its dark
 * refraction line and a bright reflection just below, and cylindrical-lens darkening near the walls.
 */
function LiquidCloseUp({ id, liquidPath, s0, sw, yl, yr, color }: {
  id: string; liquidPath: string; s0: number; sw: number; yl: number; yr: number; color: string
}) {
  const s1 = s0 + sw
  const rise = Math.min(3, Math.max(1.4, sw * 0.06))
  const k = Math.min(sw * 0.16, 8)
  const curve = `M${s0} ${(yl - rise).toFixed(2)} Q${(s0 + k * 0.35).toFixed(2)} ${yl.toFixed(2)} ${(s0 + k).toFixed(2)} ${yl.toFixed(2)} L${(s1 - k).toFixed(2)} ${yr.toFixed(2)} Q${(s1 - k * 0.35).toFixed(2)} ${yr.toFixed(2)} ${s1} ${(yr - rise).toFixed(2)}`
  const wedges = `${curve} L${s1} ${yr.toFixed(2)} L${s0} ${yl.toFixed(2)} Z`
  return (
    <g pointerEvents="none">
      <defs>
        <linearGradient id={`${id}-lens`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0b1a26" stopOpacity={0.2} />
          <stop offset="0.14" stopColor="#0b1a26" stopOpacity={0} />
          <stop offset="0.8" stopColor="#ffffff" stopOpacity={0} />
          <stop offset="0.9" stopColor="#ffffff" stopOpacity={0.14} />
          <stop offset="1" stopColor="#0b1a26" stopOpacity={0.18} />
        </linearGradient>
      </defs>
      <path d={liquidPath} fill={`url(#${id}-lens)`} />
      <path d={wedges} fill={color} />
      <path d={curve} fill="none" stroke="#1d3344" strokeOpacity={0.45} strokeWidth={0.45} />
      <path d={curve} transform="translate(0 0.9)" fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={0.35} />
    </g>
  )
}

/** Vertical highlight strips typical for clear cylindrical glass. */
export function Highlights({ id, strips }: { id: string; strips: { x: number; y: number; w: number; h: number; o?: number }[] }) {
  return (
    <g pointerEvents="none">
      {strips.map((s, i) => (
        <rect key={i} x={s.x} y={s.y} width={s.w} height={s.h} rx={s.w / 2} fill={`url(#${id}-hv)`} opacity={s.o ?? 0.9} />
      ))}
    </g>
  )
}

/** Small printed paper label (wrapped on glass) with a slight cylindrical shading. */
export function PaperLabel({ id, x, y, w, h, text, big = 7.5, small = 5.2 }: {
  id: string; x: number; y: number; w: number; h: number; text: string; big?: number; small?: number
}) {
  const parts = text.trim().split(/\s+/)
  const head = parts[0] ?? ''
  const rest: string[] = []
  const maxChars = Math.max(4, Math.floor((w - 3) / (small * 0.56)))
  for (const p of parts.slice(1)) {
    const last = rest[rest.length - 1]
    if (last !== undefined && (last + ' ' + p).length <= maxChars) rest[rest.length - 1] = last + ' ' + p
    else rest.push(p)
  }
  const lines = rest.slice(0, 3)
  const total = big + lines.length * (small + 1.2)
  const y0 = y + (h - total) / 2 + big * 0.85
  return (
    <g pointerEvents="none">
      <defs>
        <Lin id={`${id}-pl`} stops={[[0, '#c9c2b0'], [0.12, '#f3efe4'], [0.4, '#fffdf7'], [0.85, '#eee8da'], [1, '#bdb6a4']]} />
      </defs>
      <rect x={x} y={y} width={w} height={h} rx={1} fill={`url(#${id}-pl)`} />
      <rect x={x} y={y} width={w} height={h} rx={1} fill="none" stroke="rgba(90,80,60,0.35)" strokeWidth={0.6} />
      <text x={x + w / 2} y={y0} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={big} fill="#1f2a33">{head}</text>
      {lines.map((l, i) => (
        <text key={i} x={x + w / 2} y={y0 + (i + 1) * (small + 1.2)} textAnchor="middle" fontFamily={FONT} fontWeight={500} fontSize={small} fill="#33414c">{l}</text>
      ))}
    </g>
  )
}
