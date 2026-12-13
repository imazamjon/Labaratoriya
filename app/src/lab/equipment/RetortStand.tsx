import type { EquipmentViewProps } from '../../contracts/types'
import { Item, Lin, STEEL, STEEL_DARK } from './parts'

export const STAND_W = 300
export const STAND_H = 560
const ROD_X = 60
const CLAMP = { x: 210, y: 222 }
const RING = { x: 210, y: 412, rx: 46, ry: 8 }

export const STAND_ANCHORS = {
  base: { x: 150, y: 560 },
  clamp: { x: CLAMP.x, y: CLAMP.y },
  top: { x: RING.x, y: RING.y - 2 },
}

const EDGE = 'rgba(30,36,42,0.55)'

function Defs({ id }: { id: string }) {
  return (
    <>
      <Lin id={`${id}-rod`} stops={STEEL} />
      <Lin id={`${id}-arm`} x2={0} y2={1} stops={STEEL} />
      <Lin id={`${id}-boss`} stops={STEEL_DARK} />
      <Lin id={`${id}-knob`} stops={[[0, '#1d2124'], [0.35, '#4b5257'], [0.6, '#2a2f33'], [1, '#141719']]} />
      <Lin id={`${id}-ptop`} x2={0} y2={1} stops={[[0, '#9aa2a8'], [1, '#737b82']]} />
      <Lin id={`${id}-pfront`} x2={0} y2={1} stops={[[0, '#5f666d'], [0.5, '#4a5157'], [1, '#33383d']]} />
      <Lin id={`${id}-cork`} x2={0} y2={1} stops={[[0, '#c9925a'], [1, '#8f5d2e']]} />
    </>
  )
}

function Knob({ id, x, y, w, h }: { id: string; x: number; y: number; w: number; h: number }) {
  const ridges = []
  for (let i = 1; i < 6; i++) ridges.push(<line key={i} x1={x + 1} x2={x + w - 1} y1={y + (h * i) / 6} y2={y + (h * i) / 6} stroke="#000" strokeOpacity={0.35} strokeWidth={0.6} />)
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={Math.min(w, h) * 0.3} fill={`url(#${id}-knob)`} />
      {ridges}
      <rect x={x + 1.2} y={y + 1} width={1.4} height={h - 2} rx={0.7} fill="#ffffff" opacity={0.25} />
    </g>
  )
}

/** Boss head (muft) on the rod with a thumbscrew on the left and one on top. */
function Boss({ id, y }: { id: string; y: number }) {
  return (
    <g>
      {/* left thumbscrew */}
      <rect x={34} y={y + 11} width={14} height={5} fill={`url(#${id}-arm)`} />
      <Knob id={id} x={24} y={y + 3} w={10} h={21} />
      {/* block */}
      <rect x={46} y={y} width={32} height={28} rx={3} fill={`url(#${id}-boss)`} stroke={EDGE} strokeWidth={0.8} />
      <rect x={48} y={y + 2} width={28} height={2} rx={1} fill="#ffffff" opacity={0.22} />
      <circle cx={53} cy={y + 21} r={1.6} fill="#1d2124" opacity={0.7} />
      <circle cx={71} cy={y + 21} r={1.6} fill="#1d2124" opacity={0.7} />
    </g>
  )
}

// Clamp ring (collar) around the test tube, centred at CLAMP; seen very slightly from above.
const CR = { rx: 17, ry: 4.5, h: 4 }

/** Back part of the clamp ring: dark inside + back rim with cork lining (behind the tube). */
function ClampBack({ id }: { id: string }) {
  const { x, y } = CLAMP
  const top = y - CR.h
  return (
    <g>
      <ellipse cx={x} cy={top} rx={CR.rx} ry={CR.ry} fill="#3a4147" opacity={0.55} />
      <path d={`M${x - CR.rx} ${top} A${CR.rx} ${CR.ry} 0 0 1 ${x + CR.rx} ${top}`} fill="none" stroke="#9aa3aa" strokeWidth={1.6} />
      <path d={`M${x - CR.rx + 2.6} ${top + 0.6} A${CR.rx - 2.6} ${CR.ry - 1.1} 0 0 1 ${x + CR.rx - 2.6} ${top + 0.6}`} fill="none" stroke={`url(#${id}-cork)`} strokeWidth={1.8} />
    </g>
  )
}

