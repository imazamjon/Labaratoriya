import type { EquipmentViewProps } from '../../contracts/types'
import { BRASS, CHROME, FONT, Item, Lin, STEEL_DARK, type Stop } from './parts'

export const CYLINDER_W = 110
export const CYLINDER_H = 420

export const CYLINDER_ANCHORS = {
  base: { x: 55, y: 420 },
  nozzle: { x: 104, y: 59 },
}

const BODY = 'M16 410 L16 132 C16 106 34 92 46 88 L64 88 C76 92 94 106 94 132 L94 410 Q94 416 88 417 L22 417 Q16 416 16 410 Z'
const GREY: readonly Stop[] = [[0, '#59616a'], [0.14, '#a9b2b9'], [0.3, '#dde2e6'], [0.55, '#9ba4ab'], [0.85, '#6c757c'], [1, '#4a5258']]
const RED: readonly Stop[] = [[0, '#6a130f'], [0.14, '#c13d2e'], [0.3, '#e86a55'], [0.55, '#b3322a'], [0.85, '#7f1a14'], [1, '#5a0f0b']]
const BLUE: readonly Stop[] = [[0, '#0d2a50'], [0.14, '#2f6db8'], [0.3, '#6aa2e2'], [0.55, '#1f5fa8'], [0.85, '#123b70'], [1, '#0b2445']]

