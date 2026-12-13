import type { EquipmentViewProps } from '../../contracts/types'
import { clamp01, GlassDefs, GLASS_EDGE, Item, Lin, surfaceTint } from './parts'

export const DROPPER_W = 30
export const DROPPER_H = 160
export const DROPPER_INTERIOR = 'M11.6 50 L11.6 127 L14.3 156.5 L15.7 156.5 L18.4 127 L18.4 50 Z'
const OUTER = 'M10 48 L10 127.5 L13.4 158.5 Q15 159.6 16.6 158.5 L20 127.5 L20 48 Z'
const IN_BOTTOM = 156.5
const LEVEL_FULL = 56

export const DROPPER_ANCHORS = {
  tip: { x: 15, y: 159 },
  grip: { x: 15, y: 24 },
}

export const dropperLevel = (fill: number) => IN_BOTTOM - clamp01(fill) * (IN_BOTTOM - LEVEL_FULL)

export function DropperView({ id, visual, hover }: EquipmentViewProps) {
  const fill = clamp01(visual?.fill)
  const top = dropperLevel(fill)
  const color = visual?.liquidColor || ''
  return (
    <Item id={id} hover={hover}>
      <defs>
        <GlassDefs id={id} />
        <clipPath id={`${id}-in`}><path d={DROPPER_INTERIOR} /></clipPath>
        <Lin id={`${id}-bulb`} stops={[[0, '#4a130c'], [0.22, '#b4402c'], [0.45, '#8e2c1d'], [0.8, '#6a1f14'], [1, '#3d0f09']]} />
      </defs>
      {/* glass tube */}
      <path d={DROPPER_INTERIOR} fill={`url(#${id}-gb)`} />
      {fill > 0.001 && color && (
        <g clipPath={`url(#${id}-in)`}>
          <rect x={0} y={top} width={30} height={160 - top} fill={color} />
          <rect x={10} y={top} width={10} height={160 - top} fill={`url(#${id}-ls)`} />
          <ellipse cx={15} cy={top} rx={3.6} ry={1.1} fill={surfaceTint(color)} />
        </g>
      )}
      <path d={OUTER} fill="rgba(118,146,168,0.18)" stroke={GLASS_EDGE} strokeWidth={0.9} strokeLinejoin="round" />
      <rect x={12.4} y={54} width={1.8} height={70} rx={0.9} fill={`url(#${id}-hv)`} />
      <path d="M13.2 130 L14.6 152" stroke="#ffffff" strokeOpacity={0.7} strokeWidth={0.8} strokeLinecap="round" />
      {/* rubber bulb with flange */}
      <path d="M7 50 L7 46 Q7 43 9.5 42.5 L9.5 18 C9.5 4 20.5 4 20.5 18 L20.5 42.5 Q23 43 23 46 L23 50 Z" fill={`url(#${id}-bulb)`} />
      <rect x={5.5} y={44.5} width={19} height={6} rx={2.4} fill={`url(#${id}-bulb)`} stroke="rgba(40,8,4,0.5)" strokeWidth={0.6} />
      <path d="M12.3 38 L12.3 17 C12.3 12 13.5 10 15 9.2" fill="none" stroke="#ffffff" strokeOpacity={0.38} strokeWidth={1.4} strokeLinecap="round" />
      <path d="M9.5 18 C9.5 4 20.5 4 20.5 18 L20.5 42.5" fill="none" stroke="rgba(40,8,4,0.45)" strokeWidth={0.7} />
    </Item>
  )
}
