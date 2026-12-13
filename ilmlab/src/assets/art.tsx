/**
 * ZehnUp illustration set (inline SVG, offline). Colours are the Samarkand tile palette —
 * hard-coded here on purpose (ornament SVGs are the only place where raw colours are allowed).
 */
import type { SVGProps } from 'react'
import { GIRIH_RATIO, starPath, starPoints } from './geometry'
import { useSvgId } from './useSvgId'

export const TILE = {
  lapis: '#1d4e89',
  lapisLight: '#2c64a6',
  lapisDeep: '#0e2a4d',
  lapisNight: '#0b2240',
  turquoise: '#2aa9a3',
  turquoiseLight: '#58cfc6',
  turquoiseDeep: '#17807b',
  gold: '#d0a24a',
  goldDeep: '#a87a2a',
  ivory: '#f8f1e2',
  ivoryDeep: '#efe3c9',
  terracotta: '#b5562f',
  glass: '#8fa6bf',
} as const

type SvgProps = Omit<SVGProps<SVGSVGElement>, 'viewBox'>

/* ───────────────────────── Logo emblem ───────────────────────── */
/** 8-point girih star (lapis) with an Erlenmeyer flask (ivory + turquoise liquid). */
export function EmblemMark({ light = false, ...props }: SvgProps & { light?: boolean }) {
  const id = useSvgId('zu-emb')
  const flask = 'M21 11.5H27V19.5L33.6 31.4Q35 34 32 34H16Q13 34 14.4 31.4L21 19.5Z'
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false" {...props}>
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={light ? TILE.lapisLight : TILE.lapisLight} />
          <stop offset="1" stopColor={light ? TILE.lapis : TILE.lapisDeep} />
        </linearGradient>
        <clipPath id={`${id}-c`}><path d={flask} /></clipPath>
      </defs>
      <path d={starPath(24, 24, 23, 23 * GIRIH_RATIO, 8, 0)} fill={`url(#${id}-g)`} stroke={`url(#${id}-g)`} strokeWidth="1.5" strokeLinejoin="round" />
      <path d={starPath(24, 24, 19.2, 19.2 * GIRIH_RATIO, 8, 0)} fill="none" stroke={TILE.gold} strokeWidth="0.9" strokeLinejoin="round" opacity="0.95" />
      <path d={flask} fill={TILE.ivory} />
      <g clipPath={`url(#${id}-c)`}>
        <rect x="10" y="25.5" width="28" height="10" fill={TILE.turquoise} />
        <rect x="10" y="25.5" width="28" height="1.2" fill={TILE.turquoiseLight} />
        <circle cx="21.6" cy="30.2" r="1.1" fill={TILE.ivory} opacity="0.9" />
        <circle cx="25.6" cy="28.6" r="0.8" fill={TILE.ivory} opacity="0.8" />
      </g>
      <rect x="19.6" y="10" width="8.8" height="2.6" rx="1.3" fill={TILE.gold} />
    </svg>
  )
}

