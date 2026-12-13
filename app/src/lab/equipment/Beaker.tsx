import type { EquipmentViewProps } from '../../contracts/types'
import { clamp01, FONT, GlassDefs, GLASS_EDGE, GLASS_WALL, Highlights, Item, PRINT, VesselContents } from './parts'

export const BEAKER_W = 120
export const BEAKER_H = 150
export const BEAKER_INTERIOR = 'M14.2 8 L14.2 140 Q14.2 145 19.2 145 L100.8 145 Q105.8 145 105.8 140 L105.8 8 Z'
const OUTER = 'M12 7 L12 142 Q12 149 19 149 L101 149 Q108 149 108 142 L108 7 Z'
const OUTER_OPEN = 'M12 8 L12 142 Q12 149 19 149 L101 149 Q108 149 108 142 L108 8'
const IN_BOTTOM = 145
const Y250 = 30

export const BEAKER_ANCHORS = {
  mouth: { x: 60, y: 6 },
  base: { x: 60, y: 149 },
  grip: { x: 60, y: 78 },
}

/** y of the liquid top for a volume in mL (linear: straight walls). */
export const beakerY = (ml: number) => IN_BOTTOM - (ml / 250) * (IN_BOTTOM - Y250)
export const beakerLevel = (fill: number) => beakerY(clamp01(fill) * 250)

export function BeakerView({ id, visual, hover }: EquipmentViewProps) {
  const top = beakerLevel(visual?.fill ?? 0)
  const marks: { ml: number; major: boolean }[] = []
  for (let ml = 25; ml <= 250; ml += 25) marks.push({ ml, major: ml % 50 === 0 })
  return (
    <Item id={id} hover={hover}>
      <defs>
        <clipPath id={`${id}-in`}><path d={BEAKER_INTERIOR} /></clipPath>
        <GlassDefs id={id} />
      </defs>
      <path d={BEAKER_INTERIOR} fill={`url(#${id}-gb)`} />
      <VesselContents id={id} clipId={`${id}-in`} x0={14.2} x1={105.8} top={top} bottom={IN_BOTTOM} mouthY={8}
        visual={visual} surfaceRy={3.4} seed={5} />
      {/* wall + thick base */}
      <path d={`${OUTER} ${BEAKER_INTERIOR}`} fillRule="evenodd" fill={GLASS_WALL} />
      <path d={OUTER_OPEN} fill="none" stroke={GLASS_EDGE} strokeWidth={1.05} />
      <path d="M14.2 10 L14.2 140 Q14.2 145 19.2 145 L100.8 145 Q105.8 145 105.8 140 L105.8 10" fill="none" stroke="#ffffff" strokeOpacity={0.5} strokeWidth={0.6} />
      <path d="M18 147 Q60 150.5 102 147" fill="none" stroke="#ffffff" strokeOpacity={0.8} strokeWidth={1.1} strokeLinecap="round" />
      {/* graduations (printed, grey enamel) */}
      <g pointerEvents="none">
        {marks.map(({ ml, major }) => {
          const y = beakerY(ml)
          return (
            <g key={ml}>
              <line x1={21} x2={major ? 35 : 29} y1={y} y2={y} stroke={PRINT} strokeWidth={0.9} strokeLinecap="round" />
              {major && <text x={38} y={y + 2.4} fontFamily={FONT} fontSize={7} fontWeight={600} fill={PRINT}>{ml}</text>}
            </g>
          )
        })}
        <text x={86} y={136} textAnchor="middle" fontFamily={FONT} fontSize={6.2} fontWeight={600} fill={PRINT}>250 mL</text>
        <path d="M78 139 L94 139" stroke={PRINT} strokeWidth={0.6} />
      </g>
      <Highlights id={id} strips={[
        { x: 20, y: 14, w: 5, h: 124, o: 0.85 },
        { x: 28, y: 18, w: 1.6, h: 112, o: 0.55 },
        { x: 99, y: 16, w: 2, h: 120, o: 0.7 },
      ]} />
      {/* rim with pouring spout on the left */}
      <path d="M13 9.5 Q8.5 9 4.2 4.2 Q3.4 2.6 5.2 2.4 Q9.5 3.6 14 4.6 Z" fill={`url(#${id}-rim)`} stroke={GLASS_EDGE} strokeWidth={0.85} strokeLinejoin="round" />
      <rect x={10} y={4} width={100.5} height={5.4} rx={2.7} fill={`url(#${id}-rim)`} stroke={GLASS_EDGE} strokeWidth={0.9} />
      <path d="M13 5.6 L108 5.6" stroke="#ffffff" strokeOpacity={0.9} strokeWidth={0.9} strokeLinecap="round" />
    </Item>
  )
}
