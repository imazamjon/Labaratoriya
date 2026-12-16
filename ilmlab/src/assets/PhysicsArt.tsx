// Hero art for physics, styled like MoleculeArt: a disc with gold orbits and five live models
// (pendulum, spring, atom, wave, free fall). The chips switch the model; the pendulum bob and the
// spring weight can be pulled and released with the mouse or a finger. Models change by themselves
// every few seconds until the visitor touches them. Reduced motion → still pictures.
import { useEffect, useRef, useState, type PointerEvent, type ReactElement } from 'react'
import type { LocalizedText } from '../contracts/types'
import { useTr } from '../i18n'
import { cn, focusRing } from '../ui/cn'
import { useSvgId } from './useSvgId'

type ModelId = 'pendulum' | 'spring' | 'atom' | 'wave' | 'fall'

interface Model {
  id: ModelId
  chip: LocalizedText
  name: LocalizedText
  law: string
  draggable: boolean
}

const MODELS: Model[] = [
  { id: 'pendulum', chip: { uz: 'Mayatnik', ru: 'Маятник', en: 'Pendulum' }, name: { uz: 'Matematik mayatnik', ru: 'Математический маятник', en: 'Simple pendulum' }, law: 'T = 2π√(l/g)', draggable: true },
  { id: 'spring', chip: { uz: 'Prujina', ru: 'Пружина', en: 'Spring' }, name: { uz: 'Guk qonuni', ru: 'Закон Гука', en: 'Hooke’s law' }, law: 'F = −k·x', draggable: true },
  { id: 'atom', chip: { uz: 'Atom', ru: 'Атом', en: 'Atom' }, name: { uz: 'Atomning planetar modeli', ru: 'Планетарная модель атома', en: 'Planetary model of the atom' }, law: 'p⁺ · n⁰ · e⁻', draggable: false },
  { id: 'wave', chip: { uz: 'To‘lqin', ru: 'Волна', en: 'Wave' }, name: { uz: 'Ko‘ndalang to‘lqin', ru: 'Поперечная волна', en: 'Transverse wave' }, law: 'v = λ·ν', draggable: false },
  { id: 'fall', chip: { uz: 'Erkin tushish', ru: 'Свободное падение', en: 'Free fall' }, name: { uz: 'Jismlarning erkin tushishi', ru: 'Свободное падение тел', en: 'Free fall of bodies' }, law: 'h = g·t²/2', draggable: false },
]

const L = {
  pull: { uz: 'Sharni tortib, qo‘yib yuboring', ru: 'Оттяните и отпустите', en: 'Pull it and let go' },
  watch: { uz: 'Modelni tanlang', ru: 'Выберите модель', en: 'Choose a model' },
  model: { uz: 'jonli modeli', ru: '— живая модель', en: 'live model' },
} satisfies Record<string, LocalizedText>

const CX = 200
const CY = 196
const CYCLE_MS = 7000
const deg = Math.PI / 180

// pendulum
const PIVOT = { x: 200, y: 62 }
const LEN = 205
const T_PEND = 2.3
// spring
const TOP = 54
const REST = 250 // weight top at rest
const T_SPRING = 1.5

