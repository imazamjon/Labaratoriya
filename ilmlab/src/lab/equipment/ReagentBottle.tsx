import type { EquipmentViewProps } from '../../contracts/types'
import { clamp01, GlassDefs, Highlights, Item, Lin, PaperLabel, VesselContents } from './parts'

export const REAGENT_BOTTLE_W = 80
export const REAGENT_BOTTLE_H = 150
export const REAGENT_BOTTLE_INTERIOR =
  'M30.5 38 L30.5 47 C30.5 55.5 12.2 57.5 12.2 67 L12.2 140.5 Q12.2 145.5 17.2 145.5 L62.8 145.5 Q67.8 145.5 67.8 140.5 L67.8 67 C67.8 57.5 49.5 55.5 49.5 47 L49.5 38 Z'
const OUTER =
  'M28.5 37 L28.5 47 C28.5 54 10 56 10 66.5 L10 141 Q10 148 17 148 L63 148 Q70 148 70 141 L70 66.5 C70 56 51.5 54 51.5 47 L51.5 37 Z'
const IN_BOTTOM = 145.5
const LEVEL_FULL = 64

export const REAGENT_BOTTLE_ANCHORS = {
  mouth: { x: 40, y: 24 },
  base: { x: 40, y: 148 },
  grip: { x: 40, y: 100 },
}

export const reagentBottleLevel = (fill: number) => IN_BOTTOM - clamp01(fill) * (IN_BOTTOM - LEVEL_FULL)

const AMBER_EDGE = 'rgba(70,34,6,0.75)'

export function ReagentBottleView({ id, visual, hover, label }: EquipmentViewProps) {
  const top = reagentBottleLevel(visual?.fill ?? 0)
  const text = label ?? visual?.label
  return (
    <Item id={id} hover={hover}>
      <defs>
        <GlassDefs id={id} />
        <clipPath id={`${id}-in`}><path d={REAGENT_BOTTLE_INTERIOR} /></clipPath>
        <Lin id={`${id}-amb`} stops={[[0, '#4a1f02', 0.88], [0.15, '#9c4a08', 0.62], [0.42, '#c2680f', 0.5], [0.8, '#8a3f06', 0.66], [1, '#3e1902', 0.9]]} />
        <Lin id={`${id}-rub`} stops={[[0, '#141416'], [0.3, '#4a4a50'], [0.55, '#26262a'], [1, '#0c0c0e']]} />
        <Lin id={`${id}-capg`} stops={[[0, '#121314'], [0.25, '#3f4246'], [0.5, '#1d1f21'], [1, '#0a0b0c']]} />
      </defs>
      {/* back of amber glass */}
      <path d={REAGENT_BOTTLE_INTERIOR} fill="rgba(120,58,8,0.28)" />
      <VesselContents id={id} clipId={`${id}-in`} x0={12.2} x1={67.8} top={top} bottom={IN_BOTTOM} mouthY={38}
        visual={visual} surfaceRy={2.4} seed={11} />
      {/* amber glass front */}
      <path d={OUTER} fill={`url(#${id}-amb)`} />
      <path d={`${OUTER} ${REAGENT_BOTTLE_INTERIOR}`} fillRule="evenodd" fill="rgba(90,42,6,0.35)" />
      <path d={OUTER} fill="none" stroke={AMBER_EDGE} strokeWidth={1} />
      <Highlights id={id} strips={[
        { x: 15.5, y: 70, w: 4, h: 70, o: 0.75 },
        { x: 63, y: 72, w: 1.6, h: 64, o: 0.55 },
      ]} />
      <path d="M31 50 C28 56 18 58 16 66" fill="none" stroke="#ffffff" strokeOpacity={0.6} strokeWidth={1.5} strokeLinecap="round" />
      {/* label */}
      <PaperLabel id={id} x={14.5} y={80} w={51} h={44} text={text ?? ''} big={10.5} small={6.6} />
      {/* screw cap with ribs */}
      <rect x={25.5} y={23.5} width={29} height={15} rx={2} fill={`url(#${id}-capg)`} />
      {[29, 33, 37, 41, 45, 49].map(x => <line key={x} x1={x + 0.5} x2={x + 0.5} y1={25} y2={37} stroke="#ffffff" strokeOpacity={0.12} strokeWidth={1} />)}
      <rect x={25.5} y={23.5} width={29} height={2} rx={1} fill="#ffffff" opacity={0.18} />
      {/* rubber bulb */}
      <path d="M31.5 24 L31.5 13 C31.5 2.5 48.5 2.5 48.5 13 L48.5 24 Z" fill={`url(#${id}-rub)`} />
      <path d="M35 21 L35 13 C35 8.5 37 6.5 39.5 6" fill="none" stroke="#ffffff" strokeOpacity={0.35} strokeWidth={1.3} strokeLinecap="round" />
      <rect x={30} y={20.5} width={20} height={4} rx={1.5} fill="#1e1f22" />
    </Item>
  )
}
