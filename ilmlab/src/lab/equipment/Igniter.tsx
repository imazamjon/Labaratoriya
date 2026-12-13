import type { EquipmentViewProps } from '../../contracts/types'
import { Flame } from '../../anim'
import { CHROME, clamp01, Item, Lin } from './parts'

export const IGNITER_W = 40
export const IGNITER_H = 190
const TIP_Y = 30

export const IGNITER_ANCHORS = {
  tip: { x: 20, y: TIP_Y },
  grip: { x: 20, y: 152 },
}

export function IgniterView({ id, on, intensity, hover }: EquipmentViewProps) {
  return (
    <Item id={id} hover={hover}>
      <defs>
        <Lin id={`${id}-noz`} stops={CHROME} />
        <Lin id={`${id}-body`} stops={[[0, '#16191c'], [0.22, '#4a5157'], [0.5, '#2a2f34'], [1, '#111315']]} />
        <Lin id={`${id}-trig`} stops={[[0, '#8f1f12'], [0.35, '#e0503a'], [1, '#8a1d10']]} />
      </defs>
      {/* long nozzle */}
      <rect x={17} y={TIP_Y} width={6} height={92} rx={1.5} fill={`url(#${id}-noz)`} stroke="rgba(30,34,38,0.55)" strokeWidth={0.6} />
      <rect x={16} y={TIP_Y - 1} width={8} height={5} rx={1.5} fill="#3a4046" />
      {[46, 70, 94].map(y => <rect key={y} x={16.6} y={y} width={6.8} height={1.4} fill="#7b848b" opacity={0.6} />)}
      {/* collar */}
      <path d="M13 122 L27 122 L30 132 L10 132 Z" fill={`url(#${id}-body)`} />
      {/* body / grip */}
      <path d="M10 131 L30 131 Q33 131 33 135 L33 180 Q33 188 25 188 L15 188 Q7 188 7 180 L7 135 Q7 131 10 131 Z" fill={`url(#${id}-body)`} stroke="rgba(0,0,0,0.5)" strokeWidth={0.6} />
      {[150, 156, 162, 168, 174].map(y => <line key={y} x1={10} x2={30} y1={y} y2={y} stroke="#ffffff" strokeOpacity={0.08} strokeWidth={1.2} />)}
      <rect x={9.4} y={134} width={1.6} height={48} rx={0.8} fill="#ffffff" opacity={0.18} />
      {/* trigger + safety slider */}
      <path d="M33 140 L37.5 141.5 Q39 142.5 38.6 145 L37.2 156 Q36.6 158 34.6 157.5 L33 157 Z" fill={`url(#${id}-trig)`} />
      <rect x={16} y={134.5} width={8} height={5} rx={1.6} fill="#c9472f" />
      {on && (
        <g transform={`translate(10 ${TIP_Y - 28})`} pointerEvents="none">
          <Flame width={20} height={30} intensity={clamp01(intensity ?? 0.6)} airHole={0.6} color="gas" />
        </g>
      )}
    </Item>
  )
}
