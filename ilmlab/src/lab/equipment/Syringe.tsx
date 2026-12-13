import type { EquipmentViewProps } from '../../contracts/types'
import { clamp01, FONT, GlassDefs, GLASS_EDGE, GLASS_WALL, Item, PRINT, surfaceTint } from './parts'

/** Graduated syringe / measuring pipette: 10 mL barrel, 0.1 mL graduations. Tip (needle) at the bottom. */
export const SYRINGE_W = 56
export const SYRINGE_H = 224
export const SYRINGE_CAPACITY_ML = 10
export const SYRINGE_INTERIOR = 'M14 34 L14 190 L34 190 L34 34 Z'
const BARREL_X0 = 14
const BARREL_X1 = 34
const TOP_Y = 34          // y of the 10 mL mark
const BOTTOM_Y = 190      // y of the empty barrel (0 mL)

export const SYRINGE_ANCHORS = {
  tip: { x: 24, y: 222 },
  grip: { x: 24, y: 12 },
}

/** y of a volume mark (linear scale). */
export const syringeY = (ml: number) => BOTTOM_Y - (ml / SYRINGE_CAPACITY_ML) * (BOTTOM_Y - TOP_Y)
/** y of the liquid top for a fill fraction 0..1. */
export const syringeLevel = (fill: number) => syringeY(clamp01(fill) * SYRINGE_CAPACITY_ML)

export function SyringeView({ id, visual, hover }: EquipmentViewProps) {
  const fill = clamp01(visual?.fill)
  const top = syringeLevel(fill)
  const color = visual?.liquidColor || ''
  const ticks: { ml: number; len: number; major: boolean }[] = []
  for (let i = 0; i <= 100; i++) {
    const ml = i / 10
    const major = i % 10 === 0
    const len = major ? 6 : i % 5 === 0 ? 3.5 : 2
    ticks.push({ ml, len, major })
  }
  return (
    <Item id={id} hover={hover}>
      <defs>
        <GlassDefs id={id} />
        <clipPath id={`${id}-in`}><path d={SYRINGE_INTERIOR} /></clipPath>
      </defs>
      {/* glass barrel */}
      <rect x={12} y={30} width={24} height={164} rx={2.5} fill={GLASS_WALL} stroke={GLASS_EDGE} strokeWidth={0.9} />
      {/* liquid column (fill level = mL of the 10 mL barrel) */}
      {fill > 0.001 && color && (
        <g clipPath={`url(#${id}-in)`}>
          <rect x={BARREL_X0} y={top} width={BARREL_X1 - BARREL_X0} height={BOTTOM_Y - top} fill={color} />
          <rect x={BARREL_X0 + 2} y={top} width={3} height={BOTTOM_Y - top} fill={`url(#${id}-ls)`} />
          <ellipse cx={24} cy={top} rx={8.6} ry={1.4} fill={surfaceTint(color)} />
        </g>
      )}
      {/* graduations: 0.1 mL minor, 0.5 mL medium, 1 mL major with a label */}
      <g pointerEvents="none">
        {ticks.map(({ ml, len, major }) => {
          const y = syringeY(ml)
          return (
            <g key={ml}>
              <line x1={BARREL_X1} x2={BARREL_X1 - len} y1={y} y2={y} stroke={PRINT} strokeWidth={major ? 0.9 : 0.5} strokeLinecap="round" />
              {major && <text x={39} y={y + 2.2} fontFamily={FONT} fontSize={6.2} fontWeight={600} fill={PRINT}>{ml}</text>}
            </g>
          )
        })}
        <text x={39} y={22} fontFamily={FONT} fontSize={5.6} fontWeight={600} fill={PRINT}>mL</text>
      </g>
      {/* barrel walls drawn over the liquid */}
      <rect x={12} y={30} width={24} height={164} rx={2.5} fill="none" stroke={GLASS_EDGE} strokeWidth={0.9} />
      <path d="M16.5 36 L16.5 186" stroke="#ffffff" strokeOpacity={0.6} strokeWidth={0.8} strokeLinecap="round" />
      {/* plunger: rod from the thumb rest down to the rubber stopper (stopper sits on the liquid top) */}
      <rect x={22.2} y={10} width={3.6} height={Math.max(0, top - 6 - 10)} fill="#d4dde4" stroke={GLASS_EDGE} strokeWidth={0.5} />
      <rect x={BARREL_X0 + 0.5} y={top - 6} width={BARREL_X1 - BARREL_X0 - 1} height={6} rx={1.5} fill="#8a949c" stroke="rgba(40,48,56,0.55)" strokeWidth={0.6} />
      {/* thumb rest (flange) */}
      <rect x={4} y={6} width={40} height={5} rx={2.5} fill="#d4dde4" stroke={GLASS_EDGE} strokeWidth={0.7} />
      {/* finger grip at the barrel top */}
      <rect x={8} y={28} width={6} height={4} rx={1} fill="#d4dde4" stroke={GLASS_EDGE} strokeWidth={0.5} />
      <rect x={34} y={28} width={6} height={4} rx={1} fill="#d4dde4" stroke={GLASS_EDGE} strokeWidth={0.5} />
      {/* nozzle and needle tip */}
      <path d="M19 194 L29 194 L26 208 L22 208 Z" fill={GLASS_WALL} stroke={GLASS_EDGE} strokeWidth={0.8} strokeLinejoin="round" />
      <rect x={23} y={207} width={2} height={15} fill="#b7c3cc" stroke={GLASS_EDGE} strokeWidth={0.4} />
    </Item>
  )
}
