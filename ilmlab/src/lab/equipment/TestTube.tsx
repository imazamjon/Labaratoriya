import type { EquipmentViewProps } from '../../contracts/types'
import { clamp01, GlassDefs, GLASS_EDGE, GLASS_WALL, Highlights, Item, PaperLabel, VesselContents } from './parts'

export const TEST_TUBE_W = 44
export const TEST_TUBE_H = 230
/** Inner glass surface (clip for liquid). Cylinder r=11.4 around x=22, hemispherical bottom. */
export const TEST_TUBE_INTERIOR = 'M10.6 7 L10.6 215 A11.4 11.4 0 0 0 33.4 215 L33.4 7 Z'
const OUTER = 'M9 6 L9 215 A13 13 0 0 0 35 215 L35 6 Z'
const OUTER_OPEN = 'M9 7 L9 215 A13 13 0 0 0 35 215 L35 7'
const IN_BOTTOM = 226.4
const LEVEL_FULL = 20 // liquid top at 25 mL

export const TEST_TUBE_ANCHORS = {
  mouth: { x: 22, y: 4 },
  base: { x: 22, y: 228 },
  grip: { x: 22, y: 48 },
}

/** Liquid top y for a fill fraction (0..1 of 25 mL). */
export function testTubeLevel(fill: number) {
  return IN_BOTTOM - clamp01(fill) * (IN_BOTTOM - LEVEL_FULL)
}

export function TestTubeView({ id, visual, hover, label }: EquipmentViewProps) {
  const top = testTubeLevel(visual?.fill ?? 0)
  const text = visual?.label ?? label
  return (
    <Item id={id} hover={hover}>
      <defs>
        <clipPath id={`${id}-in`}><path d={TEST_TUBE_INTERIOR} /></clipPath>
        <GlassDefs id={id} />
      </defs>
      {/* back glass */}
      <path d={TEST_TUBE_INTERIOR} fill={`url(#${id}-gb)`} />
      <VesselContents id={id} clipId={`${id}-in`} x0={10.6} x1={33.4} top={top} bottom={IN_BOTTOM} mouthY={7}
        visual={visual} surfaceRy={1.8} seed={3} mouthW={40} />
      {/* glass wall (thickness) */}
      <path d={`${OUTER} ${TEST_TUBE_INTERIOR}`} fillRule="evenodd" fill={GLASS_WALL} />
      <path d={OUTER_OPEN} fill="none" stroke={GLASS_EDGE} strokeWidth={1} />
      <path d="M10.6 9 L10.6 215 A11.4 11.4 0 0 0 33.4 215 L33.4 9" fill="none" stroke="#ffffff" strokeOpacity={0.55} strokeWidth={0.6} />
      {/* thick glass at the round bottom */}
      <path d="M13.5 219 A9 8 0 0 0 30.5 219" fill="none" stroke="#ffffff" strokeOpacity={0.75} strokeWidth={1.3} strokeLinecap="round" />
      <path d="M11.5 222 A11 9 0 0 0 32.5 222" fill="none" stroke={GLASS_EDGE} strokeOpacity={0.35} strokeWidth={0.8} />
      <Highlights id={id} strips={[
        { x: 13.4, y: 16, w: 3.4, h: 196, o: 0.95 },
        { x: 29.6, y: 24, w: 1.3, h: 180, o: 0.7 },
      ]} />
      {/* rim (fire-polished lip) */}
      <rect x={7.4} y={1.6} width={29.2} height={6} rx={3} fill={`url(#${id}-rim)`} stroke={GLASS_EDGE} strokeWidth={0.9} />
      <path d="M10 3.4 L34 3.4" stroke="#ffffff" strokeOpacity={0.9} strokeWidth={0.9} strokeLinecap="round" />
      {text && <PaperLabel id={id} x={9.6} y={62} w={24.8} h={36} text={text} big={7.2} small={4.9} />}
    </Item>
  )
}
