/**
 * Physics lab stages: inline SVG, animated with requestAnimationFrame, real-time physics.
 * Each sim takes the current parameter value; the page shows readouts and the table.
 * Colours: the shared Samarkand tile palette (TILE) so physics looks like the chemistry lab.
 */
import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { TILE } from '../assets/art'
import { ALUMINIUM_RHO, RESISTOR_R, SPRING_K, WATER_RHO, type PhysicsSimId } from '../content/physics'
import { useLang } from '../i18n'
import type { Lang } from '../contracts/types'

type UnitKey = 'N' | 'V' | 's' | 'm' | 'g' | 'cm' | 'Ohm'
const UNITS: Record<UnitKey, Record<Lang, string>> = {
  N: { uz: 'N', ru: 'Н', en: 'N' },
  V: { uz: 'V', ru: 'В', en: 'V' },
  s: { uz: 's', ru: 'с', en: 's' },
  m: { uz: 'm', ru: 'м', en: 'm' },
  g: { uz: 'g', ru: 'г', en: 'g' },
  cm: { uz: 'sm', ru: 'см', en: 'cm' },
  Ohm: { uz: 'Om', ru: 'Ом', en: 'Ω' },
}
/** Fixed-digit number + unit in the current language (decimal comma for uz/ru). */
function useQ() {
  const { lang } = useLang()
  return (v: number, digits: number, unit: UnitKey) => {
    const s = v.toFixed(digits)
    return `${lang === 'en' ? s : s.replace('.', ',')} ${UNITS[unit][lang]}`
  }
}

const g = 9.8
const W = 640
const H = 420
const FLOOR = 392
const STEEL = '#6b7c90'
const STEEL_DARK = '#46566a'
const WOOD = '#b98a57'
const WOOD_DARK = '#8a6237'
const INK = '#16263b'

