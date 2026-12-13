import type { EquipmentViewProps } from '../../contracts/types'
import { FONT, GLASS_EDGE, Item, Lin } from './parts'

export const THERMOMETER_W = 24
export const THERMOMETER_H = 300
export const THERMOMETER_MIN = -10
export const THERMOMETER_MAX = 110
const Y_MIN = 258 // −10 °C
const Y_MAX = 26 // 110 °C

export const THERMOMETER_ANCHORS = {
  tip: { x: 12, y: 289 },
  grip: { x: 12, y: 40 },
}

/** y of the column top for a temperature (clamped to the scale). */
export function thermometerY(c: number) {
  const t = Math.max(THERMOMETER_MIN - 4, Math.min(THERMOMETER_MAX + 3, c))
  return Y_MIN - ((t - THERMOMETER_MIN) / (THERMOMETER_MAX - THERMOMETER_MIN)) * (Y_MIN - Y_MAX)
}

const OUTER = 'M3.5 12 Q3.5 4 12 4 Q20.5 4 20.5 12 L20.5 268 Q20.5 274 16.5 277 L16.5 290 Q16.5 296.5 12 296.5 Q7.5 296.5 7.5 290 L7.5 277 Q3.5 274 3.5 268 Z'
const RED = '#d4291f'

export function ThermometerView({ id, reading, hover }: EquipmentViewProps) {
  const yTop = thermometerY(reading ?? 22)
  const ticks: { y: number; len: number; n?: number }[] = []
  for (let c = THERMOMETER_MIN; c <= THERMOMETER_MAX; c += 2) {
    const y = thermometerY(c)
    if (c % 10 === 0) ticks.push({ y, len: 4.4, n: c })
    else ticks.push({ y, len: 2.2 })
  }
  for (let c = THERMOMETER_MIN + 5; c < THERMOMETER_MAX; c += 10) ticks.push({ y: thermometerY(c), len: 3.3 })
  return (
    <Item id={id} hover={hover}>
      <defs>
        <Lin id={`${id}-rod`} stops={[[0, '#9fb2c0', 0.55], [0.12, '#ffffff', 0.7], [0.3, '#e6eef3', 0.35], [0.8, '#d5e1e9', 0.3], [1, '#8fa4b4', 0.6]]} />
        <Lin id={`${id}-bulb`} stops={[[0, '#8e140f'], [0.3, '#f0574a'], [0.6, RED], [1, '#7c120d']]} />
        <Lin id={`${id}-hv`} x2={0} y2={1} stops={[[0, '#ffffff', 0], [0.05, '#ffffff', 0.95], [0.9, '#ffffff', 0.7], [1, '#ffffff', 0]]} />
      </defs>
      <path d={OUTER} fill={`url(#${id}-rod)`} />
      {/* white enamel scale strip behind the capillary */}
      <rect x={5} y={12} width={14} height={256} rx={1.5} fill="#fbfaf5" opacity={0.95} />
      {/* capillary + column */}
      <rect x={6.1} y={14} width={1.4} height={262} fill="#c9d3da" opacity={0.6} />
      <rect x={6} y={yTop} width={1.6} height={280 - yTop} fill={RED} />
      <path d="M6.8 276 L6.8 280 L12 282" fill="none" stroke={RED} strokeWidth={1.6} />
      <rect x={8.6} y={278} width={6.8} height={17} rx={3.4} fill={`url(#${id}-bulb)`} />
      {/* scale */}
      <g pointerEvents="none">
        {ticks.map((t, i) => (
          <g key={i}>
            <line x1={8.2} x2={8.2 + t.len} y1={t.y} y2={t.y} stroke="#29333b" strokeWidth={t.n !== undefined ? 0.55 : 0.4} />
            {t.n !== undefined && (
              <text x={13.2} y={t.y + 1.6} fontFamily={FONT} fontSize={4.4} fontWeight={600} fill="#1f2930">
                {t.n < 0 ? `−${-t.n}` : t.n}
              </text>
            )}
          </g>
        ))}
        <text x={12} y={271} textAnchor="middle" fontFamily={FONT} fontSize={4.6} fontWeight={700} fill="#1f2930">°C</text>
      </g>
      {/* glass front: highlight + edges */}
      <rect x={4.6} y={10} width={1.3} height={262} rx={0.65} fill={`url(#${id}-hv)`} />
      <rect x={18.2} y={14} width={0.9} height={250} rx={0.45} fill={`url(#${id}-hv)`} opacity={0.7} />
      <path d={OUTER} fill="none" stroke={GLASS_EDGE} strokeWidth={0.9} />
      <path d="M10 281 L10 292" stroke="#ffffff" strokeOpacity={0.7} strokeWidth={0.9} strokeLinecap="round" />
    </Item>
  )
}