/* ───────────────────────── Chemistry subject tile ───────────────────────── */
/** Square majolica tile: ivory ground, lapis 8-point star, glass flask with turquoise liquid. */
export function FlaskTileArt(props: SvgProps) {
  const id = useSvgId('zu-ft')
  const glass = 'M71 44H89V68L113 108Q117 118 106 118H54Q43 118 47 108L71 68Z'
  return (
    <svg viewBox="0 0 160 160" aria-hidden="true" focusable="false" {...props}>
      <defs>
        <linearGradient id={`${id}-star`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={TILE.lapisLight} />
          <stop offset="1" stopColor={TILE.lapisDeep} />
        </linearGradient>
        <linearGradient id={`${id}-liq`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={TILE.turquoiseLight} />
          <stop offset="1" stopColor={TILE.turquoiseDeep} />
        </linearGradient>
        <clipPath id={`${id}-clip`}><path d={glass} /></clipPath>
        <pattern id={`${id}-pat`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M10 0L20 10L10 20L0 10Z" fill="none" stroke={TILE.goldDeep} strokeWidth="0.6" />
        </pattern>
      </defs>
      <rect width="160" height="160" rx="30" fill={TILE.ivory} />
      <rect width="160" height="160" rx="30" fill={`url(#${id}-pat)`} opacity="0.22" />
      {/* corner quarter-rosettes */}
      {[[0, 0], [160, 0], [0, 160], [160, 160]].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="22" fill="none" stroke={TILE.turquoise} strokeWidth="2" opacity="0.55" />
          <circle cx={x} cy={y} r="14" fill={TILE.turquoise} opacity="0.18" />
        </g>
      ))}
      <path d={starPath(80, 80, 68, 68 * GIRIH_RATIO, 8, 0)} fill={`url(#${id}-star)`} stroke={`url(#${id}-star)`} strokeWidth="4" strokeLinejoin="round" />
      <path d={starPath(80, 80, 59, 59 * GIRIH_RATIO, 8, 0)} fill="none" stroke={TILE.gold} strokeWidth="1.6" strokeLinejoin="round" />
      {/* glass flask */}
      <path d={glass} fill="#ffffff" fillOpacity="0.16" />
      <g clipPath={`url(#${id}-clip)`}>
        <rect x="30" y="90" width="100" height="40" fill={`url(#${id}-liq)`} />
        <rect x="30" y="90" width="100" height="2.4" fill={TILE.turquoiseLight} />
        <circle cx="70" cy="106" r="3" fill="#fff" opacity="0.85" />
        <circle cx="86" cy="100" r="2" fill="#fff" opacity="0.8" />
        <circle cx="94" cy="110" r="1.6" fill="#fff" opacity="0.7" />
        <path d="M63 74L49 104" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.35" />
      </g>
      <path d={glass} fill="none" stroke="#eaf1fa" strokeWidth="2.6" strokeLinejoin="round" />
      <rect x="67" y="38.5" width="26" height="7" rx="3.5" fill={TILE.gold} />
      {/* rising bubbles */}
      <circle cx="84" cy="30" r="2.6" fill="none" stroke={TILE.gold} strokeWidth="1.4" />
      <circle cx="77" cy="22" r="1.7" fill={TILE.gold} />
    </svg>
  )
}

/* ───────────────────────── Physics subject tile ───────────────────────── */
/** Same majolica tile as FlaskTileArt (ivory ground, lapis 8-point star), with an atom: nucleus + three orbits. */
export function AtomTileArt(props: SvgProps) {
  const id = useSvgId('zu-at')
  return (
    <svg viewBox="0 0 160 160" aria-hidden="true" focusable="false" {...props}>
      <defs>
        <linearGradient id={`${id}-star`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={TILE.lapisLight} />
          <stop offset="1" stopColor={TILE.lapisDeep} />
        </linearGradient>
        <radialGradient id={`${id}-core`} cx="0.4" cy="0.35" r="0.7">
          <stop offset="0" stopColor={TILE.turquoiseLight} />
          <stop offset="1" stopColor={TILE.turquoiseDeep} />
        </radialGradient>
        <pattern id={`${id}-pat`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M10 0L20 10L10 20L0 10Z" fill="none" stroke={TILE.goldDeep} strokeWidth="0.6" />
        </pattern>
      </defs>
      <rect width="160" height="160" rx="30" fill={TILE.ivory} />
      <rect width="160" height="160" rx="30" fill={`url(#${id}-pat)`} opacity="0.22" />
      {[[0, 0], [160, 0], [0, 160], [160, 160]].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="22" fill="none" stroke={TILE.turquoise} strokeWidth="2" opacity="0.55" />
          <circle cx={x} cy={y} r="14" fill={TILE.turquoise} opacity="0.18" />
        </g>
      ))}
      <path d={starPath(80, 80, 68, 68 * GIRIH_RATIO, 8, 0)} fill={`url(#${id}-star)`} stroke={`url(#${id}-star)`} strokeWidth="4" strokeLinejoin="round" />
      <path d={starPath(80, 80, 59, 59 * GIRIH_RATIO, 8, 0)} fill="none" stroke={TILE.gold} strokeWidth="1.6" strokeLinejoin="round" />
      {[0, 60, 120].map(a => (
        <ellipse key={a} cx="80" cy="80" rx="40" ry="14" fill="none" stroke="#eaf1fa" strokeWidth="2.6" transform={`rotate(${a} 80 80)`} />
      ))}
      <circle cx="80" cy="80" r="11" fill={`url(#${id}-core)`} />
      <circle cx="76.5" cy="76.5" r="3" fill="#fff" opacity="0.7" />
      {/* electrons */}
      <circle cx="40" cy="80" r="4.4" fill={TILE.gold} />
      <circle cx="100" cy="114.6" r="4.4" fill={TILE.gold} />
      <circle cx="100" cy="45.4" r="4.4" fill={TILE.gold} />
    </svg>
  )
}

/* ───────────────────────── Hero: peshtoq portal with a flask ───────────────────────── */
/** Registan-style portal (peshtoq): lapis frame with gold girih, pointed-arch niche, glass flask. */
export function PortalArt(props: SvgProps) {
  const id = useSvgId('zu-portal')
  const arch = 'M84 372V182C84 130 128 104 170 76C212 104 256 130 256 182V372Z'
  const archInner = 'M95 372V185C95 139 134 115 170 91C206 115 245 139 245 185V372'
  const glass = 'M156 180H184V234L226 334Q231 347 218 347H122Q109 347 114 334L156 234Z'
  return (
    <svg viewBox="0 0 340 380" aria-hidden="true" focusable="false" {...props}>
      <defs>
        <pattern id={`${id}-girih`} width="36" height="36" patternUnits="userSpaceOnUse">
          <polygon points={starPoints(18, 18, 12.7, 12.7 * GIRIH_RATIO)} fill="none" stroke={TILE.gold} strokeWidth="0.9" />
          <polygon points={starPoints(0, 0, 12.7, 12.7 * GIRIH_RATIO)} fill="none" stroke={TILE.gold} strokeWidth="0.9" />
          <polygon points={starPoints(36, 0, 12.7, 12.7 * GIRIH_RATIO)} fill="none" stroke={TILE.gold} strokeWidth="0.9" />
          <polygon points={starPoints(0, 36, 12.7, 12.7 * GIRIH_RATIO)} fill="none" stroke={TILE.gold} strokeWidth="0.9" />
          <polygon points={starPoints(36, 36, 12.7, 12.7 * GIRIH_RATIO)} fill="none" stroke={TILE.gold} strokeWidth="0.9" />
          <circle cx="18" cy="18" r="3" fill={TILE.turquoise} />
        </pattern>
        <pattern id={`${id}-band`} width="14" height="14" patternUnits="userSpaceOnUse">
          <path d={starPath(7, 7, 4.6, 4.6 * GIRIH_RATIO)} fill={TILE.turquoise} opacity="0.9" />
        </pattern>
        <pattern id={`${id}-niche`} width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M14 0L28 14L14 28L0 14Z" fill="none" stroke={TILE.lapis} strokeWidth="0.7" />
          <circle cx="14" cy="14" r="1.6" fill={TILE.lapis} />
        </pattern>
        <linearGradient id={`${id}-liq`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={TILE.turquoiseLight} />
          <stop offset="1" stopColor={TILE.turquoiseDeep} />
        </linearGradient>
        <linearGradient id={`${id}-niche-g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbf6ea" />
          <stop offset="1" stopColor={TILE.ivoryDeep} />
        </linearGradient>
        <clipPath id={`${id}-glass`}><path d={glass} /></clipPath>
        <clipPath id={`${id}-arch`}><path d={arch} /></clipPath>
      </defs>

      {/* frame */}
      <rect x="8" y="8" width="324" height="364" rx="12" fill={TILE.lapisDeep} />
      <rect x="8" y="8" width="324" height="364" rx="12" fill={`url(#${id}-band)`} opacity="0.55" />
      <rect x="24" y="24" width="292" height="348" fill={TILE.lapis} />
      <rect x="24" y="24" width="292" height="348" fill={`url(#${id}-girih)`} opacity="0.55" />
      <rect x="24.5" y="24.5" width="291" height="347" fill="none" stroke={TILE.gold} strokeWidth="1.4" />
      <rect x="31" y="31" width="278" height="341" fill="none" stroke={TILE.gold} strokeWidth="0.7" opacity="0.6" />

      {/* niche */}
      <path d={arch} fill={`url(#${id}-niche-g)`} />
      <g clipPath={`url(#${id}-arch)`}>
        <rect x="80" y="70" width="180" height="310" fill={`url(#${id}-niche)`} opacity="0.08" />
        <ellipse cx="170" cy="350" rx="70" ry="9" fill={TILE.lapisDeep} opacity="0.12" />
      </g>
      <path d={arch} fill="none" stroke={TILE.gold} strokeWidth="3" />
      <path d={archInner} fill="none" stroke={TILE.turquoise} strokeWidth="2" opacity="0.85" />

      {/* apex star */}
      <path d={starPath(170, 128, 11, 11 * GIRIH_RATIO)} fill={TILE.gold} />
      <path d={starPath(170, 128, 5, 5 * GIRIH_RATIO, 8, 22.5)} fill={TILE.ivory} />

      {/* shelf */}
      <path d="M100 350H240" stroke={TILE.gold} strokeWidth="1.6" opacity="0.7" />

      {/* glass flask */}
      <path d={glass} fill="#ffffff" fillOpacity="0.72" />
      <g clipPath={`url(#${id}-glass)`}>
        <rect x="100" y="286" width="140" height="70" fill={`url(#${id}-liq)`} />
        <ellipse cx="170" cy="286" rx="40" ry="3.2" fill={TILE.turquoiseLight} />
        <circle cx="158" cy="322" r="3.2" fill="#fff" opacity="0.85" />
        <circle cx="181" cy="309" r="2.3" fill="#fff" opacity="0.8" />
        <circle cx="171" cy="297" r="1.6" fill="#fff" opacity="0.75" />
        <circle cx="194" cy="330" r="1.8" fill="#fff" opacity="0.7" />
        <path d="M150 246L124 320" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity="0.55" />
      </g>
      <path d={glass} fill="none" stroke={TILE.glass} strokeWidth="2.4" strokeLinejoin="round" />
      {[256, 272, 304, 320].map(y => {
        const hw = 14 + ((y - 234) / 100) * 42
        return <path key={y} d={`M${170 + hw - 16} ${y}H${170 + hw - 6}`} stroke={TILE.glass} strokeWidth="1.4" />
      })}
      <rect x="151" y="173" width="38" height="9" rx="4" fill={TILE.gold} />

      {/* molecule H₂O and sparkle */}
      <g opacity="0.95">
        <path d="M222 168L208 180M222 168L236 180" stroke={TILE.lapis} strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="222" cy="168" r="8" fill={TILE.terracotta} />
        <circle cx="207" cy="181" r="5" fill="#fff" stroke={TILE.lapis} strokeWidth="1.6" />
        <circle cx="237" cy="181" r="5" fill="#fff" stroke={TILE.lapis} strokeWidth="1.6" />
      </g>
      <circle cx="176" cy="160" r="3.2" fill="none" stroke={TILE.turquoise} strokeWidth="1.6" />
      <circle cx="164" cy="150" r="2" fill={TILE.turquoise} />
      <path d="M118 206l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill={TILE.gold} />
    </svg>
  )
}
