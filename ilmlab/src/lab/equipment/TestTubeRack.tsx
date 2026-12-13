import type { EquipmentViewProps } from '../../contracts/types'
import { Item, Lin } from './parts'

export const RACK_W = 260
export const RACK_H = 150
export const RACK_SLOTS_X = [30, 70, 110, 150, 190, 230] as const
const SLOT_Y = 123

export const RACK_ANCHORS = {
  base: { x: 130, y: 150 },
  slot1: { x: 30, y: SLOT_Y },
  slot2: { x: 70, y: SLOT_Y },
  slot3: { x: 110, y: SLOT_Y },
  slot4: { x: 150, y: SLOT_Y },
  slot5: { x: 190, y: SLOT_Y },
  slot6: { x: 230, y: SLOT_Y },
}

const EDGE = 'rgba(96,54,20,0.55)'
const GRAIN = 'rgba(105,58,18,0.16)'

function WoodDefs({ id }: { id: string }) {
  return (
    <>
      <Lin id={`${id}-wtop`} x2={0} y2={1} stops={[[0, '#f1cf98'], [1, '#dfb378']]} />
      <Lin id={`${id}-wfront`} x2={0} y2={1} stops={[[0, '#d9a463'], [0.15, '#cf9654'], [0.75, '#b97f40'], [1, '#9c6630']]} />
      <Lin id={`${id}-wpost`} stops={[[0, '#a56d35'], [0.2, '#d9a565'], [0.55, '#c89050'], [1, '#93602c']]} />
      <Lin id={`${id}-hole`} x2={0} y2={1} stops={[[0, '#2b1a0e'], [1, '#6b4421']]} />
      <Lin id={`${id}-sh`} x2={0} y2={1} stops={[[0, '#000000', 0.22], [1, '#000000', 0]]} />
    </>
  )
}

/** Horizontal board: top face (seen slightly from above) + front face with grain. */
function Board({ id, y, faceH, depth, holes, dimples }: { id: string; y: number; faceH: number; depth: number; holes?: boolean; dimples?: boolean }) {
  const top = y - depth
  return (
    <g>
      <rect x={6} y={top} width={248} height={depth + 1} rx={1.5} fill={`url(#${id}-wtop)`} />
      {holes && RACK_SLOTS_X.map(x => (
        <g key={x}>
          <ellipse cx={x} cy={top + depth / 2 + 0.3} rx={14.5} ry={depth / 2 - 0.4} fill={`url(#${id}-hole)`} />
          <path d={`M${x - 14.5} ${top + depth / 2 + 0.3} A14.5 ${depth / 2 - 0.4} 0 0 0 ${x + 14.5} ${top + depth / 2 + 0.3}`}
            fill="none" stroke="#f6dcae" strokeOpacity={0.8} strokeWidth={0.8} />
        </g>
      ))}
      {dimples && RACK_SLOTS_X.map(x => (
        <ellipse key={x} cx={x} cy={top + depth / 2} rx={12} ry={depth / 2 - 1} fill="#8a5a2b" opacity={0.35} />
      ))}
      <FrontFace id={id} y={y} h={faceH} />
    </g>
  )
}

function FrontFace({ id, y, h }: { id: string; y: number; h: number }) {
  return (
    <g>
      <rect x={4} y={y} width={252} height={h} rx={2} fill={`url(#${id}-wfront)`} />
      <path d={`M8 ${y + h * 0.3} C70 ${y + h * 0.22} 120 ${y + h * 0.42} 180 ${y + h * 0.3} S240 ${y + h * 0.26} 252 ${y + h * 0.34}`} fill="none" stroke={GRAIN} strokeWidth={0.8} />
      <path d={`M8 ${y + h * 0.62} C60 ${y + h * 0.7} 110 ${y + h * 0.52} 170 ${y + h * 0.64} S230 ${y + h * 0.74} 252 ${y + h * 0.6}`} fill="none" stroke={GRAIN} strokeWidth={0.8} />
      <path d={`M40 ${y + h * 0.82} C90 ${y + h * 0.78} 150 ${y + h * 0.88} 220 ${y + h * 0.8}`} fill="none" stroke={GRAIN} strokeWidth={0.7} />
      <path d={`M6 ${y + 0.6} L254 ${y + 0.6}`} stroke="#fbe3b8" strokeOpacity={0.9} strokeWidth={0.9} />
      <rect x={4} y={y} width={252} height={h} rx={2} fill="none" stroke={EDGE} strokeWidth={0.8} />
    </g>
  )
}

function Post({ id, x }: { id: string; x: number }) {
  return (
    <g>
      <rect x={x} y={22} width={14} height={126} rx={2} fill={`url(#${id}-wpost)`} stroke={EDGE} strokeWidth={0.8} />
      <path d={`M${x + 4} 30 C${x + 5} 70 ${x + 3} 100 ${x + 5} 140`} fill="none" stroke={GRAIN} strokeWidth={0.7} />
      <path d={`M${x + 9.5} 28 C${x + 8.5} 60 ${x + 10.5} 110 ${x + 9} 144`} fill="none" stroke={GRAIN} strokeWidth={0.7} />
    </g>
  )
}

export function TestTubeRackView({ id, hover }: EquipmentViewProps) {
  return (
    <Item id={id} hover={hover}>
      <defs><WoodDefs id={id} /></defs>
      {/* back rail between the posts (seen through the open front) */}
      <rect x={14} y={84} width={232} height={6} rx={3} fill="#b07a40" opacity={0.75} />
      <Post id={id} x={4} />
      <Post id={id} x={242} />
      {/* bottom board with shallow seats */}
      <Board id={id} y={126} faceH={21} depth={8} dimples />
      <rect x={4} y={126} width={252} height={5} fill={`url(#${id}-sh)`} opacity={0.6} />
      {/* top board with six holes */}
      <Board id={id} y={31} faceH={19} depth={8} holes />
      {/* dowel ends */}
      {[11, 249].map(x => <circle key={x} cx={x} cy={40.5} r={2.2} fill="#8d5a28" opacity={0.6} />)}
      {[11, 249].map(x => <circle key={x} cx={x} cy={136.5} r={2.2} fill="#8d5a28" opacity={0.6} />)}
    </Item>
  )
}

/**
 * Front layer drawn ABOVE test tubes standing in the rack (so they appear to pass through the holes).
 * Exposed as EquipmentDef.Front.
 */
export function TestTubeRackFront({ id }: EquipmentViewProps) {
  const fid = `${id}-f`
  return (
    <g pointerEvents="none">
      <defs><WoodDefs id={fid} /></defs>
      <FrontFace id={fid} y={31} h={19} />
      {[11, 249].map(x => <circle key={x} cx={x} cy={40.5} r={2.2} fill="#8d5a28" opacity={0.6} />)}
    </g>
  )
}