/** Seconds since mount, updated every animation frame (frozen at 0 when `run` is false). */
function useClock(run: boolean) {
  const [t, setT] = useState(0)
  useEffect(() => {
    if (!run) return
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      setT((now - start) / 1000)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [run])
  return t
}

/** Damped spring follow: value eases (with a small overshoot) towards `target`. */
function useSpringValue(target: number, instant: boolean, stiffness = 60, damping = 7) {
  const [v, setV] = useState(target)
  const state = useRef({ x: target, vel: 0 })
  useEffect(() => {
    if (instant) {
      state.current = { x: target, vel: 0 }
      setV(target)
      return
    }
    let raf = 0
    let last = performance.now()
    const tick = (now: number) => {
      const dt = Math.min(0.04, (now - last) / 1000)
      last = now
      const s = state.current
      const a = -stiffness * (s.x - target) - damping * s.vel
      s.vel += a * dt
      s.x += s.vel * dt
      setV(s.x)
      if (Math.abs(s.x - target) > 1e-4 || Math.abs(s.vel) > 1e-4) raf = requestAnimationFrame(tick)
      else setV(target)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, instant, stiffness, damping])
  return v
}

/* ───────────────────────── shared bits ───────────────────────── */
function Floor() {
  return (
    <g>
      <rect x="0" y={FLOOR} width={W} height={H - FLOOR} fill="#e7dcc6" />
      <rect x="0" y={FLOOR} width={W} height="3" fill="#cdbb98" />
    </g>
  )
}

/** Retort stand: base on the floor, vertical rod at x, horizontal arm at armY reaching to armX. */
function Stand({ x, armY, armX }: { x: number; armY: number; armX: number }) {
  return (
    <g>
      <rect x={x - 46} y={FLOOR - 12} width="110" height="12" rx="3" fill={STEEL_DARK} />
      <rect x={x - 4} y={armY - 14} width="8" height={FLOOR - armY + 2} rx="3" fill={STEEL} />
      <rect x={Math.min(x, armX) - 2} y={armY - 4} width={Math.abs(armX - x) + 8} height="8" rx="3" fill={STEEL} />
      <rect x={x - 9} y={armY - 9} width="18" height="18" rx="3" fill={STEEL_DARK} />
    </g>
  )
}

function Label({ x, y, children, anchor = 'middle', size = 15, color = INK }: { x: number | string; y: number | string; children: React.ReactNode; anchor?: 'start' | 'middle' | 'end'; size?: number; color?: string }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={700} fill={color} fontFamily="Manrope Variable, Inter Variable, sans-serif">
      {children}
    </text>
  )
}

/** Analog dial meter (ammeter / voltmeter) centred at cx, cy. */
function Dial({ cx, cy, r, letter, value, max, color }: { cx: number; cy: number; r: number; letter: string; value: number; max: number; color: string }) {
  const angle = (-60 + 120 * Math.min(1, Math.max(0, value / max))) * (Math.PI / 180)
  const ticks = Array.from({ length: 7 }, (_, i) => (-60 + i * 20) * (Math.PI / 180))
  return (
    <g>
      <circle cx={cx} cy={cy} r={r + 4} fill={STEEL_DARK} />
      <circle cx={cx} cy={cy} r={r} fill="#fbf7ee" />
      {ticks.map((a, i) => (
        <line key={i} x1={cx + Math.sin(a) * (r - 4)} y1={cy - Math.cos(a) * (r - 4)} x2={cx + Math.sin(a) * (r - 11)} y2={cy - Math.cos(a) * (r - 11)} stroke={INK} strokeWidth="1.6" />
      ))}
      <line x1={cx} y1={cy + 4} x2={cx + Math.sin(angle) * (r - 8)} y2={cy + 4 - Math.cos(angle) * (r - 8)} stroke={TILE.terracotta} strokeWidth="2.6" strokeLinecap="round" />
      <circle cx={cx} cy={cy + 4} r="3.4" fill={INK} />
      <Label x={cx} y={cy + r * 0.62} size={14} color={color}>{letter}</Label>
    </g>
  )
}

/* ───────────────────────── 1. Pendulum ───────────────────────── */
function Pendulum({ value, reduce }: { value: number; reduce: boolean }) {
  const t = useClock(!reduce)
  const len = useSpringValue(value, reduce, 30, 10)
  const px = 380
  const py = 58
  const Lpx = len * 230
  const T = 2 * Math.PI * Math.sqrt(Math.max(0.05, len) / g)
  const theta0 = (14 * Math.PI) / 180
  const th = theta0 * Math.cos((2 * Math.PI * t) / T)
  const bx = px + Lpx * Math.sin(th)
  const by = py + Lpx * Math.cos(th)
  return (
    <g>
      <Floor />
      <Stand x={200} armY={py} armX={px} />
      {/* swing arc + vertical reference */}
      <line x1={px} y1={py} x2={px} y2={py + Lpx + 30} stroke={TILE.lapis} strokeWidth="1.2" strokeDasharray="5 5" opacity="0.45" />
      <path
        d={`M${px + Lpx * Math.sin(-theta0)} ${py + Lpx * Math.cos(theta0)} A${Lpx} ${Lpx} 0 0 0 ${px + Lpx * Math.sin(theta0)} ${py + Lpx * Math.cos(theta0)}`}
        fill="none" stroke={TILE.gold} strokeWidth="1.4" strokeDasharray="3 5" opacity="0.8"
      />
      <line x1={px} y1={py} x2={bx} y2={by} stroke={INK} strokeWidth="1.6" />
      <circle cx={px} cy={py} r="4" fill={STEEL_DARK} />
      <circle cx={bx} cy={by} r="15" fill={TILE.lapis} />
      <circle cx={bx - 5} cy={by - 5} r="4.5" fill="#fff" opacity="0.35" />
      {/* length ruler */}
      <g opacity="0.9">
        <line x1={px + 150} y1={py} x2={px + 150} y2={py + Lpx} stroke={TILE.goldDeep} strokeWidth="1.5" />
        <line x1={px + 142} y1={py} x2={px + 158} y2={py} stroke={TILE.goldDeep} strokeWidth="1.5" />
        <line x1={px + 142} y1={py + Lpx} x2={px + 158} y2={py + Lpx} stroke={TILE.goldDeep} strokeWidth="1.5" />
        <Label x={px + 166} y={py + Lpx / 2 + 5} anchor="start" color={TILE.goldDeep}>l</Label>
      </g>
    </g>
  )
}

/* ───────────────────────── 2. Spring (Hooke) ───────────────────────── */
function Spring({ value, reduce }: { value: number; reduce: boolean }) {
  const PX_PER_CM = 14
  const top = 62
  const natural = 110
  const stretchCm = ((value / 1000) * g / SPRING_K) * 100
  const x = useSpringValue(stretchCm, reduce, 40, 3.2)
  const end = top + natural + x * PX_PER_CM
  const cx = 320
  const coils = 14
  const pts: string[] = [`M${cx} ${top}`, `L${cx} ${top + 10}`]
  const span = end - top - 20
  for (let i = 0; i < coils; i++) {
    const y = top + 10 + (span * (i + 0.5)) / coils
    pts.push(`L${cx + (i % 2 ? -16 : 16)} ${y}`)
  }
  pts.push(`L${cx} ${end - 10}`, `L${cx} ${end}`)
  const q = useQ()
  const massH = 22 + value / 9
  const massW = 46 + value / 12
  const zeroY = top + natural
  return (
    <g>
      <Floor />
      <Stand x={180} armY={top - 6} armX={cx + 20} />
      <path d={pts.join(' ')} fill="none" stroke={STEEL_DARK} strokeWidth="2.6" strokeLinejoin="round" />
      {/* hook + mass */}
      <path d={`M${cx} ${end} q0 8 -6 8`} fill="none" stroke={STEEL_DARK} strokeWidth="2.4" />
      <rect x={cx - massW / 2} y={end + 8} width={massW} height={massH} rx="5" fill={TILE.lapis} />
      <rect x={cx - massW / 2} y={end + 8} width={massW} height="5" rx="2" fill={TILE.lapisLight} />
      <Label x={cx} y={end + 8 + massH / 2 + 5} size={13} color="#fff">{q(value, 0, 'g')}</Label>
      {/* ruler (cm) */}
      <g>
        <rect x="420" y={zeroY - 10} width="44" height={20 * PX_PER_CM} rx="4" fill="#fbf2dd" stroke={TILE.goldDeep} strokeWidth="1" />
        {Array.from({ length: 19 }, (_, i) => (
          <g key={i}>
            <line x1="420" y1={zeroY + i * PX_PER_CM} x2={i % 5 === 0 ? 438 : 430} y2={zeroY + i * PX_PER_CM} stroke={INK} strokeWidth={i % 5 === 0 ? 1.4 : 0.9} />
            {i % 5 === 0 && <Label x={446} y={zeroY + i * PX_PER_CM + 4} anchor="start" size={11}>{i}</Label>}
          </g>
        ))}
        <line x1={cx + 26} y1={zeroY} x2="420" y2={zeroY} stroke={TILE.lapis} strokeWidth="1" strokeDasharray="4 4" opacity="0.5" />
        <line x1={cx + 26} y1={end} x2="420" y2={end} stroke={TILE.terracotta} strokeWidth="1.6" strokeDasharray="4 3" />
        <path d={`M414 ${end} l-9 -5 v10 z`} fill={TILE.terracotta} />
        <Label x={442} y={zeroY - 18} anchor="middle" size={12} color={TILE.goldDeep}>{q(0, 0, 'cm').replace('0 ', '')}</Label>
      </g>
    </g>
  )
}

/* ───────────────────────── 3. Ohm's law ───────────────────────── */
function Ohm({ value, reduce }: { value: number; reduce: boolean }) {
  const t = useClock(!reduce)
  const q = useQ()
  const I = value / RESISTOR_R
  // circuit rectangle
  const x0 = 120, y0 = 150, x1 = 520, y1 = 340
  const perim = 2 * (x1 - x0 + (y1 - y0))
  const pointAt = (d: number): [number, number] => {
    let s = ((d % perim) + perim) % perim
    const w = x1 - x0, h = y1 - y0
    if (s < w) return [x0 + s, y0]
    s -= w
    if (s < h) return [x1, y0 + s]
    s -= h
    if (s < w) return [x1 - s, y1]
    s -= w
    return [x0, y1 - s]
  }
  const speed = I * 40 // px per second, proportional to current
  const electrons = Array.from({ length: 22 }, (_, i) => pointAt((i * perim) / 22 + t * speed))
  const glow = Math.min(1, I / 3)
  return (
    <g>
      <rect x="40" y="20" width="560" height="372" rx="18" fill="#fffaf0" stroke="#e5d7bb" />
      {/* wires */}
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="none" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      {electrons.map(([ex, ey], i) => (
        <circle key={i} cx={ex} cy={ey} r="3.2" fill={TILE.turquoise} opacity={0.35 + glow * 0.6} />
      ))}
      {/* battery (left side) */}
      <rect x={x0 - 26} y="218" width="52" height="54" fill="#fffaf0" />
      <line x1={x0 - 22} y1="232" x2={x0 + 22} y2="232" stroke={INK} strokeWidth="3.5" />
      <line x1={x0 - 12} y1="246" x2={x0 + 12} y2="246" stroke={INK} strokeWidth="6" />
      <line x1={x0 - 22} y1="260" x2={x0 + 22} y2="260" stroke={INK} strokeWidth="3.5" />
      <Label x={x0 - 38} y="236" anchor="end" size={14} color={TILE.terracotta}>+</Label>
      <Label x={x0 - 38} y="266" anchor="end" size={14}>−</Label>
      <Label x={x0 + 34} y="252" anchor="start" size={14} color={TILE.lapis}>{q(value, 1, 'V')}</Label>
      {/* resistor (top) */}
      <rect x="282" y={y0 - 14} width="76" height="28" rx="4" fill="#efe3c9" stroke={INK} strokeWidth="2.4" />
      {[0, 1, 2].map(i => <rect key={i} x={296 + i * 18} y={y0 - 14} width="6" height="28" fill={[TILE.terracotta, TILE.gold, TILE.lapis][i]} />)}
      <Label x="320" y={y0 + 34} size={13}>{`R = ${q(RESISTOR_R, 0, 'Ohm')}`}</Label>
      {/* voltmeter in parallel with the resistor */}
      <path d={`M262 ${y0} V72 H286 M354 72 H378 V${y0}`} fill="none" stroke={INK} strokeWidth="2.4" />
      <circle cx="262" cy={y0} r="4" fill={INK} />
      <circle cx="378" cy={y0} r="4" fill={INK} />
      <Dial cx={320} cy={72} r={32} letter="V" value={value} max={12} color={TILE.lapis} />
      {/* ammeter in series (right side) */}
      <rect x={x1 - 44} y="200" width="88" height="90" fill="#fffaf0" />
      <Dial cx={x1} cy={245} r={38} letter="A" value={I} max={3} color={TILE.terracotta} />
      {/* key / switch at the bottom */}
      <circle cx="300" cy={y1} r="5" fill={INK} />
      <circle cx="340" cy={y1} r="5" fill={INK} />
    </g>
  )
}

/* ───────────────────────── 4. Archimedes ───────────────────────── */
function Archimedes({ value, dipped, reduce }: { value: number; dipped: boolean; reduce: boolean }) {
  const q = useQ()
  const d = useSpringValue(dipped ? 1 : 0, reduce, 14, 7.5)
  const side = 13 * Math.cbrt(value)
  const cx = 320
  const scaleTop = 40
  const beakerTop = 236
  const beakerBottom = FLOOR - 4
  const baseWater = 300
  // cube top in air vs fully submerged
  const airTop = 168
  const waterTop = 322 - side / 2
  const cubeTop = airTop + (waterTop - airTop) * Math.max(0, Math.min(1, d))
  const cubeBottom = cubeTop + side
  const beakerW = 190
  // water rises by the submerged volume
  const submergedFrac = Math.max(0, Math.min(1, (cubeBottom - baseWater) / side))
  const rise = (submergedFrac * value) / 30
  const waterY = baseWater - rise
  const vol = value * 1e-6
  const Pair = ALUMINIUM_RHO * g * vol
  const reading = Pair - WATER_RHO * g * vol * submergedFrac
  const SCALE_PX_PER_N = 12
  const pointerY = scaleTop + 22 + reading * SCALE_PX_PER_N
  return (
    <g>
      <Floor />
      <Stand x={170} armY={scaleTop} armX={cx + 10} />
      {/* dynamometer */}
      <rect x={cx - 22} y={scaleTop + 8} width="44" height="112" rx="8" fill="#fbf2dd" stroke={STEEL_DARK} strokeWidth="2" />
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i}>
          <line x1={cx - 16} y1={scaleTop + 22 + i * SCALE_PX_PER_N} x2={cx - 4} y2={scaleTop + 22 + i * SCALE_PX_PER_N} stroke={INK} strokeWidth="1.1" />
          <Label x={cx + 4} y={scaleTop + 26 + i * SCALE_PX_PER_N} anchor="start" size={9}>{i}</Label>
        </g>
      ))}
      <path d={`M${cx - 26} ${pointerY} l10 -5 v10 z`} fill={TILE.terracotta} />
      <line x1={cx - 16} y1={pointerY} x2={cx + 18} y2={pointerY} stroke={TILE.terracotta} strokeWidth="2" />
      <Label x={cx + 34} y={scaleTop + 66} anchor="start" size={14} color={TILE.terracotta}>{q(reading, 2, 'N')}</Label>
      <line x1={cx} y1={scaleTop + 120} x2={cx} y2={cubeTop} stroke={INK} strokeWidth="1.5" />
      {/* beaker + water */}
      <rect x={cx - beakerW / 2} y={waterY} width={beakerW} height={beakerBottom - waterY} fill={TILE.turquoiseLight} opacity="0.35" />
      <rect x={cx - beakerW / 2} y={waterY} width={beakerW} height="2.5" fill={TILE.turquoise} opacity="0.8" />
      {/* cube */}
      <rect x={cx - side / 2} y={cubeTop} width={side} height={side} rx="3" fill="#a9b6c4" stroke={STEEL_DARK} strokeWidth="1.6" />
      <rect x={cx - side / 2 + 3} y={cubeTop + 3} width={side - 6} height="4" rx="2" fill="#fff" opacity="0.5" />
      <Label x={cx} y={cubeTop + side / 2 + 5} size={11}>Al</Label>
      {/* water over the submerged part of the cube */}
      {submergedFrac > 0 && (
        <rect x={cx - side / 2} y={Math.max(cubeTop, waterY)} width={side} height={cubeBottom - Math.max(cubeTop, waterY)} fill={TILE.turquoiseLight} opacity="0.35" />
      )}
      <path d={`M${cx - beakerW / 2 - 4} ${beakerTop} V${beakerBottom} H${cx + beakerW / 2 + 4} V${beakerTop}`} fill="none" stroke={TILE.glass} strokeWidth="4" strokeLinejoin="round" />
      {[0, 1, 2, 3].map(i => <line key={i} x1={cx + beakerW / 2 - 18} y1={beakerBottom - 30 - i * 26} x2={cx + beakerW / 2} y2={beakerBottom - 30 - i * 26} stroke={TILE.glass} strokeWidth="1.5" />)}
    </g>
  )
}

