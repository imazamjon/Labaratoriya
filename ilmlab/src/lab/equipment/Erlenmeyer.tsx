import type { EquipmentViewProps } from '../../contracts/types'
import { clamp01, FONT, GlassDefs, GLASS_EDGE, GLASS_WALL, Item, PRINT, VesselContents } from './parts'

export const ERLENMEYER_W = 150
export const ERLENMEYER_H = 200
export const ERLENMEYER_INTERIOR =
  'M60 8 L60 50 C60 59 58 63 54 71 L19 177 Q15 190 28 193 L122 193 Q135 190 131 177 L96 71 C92 63 90 59 90 50 L90 8 Z'
const OUTER =
  'M58 7 L58 50 C58 58 56 62 52 70 L17 176 Q12.5 191 26 196 L124 196 Q137.5 191 133 176 L98 70 C94 62 92 58 92 50 L92 7 Z'
const OUTER_OPEN =
  'M58 8 L58 50 C58 58 56 62 52 70 L17 176 Q12.5 191 26 196 L124 196 Q137.5 191 133 176 L98 70 C94 62 92 58 92 50 L92 8'
const CX = 75
const IN_TOP = 8
const IN_BOTTOM = 193
const Y250 = 86

export const ERLENMEYER_ANCHORS = {
  mouth: { x: 75, y: 5 },
  base: { x: 75, y: 196 },
  grip: { x: 75, y: 34 },
}

/** Inner half-width profile (y, half-width) of the flask. */
const PROFILE: [number, number][] = [
  [8, 15], [50, 15], [58, 15.6], [64, 17.4], [71, 21], [177, 56], [187.5, 55.8], [191.4, 51.5], [193, 47],
]
export function erlenmeyerHalfWidth(y: number) {
  if (y <= PROFILE[0][0]) return PROFILE[0][1]
  for (let i = 1; i < PROFILE.length; i++) {
    const [y1, w1] = PROFILE[i]
    const [y0, w0] = PROFILE[i - 1]
    if (y <= y1) return w0 + (w1 - w0) * (y - y0) / (y1 - y0)
  }
  return PROFILE[PROFILE.length - 1][1]
}

// Volume table: cumulative volume (relative units) from the bottom up, step 0.25.
const STEP = 0.25
const TABLE: { y: number; v: number }[] = (() => {
  const out: { y: number; v: number }[] = [{ y: IN_BOTTOM, v: 0 }]
  let v = 0
  for (let y = IN_BOTTOM - STEP; y >= IN_TOP; y -= STEP) {
    const hw = erlenmeyerHalfWidth(y + STEP / 2)
    v += hw * hw * STEP
    out.push({ y, v })
  }
  return out
})()
const V250 = TABLE.find(r => r.y <= Y250)!.v

/** y of the liquid top for a given volume in mL (real conical geometry). */
export function erlenmeyerY(ml: number) {
  const target = (ml / 250) * V250
  for (const r of TABLE) if (r.v >= target) return r.y
  return IN_TOP
}
export const erlenmeyerLevel = (fill: number) => erlenmeyerY(clamp01(fill) * 250)

export function ErlenmeyerView({ id, visual, hover }: EquipmentViewProps) {
  const top = erlenmeyerLevel(visual?.fill ?? 0)
  const hw = erlenmeyerHalfWidth(top)
  const marks: { ml: number; major: boolean }[] = []
  for (let ml = 100; ml <= 250; ml += 25) marks.push({ ml, major: ml % 50 === 0 })
  return (
    <Item id={id} hover={hover}>
      <defs>
        <clipPath id={`${id}-in`}><path d={ERLENMEYER_INTERIOR} /></clipPath>
        <GlassDefs id={id} />
      </defs>
      <path d={ERLENMEYER_INTERIOR} fill={`url(#${id}-gb)`} />
      <VesselContents id={id} clipId={`${id}-in`} x0={18} x1={132} sx0={CX - hw} sx1={CX + hw} top={top} bottom={IN_BOTTOM}
        mouthY={IN_TOP} visual={visual} surfaceRy={Math.max(1.6, hw * 0.075)} seed={9} mouthW={44} />
      <path d={`${OUTER} ${ERLENMEYER_INTERIOR}`} fillRule="evenodd" fill={GLASS_WALL} />
      <path d={OUTER_OPEN} fill="none" stroke={GLASS_EDGE} strokeWidth={1.05} strokeLinejoin="round" />
      <path d="M60 10 L60 50 C60 59 58 63 54 71 L19 177 Q15 190 28 193 L122 193 Q135 190 131 177 L96 71 C92 63 90 59 90 50 L90 10"
        fill="none" stroke="#ffffff" strokeOpacity={0.5} strokeWidth={0.6} />
      {/* thick base rings */}
      <path d="M28 194.5 Q75 199.5 122 194.5" fill="none" stroke="#ffffff" strokeOpacity={0.85} strokeWidth={1.2} strokeLinecap="round" />
      <ellipse cx={75} cy={190.5} rx={38} ry={2.2} fill="none" stroke={GLASS_EDGE} strokeOpacity={0.28} strokeWidth={0.7} />
      {/* graduations */}
      <g pointerEvents="none">
        {marks.map(({ ml, major }) => {
          const y = erlenmeyerY(ml)
          return (
            <g key={ml}>
              <line x1={major ? 62 : 68} x2={80} y1={y} y2={y} stroke={PRINT} strokeWidth={0.9} strokeLinecap="round" />
              {major && <text x={83} y={y + 2.5} fontFamily={FONT} fontSize={7.4} fontWeight={600} fill={PRINT}>{ml}</text>}
            </g>
          )
        })}
        <text x={75} y={184} textAnchor="middle" fontFamily={FONT} fontSize={6.2} fontWeight={600} fill={PRINT}>250 mL</text>
      </g>
      {/* highlights: slanted strips follow the cone */}
      <g pointerEvents="none">
        <path d="M61.5 80 L66.5 80 L35 170 L29 170 Z" fill={`url(#${id}-hv)`} opacity={0.85} />
        <path d="M69 84 L70.6 84 L45 160 L43.4 160 Z" fill={`url(#${id}-hv)`} opacity={0.5} />
        <path d="M90.5 82 L92 82 L122.5 168 L121 168 Z" fill={`url(#${id}-hv)`} opacity={0.65} />
        <rect x={62.5} y={12} width={3.2} height={44} rx={1.6} fill={`url(#${id}-hv)`} opacity={0.9} />
        <rect x={86} y={14} width={1.2} height={40} rx={0.6} fill={`url(#${id}-hv)`} opacity={0.6} />
      </g>
      {/* beaded rim */}
      <rect x={55} y={1.6} width={40} height={7.6} rx={3.8} fill={`url(#${id}-rim)`} stroke={GLASS_EDGE} strokeWidth={0.9} />
      <path d="M58.5 3.8 L91.5 3.8" stroke="#ffffff" strokeOpacity={0.9} strokeWidth={0.9} strokeLinecap="round" />
    </Item>
  )
}
