/**
 * Electrolysis cell (grade 11): a 250 mL beaker with two graphite electrodes on a bridge and a 2 A power box.
 * `on` = current switched on (green lamp). The liquid geometry is the beaker's (same interior path, same levels),
 * so the stage computes the liquid surface with beakerLevel.
 * Left electrode = cathode (−), right electrode = anode (+).
 */
import type { EquipmentViewProps } from '../../contracts/types'
import { BEAKER_ANCHORS, BEAKER_INTERIOR, beakerLevel } from './Beaker'
import { clamp01, FONT, GlassDefs, GLASS_EDGE, GLASS_WALL, Highlights, Item, VesselContents } from './parts'

export const ELECTROLYZER_ANCHORS = BEAKER_ANCHORS
export const ELECTROLYZER_INTERIOR = BEAKER_INTERIOR
const OUTER = 'M12 7 L12 142 Q12 149 19 149 L101 149 Q108 149 108 142 L108 7 Z'
const IN_BOTTOM = 145
const GRAPHITE = '#3b4148'

export function ElectrolyzerView({ id, visual, hover, on }: EquipmentViewProps) {
  const top = beakerLevel(visual?.fill ?? 0)
  const wet = top < 118
  // copper is plated on the cathode instead of settling at the bottom: hide it from the settled layer
  const p = visual?.precipitate
  const copper = p?.substance === 'cu' ? 0.45 + 0.5 * clamp01((p.amount - 0.03) * 20) : 0
  const shown = copper > 0 && visual ? { ...visual, precipitate: undefined } : visual
  return (
    <Item id={id} hover={hover}>
      <defs>
        <clipPath id={`${id}-in`}><path d={BEAKER_INTERIOR} /></clipPath>
        <GlassDefs id={id} />
      </defs>
      <path d={BEAKER_INTERIOR} fill={`url(#${id}-gb)`} />
      <VesselContents id={id} clipId={`${id}-in`} x0={14.2} x1={105.8} top={top} bottom={IN_BOTTOM} mouthY={8}
        visual={shown} surfaceRy={3.4} seed={7} />
      {/* graphite electrodes: cathode (−) left, anode (+) right */}
      <rect x={33} y={-6} width={8} height={126} rx={1.6} fill={GRAPHITE} />
      <rect x={79} y={-6} width={8} height={126} rx={1.6} fill={GRAPHITE} />
      <rect x={34.2} y={-4} width={1.6} height={122} fill="#ffffff" fillOpacity={0.18} />
      <rect x={80.2} y={-4} width={1.6} height={122} fill="#ffffff" fillOpacity={0.18} />
      {/* copper plated on the cathode (CuSO₄ electrolysis): the dominant solid in the cell is Cu */}
      {copper > 0 && wet && (
        <rect x={32} y={top + 2} width={10} height={118 - top} rx={2} fill="#b8642e" fillOpacity={copper} pointerEvents="none" />
      )}
      {/* gas bubbles along the electrodes while electrolysis actually runs (the engine sets `bubbling`; pure water with
          the switch on shows none): H₂ at the cathode (twice as many) and O₂ at the anode; no gas at a copper-plated cathode. */}
      {on && wet && (visual?.bubbling ?? 0) > 0.05 && (
        <g fill="#ffffff" fillOpacity={0.85} stroke="rgba(72,96,116,0.35)" strokeWidth={0.4} pointerEvents="none">
          {copper === 0 && [0, 1, 2, 3, 4, 5].map(i => <circle key={`c${i}`} cx={i % 2 ? 45 : 29} cy={top + 8 + i * ((118 - top) / 6)} r={2.6} />)}
          {[0, 1, 2].map(i => <circle key={`a${i}`} cx={i % 2 ? 91 : 75} cy={top + 14 + i * ((118 - top) / 3)} r={2.6} />)}
        </g>
      )}
      {/* wall */}
      <path d={`${OUTER} ${BEAKER_INTERIOR}`} fillRule="evenodd" fill={GLASS_WALL} />
      <path d={OUTER} fill="none" stroke={GLASS_EDGE} strokeWidth={1.05} />
      <Highlights id={id} strips={[
        { x: 20, y: 14, w: 5, h: 124, o: 0.85 },
        { x: 99, y: 16, w: 2, h: 120, o: 0.7 },
      ]} />
      {/* bridge holding the electrodes + power box with switch lamp */}
      <rect x={6} y={-12} width={108} height={8} rx={3} fill="#e9eef2" stroke={GLASS_EDGE} strokeWidth={0.9} />
      <text x={37} y={-15} textAnchor="middle" fontFamily={FONT} fontSize={9} fontWeight={700} fill="#1d4e89">−</text>
      <text x={83} y={-15} textAnchor="middle" fontFamily={FONT} fontSize={9} fontWeight={700} fill="#b3261e">+</text>
      <rect x={45} y={-32} width={30} height={19} rx={3} fill="#22303c" />
      <circle cx={52} cy={-22.5} r={3.2} fill={on ? '#3ddc84' : '#6b2a2a'} stroke="#0d151b" strokeWidth={0.6} />
      <text x={66} y={-19.5} textAnchor="middle" fontFamily={FONT} fontSize={6.4} fontWeight={700} fill="#ffffff">2 A</text>
    </Item>
  )
}