/* ───────────────────────── 5. Free fall ───────────────────────── */
function FreeFall({ value, dropKey, reduce }: { value: number; dropKey: number; reduce: boolean }) {
  const q = useQ()
  const PX_PER_M = 62
  const ground = FLOOR - 2
  const r = 12
  const fallT = Math.sqrt((2 * value) / g)
  const [startAt, setStartAt] = useState<number | null>(null)
  const [now, setNow] = useState(0)
  useEffect(() => {
    if (dropKey === 0) return
    if (reduce) { setStartAt(-1); return }
    setStartAt(performance.now())
  }, [dropKey, reduce])
  // reset to the platform when the height changes
  useEffect(() => { setStartAt(null) }, [value])
  useEffect(() => {
    if (startAt === null || startAt < 0) return
    let raf = 0
    const tick = (n: number) => {
      setNow(n)
      if ((n - startAt) / 1000 < fallT + 0.05) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [startAt, fallT])
  const elapsed = startAt === null ? 0 : startAt < 0 ? fallT : Math.min(fallT, Math.max(0, (now - startAt) / 1000))
  const topY = ground - value * PX_PER_M
  const y = topY + 0.5 * g * elapsed * elapsed * PX_PER_M
  const bx = 330
  const ghosts: number[] = []
  if (startAt !== null) for (let s = 0.1; s < elapsed; s += 0.1) ghosts.push(topY + 0.5 * g * s * s * PX_PER_M)
  return (
    <g>
      <Floor />
      {/* height scale */}
      <rect x="150" y={ground - 5 * PX_PER_M - 8} width="40" height={5 * PX_PER_M + 8} rx="4" fill="#fbf2dd" stroke={TILE.goldDeep} />
      {Array.from({ length: 11 }, (_, i) => (
        <g key={i}>
          <line x1="190" y1={ground - i * 0.5 * PX_PER_M} x2={i % 2 === 0 ? 172 : 180} y2={ground - i * 0.5 * PX_PER_M} stroke={INK} strokeWidth={i % 2 === 0 ? 1.5 : 1} />
          {i % 2 === 0 && <Label x={164} y={ground - i * 0.5 * PX_PER_M + 4} anchor="end" size={11}>{q(i / 2, i % 2 ? 1 : 0, 'm')}</Label>}
        </g>
      ))}
      {/* release platform */}
      <rect x={bx - 70} y={topY + r} width="60" height="6" rx="2" fill={WOOD} />
      <rect x={bx - 74} y={topY + r - 2} width="6" height="12" rx="2" fill={WOOD_DARK} />
      <line x1="190" y1={topY + r} x2={bx - 74} y2={topY + r} stroke={TILE.terracotta} strokeWidth="1.2" strokeDasharray="4 4" />
      {/* stroboscope trail every 0.1 s */}
      {ghosts.map((gy, i) => <circle key={i} cx={bx} cy={gy} r={r} fill={TILE.lapis} opacity="0.13" />)}
      <circle cx={bx} cy={Math.min(y, ground - r)} r={r} fill={TILE.terracotta} />
      <circle cx={bx - 4} cy={Math.min(y, ground - r) - 4} r="3.5" fill="#fff" opacity="0.4" />
      {/* timer */}
      <rect x="440" y="44" width="120" height="48" rx="10" fill={INK} />
      <text x="500" y="76" textAnchor="middle" fontSize="22" fontWeight="700" fill={TILE.turquoiseLight} fontFamily="ui-monospace, monospace">
        {q(elapsed, 2, 's')}
      </text>
    </g>
  )
}

export interface PhysicsStageProps {
  sim: PhysicsSimId
  value: number
  /** Archimedes: body lowered into the water. */
  dipped?: boolean
  /** Free fall: increments on every drop. */
  dropKey?: number
  label: string
}

export function PhysicsStage({ sim, value, dipped = false, dropKey = 0, label }: PhysicsStageProps) {
  const reduce = useReducedMotion() ?? false
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className="block h-auto w-full max-h-full select-none">
      {sim === 'pendulum' && <Pendulum value={value} reduce={reduce} />}
      {sim === 'spring' && <Spring value={value} reduce={reduce} />}
      {sim === 'ohm' && <Ohm value={value} reduce={reduce} />}
      {sim === 'archimedes' && <Archimedes value={value} dipped={dipped} reduce={reduce} />}
      {sim === 'freefall' && <FreeFall value={value} dropKey={dropKey} reduce={reduce} />}
    </svg>
  )
}