function Cylinder({ id, open, hover, gas }: EquipmentViewProps & { gas: 'H2' | 'O2' }) {
  const band = gas === 'H2' ? RED : BLUE
  const phi = open ? 55 : 0
  const spokes = [0, 120, 240].map(a => {
    const t = ((a + phi) * Math.PI) / 180
    return { x: 55 + 15.5 * Math.cos(t), y: 38 + 5 * Math.sin(t), front: Math.sin(t) > 0 }
  })
  // gauge needle: 225° (zero) → −45° (full); open shows working pressure
  const needleDeg = open ? 225 - 270 * 0.68 : 225
  const nr = (needleDeg * Math.PI) / 180
  const gticks = Array.from({ length: 11 }, (_, i) => {
    const d = ((225 - 27 * i) * Math.PI) / 180
    return { x1: 24 + 9.6 * Math.cos(d), y1: 52 - 9.6 * Math.sin(d), x2: 24 + (i % 5 === 0 ? 7 : 8.2) * Math.cos(d), y2: 52 - (i % 5 === 0 ? 7 : 8.2) * Math.sin(d) }
  })
  return (
    <Item id={id} hover={hover}>
      <defs>
        <Lin id={`${id}-body`} stops={GREY} />
        <Lin id={`${id}-band`} stops={band} />
        <Lin id={`${id}-br`} stops={BRASS} />
        <Lin id={`${id}-brv`} x2={0} y2={1} stops={BRASS} />
        <Lin id={`${id}-chr`} stops={CHROME} />
        <Lin id={`${id}-dk`} stops={STEEL_DARK} />
        <Lin id={`${id}-gl`} x2={0} y2={1} stops={[[0, '#ffffff', 0], [0.1, '#ffffff', 0.4], [0.8, '#ffffff', 0.25], [1, '#ffffff', 0]]} />
        <clipPath id={`${id}-cl`}><path d={BODY} /></clipPath>
      </defs>
      {/* body */}
      <path d={BODY} fill={`url(#${id}-body)`} />
      <g clipPath={`url(#${id}-cl)`}>
        <rect x={0} y={80} width={110} height={98} fill={`url(#${id}-band)`} />
        <rect x={0} y={177} width={110} height={1.2} fill="#000" opacity={0.25} />
        <rect x={0} y={400} width={110} height={1.2} fill="#000" opacity={0.2} />
        <rect x={27} y={96} width={6} height={300} rx={3} fill={`url(#${id}-gl)`} />
      </g>
      <path d={BODY} fill="none" stroke="rgba(25,30,35,0.55)" strokeWidth={0.9} />
      <text x={55} y={157} textAnchor="middle" fontFamily={FONT} fontSize={26} fontWeight={800} fill="#ffffff" opacity={0.95}>
        {gas === 'H2' ? 'H₂' : 'O₂'}
      </text>
      {/* hazard pictogram sticker */}
      <g transform="translate(55 262)">
        <rect x={-20} y={-24} width={40} height={48} rx={2} fill="#f6f6f2" opacity={0.95} />
        <path d="M0 -17 L17 0 L0 17 L-17 0 Z" fill="#ffffff" stroke="#c8231a" strokeWidth={2.4} strokeLinejoin="round" />
        {gas === 'H2' ? (
          <path d="M-1 9 C-7 7 -7 1 -3 -3 C-3 1 -1 2 0 2 C-1 -2 1 -6 3 -8 C3 -3 7 -1 6 4 C5.5 7 3 9 -1 9 Z" fill="#1a1a1a" />
        ) : (
          <g fill="#1a1a1a">
            <circle cx={0} cy={4} r={5} fill="none" stroke="#1a1a1a" strokeWidth={1.6} />
            <path d="M0 1 C-4 0 -4 -4 -1.5 -7 C-1.5 -4.5 0 -4 0.5 -4 C0 -6.5 1.5 -9 3 -10 C3 -7 5 -5 4 -2 C3.5 0 2 1 0 1 Z" />
          </g>
        )}
      </g>
      {/* foot ring */}
      <rect x={20} y={411} width={70} height={9} rx={2} fill={`url(#${id}-dk)`} />
      {/* neck collar */}
      <rect x={42} y={76} width={26} height={14} rx={2} fill={`url(#${id}-dk)`} stroke="rgba(0,0,0,0.4)" strokeWidth={0.6} />
      {[79, 82.5, 86].map(y => <line key={y} x1={43} x2={67} y1={y} y2={y} stroke="#ffffff" strokeOpacity={0.15} strokeWidth={0.8} />)}
      {/* outlet + nozzle (right) */}
      <rect x={64} y={56} width={33} height={6} fill={`url(#${id}-brv)`} stroke="rgba(70,50,15,0.55)" strokeWidth={0.5} />
      <path d="M96 55 L103 56.5 L103 61.5 L96 63 Z" fill={`url(#${id}-brv)`} stroke="rgba(70,50,15,0.55)" strokeWidth={0.5} />
      <rect x={98.5} y={54.5} width={1.6} height={9} fill="#7a5a1e" opacity={0.7} />
      {/* gauge pipe + gauge (left) */}
      <rect x={34} y={57.5} width={12} height={5} fill={`url(#${id}-brv)`} />
      <circle cx={24} cy={52} r={15} fill={`url(#${id}-chr)`} stroke="rgba(30,34,38,0.6)" strokeWidth={0.7} />
      <circle cx={24} cy={52} r={12.2} fill="#fbfbf8" stroke="#9aa3aa" strokeWidth={0.5} />
      <path d={`M${24 + 10.4 * Math.cos(-0.785)} ${52 - 10.4 * Math.sin(-0.785)} A10.4 10.4 0 0 0 ${24 + 10.4 * Math.cos(0.35)} ${52 - 10.4 * Math.sin(0.35)}`} fill="none" stroke="#c8231a" strokeWidth={1.6} />
      {gticks.map((t, i) => <line key={i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} stroke="#2a3238" strokeWidth={i % 5 === 0 ? 0.8 : 0.5} />)}
      <line x1={24} y1={52} x2={24 + 9 * Math.cos(nr)} y2={52 - 9 * Math.sin(nr)} stroke="#1c2329" strokeWidth={1.1} strokeLinecap="round" />
      <circle cx={24} cy={52} r={1.6} fill="#2a3238" />
      <path d="M14 44 A12 12 0 0 1 22 40.5" fill="none" stroke="#ffffff" strokeOpacity={0.9} strokeWidth={1.2} strokeLinecap="round" />
      {/* valve body */}
      <rect x={45} y={44} width={20} height={34} rx={2.5} fill={`url(#${id}-br)`} stroke="rgba(70,50,15,0.6)" strokeWidth={0.7} />
      <rect x={43} y={64} width={24} height={8} rx={1.5} fill={`url(#${id}-br)`} stroke="rgba(70,50,15,0.6)" strokeWidth={0.6} />
      <rect x={47} y={46} width={2} height={30} rx={1} fill="#fff3c8" opacity={0.5} />
      {/* spindle + hand wheel */}
      <rect x={53} y={36} width={4} height={10} fill={`url(#${id}-chr)`} />
      <path d="M38.5 38 A16.5 5.4 0 0 1 71.5 38" fill="none" stroke="#1d2226" strokeWidth={4.2} />
      {spokes.filter(s => !s.front).map((s, i) => <line key={'b' + i} x1={55} y1={38} x2={s.x} y2={s.y} stroke="#2b3136" strokeWidth={2.4} strokeLinecap="round" />)}
      <ellipse cx={55} cy={37.4} rx={4} ry={2} fill="#3b4248" />
      {spokes.filter(s => s.front).map((s, i) => <line key={'f' + i} x1={55} y1={38} x2={s.x} y2={s.y} stroke="#2b3136" strokeWidth={2.4} strokeLinecap="round" />)}
      <path d="M38.5 38 A16.5 5.4 0 0 0 71.5 38" fill="none" stroke="#1d2226" strokeWidth={4.2} />
      <path d="M41 40.5 A16.5 5.4 0 0 0 69 40.5" fill="none" stroke="#ffffff" strokeOpacity={0.28} strokeWidth={0.9} />
      {/* open indicator: small green/grey flag on the valve */}
      <circle cx={55} cy={58} r={2.4} fill={open ? '#2fbf5a' : '#6b737a'} stroke="rgba(0,0,0,0.35)" strokeWidth={0.5} />
    </Item>
  )
}

export function GasCylinderH2View(props: EquipmentViewProps) { return <Cylinder {...props} gas="H2" /> }
export function GasCylinderO2View(props: EquipmentViewProps) { return <Cylinder {...props} gas="O2" /> }
