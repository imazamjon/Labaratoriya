import type { EquipmentViewProps } from '../../contracts/types'
import { clamp01, FONT, Item, Lin, VesselContents } from './parts'

export const WASH_BOTTLE_W = 90
export const WASH_BOTTLE_H = 170
export const WASH_BOTTLE_INTERIOR =
  'M33.6 54.5 L56.4 54.5 C62.5 56.5 73.6 60 73.6 72.5 L73.6 159.5 Q73.6 165.6 67.5 165.6 L22.5 165.6 Q16.4 165.6 16.4 159.5 L16.4 72.5 C16.4 60 27.5 56.5 33.6 54.5 Z'
const OUTER = 'M33 52 L57 52 C64 54 76 58 76 72 L76 160 Q76 168 68 168 L22 168 Q14 168 14 160 L14 72 C14 58 26 54 33 52 Z'
const IN_BOTTOM = 165.6
const LEVEL_FULL = 74
const NOZZLE = 'M45 41 L45 22 C45 11 52 7.5 61 8.5 C70 9.5 77.5 13 81.5 18.5 C83.5 21.5 84.2 25 84.2 28.5'

export const WASH_BOTTLE_ANCHORS = {
  base: { x: 45, y: 168 },
  tip: { x: 84, y: 29 },
  grip: { x: 45, y: 112 },
}

export const washBottleLevel = (fill: number) => IN_BOTTOM - clamp01(fill) * (IN_BOTTOM - LEVEL_FULL)

export function WashBottleView({ id, visual, hover }: EquipmentViewProps) {
  const top = washBottleLevel(visual?.fill ?? 0)
  return (
    <Item id={id} hover={hover}>
      <defs>
        <Lin id={`${id}-ls`} stops={[[0, '#0b1a26', 0.2], [0.3, '#ffffff', 0.1], [0.7, '#ffffff', 0], [1, '#0b1a26', 0.22]]} />
        <Lin id={`${id}-pl`} stops={[[0, '#b9c4cb', 0.85], [0.12, '#eef2f4', 0.75], [0.35, '#ffffff', 0.55], [0.7, '#e6ecef', 0.55], [1, '#a9b5bd', 0.85]]} />
        <Lin id={`${id}-cap`} stops={[[0, '#8fa9bf'], [0.25, '#e9f1f7'], [0.6, '#b9cddd'], [1, '#7f98ad']]} />
        <Lin id={`${id}-hv`} x2={0} y2={1} stops={[[0, '#ffffff', 0], [0.1, '#ffffff', 0.8], [0.8, '#ffffff', 0.5], [1, '#ffffff', 0]]} />
        <clipPath id={`${id}-in`}><path d={WASH_BOTTLE_INTERIOR} /></clipPath>
      </defs>
      {/* back wall of translucent LDPE */}
      <path d={WASH_BOTTLE_INTERIOR} fill="rgba(220,228,233,0.5)" />
      <VesselContents id={id} clipId={`${id}-in`} x0={16.4} x1={73.6} top={top} bottom={IN_BOTTOM} mouthY={55}
        visual={visual} surfaceRy={2.6} seed={13} />
      {/* frosted front wall */}
      <path d={OUTER} fill={`url(#${id}-pl)`} opacity={0.75} />
      <path d={OUTER} fill="none" stroke="rgba(110,128,140,0.6)" strokeWidth={0.9} />
      <rect x={21} y={74} width={4.4} height={84} rx={2.2} fill={`url(#${id}-hv)`} />
      <path d="M18 162 Q45 167 72 162" fill="none" stroke="#ffffff" strokeOpacity={0.6} strokeWidth={1} />
      {/* printed label */}
      <rect x={28} y={98} width={34} height={30} rx={3} fill="#2f6fb5" opacity={0.92} />
      <path d="M36 106 C36 103 38 100.5 38.8 99.6 C39.6 100.5 41.6 103 41.6 106 C41.6 107.8 40.4 109 38.8 109 C37.2 109 36 107.8 36 106 Z" fill="#ffffff" opacity={0.9} transform="translate(6.2 0.6)" />
      <text x={45} y={123.5} textAnchor="middle" fontFamily={FONT} fontSize={10} fontWeight={800} fill="#ffffff">H₂O</text>
      {/* nozzle tube */}
      <path d={NOZZLE} fill="none" stroke="rgba(110,128,140,0.75)" strokeWidth={3.6} strokeLinecap="round" />
      <path d={NOZZLE} fill="none" stroke="#e9eff2" strokeWidth={2.2} strokeLinecap="round" />
      <path d={NOZZLE} fill="none" stroke="#ffffff" strokeWidth={0.7} strokeLinecap="round" transform="translate(-0.6 -0.4)" />
      {/* screw cap */}
      <rect x={31} y={39} width={28} height={15} rx={2.2} fill={`url(#${id}-cap)`} stroke="rgba(70,95,115,0.6)" strokeWidth={0.7} />
      {[35, 39, 43, 47, 51, 55].map(x => <line key={x} x1={x} x2={x} y1={41} y2={52} stroke="#5f7a90" strokeOpacity={0.35} strokeWidth={0.8} />)}
      <rect x={40.5} y={35.5} width={9} height={5} rx={1.2} fill={`url(#${id}-cap)`} stroke="rgba(70,95,115,0.6)" strokeWidth={0.6} />
    </Item>
  )
}
