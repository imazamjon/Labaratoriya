import type { EquipmentViewProps } from '../../contracts/types'
import { Flame } from '../../anim'
import { CHROME, clamp01, Item, Lin, STEEL_DARK } from './parts'

// Kichik ko‘z gorelka (micro burner): slim barrel, no air collar, small side gas valve, narrow hot flame.
export const MICRO_BURNER_W = 80
export const MICRO_BURNER_H = 130
const CX = 40
const BARREL_TOP = 58

export const MICRO_BURNER_ANCHORS = {
  base: { x: CX, y: 127 },
  flameTip: { x: CX, y: 6 },
  grip: { x: CX, y: 96 },
}

const EDGE = 'rgba(20,24,28,0.6)'

export function MicroBurnerView({ id, on, intensity, hover }: EquipmentViewProps) {
  // flame size follows the level (0–100 %); a small pilot is drawn at 0 % so a lit burner is still visible
  const inten = on ? Math.max(0.12, clamp01(intensity ?? 1)) : 0
  const fh = 12 + 40 * inten
  return (
    <Item id={id} hover={hover}>
      <defs>
        <Lin id={`${id}-chr`} stops={CHROME} />
        <Lin id={`${id}-dk`} stops={STEEL_DARK} />
        <Lin id={`${id}-base`} x2={0} y2={1} stops={[[0, '#5d646b'], [0.4, '#3f454b'], [1, '#24282c']]} />
        <Lin id={`${id}-hose`} x1={0} y1={0} x2={1} y2={0} stops={[[0, '#ffffff', 0], [0.5, '#ffffff', 1], [1, '#ffffff', 1]]} />
        <mask id={`${id}-hm`} maskUnits="userSpaceOnUse" x={0} y={100} width={40} height={40}>
          <rect x={0} y={100} width={40} height={40} fill={`url(#${id}-hose)`} />
        </mask>
      </defs>
      {/* rubber hose from the side valve towards the gas tap */}
      <g mask={`url(#${id}-hm)`} fill="none" strokeLinecap="round">
        <path d="M30 118 C20 118 14 120 8 124 C4 126.5 2 127.5 0 127.5" stroke="#4e1810" strokeWidth={7} />
        <path d="M30 118 C20 118 14 120 8 124 C4 126.5 2 127.5 0 127.5" stroke="#9c3a28" strokeWidth={5} />
      </g>
      {/* base: flange + dome */}
      <path d="M22 127 L58 127 Q60 127 59 125 L57 121 L23 121 L21 125 Q20 127 22 127 Z" fill={`url(#${id}-base)`} stroke={EDGE} strokeWidth={0.6} />
      <path d="M26 121 C29 115 34 113 40 112.5 C46 113 51 115 54 121 Z" fill={`url(#${id}-dk)`} stroke={EDGE} strokeWidth={0.6} />
      {/* side gas valve: small knob on a short stem */}
      <rect x={52} y={116} width={7} height={3} fill={`url(#${id}-chr)`} />
      <rect x={58} y={110} width={6} height={11} rx={2} fill={`url(#${id}-dk)`} stroke={EDGE} strokeWidth={0.5} />
      <line x1={58} x2={64} y1={113} y2={113} stroke="#0d0f11" strokeOpacity={0.45} strokeWidth={0.5} />
      <line x1={58} x2={64} y1={116.5} y2={116.5} stroke="#0d0f11" strokeOpacity={0.45} strokeWidth={0.5} />
      {/* slim barrel */}
      <rect x={CX - 4.5} y={BARREL_TOP + 2} width={9} height={60} fill={`url(#${id}-chr)`} />
      <rect x={CX - 4.5} y={BARREL_TOP + 2} width={9} height={60} fill="none" stroke={EDGE} strokeWidth={0.5} />
      <rect x={CX - 5.5} y={BARREL_TOP - 0.5} width={11} height={3.6} rx={1.2} fill={`url(#${id}-chr)`} stroke={EDGE} strokeWidth={0.5} />
      <ellipse cx={CX} cy={BARREL_TOP} rx={3.6} ry={1} fill="#1a1d20" />
      <rect x={CX - 4.5} y={BARREL_TOP + 8} width={9} height={1} fill="#ffffff" opacity={0.35} />
      {on && (
        <g transform={`translate(${CX - 12} ${BARREL_TOP - fh})`} pointerEvents="none">
          <Flame width={24} height={fh} intensity={inten} airHole={1} color="gas" />
        </g>
      )}
    </Item>
  )
}
