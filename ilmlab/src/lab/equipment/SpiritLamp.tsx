import type { EquipmentViewProps } from '../../contracts/types'
import { Flame } from '../../anim'
import { BRASS, clamp01, GlassDefs, GLASS_EDGE, GLASS_WALL, Item, Lin } from './parts'

export const SPIRIT_LAMP_W = 90
export const SPIRIT_LAMP_H = 110

export const SPIRIT_LAMP_ANCHORS = {
  base: { x: 45, y: 109 },
  flameTip: { x: 45, y: 2 },
  grip: { x: 45, y: 84 },
}

const BODY_OUT = 'M34 58 C34 64 9 66 6.5 84 C5 99 12 108.5 22 108.5 L68 108.5 C78 108.5 85 99 83.5 84 C81 66 56 64 56 58 Z'
const BODY_IN = 'M36 60 C36 66 11.5 68 9 84.5 C7.8 97.5 14 106 23 106 L67 106 C76 106 82.2 97.5 81 84.5 C78.5 68 54 66 54 60 Z'

export function SpiritLampView({ id, on, intensity, hover, visual }: EquipmentViewProps) {
  const level = 106 - clamp01(visual?.fill ?? 0.55) * 40
  const fh = 18 + 12 * clamp01(intensity ?? 1)
  return (
    <Item id={id} hover={hover}>
      <defs>
        <GlassDefs id={id} />
        <clipPath id={`${id}-in`}><path d={BODY_IN} /></clipPath>
        <Lin id={`${id}-br`} stops={BRASS} />
        <Lin id={`${id}-wick`} x2={0} y2={1} stops={[[0, '#3b2f25'], [0.35, '#e9e2d2'], [1, '#f7f3ea']]} />
        <Lin id={`${id}-cap`} stops={[[0, '#8fa3b3', 0.5], [0.2, '#ffffff', 0.45], [0.5, '#dbe6ee', 0.2], [1, '#8fa3b3', 0.55]]} />
      </defs>
      {/* glass body with spirit */}
      <path d={BODY_IN} fill={`url(#${id}-gb)`} />
      <g clipPath={`url(#${id}-in)`}>
        <rect x={0} y={level} width={90} height={110 - level} fill="rgba(170,205,235,0.42)" />
        <rect x={0} y={level} width={90} height={110 - level} fill={`url(#${id}-ls)`} />
        <ellipse cx={45} cy={level} rx={40} ry={2.6} fill="rgba(225,240,250,0.7)" />
        {/* wick inside the spirit */}
        <path d="M44 58 C43 75 41 92 38 104" stroke="#efe9dc" strokeWidth={3} fill="none" opacity={0.85} />
      </g>
      <path d={`${BODY_OUT} ${BODY_IN}`} fillRule="evenodd" fill={GLASS_WALL} />
      <path d={BODY_OUT} fill="none" stroke={GLASS_EDGE} strokeWidth={1} />
      <path d="M16 74 C11 82 11 92 15 99" fill="none" stroke="#ffffff" strokeOpacity={0.85} strokeWidth={2.4} strokeLinecap="round" />
      <path d="M74 76 C78 82 78.5 90 76.5 96" fill="none" stroke="#ffffff" strokeOpacity={0.55} strokeWidth={1.1} strokeLinecap="round" />
      <path d="M20 107 L70 107" stroke="#ffffff" strokeOpacity={0.7} strokeWidth={1} strokeLinecap="round" />
      {/* metal collar + wick holder */}
      <rect x={32.5} y={48} width={25} height={11} rx={2} fill={`url(#${id}-br)`} stroke="rgba(70,50,15,0.6)" strokeWidth={0.7} />
      <rect x={34} y={50} width={22} height={1.2} fill="#fff4cf" opacity={0.6} />
      <rect x={40.5} y={37} width={9} height={12} rx={1} fill={`url(#${id}-br)`} stroke="rgba(70,50,15,0.6)" strokeWidth={0.6} />
      <rect x={42} y={30.5} width={6} height={8} rx={1.8} fill={`url(#${id}-wick)`} />
      {/* ground-glass cap (only when not burning) */}
      {!on && (
        <g>
          <path d="M31 57 L31 34 C31 22 59 22 59 34 L59 57 Z" fill={`url(#${id}-cap)`} stroke={GLASS_EDGE} strokeWidth={0.9} />
          <path d="M35 52 L35 34 C35 28 40 26 44 26" fill="none" stroke="#ffffff" strokeOpacity={0.8} strokeWidth={1.4} strokeLinecap="round" />
          <rect x={29.5} y={53} width={31} height={5} rx={2} fill={`url(#${id}-cap)`} stroke={GLASS_EDGE} strokeWidth={0.8} />
        </g>
      )}
      {on && (
        <g transform={`translate(${45 - 16} ${32 - fh})`} pointerEvents="none">
          <Flame width={32} height={fh} intensity={clamp01(intensity ?? 1)} color="spirit" />
        </g>
      )}
    </Item>
  )
}
