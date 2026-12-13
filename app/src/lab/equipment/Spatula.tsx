import type { EquipmentViewProps } from '../../contracts/types'
import { CHROME, Item, Lin } from './parts'

export const SPATULA_W = 20
export const SPATULA_H = 180

export const SPATULA_ANCHORS = {
  tip: { x: 10, y: 172 },
  grip: { x: 10, y: 90 },
}

export function SpatulaView({ id, hover }: EquipmentViewProps) {
  return (
    <Item id={id} hover={hover}>
      <defs>
        <Lin id={`${id}-s`} stops={CHROME} />
        <Lin id={`${id}-bowl`} x1={0} y1={0} x2={1} y2={1} stops={[[0, '#ffffff'], [0.35, '#b8c0c6'], [0.7, '#6d767d'], [1, '#c8cfd4']]} />
      </defs>
      {/* flat blade (top end) */}
      <path d="M6 4 Q10 1 14 4 L14.5 34 Q14.5 40 11.5 44 L8.5 44 Q5.5 40 5.5 34 Z" fill={`url(#${id}-s)`} stroke="rgba(40,46,52,0.55)" strokeWidth={0.6} />
      <path d="M7.4 6 L7.6 36" stroke="#ffffff" strokeOpacity={0.6} strokeWidth={0.8} />
      {/* shaft */}
      <rect x={8.6} y={42} width={2.8} height={110} rx={1.2} fill={`url(#${id}-s)`} stroke="rgba(40,46,52,0.5)" strokeWidth={0.5} />
      {/* spoon (bottom end) */}
      <path d="M8.6 150 Q4 153 4 163 Q4 177 10 177 Q16 177 16 163 Q16 153 11.4 150 Z" fill={`url(#${id}-s)`} stroke="rgba(40,46,52,0.6)" strokeWidth={0.6} />
      <ellipse cx={10} cy={165} rx={4.2} ry={9} fill={`url(#${id}-bowl)`} opacity={0.8} />
      <path d="M7 158 Q6.5 166 8.5 172" fill="none" stroke="#ffffff" strokeOpacity={0.75} strokeWidth={0.9} strokeLinecap="round" />
    </Item>
  )
}
