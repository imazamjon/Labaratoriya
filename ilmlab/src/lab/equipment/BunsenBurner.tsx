import type { EquipmentViewProps } from '../../contracts/types'
import { Flame } from '../../anim'
import { CHROME, clamp01, Item, Lin, STEEL_DARK } from './parts'

export const BURNER_W = 120
export const BURNER_H = 160
const CX = 70
const BARREL_TOP = 61

export const BURNER_ANCHORS = {
  base: { x: CX, y: 159 },
  flameTip: { x: CX, y: 4 },
  grip: { x: CX, y: 98 },
}

const EDGE = 'rgba(20,24,28,0.6)'

export function BunsenBurnerView({ id, on, intensity, airHole, hover }: EquipmentViewProps) {
  const air = clamp01(airHole ?? 0.5)
  // flame level 0–100 %: flame size follows it; a small pilot is drawn at 0 % (heat is 0 then, see burnerPowerW)
  const inten = on ? Math.max(0.12, clamp01(intensity ?? 1)) : 0
  const fh = 22 + 36 * inten
  // knurl ridges shift as the collar turns
  const knurl: number[] = []
  const shift = air * 3
  for (let x = 60.5 + shift; x < 80.5; x += 3) knurl.push(x)
  const win = 9 * air
  return (
    <Item id={id} hover={hover}>
      <defs>
        <Lin id={`${id}-chr`} stops={CHROME} />
        <Lin id={`${id}-dk`} stops={STEEL_DARK} />
        <Lin id={`${id}-base`} x2={0} y2={1} stops={[[0, '#5d646b'], [0.4, '#3f454b'], [1, '#24282c']]} />
        <Lin id={`${id}-dome`} stops={[[0, '#2a2f34'], [0.25, '#6a7279'], [0.5, '#464d53'], [1, '#22262a']]} />
        <Lin id={`${id}-hole`} x2={0} y2={1} stops={[[0, '#050607'], [1, '#2c3135']]} />
        <Lin id={`${id}-hose`} x1={0} y1={0} x2={1} y2={0} stops={[[0, '#ffffff', 0], [0.45, '#ffffff', 1], [1, '#ffffff', 1]]} />
        <mask id={`${id}-hm`} maskUnits="userSpaceOnUse" x={0} y={120} width={60} height={40}>
          <rect x={0} y={120} width={60} height={40} fill={`url(#${id}-hose)`} />
        </mask>
      </defs>
      {/* rubber hose (fades off to the left, towards the gas tap) */}
      <g mask={`url(#${id}-hm)`} fill="none" strokeLinecap="round">
        <path d="M46 145 C30 145 22 147 15 152 C9 156 4 157.5 0 157.5" stroke="#4e1810" strokeWidth={9} />
        <path d="M46 145 C30 145 22 147 15 152 C9 156 4 157.5 0 157.5" stroke="#9c3a28" strokeWidth={7} />
        <path d="M46 143 C30 143 21 145 14 150 C8 154 4 155.6 0 155.6" stroke="#d27a60" strokeOpacity={0.55} strokeWidth={1.6} />
      </g>
      {/* hose barb */}
      <rect x={40} y={142} width={20} height={6} rx={1.5} fill={`url(#${id}-chr)`} />
      <rect x={44} y={140.5} width={6} height={9} rx={2} fill="#7a2c1e" />
      {/* base: flange + dome */}
      <path d="M34 159 L106 159 Q108.5 159 107.4 156.2 L104.5 150.5 L35.5 150.5 L32.6 156.2 Q31.5 159 34 159 Z" fill={`url(#${id}-base)`} stroke={EDGE} strokeWidth={0.7} />
      <path d="M36.5 151.2 L103.5 151.2" stroke="#ffffff" strokeOpacity={0.3} strokeWidth={0.9} />
      <path d="M40 151 C44 142 53 138.5 62 137.5 L78 137.5 C87 138.5 96 142 100 151 Z" fill={`url(#${id}-dome)`} stroke={EDGE} strokeWidth={0.7} />
      {/* gas valve (needle valve knob) */}
      <rect x={97} y={143} width={8} height={4} fill={`url(#${id}-chr)`} />
      <rect x={104} y={137.5} width={10} height={15} rx={2.5} fill={`url(#${id}-dk)`} stroke={EDGE} strokeWidth={0.6} />
      {[140.5, 143.5, 146.5, 149.5].map(y => <line key={y} x1={105} x2={113} y1={y} y2={y} stroke="#0d0f11" strokeOpacity={0.45} strokeWidth={0.6} />)}
      {/* barrel */}
      <rect x={58.5} y={131.5} width={23} height={7} rx={1.5} fill={`url(#${id}-dk)`} />
      <rect x={63} y={BARREL_TOP + 2} width={14} height={70} fill={`url(#${id}-chr)`} />
      <rect x={63} y={BARREL_TOP + 2} width={14} height={70} fill="none" stroke={EDGE} strokeWidth={0.5} />
      <rect x={61.6} y={BARREL_TOP - 0.5} width={16.8} height={4.6} rx={1.6} fill={`url(#${id}-chr)`} stroke={EDGE} strokeWidth={0.6} />
      <ellipse cx={CX} cy={BARREL_TOP} rx={6.2} ry={1.4} fill="#1a1d20" />
      {/* air-hole collar */}
      <rect x={59.5} y={110} width={21} height={18} rx={2} fill={`url(#${id}-dk)`} stroke={EDGE} strokeWidth={0.6} />
      {knurl.map(x => <line key={x.toFixed(2)} x1={x} x2={x} y1={111} y2={113.5} stroke="#ffffff" strokeOpacity={0.28} strokeWidth={0.8} />)}
      {knurl.map(x => <line key={'b' + x.toFixed(2)} x1={x} x2={x} y1={124.5} y2={127} stroke="#ffffff" strokeOpacity={0.28} strokeWidth={0.8} />)}
      {win > 0.3 && <rect x={CX - win / 2} y={115} width={win} height={8} rx={Math.min(1.5, win / 2)} fill={`url(#${id}-hole)`} />}
      <rect x={60.5} y={110.6} width={19} height={1.2} rx={0.6} fill="#ffffff" opacity={0.3} />
      {/* flame */}
      {on && (
        <g transform={`translate(${CX - 20} ${BARREL_TOP - fh})`} pointerEvents="none">
          <Flame width={40} height={fh} intensity={inten} airHole={air} color="gas" />
        </g>
      )}
    </Item>
  )
}
