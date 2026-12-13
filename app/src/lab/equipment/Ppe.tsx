import type { EquipmentViewProps } from '../../contracts/types'
import { Ghost, Item, Lin } from './parts'

// ───────────────────────── Gloves (110 × 90) ─────────────────────────
export const GLOVES_W = 110
export const GLOVES_H = 90
export const GLOVES_ANCHORS = { grip: { x: 55, y: 48 } }

const GLOVE =
  'M15 86 L14 70 C9 66 3 52 1.5 42 C1 37 5 35 7 38 C10 43 12 47 14 49 L13.6 22 C13.6 16.5 20.4 16.5 20.4 22 L20.6 31 Q20.8 33 21 31 ' +
  'L21 15 C21 9.5 28.6 9.5 28.6 15 L28.8 31 Q29 33 29.2 31 L29.2 18 C29.2 12.5 36.4 12.5 36.4 18 L36.6 32 Q36.8 34 37 32 ' +
  'L37 27 C37 22 43 22 43 27 L43 58 C43 64 41.5 68 41 70 L42 86 Z'

function Glove({ id, dark }: { id: string; dark?: boolean }) {
  return (
    <g>
      <path d={GLOVE} fill={`url(#${id}-${dark ? 'gd' : 'g'})`} stroke="rgba(14,40,90,0.55)" strokeWidth={0.8} strokeLinejoin="round" />
      {/* finger creases and highlights */}
      <g fill="none" strokeLinecap="round">
        <path d="M16 36 L19 36 M23 34 L27 34 M31 35 L35 35 M38.6 38 L41.6 38" stroke="rgba(14,40,90,0.35)" strokeWidth={0.7} />
        <path d="M15.5 26 L15.6 44 M23 19 L23.2 40 M31 22 L31.2 42 M38.6 30 L38.8 50" stroke="#ffffff" strokeOpacity={0.32} strokeWidth={1.1} />
        <path d="M5 41 C7 48 10 56 14 62" stroke="#ffffff" strokeOpacity={0.28} strokeWidth={1.1} />
        <path d="M16 58 C22 62 32 62 40 57" stroke="rgba(14,40,90,0.28)" strokeWidth={0.7} />
      </g>
      {/* rolled cuff */}
      <path d="M14.6 80 L42.4 80 L42.6 86 L15 86 Z" fill={`url(#${id}-${dark ? 'gd' : 'g'})`} />
      <path d="M14.8 80.4 L42.3 80.4" stroke="#ffffff" strokeOpacity={0.45} strokeWidth={1} />
      <path d="M15 85.6 L42.6 85.6" stroke="rgba(14,40,90,0.5)" strokeWidth={0.8} />
    </g>
  )
}

export function GlovesView({ id, worn, hover }: EquipmentViewProps) {
  return (
    <Item id={id} hover={hover}>
      <defs>
        <Lin id={`${id}-g`} stops={[[0, '#2559a6'], [0.28, '#5a9be6'], [0.6, '#3d7cd0'], [1, '#22508f']]} />
        <Lin id={`${id}-gd`} stops={[[0, '#1d4887'], [0.3, '#4380cc'], [0.6, '#2f68b4'], [1, '#1a4076']]} />
      </defs>
      <Ghost worn={worn}>
        <g transform="rotate(-7 30 46) translate(54 2) scale(-1 1)">
          <Glove id={id} dark />
        </g>
        <g transform="rotate(6 76 46) translate(56 2)">
          <Glove id={id} />
        </g>
      </Ghost>
    </Item>
  )
}

// ───────────────────────── Goggles (120 × 60) ─────────────────────────
export const GOGGLES_W = 120
export const GOGGLES_H = 60
export const GOGGLES_ANCHORS = { grip: { x: 60, y: 28 } }

const FRAME = 'M10 20 C12 9 40 6 60 10 C80 6 108 9 110 20 L111 38 C110 50 86 54 72 47 C66 44 54 44 48 47 C34 54 10 50 9 38 Z'
const LENS = 'M15 22 C17 13 40 11 60 14.5 C80 11 103 13 105 22 L105.5 37 C104.5 46 86 49 73 43 C66 40 54 40 47 43 C34 49 15.5 46 14.5 37 Z'

export function GogglesView({ id, worn, hover }: EquipmentViewProps) {
  return (
    <Item id={id} hover={hover}>
      <defs>
        <Lin id={`${id}-fr`} x2={0} y2={1} stops={[[0, '#7f93a4'], [0.4, '#4d6274'], [1, '#2f3f4c']]} />
        <Lin id={`${id}-st`} x2={0} y2={1} stops={[[0, '#3a4148'], [0.5, '#22272c'], [1, '#3a4148']]} />
        <Lin id={`${id}-ln`} x2={0} y2={1} stops={[[0, '#e7f3fb', 0.6], [0.5, '#bcdcf0', 0.3], [1, '#9ec7e2', 0.45]]} />
      </defs>
      <Ghost worn={worn}>
        {/* elastic strap stubs */}
        <path d="M0 23 L11 21 L11.5 36 L0 37 Z" fill={`url(#${id}-st)`} />
        <path d="M120 23 L109 21 L108.5 36 L120 37 Z" fill={`url(#${id}-st)`} />
        <path d="M1 30 L10 29 M119 30 L110 29" stroke="#5f6870" strokeWidth={0.8} strokeDasharray="2 1.5" />
        {/* frame + lens */}
        <path d={`${FRAME} ${LENS}`} fillRule="evenodd" fill={`url(#${id}-fr)`} stroke="rgba(20,28,36,0.6)" strokeWidth={0.8} />
        <path d={LENS} fill={`url(#${id}-ln)`} stroke="rgba(40,60,80,0.45)" strokeWidth={0.7} />
        {/* lens reflections */}
        <path d="M22 22 C30 17 44 16 52 18" fill="none" stroke="#ffffff" strokeOpacity={0.9} strokeWidth={2} strokeLinecap="round" />
        <path d="M70 18 C78 16 88 16 96 19" fill="none" stroke="#ffffff" strokeOpacity={0.6} strokeWidth={1.2} strokeLinecap="round" />
        <path d="M20 38 C26 43 34 44 40 42" fill="none" stroke="#ffffff" strokeOpacity={0.45} strokeWidth={1} strokeLinecap="round" />
        {/* ventilation ports */}
        {[24, 34, 44, 76, 86, 96].map(x => <circle key={x} cx={x} cy={x < 60 ? 11.5 + Math.abs(x - 34) * 0.08 : 11.5 + Math.abs(x - 86) * 0.08} r={1.4} fill="#1d262e" opacity={0.75} />)}
        <path d="M14 21 C20 12 42 9.5 60 13" fill="none" stroke="#ffffff" strokeOpacity={0.3} strokeWidth={0.8} />
      </Ghost>
    </Item>
  )
}