function reducedMotion() {
  return typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

export function PhysicsArt({ className }: { className?: string }) {
  const tr = useTr()
  const id = useSvgId('zu-phys')
  const [index, setIndex] = useState(0)
  const [, setFrame] = useState(0)
  const reduce = useRef(reducedMotion())
  const touched = useRef(false)
  const start = useRef(performance.now())
  /** Amplitude: radians for the pendulum, px for the spring. */
  const amp = useRef({ pendulum: 0.5, spring: 46 })
  /** While pulled: the current angle (pendulum) or offset (spring). */
  const held = useRef<number | null>(null)
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (reduce.current) return
    let raf = 0
    const tick = () => {
      setFrame(f => (f + 1) % 1_000_000)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  useEffect(() => {
    if (reduce.current) return
    const timer = window.setInterval(() => {
      if (!touched.current) select((index + 1) % MODELS.length, false)
    }, CYCLE_MS)
    return () => window.clearInterval(timer)
  }, [index])

  function select(i: number, byUser: boolean) {
    if (byUser) touched.current = true
    held.current = null
    start.current = performance.now()
    setIndex(i)
  }

  const model = MODELS[index]
  const time = reduce.current ? 0.35 : (performance.now() - start.current) / 1000

  // ── pointer: pull the pendulum bob / spring weight, release to swing ──
  function toSvg(e: PointerEvent<SVGSVGElement>) {
    const r = svgRef.current!.getBoundingClientRect()
    return { x: ((e.clientX - r.left) / r.width) * 400, y: ((e.clientY - r.top) / r.height) * 400 }
  }
  function pull(e: PointerEvent<SVGSVGElement>) {
    const p = toSvg(e)
    if (model.id === 'pendulum') held.current = Math.max(-1.1, Math.min(1.1, Math.atan2(p.x - PIVOT.x, p.y - PIVOT.y)))
    else if (model.id === 'spring') held.current = Math.max(-70, Math.min(80, p.y - (REST + 28)))
  }
  const onPointerDown = (e: PointerEvent<SVGSVGElement>) => {
    if (!model.draggable) return
    touched.current = true
    e.currentTarget.setPointerCapture(e.pointerId)
    pull(e)
  }
  const onPointerMove = (e: PointerEvent<SVGSVGElement>) => {
    if (held.current !== null) pull(e)
  }
  const onPointerUp = () => {
    if (held.current === null) return
    if (model.id === 'pendulum') amp.current.pendulum = held.current
    if (model.id === 'spring') amp.current.spring = held.current
    held.current = null
    start.current = performance.now()
  }

  let scene: ReactElement
  if (model.id === 'pendulum') {
    const a = held.current ?? amp.current.pendulum * Math.cos((2 * Math.PI * time) / T_PEND)
    const bx = PIVOT.x + LEN * Math.sin(a)
    const by = PIVOT.y + LEN * Math.cos(a)
    const A = Math.abs(amp.current.pendulum)
    const arc = (s: number) => `${PIVOT.x + LEN * Math.sin(s)} ${PIVOT.y + LEN * Math.cos(s)}`
    scene = (
      <g>
        <path d={`M${arc(-A)} A ${LEN} ${LEN} 0 0 0 ${arc(A)}`} fill="none" stroke="#2aa9a3" strokeOpacity="0.55" strokeWidth="2" strokeDasharray="4 7" />
        <line x1={PIVOT.x} y1={PIVOT.y} x2={PIVOT.x} y2={PIVOT.y + LEN + 30} stroke="#9aa3ad" strokeWidth="1" strokeDasharray="3 5" />
        <rect x={PIVOT.x - 70} y={PIVOT.y - 14} width="140" height="10" rx="5" fill={`url(#${id}-metal)`} />
        <line x1={PIVOT.x} y1={PIVOT.y} x2={bx} y2={by} stroke="#14212d" strokeWidth="2" />
        <circle cx={PIVOT.x} cy={PIVOT.y} r="6" fill="#d0a24a" stroke="#7a5314" strokeWidth="1.5" />
        <Ball id={id} cx={bx} cy={by} r={26} tone="gold" grab={model.draggable} />
      </g>
    )
  } else if (model.id === 'spring') {
    const x = held.current ?? amp.current.spring * Math.cos((2 * Math.PI * time) / T_SPRING)
    const wy = REST + x
    const coils = 12
    const pts: string[] = [`${CX} ${TOP + 10}`, `${CX} ${TOP + 22}`]
    const span = wy - (TOP + 30)
    for (let i = 0; i <= coils; i++) pts.push(`${CX + (i % 2 ? 22 : -22)} ${TOP + 26 + (span * i) / coils}`)
    pts.push(`${CX} ${wy - 4}`, `${CX} ${wy}`)
    scene = (
      <g>
        <rect x={CX - 80} y={TOP - 4} width="160" height="12" rx="5" fill={`url(#${id}-metal)`} />
        {/* ruler */}
        <g>
          <rect x="292" y="150" width="22" height="210" rx="4" fill="#fff" stroke="#e4ded2" />
          {Array.from({ length: 21 }, (_, i) => (
            <line key={i} x1={i % 5 ? 304 : 298} y1={155 + i * 10} x2="314" y2={155 + i * 10} stroke="#7b8692" strokeWidth="1" />
          ))}
          <line x1="236" y1={REST + 28} x2="292" y2={REST + 28} stroke="#2aa9a3" strokeWidth="1.5" strokeDasharray="4 5" />
          <line x1="236" y1={wy + 28} x2="292" y2={wy + 28} stroke="#d0a24a" strokeWidth="1.8" />
        </g>
        <polyline points={pts.join(' ')} fill="none" stroke="#5b6775" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" />
        <rect x={CX - 34} y={wy} width="68" height="56" rx="10" fill={`url(#${id}-lapis)`} className={model.draggable ? 'cursor-grab' : undefined} />
        <ellipse cx={CX - 14} cy={wy + 12} rx="14" ry="5" fill="#fff" opacity="0.3" />
        <text x={CX} y={wy + 35} textAnchor="middle" fontSize="15" fontWeight="800" fill="#fff" fontFamily="Manrope Variable, sans-serif">m</text>
      </g>
    )
  } else if (model.id === 'atom') {
    const orbits = [
      { rx: 150, ry: 46, rot: 0, speed: 1.1, n: 2 },
      { rx: 150, ry: 46, rot: 60, speed: 0.8, n: 2 },
      { rx: 150, ry: 46, rot: -60, speed: 0.95, n: 2 },
    ]
    const nucleus = [
      [0, 0, 'p'], [16, -6, 'n'], [-15, -7, 'p'], [6, 15, 'n'], [-8, 14, 'p'], [12, 9, 'p'], [-14, 6, 'n'], [2, -16, 'n'],
    ] as const
    scene = (
      <g>
        {orbits.map((o, i) => (
          <ellipse key={i} cx={CX} cy={CY} rx={o.rx} ry={o.ry} fill="none" stroke="#1d4e89" strokeOpacity="0.35" strokeWidth="1.5" transform={`rotate(${o.rot} ${CX} ${CY})`} />
        ))}
        {nucleus.map(([x, y, k], i) => (
          <Ball key={i} id={id} cx={CX + x} cy={CY + y} r={12} tone={k === 'p' ? 'red' : 'grey'} />
        ))}
        {orbits.flatMap((o, i) =>
          Array.from({ length: o.n }, (_, j) => {
            const s = time * o.speed * 2 * Math.PI + (j * Math.PI) + i
            const ex = o.rx * Math.cos(s), ey = o.ry * Math.sin(s)
            const r = o.rot * deg
            return <Ball key={`${i}-${j}`} id={id} cx={CX + ex * Math.cos(r) - ey * Math.sin(r)} cy={CY + ex * Math.sin(r) + ey * Math.cos(r)} r={8} tone="blue" />
          }),
        )}
      </g>
    )
  } else if (model.id === 'wave') {
    const N = 19
    const lambda = 150
    const balls = Array.from({ length: N }, (_, i) => {
      const x = 52 + i * (296 / (N - 1))
      const y = CY + 52 * Math.sin((2 * Math.PI * (x - 52)) / lambda - 2 * Math.PI * time * 0.7)
      return { x, y }
    })
    const peak = balls.reduce((b, p) => (p.y < b.y ? p : b), balls[0])
    scene = (
      <g>
        <line x1="40" y1={CY} x2="360" y2={CY} stroke="#9aa3ad" strokeWidth="1" strokeDasharray="3 5" />
        <polyline points={balls.map(b => `${b.x} ${b.y}`).join(' ')} fill="none" stroke="#2aa9a3" strokeOpacity="0.6" strokeWidth="2.5" />
        {balls.map((b, i) => <Ball key={i} id={id} cx={b.x} cy={b.y} r={9} tone={i === 9 ? 'gold' : 'blue'} />)}
        <g transform={`translate(${peak.x} ${CY - 92})`}>
          <line x1="0" y1="0" x2={lambda} y2="0" stroke="#d0a24a" strokeWidth="2" />
          <line x1="0" y1="-6" x2="0" y2="6" stroke="#d0a24a" strokeWidth="2" />
          <line x1={lambda} y1="-6" x2={lambda} y2="6" stroke="#d0a24a" strokeWidth="2" />
          <text x={lambda / 2} y="-8" textAnchor="middle" fontSize="18" fontWeight="800" fill="#9a6a1d" fontFamily="Manrope Variable, sans-serif">λ</text>
        </g>
      </g>
    )
  } else {
    // free fall: strobe images every 0.1 s, the ball loops every 1.1 s
    const g = 260 // px/s² (drawing scale)
    const cycle = 1.15
    const tt = time % cycle
    const y0 = 70
    const fallY = (s: number) => y0 + (g * s * s) / 2
    const ghosts = Array.from({ length: 11 }, (_, i) => i * 0.1).filter(s => s <= Math.min(tt, 1.0))
    scene = (
      <g>
        <rect x="92" y="60" width="22" height="280" rx="4" fill="#fff" stroke="#e4ded2" />
        {Array.from({ length: 28 }, (_, i) => (
          <line key={i} x1={i % 5 ? 104 : 98} y1={66 + i * 10} x2="114" y2={66 + i * 10} stroke="#7b8692" strokeWidth="1" />
        ))}
        {ghosts.map(s => (
          <g key={s}>
            <circle cx={CX + 20} cy={fallY(s)} r="15" fill="#1d4e89" opacity="0.14" />
            <line x1="118" y1={fallY(s)} x2={CX - 2} y2={fallY(s)} stroke="#2aa9a3" strokeOpacity="0.45" strokeWidth="1" strokeDasharray="2 4" />
          </g>
        ))}
        <Ball id={id} cx={CX + 20} cy={fallY(Math.min(tt, 1.0))} r={17} tone="gold" />
        <rect x={CX - 60} y="342" width="160" height="8" rx="4" fill={`url(#${id}-metal)`} />
      </g>
    )
  }

  const orbit = `${id}-orbit`

  return (
    <div className={cn('flex w-full flex-col items-center', className)}>
      <svg
        ref={svgRef}
        viewBox="0 0 400 400"
        role="img"
        aria-label={`${tr(model.name)} — ${tr(L.model)}`}
        className={cn('w-full max-w-[290px] touch-none select-none rounded-full', model.draggable && 'cursor-grab active:cursor-grabbing', focusRing)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <style>{`
          .${orbit} { transform-box: view-box; transform-origin: ${CX}px ${CY}px; animation: ${orbit} 60s linear infinite; }
          @keyframes ${orbit} { to { transform: rotate(360deg); } }
          @media (prefers-reduced-motion: reduce) { .${orbit} { animation: none; } }
        `}</style>
        <defs>
          <BallGradients id={id} />
          <radialGradient id={`${id}-disc`} cx="0.5" cy="0.45" r="0.55">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.7" stopColor="#eef4f8" />
            <stop offset="1" stopColor="#e1ecf3" />
          </radialGradient>
          <linearGradient id={`${id}-metal`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3a6aa6" />
            <stop offset="1" stopColor="#0e2a4d" />
          </linearGradient>
          <linearGradient id={`${id}-lapis`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#3a6aa6" />
            <stop offset="1" stopColor="#0e2a4d" />
          </linearGradient>
          <clipPath id={`${id}-clip`}><circle cx={CX} cy={CY} r="175" /></clipPath>
        </defs>

        <circle cx={CX} cy={CY} r={176} fill={`url(#${id}-disc)`} />
        <circle cx={CX} cy={CY} r={176} fill="none" stroke="#d0a24a" strokeOpacity="0.45" strokeWidth="1.2" />
        <g className={orbit}>
          <ellipse cx={CX} cy={CY} rx={168} ry={62} fill="none" stroke="#d0a24a" strokeOpacity="0.3" strokeWidth="1.2" strokeDasharray="2 7" transform={`rotate(-28 ${CX} ${CY})`} />
        </g>
        <g clipPath={`url(#${id}-clip)`}>{scene}</g>
      </svg>

      <div className="mt-1 text-center" aria-live="polite">
        <p className="m-0 font-display text-2xl font-extrabold tracking-tight text-ink">{model.law}</p>
        <p className="m-0 mt-0.5 text-[13px] font-medium text-accent">{tr(model.name)}</p>
      </div>

      <div role="group" aria-label={tr(L.watch)} className="mt-2.5 flex flex-wrap justify-center gap-1.5">
        {MODELS.map((m, i) => (
          <button
            key={m.id}
            type="button"
            aria-pressed={i === index}
            onClick={() => select(i, true)}
            className={cn(
              'h-8 rounded-full px-3 text-[13px] font-bold transition-colors',
              i === index ? 'bg-brand text-white' : 'bg-chip text-ink-soft hover:bg-brand-soft hover:text-brand',
              focusRing,
            )}
          >
            {tr(m.chip)}
          </button>
        ))}
      </div>
      <p className="m-0 mt-1.5 min-h-4 text-xs text-ink-faint">{model.draggable ? tr(L.pull) : ' '}</p>
    </div>
  )
}

type Tone = 'gold' | 'red' | 'grey' | 'blue'
const TONES: Record<Tone, [string, string, string]> = {
  gold: ['#f6dc9c', '#d0a24a', '#7a5314'],
  red: ['#ffb1a3', '#d8473b', '#7a1c14'],
  grey: ['#d7dde4', '#8b96a3', '#3d4753'],
  blue: ['#a9c6f5', '#2f63b5', '#11305f'],
}

function BallGradients({ id }: { id: string }) {
  return (
    <>
      {(Object.keys(TONES) as Tone[]).map(t => (
        <radialGradient key={t} id={`${id}-${t}`} cx="0.38" cy="0.34" r="0.7">
          <stop offset="0" stopColor={TONES[t][0]} />
          <stop offset="0.5" stopColor={TONES[t][1]} />
          <stop offset="1" stopColor={TONES[t][2]} />
        </radialGradient>
      ))}
      <radialGradient id={`${id}-spec`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#fff" stopOpacity="0.85" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </radialGradient>
    </>
  )
}

function Ball({ id, cx, cy, r, tone, grab }: { id: string; cx: number; cy: number; r: number; tone: Tone; grab?: boolean }) {
  return (
    <g className={grab ? 'cursor-grab' : undefined}>
      <circle cx={cx} cy={cy} r={r} fill={`url(#${id}-${tone})`} stroke={TONES[tone][2]} strokeOpacity="0.35" strokeWidth="1" />
      <ellipse cx={cx - r * 0.32} cy={cy - r * 0.38} rx={r * 0.42} ry={r * 0.3} fill={`url(#${id}-spec)`} />
    </g>
  )
}
