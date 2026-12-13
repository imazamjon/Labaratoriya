import type { EquipmentViewProps } from '../../contracts/types'
import { clamp01, Item, Lin, Rad, STEEL, STEEL_DARK } from './parts'

export const TRIPOD_W = 180
export const TRIPOD_H = 200

export const TRIPOD_ANCHORS = {
  base: { x: 90, y: 200 },
  top: { x: 90, y: 16 },
}

const EDGE = 'rgba(24,28,32,0.55)'

export function TripodView({ id, hot, hover }: EquipmentViewProps) {
  const h = clamp01(hot)
  // wire-mesh lines on the gauze top face (trapezoid: back y=11 x 22..158, front y=21 x 8..172)
  const mesh: string[] = []
  for (let i = 1; i < 26; i++) {
    const t = i / 26
    mesh.push(`M${22 + 136 * t} 11.2 L${8 + 164 * t} 20.8`)
  }
  for (let j = 1; j < 4; j++) {
    const t = j / 4
    mesh.push(`M${22 - 14 * t} ${11 + 10 * t} L${158 + 14 * t} ${11 + 10 * t}`)
  }
  return (
    <Item id={id} hover={hover}>
      <defs>
        <Lin id={`${id}-leg`} stops={STEEL_DARK} />
        <Lin id={`${id}-ring`} x2={0} y2={1} stops={STEEL} />
        <Lin id={`${id}-cer`} x2={0} y2={1} stops={[[0, '#f4f2ee'], [1, '#cfcac2']]} />
        <Rad id={`${id}-glow`} stops={[[0, '#ffd27a', 1], [0.35, '#ff8a1e', 0.9], [0.75, '#e0420e', 0.45], [1, '#c0300a', 0]]} />
      </defs>
      {/* back leg (further away: thinner, darker) */}
      <path d="M90 22 L90 196" stroke="#4a5157" strokeWidth={4.2} strokeLinecap="round" />
      <path d="M89 24 L89 194" stroke="#9aa3a9" strokeOpacity={0.5} strokeWidth={1} />
      {/* front legs, splayed */}
      {[{ d: 'M30 24 L10 197', hl: 'M28.8 26 L9 194' }, { d: 'M150 24 L170 197', hl: 'M148.8 26 L168.8 194' }].map((l, i) => (
        <g key={i}>
          <path d={l.d} stroke="#2a2f33" strokeWidth={6.4} strokeLinecap="round" />
          <path d={l.d} stroke={`url(#${id}-leg)`} strokeWidth={5} strokeLinecap="round" />
          <path d={l.hl} stroke="#d5dbe0" strokeOpacity={0.6} strokeWidth={1.1} strokeLinecap="round" />
        </g>
      ))}
      {/* rubber feet */}
      <rect x={4.5} y={194} width={11} height={6} rx={2.5} fill="#2b2f33" />
      <rect x={164.5} y={194} width={11} height={6} rx={2.5} fill="#2b2f33" />
      <rect x={86.5} y={193} width={7} height={5} rx={2} fill="#3a3f44" />
      {/* ring */}
      <ellipse cx={90} cy={25} rx={64} ry={6} fill="none" stroke="#2a2f33" strokeWidth={5.4} />
      <ellipse cx={90} cy={25} rx={64} ry={6} fill="none" stroke={`url(#${id}-ring)`} strokeWidth={4} />
      {/* wire gauze: square sheet seen at a low angle */}
      <path d="M22 11 L158 11 L172 21 L8 21 Z" fill="#7c858c" opacity={0.35} />
      <g stroke="#5b646b" strokeWidth={0.5} opacity={0.9}>
        {mesh.map((d, i) => <path key={i} d={d} />)}
      </g>
      {/* ceramic centre */}
      <ellipse cx={90} cy={16} rx={42} ry={3.8} fill={`url(#${id}-cer)`} />
      <ellipse cx={90} cy={16} rx={42} ry={3.8} fill="none" stroke="#a9a29a" strokeWidth={0.6} />
      {h > 0 && <ellipse cx={90} cy={16} rx={36} ry={3.4} fill={`url(#${id}-glow)`} opacity={h} />}
      {/* sheet edges (folded wire border) */}
      <path d="M22 11 L158 11 L172 21 L8 21 Z" fill="none" stroke="#4b545b" strokeWidth={0.9} strokeLinejoin="round" />
      <path d="M8 21 L172 21 L172 22.6 L8 22.6 Z" fill="#59626a" />
      <path d="M9 21.2 L171 21.2" stroke="#c9d0d5" strokeOpacity={0.7} strokeWidth={0.6} />
      {/* ring front arc over the sheet edge */}
      <path d="M26 25 A64 6 0 0 0 154 25" fill="none" stroke="#2a2f33" strokeWidth={5.4} />
      <path d="M26 25 A64 6 0 0 0 154 25" fill="none" stroke={`url(#${id}-ring)`} strokeWidth={4} />
      <path d="M40 28.8 A64 6 0 0 0 140 28.8" fill="none" stroke="#ffffff" strokeOpacity={0.5} strokeWidth={0.8} />
      {/* weld points where legs meet the ring */}
      {[[30, 29], [150, 29]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={2.6} fill="#4a5157" stroke={EDGE} strokeWidth={0.5} />)}
    </Item>
  )
}