// ───────────────────────── Lab coat (120 × 140), folded ─────────────────────────
export const LAB_COAT_W = 120
export const LAB_COAT_H = 140
export const LAB_COAT_ANCHORS = { grip: { x: 60, y: 90 } }

export function LabCoatView({ id, worn, hover }: EquipmentViewProps) {
  const stitch = { fill: 'none', stroke: '#9aa6ae', strokeWidth: 0.6, strokeDasharray: '1.6 1.4' }
  return (
    <Item id={id} hover={hover}>
      <defs>
        <Lin id={`${id}-c`} stops={[[0, '#dfe5ea'], [0.12, '#ffffff'], [0.7, '#f6f8f9'], [1, '#d7dee3']]} />
        <Lin id={`${id}-cv`} x2={0} y2={1} stops={[[0, '#000000', 0], [1, '#5b6a75', 0.12]]} />
        <Lin id={`${id}-in`} x2={0} y2={1} stops={[[0, '#c5cdd3'], [1, '#e7ebee']]} />
      </defs>
      <Ghost worn={worn}>
        {/* folded body */}
        <rect x={8} y={14} width={104} height={122} rx={7} fill={`url(#${id}-c)`} stroke="#aab5bd" strokeWidth={0.9} />
        <rect x={8} y={14} width={104} height={122} rx={7} fill={`url(#${id}-cv)`} />
        {/* folded sleeves at the sides */}
        <path d="M8 40 L20 44 L20 132" fill="none" stroke="#c2ccd3" strokeWidth={1} />
        <path d="M112 40 L100 44 L100 132" fill="none" stroke="#c2ccd3" strokeWidth={1} />
        {/* neck opening + collar */}
        <path d="M40 20 L60 66 L80 20 C72 13 48 13 40 20 Z" fill={`url(#${id}-in)`} />
        <path d="M36 17 C42 5 78 5 84 17 L79 21 C72 12 48 12 41 21 Z" fill="#f3f6f8" stroke="#a9b4bc" strokeWidth={0.8} strokeLinejoin="round" />
        {/* lapels */}
        <path d="M41 21 L60 66 L54 67 L31 33 L37 29 L33 22 Z" fill="#fbfcfd" stroke="#a9b4bc" strokeWidth={0.8} strokeLinejoin="round" />
        <path d="M79 21 L60 66 L66 67 L89 33 L83 29 L87 22 Z" fill="#f4f7f9" stroke="#a9b4bc" strokeWidth={0.8} strokeLinejoin="round" />
        {/* placket + buttons */}
        <path d="M62 66 L62 135" stroke="#b5c0c7" strokeWidth={0.8} />
        {[80, 100, 120].map(y => (
          <g key={y}>
            <circle cx={60} cy={y} r={2.8} fill="#ffffff" stroke="#8f9ca5" strokeWidth={0.7} />
            <circle cx={59.4} cy={y - 0.5} r={0.5} fill="#8f9ca5" />
            <circle cx={60.6} cy={y + 0.5} r={0.5} fill="#8f9ca5" />
          </g>
        ))}
        {/* breast pocket with a pen */}
        <rect x={34} y={52} width={3.4} height={14} rx={1.2} fill="#1d4e89" />
        <rect x={34.6} y={50} width={2.2} height={4} rx={1} fill="#c9973f" />
        <path d="M22 62 L44 62 L44 78 Q44 80 42 80 L24 80 Q22 80 22 78 Z" fill="#fbfcfd" stroke="#aab5bd" strokeWidth={0.8} />
        <path d="M23 64.5 L43 64.5" {...stitch} />
        {/* lower pockets */}
        <path d="M24 102 L48 102 L48 124 Q48 126 46 126 L26 126 Q24 126 24 124 Z" fill="none" stroke="#aab5bd" strokeWidth={0.8} />
        <path d="M25 104.5 L47 104.5" {...stitch} />
        <path d="M72 102 L96 102 L96 124 Q96 126 94 126 L74 126 Q72 126 72 124 Z" fill="none" stroke="#aab5bd" strokeWidth={0.8} />
        <path d="M73 104.5 L95 104.5" {...stitch} />
        {/* soft fabric folds */}
        <path d="M30 90 C40 88 46 92 50 96" fill="none" stroke="#c9d2d8" strokeWidth={0.8} />
        <path d="M74 86 C82 84 90 88 94 92" fill="none" stroke="#c9d2d8" strokeWidth={0.8} />
      </Ghost>
    </Item>
  )
}
