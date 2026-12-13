import { motion, useReducedMotion } from 'framer-motion'
import type { Simulation } from '../content/simulations'

export default function SimulationVisual({ lab, value, result, active, running }: { lab: Simulation; value: number; result: number; active: boolean; running: boolean }) {
  const reduceMotion = useReducedMotion()
  const animate = running && !reduceMotion
  const [min, max] = lab.range
  const scale = (value - min) / (max - min)
  let art
  switch (lab.id) {
    case 'pendulum': {
      const length = 30 + 64 * scale
      art = <><path d="M106 22h108" stroke="#738499" strokeWidth="5" /><path d="M160 23v96" stroke="#a4b6c5" strokeDasharray="3 4" />
        <motion.g style={{ transformOrigin: '160px 23px' }} initial={false} animate={{ rotate: animate ? [-17, 17, -17] : -17 }} transition={{ duration: animate ? .7 : 0 }}><path d={`M160 23v${length}`} stroke="#294c70" strokeWidth="2" /><circle cx="160" cy={23 + length} r="10" fill="#2563eb" /></motion.g></>
      break
    }
    case 'spring': {
      const length = 42 + (active ? 48 * scale : 0)
      const points = Array.from({ length: 12 }, (_, i) => `${i % 2 ? 174 : 146},${32 + i * length / 11}`).join(' ')
      art = <><path d="M100 21h120" stroke="#738499" strokeWidth="5" /><path d="M160 21v10" stroke="#294c70" strokeWidth="3" />
        <polyline points={`160,30 ${points} 160,${length + 32}`} fill="none" stroke="#2563eb" strokeWidth="2.5" strokeLinejoin="round" />
        <rect x="147" y={length + 32} width="26" height="18" rx="4" fill="#294c70" /></>
      break
    }
    case 'electric-current':
      art = <><rect x="62" y="30" width="196" height="82" rx="10" fill="none" stroke="#738499" strokeWidth="3" />
        <rect x="126" y="16" width="68" height="28" rx="7" fill="#294c70" />
        <path d="M137 30h13m-6.5-6.5v13m28-6.5h13" stroke="#fff" strokeWidth="2" />
        <rect x="128" y="97" width="64" height="29" rx="7" fill="#2563eb" />
        <path d="M141 112h38" stroke="#fff" strokeWidth="3" strokeDasharray="5 4" />
        <circle cx={64 + 185 * scale} cy="65" r={5 + 9 * scale} fill="#3b82f6" opacity={active ? .25 + .65 * scale : 0} /></>
      break
    case 'uniform-motion':
      art = <><path d="M34 105h252" stroke="#405a72" strokeWidth="12" /><path d="M34 105h252" stroke="#fff" strokeDasharray="14 9" />
        <motion.g initial={false} animate={{ x: 32 + (active ? scale * 199 : 0), y: 74 }} transition={{ duration: animate ? .7 : 0 }}>
          <path d="M0 15v-9l10-4 8-12h19l11 12 7 5v8Z" fill="#2563eb" /><path d="m14 2 7-8h14l8 8Z" fill="#c9ebff" />
          <circle cx="13" cy="14" r="6" fill="#162f4d" /><circle cx="43" cy="14" r="6" fill="#162f4d" />
        </motion.g></>
      break
    case 'density':
      art = <><path d="M75 36v85h170V36" fill="none" stroke="#416782" strokeWidth="3" />
        <path d="M77 65h166v54H77Z" fill="#b9e3ff" />
        <motion.rect x="143" initial={false} animate={{ y: active ? (result < 1 ? 48 + scale * 32 : 96) : 21 }} transition={{ duration: animate ? .65 : 0 }} width="34" height="23" rx="3" fill={result < 1 ? '#a06a48' : '#5b7293'} /></>
      break
    case 'seedling-growth':
      art = <><path d="M57 101h206v25H57Z" fill="#825b43" /><ellipse cx="161" cy="107" rx="9" ry="4" fill="#dec271" />
        {result > 0 && <><path d={`M160 104q-5-12 2-${10 + result * 11}`} fill="none" stroke="#157946" strokeWidth="4" />
          <ellipse cx="151" cy={104 - 15 - result * 11} rx={6 + result} ry="5" fill="#519c4f" transform={`rotate(17 151 ${89 - result * 11})`} />
          <ellipse cx="172" cy={103 - 17 - result * 11} rx={6 + result} ry="6" fill="#70b961" /></>}</>
      break
    case 'photosynthesis':
      art = <><circle cx="74" cy="44" r={14 + 12 * scale} fill="#f2b842" opacity={active ? .21 + .79 * scale : .12} />
        <path d="M92 69l33 17m-20-35 37 17m-14-34 37 17" stroke="#be8622" strokeWidth="3" opacity={active ? scale : 0} />
        <path d="M150 109q4-66 90-72-15 78-90 72Z" fill="#52a660" /><path d="M139 122l68-61" stroke="#267849" strokeWidth="4" /></>
      break
    case 'transpiration':
      art = <><path d="M100 100q28-54 118-27-49 60-118 27Z" fill="#62ad63" /><path d="M87 109l97-29" stroke="#247346" strokeWidth="4" />
        {Array.from({ length: active ? Math.ceil(result / 17) : 0 }, (_, i) => <path key={i}
          d={`M${109 + i * 20} ${59 - i % 3 * 8}q-7-8 0-17q9 10 0 17Z`} fill="#51a9e5" />)}</>
      break
    case 'microscope': {
      const radius = active ? [10, 17, 28][value - 1] : 10
      art = <><defs><clipPath id="sim-optics"><circle cx="160" cy="72" r="53" /></clipPath></defs>
        <circle cx="160" cy="72" r="55" fill="#e0f5e3" stroke="#237246" strokeWidth="4" />
        <g clipPath="url(#sim-optics)">{[-1, 0, 1].flatMap((x) => [-1, 0, 1].map((y) => (
          <g key={`${x},${y}`} transform={`translate(${160 + x * radius * 2.1} ${72 + y * radius * 1.5})`}>
            <ellipse rx={radius} ry={.69 * radius} fill="#a9d9ab" stroke="#529258" /><circle r={radius * .23} fill="#43834f" />
          </g>)))}</g></>
      break
    }
    case 'stomata':
      art = <><rect x="76" y="13" width="168" height="116" rx="13" fill="#d6efd7" stroke="#608a62" />
        {Array.from({ length: active ? result : 0 }, (_, i) => {
          const x = 95 + (i % 5) * 30
          const y = 32 + Math.floor(i / 5) * 25
          return <g key={i} transform={`translate(${x} ${y}) rotate(${(i * 23 + value * 7) % 110})`}>
            <ellipse rx="7.5" ry="4.7" fill="#6da471" /><ellipse rx="5" ry="1.3" fill="#214b37" />
          </g>
        })}</>
      break
  }

  return <motion.svg initial={false} animate={{ opacity: animate ? [.76, 1] : 1 }} transition={{ duration: animate ? .55 : 0 }} viewBox="0 0 320 142" className="block min-h-44 w-full rounded-xl bg-surface-2 sm:min-h-60" aria-hidden="true">{art}</motion.svg>
}
