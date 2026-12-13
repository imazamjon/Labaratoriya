import type { EquipmentViewProps } from '../../contracts/types'
import { FONT, Item, Lin } from './parts'

export const MAGNIFIER_W = 220
export const MAGNIFIER_H = 220
/** Lens circle in local units — the engine draws the magnified content inside it (clip with this). */
export const MAGNIFIER_LENS = { cx: 110, cy: 100, r: 86 }
export const MAGNIFIER_LENS_PATH = 'M24 100 A86 86 0 1 0 196 100 A86 86 0 1 0 24 100 Z'
export const MAGNIFIER_ANCHORS = {}

const { cx, cy, r } = MAGNIFIER_LENS

/**
 * Frame + glass shine only. Draw it AFTER the magnified content: the glass is nearly transparent,
 * so the content shows through while the frame/shine sit on top.
 */
export function MagnifierView({ id, hover, label }: EquipmentViewProps) {
  const ro = r + 10
  const caption = label ?? '×1.6'
  const capW = Math.min(214, Math.max(70, caption.length * 6.4 + 22))
  return (
    <Item id={id} hover={hover}>
      <defs>
        <Lin id={`${id}-fr`} x1={0} y1={0} x2={1} y2={1} stops={[[0, '#6d7a85'], [0.3, '#36414a'], [0.65, '#20282f'], [1, '#4a5660']]} />
        <Lin id={`${id}-bev`} x1={0} y1={0} x2={1} y2={1} stops={[[0, '#ffffff', 0.85], [0.5, '#ffffff', 0.05], [1, '#ffffff', 0.4]]} />
        <Lin id={`${id}-sh`} x1={0} y1={0} x2={1} y2={1} stops={[[0, '#ffffff', 0.55], [0.35, '#ffffff', 0.08], [1, '#ffffff', 0]]} />
      </defs>
      {/* glass tint (very faint, so content stays readable) */}
      <circle cx={cx} cy={cy} r={r} fill="#e8f3fa" fillOpacity={0.06} />
      {/* shine */}
      <path d={`M${cx - r * 0.8} ${cy - r * 0.15} A${r * 0.82} ${r * 0.82} 0 0 1 ${cx + r * 0.2} ${cy - r * 0.8}`} fill="none" stroke="#ffffff" strokeOpacity={0.65} strokeWidth={5} strokeLinecap="round" />
      <path d={`M${cx - r * 0.66} ${cy - r * 0.02} A${r * 0.68} ${r * 0.68} 0 0 1 ${cx - r * 0.3} ${cy - r * 0.55}`} fill="none" stroke="#ffffff" strokeOpacity={0.35} strokeWidth={2} strokeLinecap="round" />
      <ellipse cx={cx - r * 0.45} cy={cy - r * 0.55} rx={r * 0.32} ry={r * 0.14} transform={`rotate(-38 ${cx - r * 0.45} ${cy - r * 0.55})`} fill={`url(#${id}-sh)`} />
      <path d={`M${cx + r * 0.55} ${cy + r * 0.62} A${r * 0.85} ${r * 0.85} 0 0 0 ${cx + r * 0.82} ${cy + r * 0.2}`} fill="none" stroke="#ffffff" strokeOpacity={0.3} strokeWidth={2.5} strokeLinecap="round" />
      {/* frame ring with bevels */}
      <path d={`M${cx - ro} ${cy} A${ro} ${ro} 0 1 0 ${cx + ro} ${cy} A${ro} ${ro} 0 1 0 ${cx - ro} ${cy} Z M${cx - r} ${cy} A${r} ${r} 0 1 1 ${cx + r} ${cy} A${r} ${r} 0 1 1 ${cx - r} ${cy} Z`}
        fillRule="evenodd" fill={`url(#${id}-fr)`} />
      <circle cx={cx} cy={cy} r={ro - 0.8} fill="none" stroke={`url(#${id}-bev)`} strokeWidth={1.4} />
      <circle cx={cx} cy={cy} r={r + 0.8} fill="none" stroke="#0e1317" strokeOpacity={0.7} strokeWidth={1.4} />
      <circle cx={cx} cy={cy} r={r + 3} fill="none" stroke="#ffffff" strokeOpacity={0.14} strokeWidth={1} />
      {/* caption slot */}
      <rect x={110 - capW / 2} y={194} width={capW} height={22} rx={11} fill="#1b242c" fillOpacity={0.88} stroke="#ffffff" strokeOpacity={0.25} strokeWidth={0.8} />
      <text x={110} y={209} textAnchor="middle" fontFamily={FONT} fontSize={11} fontWeight={600} fill="#ffffff">{caption}</text>
    </Item>
  )
}