/** Front band of the clamp ring + tightening screw with wing nut (drawn over the tube via Front). */
function ClampFront({ id }: { id: string }) {
  const { x, y } = CLAMP
  const top = y - CR.h, bot = y + CR.h
  return (
    <g>
      <path d={`M${x - CR.rx} ${top} A${CR.rx} ${CR.ry} 0 0 0 ${x + CR.rx} ${top} L${x + CR.rx} ${bot} A${CR.rx} ${CR.ry} 0 0 1 ${x - CR.rx} ${bot} Z`}
        fill={`url(#${id}-arm)`} stroke={EDGE} strokeWidth={0.7} strokeLinejoin="round" />
      <path d={`M${x - CR.rx + 1} ${top + 1.6} A${CR.rx} ${CR.ry} 0 0 0 ${x + CR.rx - 1} ${top + 1.6}`} fill="none" stroke="#ffffff" strokeOpacity={0.55} strokeWidth={0.8} />
      {/* screw lugs + wing nut */}
      <rect x={x + CR.rx - 1} y={y - 3.5} width={7} height={7} rx={1} fill={`url(#${id}-boss)`} stroke={EDGE} strokeWidth={0.6} />
      <rect x={x + CR.rx + 6} y={y - 1.6} width={9} height={3.2} fill={`url(#${id}-arm)`} />
      <path d={`M${x + CR.rx + 14} ${y - 8} L${x + CR.rx + 17} ${y - 1.8} L${x + CR.rx + 17} ${y + 1.8} L${x + CR.rx + 14} ${y + 8} L${x + CR.rx + 19} ${y + 8} L${x + CR.rx + 20.5} ${y + 1.8} L${x + CR.rx + 20.5} ${y - 1.8} L${x + CR.rx + 19} ${y - 8} Z`}
        fill={`url(#${id}-boss)`} stroke={EDGE} strokeWidth={0.6} strokeLinejoin="round" />
    </g>
  )
}

function RingFront({ id }: { id: string }) {
  const { x, y, rx, ry } = RING
  return (
    <path d={`M${x - rx} ${y} A${rx} ${ry} 0 0 0 ${x + rx} ${y}`} fill="none" stroke={`url(#${id}-arm)`} strokeWidth={4} strokeLinecap="round" />
  )
}

export function RetortStandView({ id, hover }: EquipmentViewProps) {
  const { x: rx0, y: ry0, rx, ry } = RING
  return (
    <Item id={id} hover={hover}>
      <defs><Defs id={id} /></defs>
      {/* base plate (cast iron, heavy) */}
      <path d="M18 518 L282 518 L292 529 L8 529 Z" fill={`url(#${id}-ptop)`} />
      <path d="M19 518.6 L281 518.6" stroke="#ffffff" strokeOpacity={0.45} strokeWidth={1} />
      <rect x={8} y={528} width={284} height={28} rx={3} fill={`url(#${id}-pfront)`} />
      <rect x={8} y={528} width={284} height={1.4} fill="#ffffff" opacity={0.25} />
      <rect x={14} y={555} width={272} height={5} rx={2} fill="#23272b" />
      {[30, 270].map(bx => (
        <g key={bx}>
          <ellipse cx={bx} cy={523.5} rx={5} ry={2.2} fill="#3e454b" />
          <ellipse cx={bx} cy={523} rx={3} ry={1.2} fill="#a8b0b6" />
        </g>
      ))}
      {/* rod socket */}
      <rect x={49} y={500} width={22} height={21} rx={2} fill={`url(#${id}-boss)`} stroke={EDGE} strokeWidth={0.8} />
      <ellipse cx={ROD_X} cy={500} rx={11} ry={2.6} fill="#8d969d" />
      {/* rod */}
      <rect x={ROD_X - 6} y={14} width={12} height={488} fill={`url(#${id}-rod)`} />
      <rect x={ROD_X - 6} y={14} width={12} height={488} fill="none" stroke={EDGE} strokeWidth={0.6} />
      <ellipse cx={ROD_X} cy={14} rx={6} ry={2.2} fill="#cfd5da" stroke={EDGE} strokeWidth={0.6} />
      {/* clamp: arm + jaws */}
      <rect x={76} y={CLAMP.y - 3.5} width={CLAMP.x - CR.rx - 74} height={7} rx={2} fill={`url(#${id}-arm)`} stroke={EDGE} strokeWidth={0.6} />
      <rect x={176} y={CLAMP.y - 6} width={9} height={12} rx={2} fill={`url(#${id}-boss)`} stroke={EDGE} strokeWidth={0.7} />
      <ClampBack id={id} />
      <ClampFront id={id} />
      <Boss id={id} y={CLAMP.y - 14} />
      {/* ring: back half, arm, front half */}
      <path d={`M${rx0 - rx} ${ry0} A${rx} ${ry} 0 0 1 ${rx0 + rx} ${ry0}`} fill="none" stroke="#7d868e" strokeWidth={4} strokeLinecap="round" />
      <rect x={76} y={ry0 - 3} width={rx0 - rx - 74} height={6} rx={2} fill={`url(#${id}-arm)`} stroke={EDGE} strokeWidth={0.6} />
      <RingFront id={id} />
      <Boss id={id} y={ry0 - 14} />
    </Item>
  )
}

/** Drawn ABOVE attached items: clamp jaws in front of the test tube, front arc of the ring. */
export function RetortStandFront({ id }: EquipmentViewProps) {
  const fid = `${id}-f`
  return (
    <g pointerEvents="none">
      <defs><Defs id={fid} /></defs>
      <ClampFront id={fid} />
      <RingFront id={fid} />
    </g>
  )
}
