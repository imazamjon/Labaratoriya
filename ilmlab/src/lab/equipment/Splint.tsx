import type { EquipmentViewProps } from '../../contracts/types'
import { Flame } from '../../anim'
import { clamp01, Item, Lin } from './parts'

export const SPLINT_W = 14
export const SPLINT_H = 200
const TIP_Y = 40

export const SPLINT_ANCHORS = {
  tip: { x: 7, y: TIP_Y },
  grip: { x: 7, y: 168 },
}

export function SplintView({ id, on, intensity, hover }: EquipmentViewProps) {
  const fh = 26 + 14 * clamp01(intensity ?? 1)
  return (
    <Item id={id} hover={hover}>
      <defs>
        <Lin id={`${id}-wood`} stops={[[0, '#b98a52'], [0.3, '#ecd0a0'], [0.65, '#dcb57c'], [1, '#a77940']]} />
        <Lin id={`${id}-char`} x2={0} y2={1} stops={[[0, '#1b1410'], [0.55, '#3a2416'], [1, '#3a2416', 0]]} />
      </defs>
      <rect x={4} y={TIP_Y} width={6} height={158} rx={1.2} fill={`url(#${id}-wood)`} stroke="rgba(110,70,30,0.5)" strokeWidth={0.6} />
      <path d="M6 52 C6.4 90 5.6 130 6.2 192" stroke="rgba(120,78,35,0.28)" strokeWidth={0.5} fill="none" />
      <path d="M8.3 46 C8 80 8.6 140 8.1 194" stroke="rgba(120,78,35,0.22)" strokeWidth={0.5} fill="none" />
      {on && (
        <>
          <rect x={4} y={TIP_Y} width={6} height={12} rx={1.2} fill={`url(#${id}-char)`} />
          <rect x={4.6} y={TIP_Y} width={4.8} height={2.4} rx={1} fill="#ff7a1c" opacity={0.95} />
          <g transform={`translate(0 ${TIP_Y + 3 - fh})`} pointerEvents="none">
            <Flame width={14} height={fh} intensity={clamp01(intensity ?? 1)} color="splint" />
          </g>
        </>
      )}
    </Item>
  )
}
