/**
 * Physics lab stages: inline SVG, animated with requestAnimationFrame, real-time physics.
 * Each sim takes the current parameter value; the page shows readouts and the table.
 * Colours: the shared Samarkand tile palette (TILE) so physics looks like the chemistry lab.
 */
import { useEffect, useId, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { TILE } from '../assets/art'
import {
  ALUMINIUM_RHO, BALL_ACCEL, DENSITY_BODIES, LAMP_R, LAMP_U, MIX_COLD_M, MIX_COLD_T, MIX_HOT_T, RESISTOR_R, RHEOSTAT_U, SPRING_K, WATER_RHO,
  mixTemp, type PhysicsSimId,
} from '../content/physics'
import { useLang } from '../i18n'
import type { Lang } from '../contracts/types'
import {
  CIRCUIT_R1, CIRCUIT_U, GLASS_N, JOULE_R, JOULE_T, JOULE_T0, JOULE_M, LENS_F, FUEL_Q, FUEL_MW, FUEL_T0, BAL_C_AL, BAL_MW, BAL_TW, BAL_TJ,
  CELL_E, CELL_R, cellBank, emNails,
} from '../content/physics/grade8'
import {
  CART_F, CART_S, COLLISION_M1, COLLISION_V1, DROP_LIQUIDS, DROP_N, INCLINE_L, INCLINE_MU, OSC_K, dropsMass, oilFilm, satPressure, wetBulb,
} from '../content/physics/grade9'
import { EFF_L, EMF_E, EMF_R, GAS_P0, GAS_T0, GAS_V0, PEND_N, PROJ_V0, diodeCurrent, inclinePull, projectile } from '../content/physics/grade10'
import { IND_K, IND_N, IND_V, LAMBDA_RED, LAMBDA_VIOLET, LUX_I1, LUX_R, RES_R, gratingB, rlc } from '../content/physics/grade11'
import { C_WATER } from '../content/physics/shared'

type UnitKey = 'N' | 'V' | 's' | 'm' | 'g' | 'cm' | 'mm' | 'Ohm' | 'ml' | 'C' | 'deg' | 'A' | 'kJ' | 'kg' | 'ms' | 'kgms' | 'kPa' | 'mV' | 'mA' | 'Hz' | 'lx' | 'cd'
const UNITS: Record<UnitKey, Record<Lang, string>> = {
  A: { uz: 'A', ru: 'А', en: 'A' },
  mA: { uz: 'mA', ru: 'мА', en: 'mA' },
  Hz: { uz: 'Gs', ru: 'Гц', en: 'Hz' },
  lx: { uz: 'lk', ru: 'лк', en: 'lx' },
  cd: { uz: 'kd', ru: 'кд', en: 'cd' },
  kJ: { uz: 'kJ', ru: 'кДж', en: 'kJ' },
  kg: { uz: 'kg', ru: 'кг', en: 'kg' },
  ms: { uz: 'm/s', ru: 'м/с', en: 'm/s' },
  kgms: { uz: 'kg·m/s', ru: 'кг·м/с', en: 'kg·m/s' },
  kPa: { uz: 'kPa', ru: 'кПа', en: 'kPa' },
  mV: { uz: 'mV', ru: 'мВ', en: 'mV' },
  C: { uz: '°C', ru: '°C', en: '°C' },
  deg: { uz: '°', ru: '°', en: '°' },
  ml: { uz: 'ml', ru: 'мл', en: 'mL' },
  N: { uz: 'N', ru: 'Н', en: 'N' },
  V: { uz: 'V', ru: 'В', en: 'V' },
  s: { uz: 's', ru: 'с', en: 's' },
  m: { uz: 'm', ru: 'м', en: 'm' },
  g: { uz: 'g', ru: 'г', en: 'g' },
  cm: { uz: 'sm', ru: 'см', en: 'cm' },
  mm: { uz: 'mm', ru: 'мм', en: 'mm' },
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
/** Is this apparatus part on the bench? (all parts are present when the lab has no assembly step) */
type Has = (id: string) => boolean

/**
 * count = 0: the bob swings all the time (period lab).
 * count = N (grade 10, topic 24): the bob hangs still; every run pulls it aside, releases it and times N full swings
 * with the stopwatch (a measuring tape hangs from the arm).
 */
function Pendulum({ value, reduce, has, runKey = 0, count = 0 }: { value: number; reduce: boolean; has: Has; runKey?: number; count?: number }) {
  const q = useQ()
  const counting = count > 0
  const t = useClock(!reduce && !counting)
  const len = useSpringValue(value, reduce, 30, 10)
  const px = 380
  const py = 58
  const Lpx = len * 230
  const T = 2 * Math.PI * Math.sqrt(Math.max(0.05, len) / g)
  const Tv = 2 * Math.PI * Math.sqrt(value / g)
  const run = useRun(runKey, count * Tv, reduce, value)
  const theta0 = ((counting ? 10 : 14) * Math.PI) / 180
  const th = counting
    ? (run.started ? theta0 * Math.cos((2 * Math.PI * run.elapsed) / Tv) : 0)
    : theta0 * Math.cos((2 * Math.PI * t) / T)
  const swings = counting ? Math.min(count, Math.floor(run.elapsed / Tv + 1e-6)) : 0
  const bx = px + Lpx * Math.sin(th)
  const by = py + Lpx * Math.cos(th)
  const tapeX = px - 118
  return (
    <g>
      <Floor />
      {has('stand') && <Stand x={200} armY={py} armX={px} />}
      {counting && has('stand') && has('ruler') && <g>
        {/* measuring tape hanging from the arm; the dashed line marks the centre of the bob at rest */}
        <rect x={tapeX} y={py + 4} width="18" height={Lpx + 14} fill="#fbf2dd" stroke={TILE.goldDeep} strokeWidth="1" />
        {Array.from({ length: Math.floor(len * 10 + 1e-6) + 1 }, (_, i) => (
          <g key={i}>
            <line x1={tapeX} y1={py + i * 23} x2={tapeX + (i % 2 === 0 ? 10 : 6)} y2={py + i * 23} stroke={INK} strokeWidth="1.1" />
            {i % 2 === 0 && i > 0 && <Label x={tapeX - 4} y={py + i * 23 + 4} anchor="end" size={10}>{q(i / 10, 1, 'm')}</Label>}
          </g>
        ))}
        {has('bob') && <line x1={tapeX + 18} y1={py + Lpx} x2={px - 16} y2={py + Lpx} stroke={TILE.terracotta} strokeWidth="1.2" strokeDasharray="4 4" />}
        <Label x={tapeX + 9} y={py + Lpx + 34} size={13} color={TILE.goldDeep}>{`l = ${q(value, 1, 'm')}`}</Label>
      </g>}
      {counting && has('stopwatch') && <g>
        <Timer x={470} y={44} seconds={run.elapsed} />
        <Label x={530} y={118} size={15}>{`N = ${swings}`}</Label>
      </g>}
      {has('bob') && <g>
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
      {!counting && <g opacity="0.9">
        <line x1={px + 150} y1={py} x2={px + 150} y2={py + Lpx} stroke={TILE.goldDeep} strokeWidth="1.5" />
        <line x1={px + 142} y1={py} x2={px + 158} y2={py} stroke={TILE.goldDeep} strokeWidth="1.5" />
        <line x1={px + 142} y1={py + Lpx} x2={px + 158} y2={py + Lpx} stroke={TILE.goldDeep} strokeWidth="1.5" />
        <Label x={px + 166} y={py + Lpx / 2 + 5} anchor="start" color={TILE.goldDeep}>l</Label>
      </g>}
      </g>}
    </g>
  )
}

/* ───────────────────────── 2. Spring (Hooke) ───────────────────────── */
function Spring({ value, reduce, has }: { value: number; reduce: boolean; has: Has }) {
  const PX_PER_CM = 14
  const top = 62
  const natural = 110
  const stretchCm = has('weight') ? ((value / 1000) * g / SPRING_K) * 100 : 0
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
      {has('stand') && <Stand x={180} armY={top - 6} armX={cx + 20} />}
      {has('spring') && <path d={pts.join(' ')} fill="none" stroke={STEEL_DARK} strokeWidth="2.6" strokeLinejoin="round" />}
      {/* hook + mass */}
      {has('spring') && <path d={`M${cx} ${end} q0 8 -6 8`} fill="none" stroke={STEEL_DARK} strokeWidth="2.4" />}
      {has('weight') && <g>
      <rect x={cx - massW / 2} y={end + 8} width={massW} height={massH} rx="5" fill={TILE.lapis} />
      <rect x={cx - massW / 2} y={end + 8} width={massW} height="5" rx="2" fill={TILE.lapisLight} />
      <Label x={cx} y={end + 8 + massH / 2 + 5} size={13} color="#fff">{q(value, 0, 'g')}</Label>
      </g>}
      {/* ruler (cm) */}
      {has('ruler') && <g>
        <rect x="420" y={zeroY - 10} width="44" height={20 * PX_PER_CM} rx="4" fill="#fbf2dd" stroke={TILE.goldDeep} strokeWidth="1" />
        {Array.from({ length: 19 }, (_, i) => (
          <g key={i}>
            <line x1="420" y1={zeroY + i * PX_PER_CM} x2={i % 5 === 0 ? 438 : 430} y2={zeroY + i * PX_PER_CM} stroke={INK} strokeWidth={i % 5 === 0 ? 1.4 : 0.9} />
            {i % 5 === 0 && <Label x={446} y={zeroY + i * PX_PER_CM + 4} anchor="start" size={11}>{i}</Label>}
          </g>
        ))}
        {has('spring') && <g>
        <line x1={cx + 26} y1={zeroY} x2="420" y2={zeroY} stroke={TILE.lapis} strokeWidth="1" strokeDasharray="4 4" opacity="0.5" />
        <line x1={cx + 26} y1={end} x2="420" y2={end} stroke={TILE.terracotta} strokeWidth="1.6" strokeDasharray="4 3" />
        <path d={`M414 ${end} l-9 -5 v10 z`} fill={TILE.terracotta} />
        </g>}
        <Label x={442} y={zeroY - 18} anchor="middle" size={12} color={TILE.goldDeep}>{q(0, 0, 'cm').replace('0 ', '')}</Label>
      </g>}
    </g>
  )
}

/* ───────────────────────── 3. Ohm's law ───────────────────────── */
/** value = U with R fixed (ohm), or value = R with U fixed (rheostat). */
function Ohm({ value, rheostat = false, reduce, has }: { value: number; rheostat?: boolean; reduce: boolean; has: Has }) {
  const U = rheostat ? RHEOSTAT_U : value
  const R = rheostat ? value : RESISTOR_R
  return <OhmCircuit U={U} R={R} rheostat={rheostat} slider={(R - 2) / 10} reduce={reduce} has={has} />
}

/** Lab 56: bulb in series with a rheostat; value = rheostat resistance (0–20 Ω). */
function LampCircuit({ value, reduce, has }: { value: number; reduce: boolean; has: Has }) {
  return <OhmCircuit U={LAMP_U} R={LAMP_R + value} rheostat lamp rheoR={value} slider={value / 20} reduce={reduce} has={has} />
}

function OhmCircuit({ U, R, rheostat, lamp = false, rheoR = 0, slider, reduce, has }: {
  U: number; R: number; rheostat: boolean; lamp?: boolean; rheoR?: number; slider: number; reduce: boolean; has: Has
}) {
  const loadId = rheostat ? 'rheostat' : 'resistor'
  // current flows only through a closed circuit: source, load(s), ammeter and a closed key
  const closed = has('battery') && has(loadId) && has('ammeter') && has('key') && (!lamp || has('lamp'))
  const value = has('battery') ? U : 0
  const t = useClock(!reduce && closed)
  const q = useQ()
  const I = closed ? U / R : 0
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
      {closed && electrons.map(([ex, ey], i) => (
        <circle key={i} cx={ex} cy={ey} r="3.2" fill={TILE.turquoise} opacity={0.35 + glow * 0.6} />
      ))}
      {/* gaps in the wire where a part is still missing */}
      {!has('battery') && <rect x={x0 - 26} y="218" width="52" height="54" fill="#fffaf0" />}
      {!has(loadId) && <rect x="262" y={y0 - 16} width="116" height="32" fill="#fffaf0" />}
      {!has('ammeter') && <rect x={x1 - 44} y="200" width="88" height="90" fill="#fffaf0" />}
      {/* battery (left side) */}
      {has('battery') && <g>
      <rect x={x0 - 26} y="218" width="52" height="54" fill="#fffaf0" />
      <line x1={x0 - 22} y1="232" x2={x0 + 22} y2="232" stroke={INK} strokeWidth="3.5" />
      <line x1={x0 - 12} y1="246" x2={x0 + 12} y2="246" stroke={INK} strokeWidth="6" />
      <line x1={x0 - 22} y1="260" x2={x0 + 22} y2="260" stroke={INK} strokeWidth="3.5" />
      <Label x={x0 - 38} y="236" anchor="end" size={14} color={TILE.terracotta}>+</Label>
      <Label x={x0 - 38} y="266" anchor="end" size={14}>−</Label>
      <Label x={x0 + 34} y="252" anchor="start" size={14} color={TILE.lapis}>{q(value, 1, 'V')}</Label>
      </g>}
      {/* resistor (top) */}
      {!has(loadId) ? null : rheostat ? (
        <g>
          {/* rheostat: coil + sliding contact; the slider position follows R */}
          <rect x="268" y={y0 - 12} width="104" height="24" rx="4" fill="#efe3c9" stroke={INK} strokeWidth="2.4" />
          {Array.from({ length: 16 }, (_, i) => <line key={i} x1={274 + i * 6} y1={y0 - 10} x2={274 + i * 6} y2={y0 + 10} stroke={TILE.goldDeep} strokeWidth="1.6" />)}
          <path d={`M${272 + slider * 96} ${y0 - 30} v14 l-5 -6 m5 6 l5 -6`} fill="none" stroke={TILE.terracotta} strokeWidth="2.6" strokeLinecap="round" />
          <rect x={264 + slider * 96} y={y0 - 40} width="16" height="10" rx="2" fill={TILE.terracotta} />
        </g>
      ) : (
        <g>
          <rect x="282" y={y0 - 14} width="76" height="28" rx="4" fill="#efe3c9" stroke={INK} strokeWidth="2.4" />
          {[0, 1, 2].map(i => <rect key={i} x={296 + i * 18} y={y0 - 14} width="6" height="28" fill={[TILE.terracotta, TILE.gold, TILE.lapis][i]} />)}
        </g>
      )}
      {has(loadId) && <Label x="320" y={y0 + 34} size={13}>{lamp ? `Rᵣ = ${q(rheoR, 0, 'Ohm')}` : `R = ${q(R, 0, 'Ohm')}`}</Label>}
      {/* bulb in series (bottom right) */}
      {lamp && <rect x="400" y={y1 - 34} width="70" height="58" fill="#fffaf0" />}
      {lamp && has('lamp') && (() => {
        const glowL = Math.min(1, I / 1.5)
        const lx = 435, ly = y1
        return (
          <g>
            {closed && <circle cx={lx} cy={ly - 4} r={18 + glowL * 26} fill={TILE.gold} opacity={0.12 + glowL * 0.35} />}
            <line x1="400" y1={ly} x2={lx - 10} y2={ly} stroke={INK} strokeWidth="3" />
            <line x1={lx + 10} y1={ly} x2="470" y2={ly} stroke={INK} strokeWidth="3" />
            <circle cx={lx} cy={ly - 4} r="17" fill={closed ? `rgb(250 ${200 + glowL * 40} ${80 + glowL * 60})` : '#f3ede0'} stroke={INK} strokeWidth="2.4" />
            <path d={`M${lx - 9} ${ly + 4} l6 -14 l3 6 l3 -6 l6 14`} fill="none" stroke={closed ? TILE.terracotta : STEEL_DARK} strokeWidth="1.8" strokeLinejoin="round" />
            <Label x={lx} y={ly + 34} size={12}>{`Rₗ = ${q(LAMP_R, 0, 'Ohm')}`}</Label>
          </g>
        )
      })()}
      {/* voltmeter in parallel with the resistor */}
      {!lamp && has('voltmeter') && <g>
      <path d={`M262 ${y0} V72 H286 M354 72 H378 V${y0}`} fill="none" stroke={INK} strokeWidth="2.4" />
      <circle cx="262" cy={y0} r="4" fill={INK} />
      <circle cx="378" cy={y0} r="4" fill={INK} />
      <Dial cx={320} cy={72} r={32} letter="V" value={closed ? value : 0} max={12} color={TILE.lapis} />
      </g>}
      {/* ammeter in series (right side) */}
      {has('ammeter') && <g>
      <rect x={x1 - 44} y="200" width="88" height="90" fill="#fffaf0" />
      <Dial cx={x1} cy={245} r={38} letter="A" value={I} max={lamp ? 1.5 : 3} color={TILE.terracotta} />
      </g>}
      {/* key / switch at the bottom: open gap until the key is placed */}
      <rect x="296" y={y1 - 6} width="48" height="12" fill="#fffaf0" />
      <circle cx="300" cy={y1} r="5" fill={INK} />
      <circle cx="340" cy={y1} r="5" fill={INK} />
      {has('key') && <g>
        <line x1="300" y1={y1} x2="340" y2={y1 - 3} stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
        <rect x="314" y={y1 - 16} width="12" height="12" rx="3" fill={TILE.terracotta} />
      </g>}
    </g>
  )
}

/* ───────────────────────── 4. Archimedes ───────────────────────── */
function Archimedes({ value, dipped, reduce, has }: { value: number; dipped: boolean; reduce: boolean; has: Has }) {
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
  const submergedFrac = has('beaker') && has('body') ? Math.max(0, Math.min(1, (cubeBottom - baseWater) / side)) : 0
  const rise = (submergedFrac * value) / 30
  const waterY = baseWater - rise
  const vol = has('body') ? value * 1e-6 : 0
  const Pair = ALUMINIUM_RHO * g * vol
  const reading = Pair - WATER_RHO * g * vol * submergedFrac
  const SCALE_PX_PER_N = 12
  const pointerY = scaleTop + 22 + reading * SCALE_PX_PER_N
  return (
    <g>
      <Floor />
      {has('stand') && <Stand x={170} armY={scaleTop} armX={cx + 10} />}
      {/* dynamometer */}
      {has('dynamometer') && <g>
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
      </g>}
      {/* beaker + water */}
      {has('beaker') && <g>
      <rect x={cx - beakerW / 2} y={waterY} width={beakerW} height={beakerBottom - waterY} fill={TILE.turquoiseLight} opacity="0.35" />
      <rect x={cx - beakerW / 2} y={waterY} width={beakerW} height="2.5" fill={TILE.turquoise} opacity="0.8" />
      </g>}
      {/* cube on its thread */}
      {has('body') && <g>
      <line x1={cx} y1={scaleTop + 120} x2={cx} y2={cubeTop} stroke={INK} strokeWidth="1.5" />
      <rect x={cx - side / 2} y={cubeTop} width={side} height={side} rx="3" fill="#a9b6c4" stroke={STEEL_DARK} strokeWidth="1.6" />
      <rect x={cx - side / 2 + 3} y={cubeTop + 3} width={side - 6} height="4" rx="2" fill="#fff" opacity="0.5" />
      <Label x={cx} y={cubeTop + side / 2 + 5} size={11}>Al</Label>
      </g>}
      {/* water over the submerged part of the cube */}
      {submergedFrac > 0 && (
        <rect x={cx - side / 2} y={Math.max(cubeTop, waterY)} width={side} height={cubeBottom - Math.max(cubeTop, waterY)} fill={TILE.turquoiseLight} opacity="0.35" />
      )}
      {has('beaker') && <g>
      <path d={`M${cx - beakerW / 2 - 4} ${beakerTop} V${beakerBottom} H${cx + beakerW / 2 + 4} V${beakerTop}`} fill="none" stroke={TILE.glass} strokeWidth="4" strokeLinejoin="round" />
      {[0, 1, 2, 3].map(i => <line key={i} x1={cx + beakerW / 2 - 18} y1={beakerBottom - 30 - i * 26} x2={cx + beakerW / 2} y2={beakerBottom - 30 - i * 26} stroke={TILE.glass} strokeWidth="1.5" />)}
      </g>}
    </g>
  )
}

/* ───────────────────────── 5. Free fall ───────────────────────── */
function FreeFall({ value, dropKey, reduce, has }: { value: number; dropKey: number; reduce: boolean; has: Has }) {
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
      {has('ruler') && <g>
      <rect x="150" y={ground - 5 * PX_PER_M - 8} width="40" height={5 * PX_PER_M + 8} rx="4" fill="#fbf2dd" stroke={TILE.goldDeep} />
      {Array.from({ length: 11 }, (_, i) => (
        <g key={i}>
          <line x1="190" y1={ground - i * 0.5 * PX_PER_M} x2={i % 2 === 0 ? 172 : 180} y2={ground - i * 0.5 * PX_PER_M} stroke={INK} strokeWidth={i % 2 === 0 ? 1.5 : 1} />
          {i % 2 === 0 && <Label x={164} y={ground - i * 0.5 * PX_PER_M + 4} anchor="end" size={11}>{q(i / 2, i % 2 ? 1 : 0, 'm')}</Label>}
        </g>
      ))}
      </g>}
      {/* release platform */}
      {has('platform') && <g>
      <rect x={bx - 70} y={topY + r} width="60" height="6" rx="2" fill={WOOD} />
      <rect x={bx - 74} y={topY + r - 2} width="6" height="12" rx="2" fill={WOOD_DARK} />
      {has('ruler') && <line x1="190" y1={topY + r} x2={bx - 74} y2={topY + r} stroke={TILE.terracotta} strokeWidth="1.2" strokeDasharray="4 4" />}
      </g>}
      {/* stroboscope trail every 0.1 s */}
      {has('ball') && <g>
      {ghosts.map((gy, i) => <circle key={i} cx={bx} cy={gy} r={r} fill={TILE.lapis} opacity="0.13" />)}
      <circle cx={bx} cy={Math.min(y, ground - r)} r={r} fill={TILE.terracotta} />
      <circle cx={bx - 4} cy={Math.min(y, ground - r) - 4} r="3.5" fill="#fff" opacity="0.4" />
      </g>}
      {/* timer */}
      {has('stopwatch') && <g>
      <rect x="440" y="44" width="120" height="48" rx="10" fill={INK} />
      <text x="500" y="76" textAnchor="middle" fontSize="22" fontWeight="700" fill={TILE.turquoiseLight} fontFamily="ui-monospace, monospace">
        {q(elapsed, 2, 's')}
      </text>
      </g>}
    </g>
  )
}

/** Elapsed seconds of a run started by `runKey` (0 = not started), capped at `duration`; resets when `resetOn` changes. */
function useRun(runKey: number, duration: number, reduce: boolean, resetOn: unknown) {
  const [startAt, setStartAt] = useState<number | null>(null)
  const [now, setNow] = useState(0)
  useEffect(() => {
    if (runKey === 0) return
    setStartAt(reduce ? -1 : performance.now())
  }, [runKey, reduce])
  useEffect(() => { setStartAt(null) }, [resetOn])
  useEffect(() => {
    if (startAt === null || startAt < 0) return
    let raf = 0
    const tick = (n: number) => {
      setNow(n)
      if ((n - startAt) / 1000 < duration + 0.05) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [startAt, duration])
  const started = startAt !== null
  const elapsed = startAt === null ? 0 : startAt < 0 ? duration : Math.min(duration, Math.max(0, (now - startAt) / 1000))
  return { started, elapsed }
}

function Timer({ x, y, seconds }: { x: number; y: number; seconds: number }) {
  const q = useQ()
  return (
    <g>
      <rect x={x} y={y} width="120" height="48" rx="10" fill={INK} />
      <text x={x + 60} y={y + 32} textAnchor="middle" fontSize="22" fontWeight="700" fill={TILE.turquoiseLight} fontFamily="ui-monospace, monospace">
        {q(seconds, 2, 's')}
      </text>
    </g>
  )
}

/* ───────────────────────── 6. Rolling ball on an inclined chute (average speed) ───────────────────────── */
function Chute({ value, runKey, reduce, has }: { value: number; runKey: number; reduce: boolean; has: Has }) {
  const q = useQ()
  const LEN_M = 1.3
  const A: [number, number] = [70, 120]
  const B: [number, number] = [590, 330]
  const lenPx = Math.hypot(B[0] - A[0], B[1] - A[1])
  const ux = (B[0] - A[0]) / lenPx
  const uy = (B[1] - A[1]) / lenPx
  const pxPerM = lenPx / LEN_M
  const nx = uy, ny = -ux // normal pointing up-right of the chute
  const at = (m: number, lift = 0): [number, number] => [A[0] + ux * m * pxPerM + nx * lift, A[1] + uy * m * pxPerM + ny * lift]
  const r = 11
  const fallT = Math.sqrt((2 * value) / BALL_ACCEL)
  const { started, elapsed } = useRun(runKey, fallT, reduce, value)
  const s = 0.5 * BALL_ACCEL * elapsed * elapsed
  const [bx, by] = at(Math.min(s, value) + 0.0, r + 3)
  const ghosts: number[] = []
  if (started) for (let tt = 0.25; tt < elapsed; tt += 0.25) ghosts.push(0.5 * BALL_ACCEL * tt * tt)
  const [sx, sy] = at(value, 0)
  const angle = (Math.atan2(uy, ux) * 180) / Math.PI
  return (
    <g>
      <Floor />
      {/* support */}
      {has('supports') && <g>
      <rect x={A[0] - 14} y={A[1] + 8} width="14" height={FLOOR - A[1] - 8} rx="3" fill={WOOD_DARK} />
      <rect x={B[0] - 8} y={B[1] + 6} width="12" height={FLOOR - B[1] - 6} rx="3" fill={WOOD_DARK} />
      </g>}
      {/* chute */}
      {has('chute') && <g transform={`rotate(${angle} ${A[0]} ${A[1]})`}>
        <rect x={A[0]} y={A[1]} width={lenPx} height="12" rx="3" fill={WOOD} />
        <rect x={A[0]} y={A[1] - 3} width={lenPx} height="4" rx="2" fill={WOOD_DARK} />
        {Array.from({ length: 14 }, (_, i) => (
          <g key={i}>
            <line x1={A[0] + i * 0.1 * pxPerM} y1={A[1] + 2} x2={A[0] + i * 0.1 * pxPerM} y2={A[1] + (i % 2 === 0 ? 12 : 7)} stroke={INK} strokeWidth="1" />
            {i % 2 === 0 && i > 0 && (
              <text x={A[0] + i * 0.1 * pxPerM} y={A[1] + 26} textAnchor="middle" fontSize="11" fontWeight="700" fill={INK} fontFamily="Manrope Variable, sans-serif">{q(i / 10, 1, 'm')}</text>
            )}
          </g>
        ))}
      </g>}
      {/* stopper at distance s */}
      {has('stopper') && <g transform={`rotate(${angle} ${sx} ${sy})`}>
        <rect x={sx} y={sy - 30} width="10" height="30" rx="2" fill={TILE.terracotta} />
      </g>}
      {/* stroboscope trail every 0.25 s */}
      {has('ball') && <g>
      {ghosts.map((gs, i) => { const [gx, gy] = at(gs, r + 3); return <circle key={i} cx={gx} cy={gy} r={r} fill={TILE.lapis} opacity="0.14" /> })}
      <circle cx={bx} cy={by} r={r} fill={TILE.lapis} />
      <circle cx={bx - 4} cy={by - 4} r="3.4" fill="#fff" opacity="0.4" />
      </g>}
      {has('stopwatch') && <Timer x={470} y={44} seconds={elapsed} />}
    </g>
  )
}

/* ───────────────────────── 7. Density: electronic scale + measuring cylinder ───────────────────────── */
function BodyShape({ kind, x, y, color }: { kind: 'cube' | 'cylinder' | 'sphere' | 'bar'; x: number; y: number; color: string }) {
  // (x, y) = bottom centre
  if (kind === 'sphere') return <g><circle cx={x} cy={y - 15} r="15" fill={color} /><circle cx={x - 5} cy={y - 20} r="4" fill="#fff" opacity="0.35" /></g>
  if (kind === 'cylinder') return <g><rect x={x - 10} y={y - 40} width="20" height="40" rx="3" fill={color} /><ellipse cx={x} cy={y - 40} rx="10" ry="3.5" fill="#fff" opacity="0.3" /></g>
  if (kind === 'bar') return <rect x={x - 10} y={y - 46} width="20" height="46" rx="2" fill={color} opacity="0.85" />
  return <g><rect x={x - 15} y={y - 30} width="30" height="30" rx="2" fill={color} /><rect x={x - 15} y={y - 30} width="30" height="5" fill="#fff" opacity="0.3" /></g>
}

function Density({ value, dipped, reduce, has }: { value: number; dipped: boolean; reduce: boolean; has: Has }) {
  const q = useQ()
  const body = DENSITY_BODIES[Math.max(0, Math.min(DENSITY_BODIES.length - 1, Math.round(value)))]
  const d = useSpringValue(dipped ? 1 : 0, reduce, 16, 8)
  // measuring cylinder: 0..100 ml over 220 px
  const cylX = 450, cylTop = 110, cylBottom = FLOOR - 10, cylW = 64
  const pxPerMl = (cylBottom - cylTop - 20) / 100
  const inCyl = d > 0.98 && has('body')
  const level = has('water') ? 50 + (inCyl ? body.volume : 0) : 0
  const waterY = cylBottom - level * pxPerMl
  // body path: scale pan (180, 300) → arc → cylinder bottom
  const sx = 180, sy = 300
  const ex = cylX, ey = cylBottom - 4
  const px = sx + (ex - sx) * d
  const py = sy + (ey - sy) * d - Math.sin(Math.PI * d) * 220
  const reading = d < 0.02 && has('body') ? body.mass : 0
  return (
    <g>
      <Floor />
      {/* electronic scale */}
      {has('scale') && <g>
      <rect x="110" y="304" width="140" height="70" rx="10" fill="#dfe5ec" stroke={STEEL_DARK} strokeWidth="2" />
      <rect x="120" y="296" width="120" height="10" rx="4" fill={STEEL} />
      <rect x="128" y="324" width="104" height="34" rx="6" fill={INK} />
      <text x="180" y="348" textAnchor="middle" fontSize="18" fontWeight="700" fill={TILE.turquoiseLight} fontFamily="ui-monospace, monospace">{q(reading, 1, 'g')}</text>
      </g>}
      {/* measuring cylinder */}
      {has('water') && <g>
      <rect x={cylX - cylW / 2} y={waterY} width={cylW} height={cylBottom - waterY} fill={TILE.turquoiseLight} opacity="0.35" />
      <rect x={cylX - cylW / 2} y={waterY} width={cylW} height="2.5" fill={TILE.turquoise} opacity="0.8" />
      </g>}
      {has('cylinder') && <g>
      <path d={`M${cylX - cylW / 2 - 3} ${cylTop} V${cylBottom} H${cylX + cylW / 2 + 3} V${cylTop}`} fill="none" stroke={TILE.glass} strokeWidth="4" strokeLinejoin="round" />
      <rect x={cylX - cylW / 2 - 18} y={cylBottom} width={cylW + 36} height="8" rx="3" fill={TILE.glass} />
      {Array.from({ length: 11 }, (_, i) => (
        <g key={i}>
          <line x1={cylX + cylW / 2 - 14} y1={cylBottom - i * 10 * pxPerMl} x2={cylX + cylW / 2} y2={cylBottom - i * 10 * pxPerMl} stroke={INK} strokeWidth="1.2" />
          {i % 2 === 0 && <Label x={cylX + cylW / 2 + 8} y={cylBottom - i * 10 * pxPerMl + 4} anchor="start" size={11}>{i * 10}</Label>}
        </g>
      ))}
      <Label x={cylX + cylW / 2 + 8} y={cylTop - 8} anchor="start" size={12} color={TILE.goldDeep}>{q(0, 0, 'ml').replace('0 ', '')}</Label>
      </g>}
      {has('water') && <g>
      <line x1={cylX - cylW / 2 - 30} y1={waterY} x2={cylX - cylW / 2 - 4} y2={waterY} stroke={TILE.terracotta} strokeWidth="1.6" strokeDasharray="4 3" />
      <Label x={cylX - cylW / 2 - 34} y={waterY + 5} anchor="end" size={13} color={TILE.terracotta}>{q(level, 1, 'ml')}</Label>
      </g>}
      {/* the body */}
      {has('body') && <BodyShape kind={body.shape} x={px} y={py} color={body.color} />}
    </g>
  )
}

/* ───────────────────────── 8. Mixing hot and cold water (calorimeter) ───────────────────────── */
const CAL_X = 380
const PX_PER_G = 0.48
function Mixing({ value, dipped, reduce, has }: { value: number; dipped: boolean; reduce: boolean; has: Has }) {
  const q = useQ()
  const canPour = has('hot') && has('calorimeter')
  const p = Math.max(0, Math.min(1, useSpringValue(dipped && canPour ? 1 : 0, reduce, 9, 6)))
  const poured = Math.min(1, p / 0.85) // fraction of the hot water already in the calorimeter
  const coldM = has('cold') ? MIX_COLD_M : 0
  const inCal = coldM + value * poured
  const tMix = coldM > 0 ? (MIX_COLD_M * MIX_COLD_T + value * poured * MIX_HOT_T) / (MIX_COLD_M + value * poured) : poured > 0 ? MIX_HOT_T : MIX_COLD_T
  // the thermometer lags a little behind the water, like a real one
  const tShown = useSpringValue(tMix, reduce, 6, 5)
  const calTop = 196, calBottom = FLOOR - 8, calW = 176
  const levelY = calBottom - 6 - inCal * PX_PER_G
  const warm = coldM > 0 ? (tMix - MIX_COLD_T) / (MIX_HOT_T - MIX_COLD_T) : 1
  // hot-water beaker: from the table (left) up beside the calorimeter, then tilts about its lip
  const bx0 = 150, by0 = 300, bx1 = CAL_X - 126, by1 = 182
  const lift = Math.min(1, p / 0.35)
  const bx = bx0 + (bx1 - bx0) * lift
  const by = by0 + (by1 - by0) * lift
  const tilt = p > 0.35 ? Math.min(1, (p - 0.35) / 0.3) * 68 : 0
  const lip: [number, number] = [bx + 46, by - 132]
  const hotLeft = value * (1 - poured)
  const streaming = p > 0.55 && poured < 1
  const thermoX = CAL_X + 52
  const tToY = (t: number) => 370 - t * 2.1
  return (
    <g>
      <Floor />
      {/* little table under the hot beaker */}
      <rect x={bx0 - 60} y={by0 + 4} width="120" height="10" rx="3" fill={WOOD} />
      <rect x={bx0 - 50} y={by0 + 14} width="10" height={FLOOR - by0 - 14} fill={WOOD_DARK} />
      <rect x={bx0 + 40} y={by0 + 14} width="10" height={FLOOR - by0 - 14} fill={WOOD_DARK} />
      {/* calorimeter: outer + inner vessel */}
      {has('calorimeter') && <g>
        <rect x={CAL_X - calW / 2 - 12} y={calTop - 8} width={calW + 24} height={calBottom - calTop + 16} rx="12" fill="#d9dee5" stroke={STEEL_DARK} strokeWidth="2" />
        <rect x={CAL_X - calW / 2} y={calTop} width={calW} height={calBottom - calTop} rx="6" fill="#fbfcfd" stroke={STEEL} strokeWidth="2" />
      </g>}
      {has('calorimeter') && inCal > 0 && <g>
        <rect x={CAL_X - calW / 2 + 2} y={levelY} width={calW - 4} height={calBottom - 2 - levelY} rx="4" fill={TILE.turquoiseLight} opacity={0.4 - 0.3 * warm} />
        {/* warmer water: an orange tint that grows with the temperature */}
        <rect x={CAL_X - calW / 2 + 2} y={levelY} width={calW - 4} height={calBottom - 2 - levelY} rx="4" fill="rgb(238 130 90)" opacity={0.5 * warm} />
        <rect x={CAL_X - calW / 2 + 2} y={levelY} width={calW - 4} height="2.5" fill={TILE.turquoise} opacity="0.8" />
      </g>}
      {/* pouring stream */}
      {streaming && <path d={`M${lip[0] + 4} ${lip[1] + 2} Q${lip[0] + 26} ${lip[1] + 10} ${lip[0] + 30} ${levelY}`} fill="none" stroke="rgb(238 130 90)" strokeWidth="6" strokeLinecap="round" opacity="0.65" />}
      {/* hot water beaker */}
      {has('hot') && (
        <g transform={`translate(${bx} ${by}) rotate(${tilt} 46 -132)`}>
          <rect x="-44" y={-6 - hotLeft * PX_PER_G} width="88" height={hotLeft * PX_PER_G} fill="rgb(238 130 90)" opacity="0.55" />
          <path d="M-46 -132 V0 H46 V-132" fill="none" stroke={TILE.glass} strokeWidth="4" strokeLinejoin="round" />
          <path d="M46 -132 l8 -6" stroke={TILE.glass} strokeWidth="4" strokeLinecap="round" />
          <Label x="0" y="-40" size={13} color={TILE.terracotta}>{q(MIX_HOT_T, 0, 'C')}</Label>
          <Label x="0" y="-22" size={12}>{q(value, 0, 'g')}</Label>
        </g>
      )}
      {has('cold') && has('calorimeter') && poured === 0 && <Label x={CAL_X - 18} y={levelY + 26} size={12} color={TILE.lapis}>{`${q(MIX_COLD_M, 0, 'g')} · ${q(MIX_COLD_T, 0, 'C')}`}</Label>}
      {/* thermometer */}
      {has('thermometer') && <g>
        <rect x={thermoX - 7} y="132" width="14" height="250" rx="7" fill="#fbfcfd" stroke={STEEL_DARK} strokeWidth="1.6" />
        <circle cx={thermoX} cy="376" r="10" fill={TILE.terracotta} />
        <rect x={thermoX - 3} y={tToY(tShown)} width="6" height={376 - tToY(tShown)} fill={TILE.terracotta} />
        {[0, 20, 40, 60, 80, 100].map(tt => (
          <g key={tt}>
            <line x1={thermoX + 7} y1={tToY(tt)} x2={thermoX + 14} y2={tToY(tt)} stroke={INK} strokeWidth="1.2" />
            <Label x={thermoX + 18} y={tToY(tt) + 4} anchor="start" size={10}>{tt}</Label>
          </g>
        ))}
        <rect x={thermoX + 40} y="40" width="132" height="48" rx="10" fill={INK} />
        <text x={thermoX + 106} y="72" textAnchor="middle" fontSize="22" fontWeight="700" fill={TILE.turquoiseLight} fontFamily="ui-monospace, monospace">{q(tShown, 1, 'C')}</text>
      </g>}
    </g>
  )
}

/* ───────────────────────── 9. Plane mirror ───────────────────────── */
function Mirror({ value, reduce, has }: { value: number; reduce: boolean; has: Has }) {
  const q = useQ()
  const a = useSpringValue(value, reduce, 40, 9)
  const cx = 320, cy = 300, r = 200
  const rad = (a * Math.PI) / 180
  const src: [number, number] = [cx - r * Math.sin(rad), cy - r * Math.cos(rad)]
  const out: [number, number] = [cx + r * Math.sin(rad), cy - r * Math.cos(rad)]
  const through: [number, number] = [cx + 90 * Math.sin(rad), cy + 90 * Math.cos(rad)]
  const lit = has('laser')
  const arc = (from: number, to: number, rr: number) => {
    const p1 = [cx + rr * Math.sin(from), cy - rr * Math.cos(from)], p2 = [cx + rr * Math.sin(to), cy - rr * Math.cos(to)]
    return `M${p1[0]} ${p1[1]} A${rr} ${rr} 0 0 ${to > from ? 1 : 0} ${p2[0]} ${p2[1]}`
  }
  return (
    <g>
      <rect x="40" y="20" width="560" height="372" rx="18" fill="#fffaf0" stroke="#e5d7bb" />
      {/* protractor disc */}
      {has('protractor') && <g>
        <path d={`M${cx - r - 14} ${cy} A${r + 14} ${r + 14} 0 0 1 ${cx + r + 14} ${cy} Z`} fill="#fbf2dd" stroke={TILE.goldDeep} strokeWidth="1.6" />
        {Array.from({ length: 19 }, (_, i) => {
          const t = ((i * 10 - 90) * Math.PI) / 180
          return (
            <g key={i}>
              <line x1={cx + (r + 14) * Math.sin(t)} y1={cy - (r + 14) * Math.cos(t)} x2={cx + (r + 2) * Math.sin(t)} y2={cy - (r + 2) * Math.cos(t)} stroke={INK} strokeWidth="1.2" />
              {i % 3 === 0 && <Label x={cx + (r - 14) * Math.sin(t)} y={cy - (r - 14) * Math.cos(t) + 4} size={10} color={TILE.goldDeep}>{Math.abs(i * 10 - 90)}</Label>}
            </g>
          )
        })}
        {/* normal */}
        <line x1={cx} y1={cy} x2={cx} y2={cy - r - 14} stroke={TILE.lapis} strokeWidth="1.4" strokeDasharray="6 5" />
      </g>}
      {/* mirror */}
      {has('mirror') && <g>
        <rect x={cx - 190} y={cy} width="380" height="10" fill="#cfe3ee" stroke={STEEL_DARK} strokeWidth="1.6" />
        {Array.from({ length: 24 }, (_, i) => <line key={i} x1={cx - 186 + i * 16} y1={cy + 10} x2={cx - 196 + i * 16} y2={cy + 22} stroke={STEEL_DARK} strokeWidth="1.2" />)}
      </g>}
      {/* rays */}
      {lit && <g>
        <line x1={src[0]} y1={src[1]} x2={cx} y2={cy} stroke="#e0362b" strokeWidth="3" />
        <path d={`M${(src[0] + cx) / 2} ${(src[1] + cy) / 2} l${-10 * Math.sin(rad) - 6 * Math.cos(rad)} ${-10 * Math.cos(rad) + 6 * Math.sin(rad)} M${(src[0] + cx) / 2} ${(src[1] + cy) / 2} l${-10 * Math.sin(rad) + 6 * Math.cos(rad)} ${-10 * Math.cos(rad) - 6 * Math.sin(rad)}`} stroke="#e0362b" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        {has('mirror')
          ? <line x1={cx} y1={cy} x2={out[0]} y2={out[1]} stroke="#e0362b" strokeWidth="3" />
          : <line x1={cx} y1={cy} x2={through[0]} y2={through[1]} stroke="#e0362b" strokeWidth="3" strokeDasharray="6 5" opacity="0.6" />}
        {has('protractor') && <path d={arc(-rad, 0, 58)} fill="none" stroke={TILE.lapis} strokeWidth="2" />}
        {has('protractor') && <Label x={cx - 70 * Math.sin(rad / 2)} y={cy - 70 * Math.cos(rad / 2) + 5} size={14} color={TILE.lapis}>α</Label>}
        {has('protractor') && has('mirror') && <path d={arc(0, rad, 70)} fill="none" stroke={TILE.terracotta} strokeWidth="2" />}
        {has('protractor') && has('mirror') && <Label x={cx + 84 * Math.sin(rad / 2)} y={cy - 84 * Math.cos(rad / 2) + 5} size={14} color={TILE.terracotta}>β</Label>}
      </g>}
      {/* light source on the rim, aimed at the centre */}
      {lit && (
        <g transform={`translate(${src[0]} ${src[1]}) rotate(${90 - a})`}>
          <rect x="-34" y="-9" width="34" height="18" rx="4" fill={INK} />
          <rect x="-6" y="-6" width="6" height="12" rx="2" fill="#e0362b" />
        </g>
      )}
      {lit && has('protractor') && (
        <g>
          <rect x="470" y="44" width="110" height="62" rx="10" fill={INK} />
          <text x="525" y="70" textAnchor="middle" fontSize="16" fontWeight="700" fill={TILE.turquoiseLight} fontFamily="ui-monospace, monospace">{`α = ${q(a, 0, 'deg').replace(' ', '')}`}</text>
          <text x="525" y="94" textAnchor="middle" fontSize="16" fontWeight="700" fill="#f2b8a0" fontFamily="ui-monospace, monospace">{has('mirror') ? `β = ${q(a, 0, 'deg').replace(' ', '')}` : 'β = —'}</text>
        </g>
      )}
    </g>
  )
}

/* ───────────────────────── 10. Refraction at a glass block ───────────────────────── */
const REF = { cx: 320, cy: 250, r: 170, glassH: 130 }

/** Arc around (x, y) from angle `from` to `to` (radians; 0 = straight up, clockwise positive). */
function arcBetween(x: number, y: number, from: number, to: number, rr: number): string {
  const p = (t: number): [number, number] => [x + rr * Math.sin(t), y - rr * Math.cos(t)]
  const [x1, y1] = p(from)
  const [x2, y2] = p(to)
  return `M${x1} ${y1} A${rr} ${rr} 0 0 ${to > from ? 1 : 0} ${x2} ${y2}`
}

/** Point at distance d along the loop (x0,y0) → (x1,y0) → (x1,y1) → (x0,y1), clockwise. */
function loopPoint(d: number, x0: number, y0: number, x1: number, y1: number): [number, number] {
  const w = x1 - x0, h = y1 - y0, perim = 2 * (w + h)
  let s = ((d % perim) + perim) % perim
  if (s < w) return [x0 + s, y0]
  s -= w
  if (s < h) return [x1, y0 + s]
  s -= h
  if (s < w) return [x1 - s, y1]
  s -= w
  return [x0, y1 - s]
}

function Refraction({ value, reduce, has }: { value: number; reduce: boolean; has: Has }) {
  const q = useQ()
  const a = useSpringValue(value, reduce, 40, 9)
  const { cx, cy, r, glassH } = REF
  const rad = (a * Math.PI) / 180
  const beta = Math.asin(Math.min(1, Math.sin(rad) / GLASS_N))
  const lit = has('laser') && has('protractor')
  const block = lit && has('block')
  const src: [number, number] = [cx - r * Math.sin(rad), cy - r * Math.cos(rad)]
  const exitX = cx + glassH * Math.tan(block ? beta : rad)
  const ticks = Array.from({ length: 19 }, (_, i) => ((i * 10 - 90) * Math.PI) / 180)
  return (
    <g>
      <rect x="40" y="20" width="560" height="372" rx="18" fill="#fffaf0" stroke="#e5d7bb" />
      {block && <rect x={cx - r - 14} y={cy} width={2 * (r + 14)} height={glassH} fill="rgb(42 169 163 / 0.16)" stroke={TILE.turquoise} strokeWidth="1.6" />}
      {has('protractor') && <g>
        <path d={`M${cx - r - 14} ${cy} A${r + 14} ${r + 14} 0 0 1 ${cx + r + 14} ${cy} Z`} fill="#fbf2dd" stroke={TILE.goldDeep} strokeWidth="1.6" />
        {ticks.map((t, i) => (
          <line key={i} x1={cx + (r + 14) * Math.sin(t)} y1={cy - (r + 14) * Math.cos(t)} x2={cx + (r + 2) * Math.sin(t)} y2={cy - (r + 2) * Math.cos(t)} stroke={INK} strokeWidth="1.2" />
        ))}
        <line x1={cx - r - 14} y1={cy} x2={cx + r + 14} y2={cy} stroke={INK} strokeWidth="1.4" />
        <line x1={cx} y1={cy - r - 14} x2={cx} y2={cy + glassH} stroke={TILE.lapis} strokeWidth="1.4" strokeDasharray="6 5" />
      </g>}
      {lit && <g>
        <line x1={src[0]} y1={src[1]} x2={cx} y2={cy} stroke="#e0362b" strokeWidth="3" />
        <line x1={cx} y1={cy} x2={exitX} y2={cy + glassH} stroke="#e0362b" strokeWidth="3" strokeDasharray={block ? undefined : '6 5'} opacity={block ? 1 : 0.6} />
        <path d={arcBetween(cx, cy, -rad, 0, 60)} fill="none" stroke={TILE.lapis} strokeWidth="2" />
        <Label x={cx - 84 * Math.sin(rad / 2)} y={cy - 84 * Math.cos(rad / 2) + 5} size={14} color={TILE.lapis}>α</Label>
        {block && <path d={arcBetween(cx, cy, Math.PI - beta, Math.PI, 60)} fill="none" stroke={TILE.terracotta} strokeWidth="2" />}
        {block && <Label x={cx + 84 * Math.sin(beta / 2)} y={cy + 84 * Math.cos(beta / 2) + 5} size={14} color={TILE.terracotta}>β</Label>}
      </g>}
      {has('laser') && has('protractor') && (
        <g transform={`translate(${src[0]} ${src[1]}) rotate(${90 - a})`}>
          <rect x="-34" y="-9" width="34" height="18" rx="4" fill={INK} />
          <rect x="-6" y="-6" width="6" height="12" rx="2" fill="#e0362b" />
        </g>
      )}
      {lit && <g>
        <rect x="470" y="44" width="110" height="62" rx="10" fill={INK} />
        <text x="525" y="70" textAnchor="middle" fontSize="16" fontWeight="700" fill={TILE.turquoiseLight} fontFamily="ui-monospace, monospace">{`α = ${q(a, 0, 'deg').replace(' ', '')}`}</text>
        <text x="525" y="94" textAnchor="middle" fontSize="16" fontWeight="700" fill="#f2b8a0" fontFamily="ui-monospace, monospace">{block ? `β = ${q((beta * 180) / Math.PI, 1, 'deg').replace(' ', '')}` : 'β = —'}</text>
      </g>}
    </g>
  )
}

/* ───────────────────────── 11. Converging lens on an optical bench ───────────────────────── */
/** Bench geometry: lens at cx, principal axis at ya, object height hObj, px per cm. */
const BENCH = { cx: 360, ya: 236, hObj: 56, px: 6 }

function Lens({ value, reduce, has }: { value: number; reduce: boolean; has: Has }) {
  const q = useQ()
  const dAnim = useSpringValue(value, reduce, 40, 9)
  const d = Math.max(LENS_F + 3, dAnim)
  const { cx, ya, hObj, px } = BENCH
  const xo = cx - d * px
  const f = (LENS_F * d) / (d - LENS_F)
  const xi = cx + f * px
  const yTop = ya - hObj
  const yImg = ya + (f / d) * hObj
  const screen = has('screen') && has('lamp') && has('lens')
  return (
    <g>
      <rect x="40" y="20" width="560" height="372" rx="18" fill="#fffaf0" stroke="#e5d7bb" />
      {has('ruler') && <g>
        <line x1="60" y1={ya} x2="600" y2={ya} stroke={TILE.lapis} strokeWidth="1" strokeDasharray="6 5" opacity="0.5" />
        <rect x="40" y="290" width="560" height="12" rx="3" fill={WOOD} />
        <rect x="40" y="302" width="560" height="8" fill={WOOD_DARK} />
      </g>}
      {has('lens') && <g>
        <path d={`M${cx} ${ya - 70} Q${cx + 14} ${ya} ${cx} ${ya + 70} Q${cx - 14} ${ya} ${cx} ${ya - 70} Z`} fill="rgb(42 169 163 / 0.16)" stroke={TILE.turquoise} strokeWidth="2" />
        {[cx - LENS_F * px, cx + LENS_F * px].map((fp, i) => <circle key={i} cx={fp} cy={ya} r="3.5" fill={TILE.terracotta} />)}
      </g>}
      {has('lamp') && <g>
        <line x1={xo} y1={ya} x2={xo} y2={yTop + 10} stroke={TILE.terracotta} strokeWidth="3" />
        <path d={`M${xo - 6} ${yTop + 16} L${xo} ${yTop} L${xo + 6} ${yTop + 16} Z`} fill={TILE.terracotta} />
      </g>}
      {screen && <g>
        <path d={`M${xo} ${yTop} H${cx} L${xi} ${yImg} M${xo} ${yTop} L${xi} ${yImg}`} fill="none" stroke="#e0362b" strokeWidth="2" />
        <line x1={xi} y1={ya} x2={xi} y2={yImg - 14} stroke={TILE.terracotta} strokeWidth="3" />
        <path d={`M${xi - 6} ${yImg - 14} L${xi} ${yImg} L${xi + 6} ${yImg - 14} Z`} fill={TILE.terracotta} />
      </g>}
      {has('screen') && <rect x={xi - 4} y={ya - 80} width="8" height="160" rx="2" fill="#f4f1ea" stroke={STEEL} strokeWidth="1.4" />}
      {has('ruler') && <g>
        <rect x="470" y="44" width="110" height="62" rx="10" fill={INK} />
        <text x="525" y="70" textAnchor="middle" fontSize="16" fontWeight="700" fill={TILE.turquoiseLight} fontFamily="ui-monospace, monospace">{`d = ${q(d, 0, 'cm')}`}</text>
        <text x="525" y="94" textAnchor="middle" fontSize="16" fontWeight="700" fill="#f2b8a0" fontFamily="ui-monospace, monospace">{screen ? `f = ${q(f, 1, 'cm')}` : 'f = —'}</text>
      </g>}
    </g>
  )
}

/* ───────────────────────── 12. Series and parallel resistors ───────────────────────── */
function TwoResistors({ mode, value, reduce, has }: { mode: 'series' | 'parallel'; value: number; reduce: boolean; has: Has }) {
  const q = useQ()
  const par = mode === 'parallel'
  const R1 = CIRCUIT_R1
  const R2 = value
  const R = par ? (R1 * R2) / (R1 + R2) : R1 + R2
  const I = CIRCUIT_U / R
  const I2 = par ? CIRCUIT_U / R2 : I
  const U2 = I * R2
  const closed = has('battery') && has('r1') && has('r2') && has('ammeter') && has('key')
  const x0 = 120, y0 = 150, x1 = 520, y1 = 340
  const t = useClock(!reduce && closed)
  const speed = (closed ? I : 0) * 40
  const perim = 2 * ((x1 - x0) + (y1 - y0))
  const electrons = Array.from({ length: 22 }, (_, i) => loopPoint((i * perim) / 22 + t * speed, x0, y0, x1, y1))
  const glow = Math.min(1, I / 3)
  return (
    <g>
      <rect x="40" y="20" width="560" height="372" rx="18" fill="#fffaf0" stroke="#e5d7bb" />
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="none" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      {par && <g>
        <line x1="220" y1={y0} x2="220" y2="250" stroke={INK} strokeWidth="3" />
        <line x1="420" y1={y0} x2="420" y2="250" stroke={INK} strokeWidth="3" />
        <line x1="220" y1="250" x2="420" y2="250" stroke={INK} strokeWidth="3" />
      </g>}
      {closed && electrons.map(([ex, ey], i) => (
        <circle key={i} cx={ex} cy={ey} r="3.2" fill={TILE.turquoise} opacity={0.35 + glow * 0.6} />
      ))}
      {!has('battery') && <rect x={x0 - 26} y="218" width="52" height="54" fill="#fffaf0" />}
      {!has('ammeter') && <rect x={x1 - 44} y="200" width="88" height="90" fill="#fffaf0" />}
      {!has('key') && <rect x="296" y={y1 - 8} width="48" height="16" fill="#fffaf0" />}
      {has('battery') && <g>
        <rect x={x0 - 26} y="218" width="52" height="54" fill="#fffaf0" />
        <line x1={x0 - 22} y1="232" x2={x0 + 22} y2="232" stroke={INK} strokeWidth="3.5" />
        <line x1={x0 - 12} y1="246" x2={x0 + 12} y2="246" stroke={INK} strokeWidth="6" />
        <line x1={x0 - 22} y1="260" x2={x0 + 22} y2="260" stroke={INK} strokeWidth="3.5" />
        <Label x={x0 - 38} y="236" anchor="end" size={14} color={TILE.terracotta}>+</Label>
        <Label x={x0 - 38} y="266" anchor="end" size={14}>−</Label>
        <Label x={x0 + 34} y="252" anchor="start" size={14} color={TILE.lapis}>{q(CIRCUIT_U, 0, 'V')}</Label>
      </g>}
      {has('r1') && <g>
        <rect x={par ? 280 : 200} y={y0 - 14} width="80" height="28" rx="4" fill="#efe3c9" stroke={INK} strokeWidth="2.4" />
        <Label x={par ? 320 : 240} y={y0 - 22} size={13}>{`R₁ = ${q(R1, 0, 'Ohm')}`}</Label>
      </g>}
      {has('r2') && <g>
        <rect x={par ? 280 : 340} y={(par ? 250 : y0) - 14} width="80" height="28" rx="4" fill="#efe3c9" stroke={INK} strokeWidth="2.4" />
        <Label x={par ? 320 : 380} y={par ? 228 : y0 + 30} size={13}>{`R₂ = ${q(R2, 0, 'Ohm')}`}</Label>
      </g>}
      {!par && has('voltmeter') && <g>
        <path d={`M340 ${y0 - 14} V72 H350 M420 ${y0 - 14} V72 H410`} fill="none" stroke={INK} strokeWidth="2.4" />
        <Dial cx={380} cy={72} r={30} letter="V" value={closed ? U2 : 0} max={6} color={TILE.lapis} />
      </g>}
      {par && has('ammeter2') && <Dial cx={250} cy={300} r={24} letter="A" value={closed ? I2 : 0} max={5} color={TILE.terracotta} />}
      {has('ammeter') && <g>
        <rect x={x1 - 44} y="200" width="88" height="90" fill="#fffaf0" />
        <Dial cx={x1} cy={245} r={38} letter="A" value={closed ? I : 0} max={par ? 5 : 2} color={TILE.terracotta} />
      </g>}
      <circle cx="300" cy={y1} r="5" fill={INK} />
      <circle cx="340" cy={y1} r="5" fill={INK} />
      {has('key') && <g>
        <line x1="300" y1={y1} x2="340" y2={y1 - 3} stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
        <rect x="314" y={y1 - 16} width="12" height="12" rx="3" fill={TILE.terracotta} />
      </g>}
      {has('r2') && <g>
        <rect x="470" y="44" width="120" height="62" rx="10" fill={INK} />
        <text x="530" y="70" textAnchor="middle" fontSize="16" fontWeight="700" fill={TILE.turquoiseLight} fontFamily="ui-monospace, monospace">{`I = ${q(closed ? I : 0, 2, 'A')}`}</text>
        <text x="530" y="94" textAnchor="middle" fontSize="16" fontWeight="700" fill="#f2b8a0" fontFamily="ui-monospace, monospace">{par ? `R = ${q(R, 2, 'Ohm')}` : `U₂ = ${q(closed ? U2 : 0, 2, 'V')}`}</text>
      </g>}
    </g>
  )
}

/* ───────────────────────── 13. Joule–Lenz heating of water ───────────────────────── */
/** Melting ice (lab "melting-ice"): an ice cube in a glass beaker over a gas burner. It turns into water while the burner is lit. */
function Melt({ value, reduce, has }: { value: number; reduce: boolean; has: Has }) {
  const q = useQ()
  const lit = has('burner') && has('beaker') && has('ice')
  // the ice melts into water while the burner is lit (a spring, so the change is smooth)
  const melted = Math.max(0, Math.min(1, useSpringValue(lit ? 1 : 0, reduce, 8, 6)))
  const bottom = 312 // inside bottom of the beaker
  const side = 40 + value * 0.4 // side of the ice cube, px: it grows with its mass
  const iceSide = side * (1 - melted)
  const waterH = (value / 100) * 64 * melted
  return (
    <g>
      <Floor />
      {has('burner') && <g>
        <rect x="266" y="346" width="68" height="24" rx="4" fill={STEEL_DARK} />
        <rect x="292" y="330" width="16" height="18" fill={STEEL} />
        {lit && <path d="M292 346 C292 332 306 330 300 318 C314 330 310 338 308 346 Z" fill="#5fb3f2" opacity="0.9" />}
      </g>}
      {has('beaker') && <g>
        {melted > 0 && <rect x="220" y={bottom - waterH} width="160" height={waterH} fill={TILE.turquoiseLight} opacity="0.55" />}
        <path d="M212 170 V318 H388 V170" fill="none" stroke={TILE.glass} strokeWidth="4" strokeLinejoin="round" />
      </g>}
      {has('ice') && has('beaker') && iceSide > 1 && (
        <rect x={300 - iceSide / 2} y={bottom - iceSide} width={iceSide} height={iceSide} rx="6" fill="#eaf7ff" stroke="#9fd3ee" strokeWidth="2" />
      )}
      {has('ice') && has('beaker') && <Label x={300} y={156} size={14}>{q(value, 0, 'g')}</Label>}
      {has('thermometer') && has('beaker') && <g>
        <rect x="346" y="110" width="14" height="200" rx="7" fill="#fbfcfd" stroke={STEEL_DARK} strokeWidth="2" />
        <rect x="350" y="296" width="6" height="18" fill={TILE.terracotta} />
        <circle cx="353" cy="312" r="8" fill={TILE.terracotta} />
        <Label x={372} y={130} anchor="start" size={13}>{q(0, 0, 'C')}</Label>
      </g>}
    </g>
  )
}

/** Vaporization (lab "vaporization"): boiling water in a glass beaker over a gas burner. The water boils away while the burner is lit; the thermometer shows 100 °C. */
function Vapor({ value, reduce, has }: { value: number; reduce: boolean; has: Has }) {
  const q = useQ()
  const lit = has('burner') && has('beaker') && has('water')
  // the water boils away while the burner is lit (a spring, so the change is smooth)
  const gone = Math.max(0, Math.min(1, useSpringValue(lit ? 1 : 0, reduce, 6, 6)))
  const bottom = 312 // inside bottom of the beaker
  const fullH = (value / 100) * 60 // water column height, px, for the full mass
  const waterH = fullH * (1 - gone)
  return (
    <g>
      <Floor />
      {has('burner') && <g>
        <rect x="266" y="346" width="68" height="24" rx="4" fill={STEEL_DARK} />
        <rect x="292" y="330" width="16" height="18" fill={STEEL} />
        {lit && <path d="M292 346 C292 332 306 330 300 318 C314 330 310 338 308 346 Z" fill="#5fb3f2" opacity="0.9" />}
      </g>}
      {has('water') && has('beaker') && waterH > 0.5 && (
        <rect x="220" y={bottom - waterH} width="160" height={waterH} fill={TILE.turquoiseLight} opacity="0.6" />
      )}
      {has('beaker') && <path d="M212 170 V318 H388 V170" fill="none" stroke={TILE.glass} strokeWidth="4" strokeLinejoin="round" />}
      {lit && gone > 0.02 && [0, 1, 2].map(i => (
        <circle key={i} cx={252 + i * 48} cy={142 - gone * 24} r={6} fill="#ffffff" opacity={0.55 * gone} />
      ))}
      {has('water') && has('beaker') && <Label x={300} y={156} size={14}>{q(value, 0, 'g')}</Label>}
      {has('thermometer') && has('beaker') && <g>
        <rect x="346" y="110" width="14" height="200" rx="7" fill="#fbfcfd" stroke={STEEL_DARK} strokeWidth="2" />
        <rect x="350" y="130" width="6" height="184" fill={TILE.terracotta} />
        <circle cx="353" cy="312" r="8" fill={TILE.terracotta} />
        <Label x={372} y={124} anchor="start" size={13}>{q(100, 0, 'C')}</Label>
      </g>}
    </g>
  )
}

/** Fuel combustion (lab "combustion"): a spirit lamp heats a beaker of water. The water warms while the lamp burns; the thermometer shows its temperature. */
function Fuel({ value, reduce, has }: { value: number; reduce: boolean; has: Has }) {
  const q = useQ()
  const lit = has('burner') && has('beaker') && has('water')
  // the heat of the burnt alcohol warms the water by ΔT = q·Δm / (c·m_water)
  const dT = (FUEL_Q * (value / 1000)) / (C_WATER * FUEL_MW)
  const rise = useSpringValue(lit ? dT : 0, reduce, 8, 7)
  const temp = FUEL_T0 + rise
  const warm = Math.max(0, Math.min(1, rise / 80))
  const bottom = 312 // inside bottom of the beaker
  const mercuryTop = 306 - temp * 1.76 // 0 °C at y 306, 100 °C at y 130
  return (
    <g>
      <Floor />
      {has('burner') && <g>
        <rect x="262" y="346" width="76" height="26" rx="5" fill={STEEL_DARK} />
        <rect x="292" y="334" width="16" height="14" fill={STEEL} />
        {lit && <path d="M292 346 C292 332 306 330 300 318 C314 330 310 338 308 346 Z" fill="#5fb3f2" opacity="0.9" />}
      </g>}
      {has('water') && has('beaker') && <g>
        <rect x="220" y={bottom - 62} width="160" height="62" fill={TILE.turquoiseLight} opacity="0.55" />
        {/* the water turns warmer (orange) as it heats up */}
        <rect x="220" y={bottom - 62} width="160" height="62" fill="rgb(238 130 90)" opacity={0.5 * warm} />
      </g>}
      {has('beaker') && <path d="M212 170 V318 H388 V170" fill="none" stroke={TILE.glass} strokeWidth="4" strokeLinejoin="round" />}
      {has('water') && has('beaker') && <Label x={300} y={156} size={14}>{q(value, 1, 'g')}</Label>}
      {has('thermometer') && has('beaker') && <g>
        <rect x="346" y="110" width="14" height="200" rx="7" fill="#fbfcfd" stroke={STEEL_DARK} strokeWidth="2" />
        <rect x="350" y={mercuryTop} width="6" height={306 - mercuryTop} fill={TILE.terracotta} />
        <circle cx="353" cy="312" r="8" fill={TILE.terracotta} />
        <Label x={372} y={124} anchor="start" size={13}>{q(temp, 0, 'C')}</Label>
      </g>}
    </g>
  )
}

/** Heat balance (lab "balance"): a hot aluminium body is dropped into cold water in a calorimeter. The water and the body reach one temperature, which follows from Q1 = Q2. */
function Balance({ value, reduce, has }: { value: number; reduce: boolean; has: Has }) {
  const q = useQ()
  const dropped = has('body') && has('water')
  const mKg = value / 1000
  const tFinal = (C_WATER * BAL_MW * BAL_TW + BAL_C_AL * mKg * BAL_TJ) / (C_WATER * BAL_MW + BAL_C_AL * mKg)
  const sink = useSpringValue(dropped ? 1 : 0, reduce, 8, 7) // the body sinks into the water
  const rise = useSpringValue(dropped ? tFinal - BAL_TW : 0, reduce, 6, 6)
  const temp = BAL_TW + rise
  const warm = Math.max(0, Math.min(1, (temp - BAL_TW) / 20))
  const calTop = 196, calBottom = FLOOR - 8, calW = 176
  const waterTop = calBottom - 6 - 80
  const side = 26 + value * 0.25 // side of the body, px: it grows with its mass
  const bodyTop = (calTop - 64) + sink * ((calBottom - 16 - side) - (calTop - 64))
  const mercuryTop = 306 - (temp - 0) * 1.76
  const thermoX = CAL_X + 46
  return (
    <g>
      <Floor />
      {has('calorimeter') && <g>
        <rect x={CAL_X - calW / 2 - 12} y={calTop - 8} width={calW + 24} height={calBottom - calTop + 16} rx="12" fill="#d9dee5" stroke={STEEL_DARK} strokeWidth="2" />
        <rect x={CAL_X - calW / 2} y={calTop} width={calW} height={calBottom - calTop} rx="6" fill="#fbfcfd" stroke={STEEL} strokeWidth="2" />
      </g>}
      {has('water') && has('calorimeter') && <g>
        <rect x={CAL_X - calW / 2 + 2} y={waterTop} width={calW - 4} height={calBottom - 2 - waterTop} rx="4" fill={TILE.turquoiseLight} opacity="0.4" />
        {/* the water turns warmer as it takes up heat */}
        <rect x={CAL_X - calW / 2 + 2} y={waterTop} width={calW - 4} height={calBottom - 2 - waterTop} rx="4" fill="rgb(238 130 90)" opacity={0.5 * warm} />
      </g>}
      {has('body') && has('water') && <g>
        <rect x={CAL_X - side / 2} y={bodyTop} width={side} height={side} rx="4" fill="#b9c6d2" stroke={STEEL_DARK} strokeWidth="2" />
        <Label x={CAL_X} y={calTop - 80} size={14}>{q(value, 0, 'g')}</Label>
      </g>}
      {has('thermometer') && has('calorimeter') && <g>
        <rect x={thermoX} y="110" width="14" height="200" rx="7" fill="#fbfcfd" stroke={STEEL_DARK} strokeWidth="2" />
        <rect x={thermoX + 4} y={mercuryTop} width="6" height={306 - mercuryTop} fill={TILE.terracotta} />
        <circle cx={thermoX + 7} cy="312" r="8" fill={TILE.terracotta} />
        <Label x={thermoX + 26} y={124} anchor="start" size={13}>{q(temp, 1, 'C')}</Label>
      </g>}
    </g>
  )
}

/** A gas in a cylinder under a piston. "gas" (Boyle): the volume is set, the gauge shows the pressure. "isobar" (Gay-Lussac): the temperature is set, the piston rises with it. */
function Gas({ value, reduce, has, isobaric = false }: { value: number; reduce: boolean; has: Has; isobaric?: boolean }) {
  const q = useQ()
  const cylTop = 110, cylBottom = FLOOR - 12, cylW = 120, cylX = 230
  const vol = isobaric ? (GAS_V0 * (value + 273)) / (GAS_T0 + 273) : value // ml
  const pressure = (GAS_P0 * GAS_V0) / vol // kPa: p·V = const while the temperature is fixed
  const gasTop = useSpringValue(cylBottom - (vol / 100) * (cylBottom - cylTop - 30), reduce, 60, 9) // the piston's level
  const pistonTop = gasTop - 12
  const thermoX = 440
  const mercuryTop = 306 - value * 1.76
  return (
    <g>
      <Floor />
      {has('cylinder') && <rect x={cylX - cylW / 2} y={cylTop} width={cylW} height={cylBottom - cylTop} rx="6" fill="#fbfcfd" stroke={STEEL} strokeWidth="2" />}
      {has('cylinder') && has('piston') && <g>
        <rect x={cylX - cylW / 2 + 2} y={gasTop} width={cylW - 4} height={cylBottom - gasTop} fill={TILE.turquoiseLight} opacity="0.55" />
        <rect x={cylX - cylW / 2} y={pistonTop} width={cylW} height="12" rx="3" fill={STEEL} stroke={STEEL_DARK} strokeWidth="1.5" />
        <Label x={cylX} y={cylTop - 12} size={14}>{q(vol, 0, 'ml')}</Label>
      </g>}
      {!isobaric && has('manometer') && <g>
        <Dial cx={470} cy={190} r={56} letter="p" value={pressure} max={300} color={INK} />
        <Label x={470} y={280} size={15}>{q(pressure, 0, 'kPa')}</Label>
      </g>}
      {isobaric && has('thermometer') && has('cylinder') && <g>
        <rect x={thermoX} y="110" width="14" height="200" rx="7" fill="#fbfcfd" stroke={STEEL_DARK} strokeWidth="2" />
        <rect x={thermoX + 4} y={mercuryTop} width="6" height={306 - mercuryTop} fill={TILE.terracotta} />
        <circle cx={thermoX + 7} cy="312" r="8" fill={TILE.terracotta} />
        <Label x={thermoX + 26} y={124} anchor="start" size={13}>{q(value, 0, 'C')}</Label>
      </g>}
    </g>
  )
}

/** Electromagnetic induction: a magnet is pushed through a coil and the galvanometer shows the EMF (mV).
 * "induction": the magnet speed sets the EMF (N = IND_N turns); "induction-turns": the number of turns sets it (speed IND_V). */
function Induction({ value, runKey, reduce, has, byTurns = false }: { value: number; runKey: number; reduce: boolean; has: Has; byTurns?: boolean }) {
  const q = useQ()
  const speed = byTurns ? IND_V : value // cm/s
  const turns = byTurns ? value : IND_N
  const emf = IND_K * turns * speed // mV, Faraday: ε = N·ΔΦ/Δt
  const PX_PER_CMS = 6, D = 390 // the magnet crosses D px of the stage, from left of the coil to right of it
  const tRun = D / (speed * PX_PER_CMS)
  const { elapsed } = useRun(runKey, tRun, reduce, value)
  const moving = elapsed > 0 && elapsed < tRun
  const mx = 110 + Math.min(D, speed * PX_PER_CMS * elapsed) // magnet centre, px
  const coilL = 290, coilW = 120, coilC = coilL + coilW / 2, coilY = 230
  const loops = byTurns ? Math.max(2, Math.round(value / 10)) : 10
  // the EMF has one sign while the magnet approaches the coil and the opposite sign as it leaves
  const approach = mx > coilL - 70 && mx < coilC
  const leave = mx >= coilC && mx < coilL + coilW + 70
  const needle = moving ? (approach ? emf : leave ? -emf : 0) : 0 // mV
  const GALV_MAX = 25, GX = 560, GY = 170, GR = 50
  const ang = (Math.max(-1, Math.min(1, needle / GALV_MAX)) * 60 * Math.PI) / 180 // zero-centred scale
  return (
    <g>
      <Floor />
      {has('coil') && <g>
        {Array.from({ length: loops }, (_, i) => (
          <ellipse key={i} cx={coilL + ((i + 0.5) * coilW) / loops} cy={coilY} rx="4" ry="38" fill="none" stroke={TILE.terracotta} strokeWidth="3" />
        ))}
        <Label x={coilC} y={coilY + 62} size={13}>{`N = ${turns}`}</Label>
      </g>}
      {has('magnet') && <g transform={`translate(${mx - 35} ${coilY - 15})`}>
        <rect x="0" y="0" width="35" height="30" rx="4" fill={TILE.terracotta} />
        <rect x="35" y="0" width="35" height="30" rx="4" fill={TILE.lapis} />
        <text x="17" y="20" textAnchor="middle" fontSize="14" fontWeight="700" fill="#fff">N</text>
        <text x="52" y="20" textAnchor="middle" fontSize="14" fontWeight="700" fill="#fff">S</text>
      </g>}
      {has('galvanometer') && <g>
        <circle cx={GX} cy={GY} r={GR + 4} fill={STEEL_DARK} />
        <circle cx={GX} cy={GY} r={GR} fill="#fbf7ee" />
        {[-60, -30, 0, 30, 60].map(d => {
          const a = (d * Math.PI) / 180
          return <line key={d} x1={GX + Math.sin(a) * (GR - 4)} y1={GY - Math.cos(a) * (GR - 4)} x2={GX + Math.sin(a) * (GR - 11)} y2={GY - Math.cos(a) * (GR - 11)} stroke={INK} strokeWidth="1.6" />
        })}
        <line x1={GX} y1={GY} x2={GX + Math.sin(ang) * (GR - 8)} y2={GY - Math.cos(ang) * (GR - 8)} stroke={TILE.terracotta} strokeWidth="2.6" strokeLinecap="round" />
        <circle cx={GX} cy={GY} r="3.4" fill={INK} />
        <Label x={GX} y={GY + GR + 22} size={14}>{q(Math.abs(needle), 1, 'mV')}</Label>
      </g>}
    </g>
  )
}

function Joule({ value, reduce, has }: { value: number; reduce: boolean; has: Has }) {
  const q = useQ()
  const I = value / JOULE_R
  const closed = has('battery') && has('heater') && has('ammeter') && has('key')
  const Q = closed ? I * I * JOULE_R * JOULE_T : 0 // J
  const dT = closed && has('water') ? Q / (C_WATER * JOULE_M) : 0
  const tShown = useSpringValue(dT, reduce, 10, 6)
  const warm = Math.min(1, dT / 30)
  const glow = Math.min(1, I / 2.5)
  const x0 = 120, y0 = 150, x1 = 520, y1 = 340
  const coil = Array.from({ length: 9 }, (_, i) => `${i === 0 ? 'M' : 'L'}${320 + (i % 2 ? 9 : -9)} ${212 + i * 8}`).join(' ')
  const mercury = Math.min(1, Math.max(0, (JOULE_T0 + tShown - 20) / 60)) * 104
  return (
    <g>
      <rect x="40" y="20" width="560" height="372" rx="18" fill="#fffaf0" stroke="#e5d7bb" />
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="none" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      {has('beaker') && <g>
        <rect x="218" y="196" width="204" height="136" rx="6" fill="#fffaf0" />
        {has('water') && <rect x="222" y="236" width="196" height="94" fill={TILE.turquoiseLight} opacity="0.35" />}
        {has('water') && <rect x="222" y="236" width="196" height="94" fill="rgb(238 130 90)" opacity={0.5 * warm} />}
        <path d="M214 196 V332 H426 V196" fill="none" stroke={TILE.glass} strokeWidth="4" strokeLinejoin="round" />
      </g>}
      {has('heater') && <g>
        <line x1="320" y1={y0 + 14} x2="320" y2="212" stroke={INK} strokeWidth="2.6" />
        <rect x="282" y={y0 - 14} width="76" height="28" rx="4" fill="#efe3c9" stroke={INK} strokeWidth="2.4" />
        <Label x="320" y={y0 - 22} size={13}>{`R = ${q(JOULE_R, 0, 'Ohm')}`}</Label>
        <path d={coil} fill="none" stroke={closed ? TILE.terracotta : STEEL_DARK} strokeWidth="2.4" strokeLinejoin="round" opacity={0.6 + 0.4 * glow} />
      </g>}
      {!has('battery') && <rect x={x0 - 26} y="218" width="52" height="54" fill="#fffaf0" />}
      {has('battery') && <g>
        <rect x={x0 - 26} y="218" width="52" height="54" fill="#fffaf0" />
        <line x1={x0 - 22} y1="232" x2={x0 + 22} y2="232" stroke={INK} strokeWidth="3.5" />
        <line x1={x0 - 12} y1="246" x2={x0 + 12} y2="246" stroke={INK} strokeWidth="6" />
        <line x1={x0 - 22} y1="260" x2={x0 + 22} y2="260" stroke={INK} strokeWidth="3.5" />
        <Label x={x0 - 38} y="236" anchor="end" size={14} color={TILE.terracotta}>+</Label>
        <Label x={x0 - 38} y="266" anchor="end" size={14}>−</Label>
        <Label x={x0 + 34} y="252" anchor="start" size={14} color={TILE.lapis}>{q(value, 0, 'V')}</Label>
      </g>}
      {!has('ammeter') && <rect x={x1 - 44} y="200" width="88" height="90" fill="#fffaf0" />}
      {has('ammeter') && <g>
        <rect x={x1 - 44} y="200" width="88" height="90" fill="#fffaf0" />
        <Dial cx={x1} cy={245} r={38} letter="A" value={closed ? I : 0} max={4} color={TILE.terracotta} />
      </g>}
      {!has('key') && <rect x="296" y={y1 - 8} width="48" height="16" fill="#fffaf0" />}
      <circle cx="300" cy={y1} r="5" fill={INK} />
      <circle cx="340" cy={y1} r="5" fill={INK} />
      {has('key') && <g>
        <line x1="300" y1={y1} x2="340" y2={y1 - 3} stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
        <rect x="314" y={y1 - 16} width="12" height="12" rx="3" fill={TILE.terracotta} />
      </g>}
      {has('thermometer') && has('beaker') && <g>
        <rect x="392" y="214" width="10" height="112" rx="5" fill="#fbfcfd" stroke={STEEL_DARK} strokeWidth="1.4" />
        <rect x="394" y={322 - mercury} width="6" height={mercury} fill={TILE.terracotta} />
      </g>}
      {has('water') && <g>
        <rect x="440" y="44" width="150" height="62" rx="10" fill={INK} />
        <text x="515" y="70" textAnchor="middle" fontSize="16" fontWeight="700" fill={TILE.turquoiseLight} fontFamily="ui-monospace, monospace">{`ΔT = ${q(dT, 1, 'C')}`}</text>
        <text x="515" y="94" textAnchor="middle" fontSize="16" fontWeight="700" fill="#f2b8a0" fontFamily="ui-monospace, monospace">{`Q = ${q(Q / 1000, 2, 'kJ')}`}</text>
      </g>}
    </g>
  )
}

/* ───────────────────────── 14. Friction on an inclined plane ───────────────────────── */
const SLOPE_PX = 380 // px per metre along the incline

function Incline({ value, runKey, reduce, has }: { value: number; runKey: number; reduce: boolean; has: Has }) {
  const q = useQ()
  const th = (value * Math.PI) / 180
  const cs = Math.cos(th), sn = Math.sin(th)
  const len = INCLINE_L * SLOPE_PX
  const C: [number, number] = [120, FLOOR]
  const H: [number, number] = [120, FLOOR - len * sn]
  const B: [number, number] = [120 + len * cs, FLOOR]
  const aAcc = g * (sn - INCLINE_MU * cs)
  const tRun = Math.sqrt((2 * INCLINE_L) / aAcc)
  const { elapsed } = useRun(runKey, tRun, reduce, value)
  const s = Math.min(INCLINE_L, 0.5 * aAcc * elapsed * elapsed)
  const u = s / INCLINE_L
  // block centre: on the slope, lifted by half its height along the outward normal (sn, -cs)
  const bx = H[0] + (B[0] - H[0]) * u + sn * 14
  const by = H[1] + (B[1] - H[1]) * u - cs * 14
  return (
    <g>
      <Floor />
      {has('incline') && <g>
        <path d={`M${H[0]} ${H[1]} L${B[0]} ${B[1]} L${C[0]} ${C[1]} Z`} fill={WOOD} stroke={WOOD_DARK} strokeWidth="2" strokeLinejoin="round" />
        <path d={arcBetween(B[0], B[1], -Math.PI / 2, -(Math.PI / 2 - th), 40)} fill="none" stroke={TILE.lapis} strokeWidth="2" />
        <Label x={B[0] - 66 * Math.cos(th / 2)} y={B[1] - 66 * Math.sin(th / 2) + 5} size={14} color={TILE.lapis}>α</Label>
      </g>}
      {has('block') && has('incline') && <g transform={`translate(${bx} ${by}) rotate(${value})`}>
        <rect x="-22" y="-13" width="44" height="26" rx="3" fill={TILE.lapis} />
        <rect x="-22" y="-13" width="44" height="5" rx="2" fill="#fff" opacity="0.35" />
      </g>}
      {has('stopwatch') && <Timer x={470} y={44} seconds={elapsed} />}
    </g>
  )
}

/* ───────────────────────── 15. Newton's second law: cart on a track ───────────────────────── */
const CART_PX = 360 // px per metre of track

function Cart({ value, runKey, reduce, has }: { value: number; runKey: number; reduce: boolean; has: Has }) {
  const q = useQ()
  const TRACK_Y = 300
  const cw = 70, ch = 26
  const a = CART_F / value
  const tRun = Math.sqrt((2 * CART_S) / a)
  const { elapsed } = useRun(runKey, tRun, reduce, value)
  const s = Math.min(CART_S, 0.5 * a * elapsed * elapsed)
  const cx = 110 + s * CART_PX
  const top = TRACK_Y - ch
  const hookY = top + ch / 2
  return (
    <g>
      <Floor />
      {has('track') && <g>
        <rect x="60" y={TRACK_Y} width="540" height="10" fill={STEEL_DARK} />
        <rect x="100" y={TRACK_Y + 10} width="10" height={FLOOR - TRACK_Y - 10} fill={STEEL} />
        <rect x="560" y={TRACK_Y + 10} width="10" height={FLOOR - TRACK_Y - 10} fill={STEEL} />
      </g>}
      {has('cart') && has('track') && <g>
        <rect x={cx - cw / 2} y={top} width={cw} height={ch} rx="5" fill={TILE.lapis} />
        <circle cx={cx - cw / 2 + 14} cy={TRACK_Y} r="6" fill={INK} />
        <circle cx={cx + cw / 2 - 14} cy={TRACK_Y} r="6" fill={INK} />
        <Label x={cx} y={top + 17} size={12} color="#fff">{q(value, 1, 'kg')}</Label>
      </g>}
      {has('cart') && has('dynamometer') && <g>
        <line x1={cx + cw / 2} y1={hookY} x2="620" y2={hookY} stroke={INK} strokeWidth="2" />
        <path d={`M620 ${hookY} l-8 -5 v10 z`} fill={INK} />
        <rect x={cx + cw / 2 + 20} y={hookY - 12} width="50" height="24" rx="4" fill="#fbf2dd" stroke={STEEL_DARK} strokeWidth="1.6" />
        <Label x={cx + cw / 2 + 45} y={hookY + 5} size={11} color={TILE.terracotta}>{q(CART_F, 1, 'N')}</Label>
      </g>}
      {has('stopwatch') && <Timer x={470} y={44} seconds={elapsed} />}
    </g>
  )
}

/* ───────────────────────── 16. Momentum in a collision of two carts ───────────────────────── */
function Collision({ value, runKey, reduce, has }: { value: number; runKey: number; reduce: boolean; has: Has }) {
  const q = useQ()
  const TRACK_Y = 300
  const cw = 60, ch = 30, PX = 200
  const m1 = COLLISION_M1, v1 = COLLISION_V1, m2 = value
  const vAfter = (m1 * v1) / (m1 + m2)
  const x0 = 120, xRest = 380
  const xContact = xRest - cw // centre of the moving cart when the two carts touch
  const tc = (xContact - x0) / (v1 * PX)
  const { elapsed } = useRun(runKey, tc + 1, reduce, value)
  const hit = elapsed >= tc
  const shift = hit ? vAfter * PX * (elapsed - tc) : 0
  const c1 = hit ? xContact + shift : x0 + v1 * PX * elapsed
  const c2 = xRest + shift
  const top = TRACK_Y - ch
  return (
    <g>
      <Floor />
      {has('track') && <g>
        <rect x="60" y={TRACK_Y} width="540" height="10" fill={STEEL_DARK} />
        <rect x="100" y={TRACK_Y + 10} width="10" height={FLOOR - TRACK_Y - 10} fill={STEEL} />
        <rect x="560" y={TRACK_Y + 10} width="10" height={FLOOR - TRACK_Y - 10} fill={STEEL} />
      </g>}
      {has('cart1') && has('track') && <g>
        <rect x={c1 - cw / 2} y={top} width={cw} height={ch} rx="5" fill={TILE.lapis} />
        <circle cx={c1 - cw / 2 + 12} cy={TRACK_Y} r="5" fill={INK} />
        <circle cx={c1 + cw / 2 - 12} cy={TRACK_Y} r="5" fill={INK} />
        <Label x={c1} y={top + 13} size={11} color="#fff">{q(m1, 1, 'kg')}</Label>
      </g>}
      {has('cart2') && has('track') && <g>
        <rect x={c2 - cw / 2} y={top} width={cw} height={ch} rx="5" fill={TILE.terracotta} />
        <circle cx={c2 - cw / 2 + 12} cy={TRACK_Y} r="5" fill={INK} />
        <circle cx={c2 + cw / 2 - 12} cy={TRACK_Y} r="5" fill={INK} />
        <Label x={c2} y={top + 13} size={11} color="#fff">{q(m2, 1, 'kg')}</Label>
      </g>}
      {has('cart1') && has('cart2') && has('track') && <g>
        <rect x="420" y="44" width="180" height="62" rx="10" fill={INK} />
        <text x="510" y="70" textAnchor="middle" fontSize="16" fontWeight="700" fill={TILE.turquoiseLight} fontFamily="ui-monospace, monospace">{`p = ${q(m1 * v1, 2, 'kgms')}`}</text>
        <text x="510" y="94" textAnchor="middle" fontSize="16" fontWeight="700" fill="#f2b8a0" fontFamily="ui-monospace, monospace">{hit ? `v = ${q(vAfter, 2, 'ms')}` : `v₁ = ${q(v1, 2, 'ms')}`}</text>
      </g>}
    </g>
  )
}

/* ───────────────────────── 17. Spring pendulum (period T = 2π√(m/k)) ───────────────────────── */
function SpringOsc({ value, reduce, has }: { value: number; reduce: boolean; has: Has }) {
  const q = useQ()
  const t = useClock(!reduce)
  const PX_PER_CM = 14, top = 62, natural = 110, cx = 320
  const stretchEq = ((value / 1000) * g / OSC_K) * 100 // cm at rest
  const period = 2 * Math.PI * Math.sqrt((value / 1000) / OSC_K)
  const x = reduce ? stretchEq : stretchEq + 2 * Math.cos((2 * Math.PI * t) / period) // amplitude 2 cm
  const end = top + natural + x * PX_PER_CM
  const coils = 14
  const pts: string[] = [`M${cx} ${top}`, `L${cx} ${top + 10}`]
  const span = end - top - 20
  for (let i = 0; i < coils; i++) {
    const y = top + 10 + (span * (i + 0.5)) / coils
    pts.push(`L${cx + (i % 2 ? -16 : 16)} ${y}`)
  }
  pts.push(`L${cx} ${end - 10}`, `L${cx} ${end}`)
  const massH = 22 + value / 9
  const massW = 46 + value / 12
  return (
    <g>
      <Floor />
      {has('stand') && <Stand x={180} armY={top - 6} armX={cx + 20} />}
      {has('spring') && <path d={pts.join(' ')} fill="none" stroke={STEEL_DARK} strokeWidth="2.6" strokeLinejoin="round" />}
      {has('weight') && <g>
        <rect x={cx - massW / 2} y={end + 8} width={massW} height={massH} rx="5" fill={TILE.lapis} />
        <rect x={cx - massW / 2} y={end + 8} width={massW} height="5" rx="2" fill={TILE.lapisLight} />
        <Label x={cx} y={end + 8 + massH / 2 + 5} size={13} color="#fff">{q(value, 0, 'g')}</Label>
      </g>}
      {has('stopwatch') && <Timer x={464} y={38} seconds={t} />}
    </g>
  )
}

/* ───────────────────────── 18. Projectile launched at an angle (grade 10, topic 8) ───────────────────────── */
/** Muzzle x, table top y, ball radius, px per metre. The ball leaves the muzzle and lands on the table top, level with it. */
const PROJ = { ox: 104, ty: 320, r: 8, px: 500 }

function Projectile({ value, runKey, reduce, has }: { value: number; runKey: number; reduce: boolean; has: Has }) {
  const q = useQ()
  const { ox, ty, r, px } = PROJ
  const oy = ty - r
  const a = (value * Math.PI) / 180
  const { t: tFlight, H, L: range } = projectile(value)
  const vx = PROJ_V0 * Math.cos(a), vy = PROJ_V0 * Math.sin(a)
  const { started, elapsed } = useRun(runKey, tFlight, reduce, value)
  const at = (s: number): [number, number] => [ox + vx * s * px, oy - (vy * s - 0.5 * g * s * s) * px]
  const [bx, by] = started ? at(elapsed) : [ox, oy]
  const landed = started && elapsed >= tFlight - 1e-9
  const ghosts: [number, number][] = []
  if (started) for (let s = 0.04; s < elapsed - 0.005; s += 0.04) ghosts.push(at(s))
  const xl = ox + range * px
  const apexX = ox + (range / 2) * px, apexY = oy - H * px
  const ex = ox - 58 * Math.cos(a), ey = oy + 58 * Math.sin(a) // back end of the barrel
  return (
    <g>
      <Floor />
      {/* lab table */}
      <rect x="112" y={ty} width="510" height="14" rx="3" fill={WOOD} />
      <rect x="112" y={ty + 14} width="510" height="20" fill={WOOD_DARK} />
      <rect x="128" y={ty + 34} width="14" height={FLOOR - ty - 34} fill={WOOD_DARK} />
      <rect x="592" y={ty + 34} width="14" height={FLOOR - ty - 34} fill={WOOD_DARK} />
      {/* measuring tape along the table edge, zero under the muzzle */}
      {has('ruler') && <g>
        <rect x={ox} y={ty + 15} width={1.02 * px} height="17" fill="#fbf2dd" stroke={TILE.goldDeep} strokeWidth="1" />
        {Array.from({ length: 11 }, (_, i) => (
          <g key={i}>
            <line x1={ox + i * 0.1 * px} y1={ty + 15} x2={ox + i * 0.1 * px} y2={ty + (i % 2 === 0 ? 23 : 20)} stroke={INK} strokeWidth="1.2" />
            {i % 2 === 0 && i > 0 && <Label x={ox + i * 0.1 * px} y={ty + 31} size={9}>{q(i / 10, 1, 'm')}</Label>}
          </g>
        ))}
      </g>}
      {/* paper under carbon paper: the landing ball leaves a mark */}
      {has('paper') && <g>
        <rect x={ox + 0.35 * px} y={ty - 3} width={0.65 * px} height="4" rx="1" fill="#fbfcfd" stroke={STEEL} strokeWidth="1" />
        {landed && has('ball') && <ellipse cx={xl} cy={ty - 1} rx="6" ry="2.5" fill={INK} />}
      </g>}
      {/* ballistic launcher on a stand: the barrel turns about its muzzle; the scale shows the launch angle */}
      {has('launcher') && <g>
        <Stand x={52} armY={oy} armX={ox - 6} />
        <path d={`M${ox + 44} ${oy} A44 44 0 0 0 ${ox} ${oy - 44}`} fill="none" stroke={TILE.goldDeep} strokeWidth="1.4" />
        {[0, 15, 30, 45, 60, 75, 90].map(d => {
          const ra = (d * Math.PI) / 180
          return <line key={d} x1={ox + 44 * Math.cos(ra)} y1={oy - 44 * Math.sin(ra)} x2={ox + 37 * Math.cos(ra)} y2={oy - 37 * Math.sin(ra)} stroke={TILE.goldDeep} strokeWidth="1.2" />
        })}
        <line x1={ox} y1={oy} x2={ox + 62 * Math.cos(a)} y2={oy - 62 * Math.sin(a)} stroke={TILE.lapis} strokeWidth="1.3" strokeDasharray="4 4" />
        <Label x={ox + 56 * Math.cos(a / 2)} y={oy - 56 * Math.sin(a / 2) + 5} size={13} color={TILE.lapis}>α</Label>
        <line x1={ex} y1={ey} x2={ox} y2={oy} stroke={STEEL_DARK} strokeWidth="16" strokeLinecap="round" />
        <line x1={ex} y1={ey} x2={ox} y2={oy} stroke={STEEL} strokeWidth="10" strokeLinecap="round" />
        <circle cx={ox} cy={oy} r="5" fill={STEEL_DARK} />
      </g>}
      {/* the ball with a stroboscope trail every 0.04 s */}
      {has('launcher') && has('ball') && <g>
        {ghosts.map(([gx, gy], i) => <circle key={i} cx={gx} cy={gy} r={r} fill={TILE.lapis} opacity="0.14" />)}
        <circle cx={bx} cy={by} r={r} fill={TILE.terracotta} />
        <circle cx={bx - 3} cy={by - 3} r="2.6" fill="#fff" opacity="0.45" />
      </g>}
      {/* the height once the ball has passed the top, the range once it has landed */}
      {started && elapsed >= tFlight / 2 && <g>
        <line x1={apexX} y1={apexY} x2={apexX} y2={oy} stroke={TILE.goldDeep} strokeWidth="1.3" strokeDasharray="4 4" />
        <Label x={apexX + 8} y={(apexY + oy) / 2 + 5} anchor="start" size={13} color={TILE.goldDeep}>{`H = ${q(H, 2, 'm')}`}</Label>
      </g>}
      {landed && <Label x={xl} y={ty - 26} size={13} color={TILE.terracotta}>{`L = ${q(range, 2, 'm')}`}</Label>}
      {has('stopwatch') && <Timer x={470} y={44} seconds={elapsed} />}
    </g>
  )
}

/* ───────────────────────── 19. Efficiency of an inclined plane: steady pull with a spring scale (grade 10, topic 15) ───────────────────────── */
const EFF_PX = 400 // px per metre along the board
const EFF_X0 = 96 // lower end of the board (its top surface)
const EFF_Y0 = FLOOR - 6
const EFF_RUN = 2.6 // s, the steady pull
const EFF_S0 = 0.1, EFF_S1 = 0.5 // m along the board: the block centre before and after the pull

function InclinePull({ value, runKey, reduce, has }: { value: number; runKey: number; reduce: boolean; has: Has }) {
  const q = useQ()
  const { sin, cos, F } = inclinePull(value)
  const deg = (Math.asin(sin) * 180) / Math.PI
  const len = EFF_L * EFF_PX
  const tx = EFF_X0 + len * cos, ty = EFF_Y0 - len * sin // upper end of the board, on the stand
  const { started, elapsed } = useRun(runKey, EFF_RUN, reduce, value)
  const sp = (EFF_S0 + (EFF_S1 - EFF_S0) * (started ? elapsed / EFF_RUN : 0)) * EFF_PX
  const reading = started ? F : 0
  const d0 = sp + 34 // the spring scale body starts here (board coordinates)
  const pointer = d0 + 10 + (reading / 2.5) * 56
  return (
    <g>
      <Floor />
      {has('incline') && <g>
        {/* stand holding the upper end of the board */}
        <rect x={tx - 30} y={FLOOR - 10} width="60" height="10" rx="3" fill={STEEL_DARK} />
        <rect x={tx - 3} y={ty} width="6" height={FLOOR - ty - 8} fill={STEEL} />
        <rect x={tx - 9} y={ty - 4} width="18" height="14" rx="3" fill={STEEL_DARK} />
      </g>}
      {/* board coordinates: x up the board, y < 0 above its surface */}
      <g transform={`translate(${EFF_X0} ${EFF_Y0}) rotate(${-deg})`}>
        {has('incline') && <g>
          <rect x="0" y="0" width={len} height="11" rx="2" fill={WOOD} stroke={WOOD_DARK} strokeWidth="1.5" />
          <Label x={len / 2} y="30" size={13} color={WOOD_DARK}>{`l = ${q(EFF_L, 0, 'm')}`}</Label>
        </g>}
        {has('incline') && has('block') && <g>
          <rect x={sp - 24} y="-28" width="48" height="28" rx="3" fill={TILE.lapis} />
          <rect x={sp - 24} y="-28" width="48" height="5" rx="2" fill="#fff" opacity="0.35" />
          <text x={sp} y="-9" textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff" fontFamily="Manrope Variable, sans-serif">P</text>
        </g>}
        {has('incline') && has('block') && has('dynamometer') && <g>
          <line x1={sp + 24} y1="-14" x2={d0} y2="-14" stroke={INK} strokeWidth="1.6" />
          <rect x={d0} y="-21" width="80" height="14" rx="7" fill="#fbfcfd" stroke={STEEL_DARK} strokeWidth="1.6" />
          {Array.from({ length: 6 }, (_, i) => <line key={i} x1={d0 + 10 + i * 11.2} y1="-21" x2={d0 + 10 + i * 11.2} y2="-16" stroke={INK} strokeWidth="1" />)}
          <rect x={pointer - 1.5} y="-21" width="3" height="14" fill={TILE.terracotta} />
          <line x1={d0 + 80} y1="-14" x2={d0 + 91} y2="-14" stroke={INK} strokeWidth="2" />
          <circle cx={d0 + 96} cy="-14" r="5" fill="none" stroke={INK} strokeWidth="2" />
          {started && <path d={`M${d0 + 106} -14 h26 m-7 -5 l7 5 l-7 5`} fill="none" stroke={TILE.terracotta} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />}
        </g>}
      </g>
      {has('ruler') && <g>
        {/* ruler beside the stand: the height of the upper end of the board above its lower end */}
        <rect x={tx + 18} y={ty} width="16" height={EFF_Y0 - ty} fill="#fbf2dd" stroke={TILE.goldDeep} strokeWidth="1" />
        {Array.from({ length: Math.round(value * 10) + 1 }, (_, i) => (
          <line key={i} x1={tx + 18} y1={EFF_Y0 - i * 0.1 * EFF_PX} x2={tx + (i % 2 === 0 ? 29 : 25)} y2={EFF_Y0 - i * 0.1 * EFF_PX} stroke={INK} strokeWidth="1.1" />
        ))}
        <Label x={tx + 42} y={(ty + EFF_Y0) / 2 + 5} anchor="start" size={13} color={TILE.goldDeep}>{`h = ${q(value, 1, 'm')}`}</Label>
      </g>}
      {has('dynamometer') && <g>
        <rect x="456" y="44" width="140" height="48" rx="10" fill={INK} />
        <text x="526" y="75" textAnchor="middle" fontSize="18" fontWeight="700" fill={TILE.turquoiseLight} fontFamily="ui-monospace, monospace">{`F = ${q(reading, 2, 'N')}`}</text>
      </g>}
    </g>
  )
}

/* ───────────────────────── 20. EMF and internal resistance of a source (grade 10, topic 40) ───────────────────────── */
/** The voltmeter is across the source terminals: with the switch open (no current) it shows the EMF. */
function EmfCircuit({ value, open, reduce, has }: { value: number; open: boolean; reduce: boolean; has: Has }) {
  const q = useQ()
  const x0 = 230, y0 = 130, x1 = 540, y1 = 330
  const cy = (y0 + y1) / 2
  const closed = !open && has('battery') && has('rheostat') && has('ammeter') && has('key')
  const I = closed ? EMF_E / (value + EMF_R) : 0
  const Uv = has('battery') ? EMF_E - I * EMF_R : 0
  const t = useClock(!reduce && closed)
  const perim = 2 * ((x1 - x0) + (y1 - y0))
  const electrons = Array.from({ length: 24 }, (_, i) => loopPoint((i * perim) / 24 + t * I * 40, x0, y0, x1, y1))
  const glow = Math.min(1, I / 1.5)
  const slider = (value - 1.5) / 10.5
  return (
    <g>
      <rect x="40" y="20" width="560" height="372" rx="18" fill="#fffaf0" stroke="#e5d7bb" />
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="none" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      {closed && electrons.map(([ex, ey], i) => <circle key={i} cx={ex} cy={ey} r="3.2" fill={TILE.turquoise} opacity={0.35 + glow * 0.6} />)}
      {/* gaps in the wire where a part is still missing */}
      {!has('battery') && <rect x={x0 - 40} y={cy - 64} width="80" height="128" fill="#fffaf0" />}
      {!has('rheostat') && <rect x="322" y={y0 - 16} width="126" height="32" fill="#fffaf0" />}
      {!has('ammeter') && <rect x={x1 - 44} y={cy - 46} width="88" height="92" fill="#fffaf0" />}
      {/* source: the cell and its internal resistance r inside one dashed case */}
      {has('battery') && <g>
        <rect x={x0 - 36} y={cy - 60} width="72" height="120" rx="8" fill="#fffaf0" stroke={STEEL} strokeWidth="1.6" strokeDasharray="5 4" />
        <line x1={x0} y1={cy - 60} x2={x0} y2={cy - 34} stroke={INK} strokeWidth="3" />
        <line x1={x0 - 22} y1={cy - 34} x2={x0 + 22} y2={cy - 34} stroke={INK} strokeWidth="3.5" />
        <line x1={x0 - 12} y1={cy - 22} x2={x0 + 12} y2={cy - 22} stroke={INK} strokeWidth="6" />
        <line x1={x0} y1={cy - 22} x2={x0} y2={cy - 2} stroke={INK} strokeWidth="3" />
        <rect x={x0 - 9} y={cy - 2} width="18" height="38" rx="3" fill="#efe3c9" stroke={INK} strokeWidth="2.2" />
        <line x1={x0} y1={cy + 36} x2={x0} y2={cy + 60} stroke={INK} strokeWidth="3" />
        <Label x={x0 - 26} y={cy - 38} anchor="end" size={14} color={TILE.terracotta}>+</Label>
        <Label x={x0 + 26} y={cy - 22} anchor="start" size={15} color={TILE.lapis}>ε</Label>
        <Label x={x0 + 18} y={cy + 23} anchor="start" size={14}>r</Label>
      </g>}
      {/* voltmeter across the source terminals */}
      {has('battery') && has('voltmeter') && <g>
        <path d={`M${x0} ${cy - 76} H${x0 - 130} V${cy - 36} M${x0 - 130} ${cy + 36} V${cy + 76} H${x0}`} fill="none" stroke={INK} strokeWidth="2.4" />
        <circle cx={x0} cy={cy - 76} r="4" fill={INK} />
        <circle cx={x0} cy={cy + 76} r="4" fill={INK} />
        <Dial cx={x0 - 130} cy={cy} r={34} letter="V" value={Uv} max={6} color={TILE.lapis} />
      </g>}
      {/* rheostat: the external resistance R */}
      {has('rheostat') && <g>
        <rect x="333" y={y0 - 12} width="104" height="24" rx="4" fill="#efe3c9" stroke={INK} strokeWidth="2.4" />
        {Array.from({ length: 16 }, (_, i) => <line key={i} x1={339 + i * 6} y1={y0 - 10} x2={339 + i * 6} y2={y0 + 10} stroke={TILE.goldDeep} strokeWidth="1.6" />)}
        <path d={`M${337 + slider * 96} ${y0 - 30} v14 l-5 -6 m5 6 l5 -6`} fill="none" stroke={TILE.terracotta} strokeWidth="2.6" strokeLinecap="round" />
        <rect x={329 + slider * 96} y={y0 - 40} width="16" height="10" rx="2" fill={TILE.terracotta} />
        <Label x="385" y={y0 + 34} size={13}>{`R = ${q(value, 1, 'Ohm')}`}</Label>
      </g>}
      {has('ammeter') && <g>
        <rect x={x1 - 44} y={cy - 46} width="88" height="92" fill="#fffaf0" />
        <Dial cx={x1} cy={cy} r={38} letter="A" value={I} max={2} color={TILE.terracotta} />
      </g>}
      {/* switch: open (lever up) or closed */}
      <rect x="361" y={y1 - 6} width="48" height="12" fill="#fffaf0" />
      <circle cx="365" cy={y1} r="5" fill={INK} />
      <circle cx="405" cy={y1} r="5" fill={INK} />
      {has('key') && (open
        ? <g>
          <line x1="365" y1={y1} x2="398" y2={y1 - 24} stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
          <rect x="376" y={y1 - 31} width="12" height="12" rx="3" fill={TILE.terracotta} />
        </g>
        : <g>
          <line x1="365" y1={y1} x2="405" y2={y1 - 3} stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
          <rect x="379" y={y1 - 16} width="12" height="12" rx="3" fill={TILE.terracotta} />
        </g>)}
      {has('battery') && <g>
        <rect x="462" y="34" width="132" height="62" rx="10" fill={INK} />
        <text x="528" y="60" textAnchor="middle" fontSize="16" fontWeight="700" fill={TILE.turquoiseLight} fontFamily="ui-monospace, monospace">{`U = ${q(has('voltmeter') ? Uv : 0, 2, 'V')}`}</text>
        <text x="528" y="84" textAnchor="middle" fontSize="16" fontWeight="700" fill="#f2b8a0" fontFamily="ui-monospace, monospace">{`I = ${q(has('ammeter') ? I : 0, 2, 'A')}`}</text>
      </g>}
    </g>
  )
}

/* ───────────────────────── 21. Current–voltage curve of a diode (grade 10, topic 45) ───────────────────────── */
/** value = voltage across the diode; a negative value reverses the source (reverse bias). */
function DiodeCircuit({ value, reduce, has }: { value: number; reduce: boolean; has: Has }) {
  const q = useQ()
  const x0 = 120, y0 = 150, x1 = 520, y1 = 340
  const closed = has('battery') && has('diode') && has('ammeter') && has('key')
  const reverse = value < 0
  const I = closed ? diodeCurrent(value) : 0 // mA; negative = reverse current
  const t = useClock(!reduce && closed)
  const perim = 2 * ((x1 - x0) + (y1 - y0))
  const electrons = Array.from({ length: 22 }, (_, i) => loopPoint((i * perim) / 22 + t * I * 2.4, x0, y0, x1, y1))
  const glow = Math.min(1, Math.abs(I) / 50)
  return (
    <g>
      <rect x="40" y="20" width="560" height="372" rx="18" fill="#fffaf0" stroke="#e5d7bb" />
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="none" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      {closed && electrons.map(([ex, ey], i) => <circle key={i} cx={ex} cy={ey} r="3.2" fill={TILE.turquoise} opacity={0.35 + glow * 0.6} />)}
      {!has('battery') && <rect x={x0 - 26} y="218" width="52" height="54" fill="#fffaf0" />}
      {!has('diode') && <rect x="262" y={y0 - 16} width="116" height="32" fill="#fffaf0" />}
      {!has('ammeter') && <rect x={x1 - 44} y="200" width="88" height="90" fill="#fffaf0" />}
      {/* adjustable source: its poles swap for a reverse voltage */}
      {has('battery') && <g>
        <rect x={x0 - 26} y="218" width="52" height="54" fill="#fffaf0" />
        <line x1={x0 - 22} y1="232" x2={x0 + 22} y2="232" stroke={INK} strokeWidth="3.5" />
        <line x1={x0 - 12} y1="246" x2={x0 + 12} y2="246" stroke={INK} strokeWidth="6" />
        <line x1={x0 - 22} y1="260" x2={x0 + 22} y2="260" stroke={INK} strokeWidth="3.5" />
        <Label x={x0 - 38} y="236" anchor="end" size={14} color={reverse ? INK : TILE.terracotta}>{reverse ? '−' : '+'}</Label>
        <Label x={x0 - 38} y="266" anchor="end" size={14} color={reverse ? TILE.terracotta : INK}>{reverse ? '+' : '−'}</Label>
        <Label x={x0 + 34} y="252" anchor="start" size={14} color={TILE.lapis}>{q(Math.abs(value), 1, 'V')}</Label>
      </g>}
      {/* diode: p-side (triangle) towards the source's upper pole */}
      {has('diode') && <g>
        <rect x="290" y={y0 - 18} width="60" height="36" fill="#fffaf0" />
        <line x1="290" y1={y0} x2="306" y2={y0} stroke={INK} strokeWidth="3" />
        <line x1="331" y1={y0} x2="350" y2={y0} stroke={INK} strokeWidth="3" />
        <path d={`M306 ${y0 - 14} L306 ${y0 + 14} L330 ${y0} Z`} fill={closed && !reverse ? `rgb(42 169 163 / ${0.2 + glow * 0.6})` : '#efe3c9'} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <line x1="331" y1={y0 - 14} x2="331" y2={y0 + 14} stroke={INK} strokeWidth="3" />
        <Label x="303" y={y0 + 32} size={12} color={TILE.terracotta}>p</Label>
        <Label x="336" y={y0 + 32} size={12} color={TILE.lapis}>n</Label>
      </g>}
      {/* voltmeter across the diode */}
      {has('diode') && has('voltmeter') && <g>
        <path d={`M262 ${y0} V72 H286 M354 72 H378 V${y0}`} fill="none" stroke={INK} strokeWidth="2.4" />
        <circle cx="262" cy={y0} r="4" fill={INK} />
        <circle cx="378" cy={y0} r="4" fill={INK} />
        <Dial cx={320} cy={72} r={32} letter="V" value={closed ? Math.abs(value) : 0} max={1} color={TILE.lapis} />
      </g>}
      {/* milliammeter in series */}
      {has('ammeter') && <g>
        <rect x={x1 - 44} y="200" width="88" height="90" fill="#fffaf0" />
        <Dial cx={x1} cy={245} r={38} letter="mA" value={Math.abs(I)} max={50} color={TILE.terracotta} />
      </g>}
      <rect x="296" y={y1 - 6} width="48" height="12" fill="#fffaf0" />
      <circle cx="300" cy={y1} r="5" fill={INK} />
      <circle cx="340" cy={y1} r="5" fill={INK} />
      {has('key') && <g>
        <line x1="300" y1={y1} x2="340" y2={y1 - 3} stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
        <rect x="314" y={y1 - 16} width="12" height="12" rx="3" fill={TILE.terracotta} />
      </g>}
      {has('battery') && <g>
        <rect x="458" y="34" width="140" height="62" rx="10" fill={INK} />
        <text x="528" y="60" textAnchor="middle" fontSize="16" fontWeight="700" fill={TILE.turquoiseLight} fontFamily="ui-monospace, monospace">{`U = ${q(closed ? value : 0, 2, 'V')}`}</text>
        <text x="528" y="84" textAnchor="middle" fontSize="16" fontWeight="700" fill="#f2b8a0" fontFamily="ui-monospace, monospace">{`I = ${q(I, 3, 'mA')}`}</text>
      </g>}
    </g>
  )
}

/* ───────────────────────── 22. Resonance in a series R, L, C circuit (grade 11, topic 19) ───────────────────────── */
const RES = { x0: 150, y0: 130, x1: 530, y1: 330 }

function Resonance({ value, reduce, has }: { value: number; reduce: boolean; has: Has }) {
  const q = useQ()
  const { x0, y0, x1, y1 } = RES
  const cy = (y0 + y1) / 2
  const closed = has('generator') && has('coil') && has('capacitor') && has('ammeter')
  const I = closed ? rlc(value).I : 0 // mA, effective value
  const t = useClock(!reduce && closed)
  const perim = 2 * ((x1 - x0) + (y1 - y0))
  // alternating current: the electrons swing back and forth along the wire, the wider the larger the current
  const swing = (I / 100) * 16 * Math.sin(2 * Math.PI * 0.9 * t)
  const electrons = Array.from({ length: 26 }, (_, i) => loopPoint((i * perim) / 26 + swing, x0, y0, x1, y1))
  const glow = Math.min(1, I / 100)
  // generator screen: more waves at a higher frequency
  const scr = { x: x0 - 44, y: cy - 46, w: 88, h: 36 }
  const waves = value / 40
  const sine = Array.from({ length: 49 }, (_, i) => {
    const u = i / 48
    return `${i ? 'L' : 'M'}${(scr.x + 4 + u * (scr.w - 8)).toFixed(1)} ${(scr.y + scr.h / 2 - Math.sin(2 * Math.PI * waves * u) * 12).toFixed(1)}`
  }).join(' ')
  const knob = (-135 + (270 * (value - 80)) / 160) * (Math.PI / 180)
  return (
    <g>
      <rect x="40" y="20" width="560" height="372" rx="18" fill="#fffaf0" stroke="#e5d7bb" />
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="none" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      {closed && electrons.map(([ex, ey], i) => <circle key={i} cx={ex} cy={ey} r="3.2" fill={TILE.turquoise} opacity={0.35 + glow * 0.6} />)}
      {/* gaps in the wire where a part is still missing */}
      {!has('generator') && <rect x={x0 - 60} y={cy - 64} width="120" height="128" fill="#fffaf0" />}
      {!has('coil') && <rect x="214" y={y0 - 22} width="132" height="44" fill="#fffaf0" />}
      {!has('capacitor') && <rect x="384" y={y0 - 22} width="32" height="44" fill="#fffaf0" />}
      {!has('ammeter') && <rect x={x1 - 44} y={cy - 46} width="88" height="92" fill="#fffaf0" />}
      {/* the resistor R is part of the board */}
      <rect x="300" y={y1 - 11} width="80" height="22" rx="3" fill="#efe3c9" stroke={INK} strokeWidth="2.4" />
      <Label x="340" y={y1 + 34} size={13}>{`R = ${q(RES_R, 0, 'Ohm')}`}</Label>
      {/* audio generator: frequency display, waveform, knob */}
      {has('generator') && <g>
        <rect x={x0 - 56} y={cy - 60} width="112" height="120" rx="10" fill={STEEL_DARK} />
        <rect x={scr.x} y={scr.y} width={scr.w} height={scr.h} rx="4" fill="#0f1d2e" />
        <path d={sine} fill="none" stroke={TILE.turquoiseLight} strokeWidth="1.8" />
        <text x={x0} y={cy + 12} textAnchor="middle" fontSize="15" fontWeight="700" fill="#fff" fontFamily="ui-monospace, monospace">{q(value, 0, 'Hz')}</text>
        <circle cx={x0} cy={cy + 36} r="12" fill={STEEL} stroke="#fff" strokeWidth="1.5" />
        <line x1={x0} y1={cy + 36} x2={x0 + Math.sin(knob) * 10} y2={cy + 36 - Math.cos(knob) * 10} stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
        <text x={x0 + 34} y={cy + 42} textAnchor="middle" fontSize="18" fontWeight="700" fill="#fff">~</text>
      </g>}
      {/* coil L on the top wire */}
      {has('coil') && <g>
        <rect x="214" y={y0 - 22} width="132" height="30" fill="#fffaf0" />
        <path d={`M214 ${y0} H220 ${Array.from({ length: 6 }, () => 'a10 10 0 0 1 20 0').join(' ')} H346`} fill="none" stroke={TILE.terracotta} strokeWidth="3.2" strokeLinejoin="round" />
        <Label x="280" y={y0 - 30} size={14} color={TILE.terracotta}>L</Label>
      </g>}
      {/* capacitor C */}
      {has('capacitor') && <g>
        <rect x="388" y={y0 - 4} width="24" height="8" fill="#fffaf0" />
        <line x1="394" y1={y0 - 18} x2="394" y2={y0 + 18} stroke={INK} strokeWidth="4" />
        <line x1="406" y1={y0 - 18} x2="406" y2={y0 + 18} stroke={INK} strokeWidth="4" />
        <Label x="400" y={y0 - 26} size={14} color={TILE.lapis}>C</Label>
      </g>}
      {has('ammeter') && <g>
        <rect x={x1 - 44} y={cy - 46} width="88" height="92" fill="#fffaf0" />
        <Dial cx={x1} cy={cy} r={38} letter="mA" value={I} max={120} color={TILE.terracotta} />
      </g>}
      {has('generator') && <g>
        <rect x="452" y="34" width="140" height="62" rx="10" fill={INK} />
        <text x="522" y="60" textAnchor="middle" fontSize="16" fontWeight="700" fill={TILE.turquoiseLight} fontFamily="ui-monospace, monospace">{`f = ${q(value, 0, 'Hz')}`}</text>
        <text x="522" y="84" textAnchor="middle" fontSize="16" fontWeight="700" fill="#f2b8a0" fontFamily="ui-monospace, monospace">{`I = ${q(has('ammeter') ? I : 0, 1, 'mA')}`}</text>
      </g>}
    </g>
  )
}

/* ───────────────────────── 23. Wavelength with a diffraction grating (grade 11, topic 26) ───────────────────────── */
/**
 * Top: the scale as the eye sees it through the grating (vx = slit, vpx px per cm). Bottom: the bench seen from above —
 * the scale with the slit at bx, the grating a cm away (bpx px per cm), the eye behind it.
 */
const GRT = { vx: 320, vpx: 40, bx: 96, bpx: 7, sy: 254 }
const SPECTRUM = ['#7b3fe4', '#3b5fe0', '#2aa9c9', '#3fb24f', '#e8d03a', '#f08a2c', '#d9312b']

function Grating({ value, has }: { value: number; has: Has }) {
  const q = useQ()
  const id = `grt${useId().replace(/[^a-zA-Z0-9_-]/g, '')}` // usable inside url(#…)
  const { vx, vpx, bx, bpx, sy } = GRT
  const b1 = gratingB(value, LAMBDA_RED), b2 = gratingB(value, LAMBDA_VIOLET)
  const lit = has('lamp') && has('screen')
  const see = lit && has('bench') && has('grating')
  const gx = bx + value * bpx
  const xr = vx + b1 * vpx, xv = vx + b2 * vpx // right-hand spectrum edges in the view
  return (
    <g>
      <defs>
        <linearGradient id={`${id}r`} x1="0" x2="1">{SPECTRUM.map((c, i) => <stop key={i} offset={i / (SPECTRUM.length - 1)} stopColor={c} />)}</linearGradient>
        <linearGradient id={`${id}l`} x1="1" x2="0">{SPECTRUM.map((c, i) => <stop key={i} offset={i / (SPECTRUM.length - 1)} stopColor={c} />)}</linearGradient>
      </defs>
      {/* view through the grating */}
      <rect x="56" y="28" width="528" height="134" rx="14" fill="#0f1d2e" />
      {has('screen') && <g>
        <rect x="80" y="92" width="480" height="24" rx="3" fill="#fbf2dd" />
        {Array.from({ length: 25 }, (_, i) => {
          const x = 80 + i * 20
          return <line key={i} x1={x} y1="92" x2={x} y2={i % 2 === 0 ? 101 : 97} stroke={INK} strokeWidth="1.1" />
        })}
        {Array.from({ length: 11 }, (_, i) => i - 5).filter(c => c !== 0).map(c => (
          <text key={c} x={vx + c * vpx} y="112" textAnchor="middle" fontSize="9" fill={INK} fontFamily="Manrope Variable, sans-serif">{Math.abs(c)}</text>
        ))}
        <rect x={vx - 3} y="58" width="6" height="58" fill={lit ? '#fff7d6' : '#2a3a50'} />
        {lit && <rect x={vx - 7} y="56" width="14" height="62" fill="#fff3b0" opacity="0.25" />}
      </g>}
      {see && <g>
        <rect x={xv} y="66" width={xr - xv} height="20" fill={`url(#${id}r)`} />
        <rect x={vx - (xr - vx)} y="66" width={xr - xv} height="20" fill={`url(#${id}l)`} />
        {/* b₁ (red edge) below the scale, b₂ (violet edge) above the spectrum */}
        <path d={`M${vx} 126 V134 M${vx} 130 H${xr} M${xr} 120 V134`} stroke={TILE.terracotta} strokeWidth="1.6" fill="none" />
        <text x={xr + 6} y="138" fontSize="12" fontWeight="700" fill="#f2b8a0" fontFamily="Manrope Variable, sans-serif">{`b₁ = ${q(b1, 2, 'cm')}`}</text>
        <path d={`M${vx} 44 V52 M${vx} 48 H${xv} M${xv} 44 V62`} stroke="#b9a2ff" strokeWidth="1.6" fill="none" />
        <text x={xv + 6} y="52" fontSize="12" fontWeight="700" fill="#cdbbff" fontFamily="Manrope Variable, sans-serif">{`b₂ = ${q(b2, 2, 'cm')}`}</text>
      </g>}
      {/* optical bench (top view) */}
      {has('bench') && <g>
        <rect x="72" y="318" width="530" height="22" rx="3" fill="#fbf2dd" stroke={TILE.goldDeep} strokeWidth="1" />
        {Array.from({ length: 15 }, (_, i) => (
          <g key={i}>
            <line x1={bx + i * 5 * bpx} y1="318" x2={bx + i * 5 * bpx} y2={i % 2 === 0 ? 328 : 324} stroke={INK} strokeWidth="1.1" />
            {i % 2 === 0 && i > 0 && <text x={bx + i * 5 * bpx} y="337" textAnchor="middle" fontSize="9" fill={INK} fontFamily="Manrope Variable, sans-serif">{i * 5}</text>}
          </g>
        ))}
        <rect x="72" y="340" width="530" height="10" fill={WOOD_DARK} />
      </g>}
      {/* lamp behind the slit */}
      {has('lamp') && <g>
        {has('screen') && <path d={`M${58} ${sy - 12} L${bx} ${sy - 3} L${bx} ${sy + 3} L${58} ${sy + 12} Z`} fill="#ffe27a" opacity="0.5" />}
        <circle cx="52" cy={sy} r="20" fill="#fff3b0" opacity="0.45" />
        <circle cx="52" cy={sy} r="13" fill="#ffe27a" stroke={TILE.goldDeep} strokeWidth="2" />
        <rect x="34" y={sy - 6} width="7" height="12" rx="2" fill={STEEL_DARK} />
      </g>}
      {/* the scale with the slit, edge-on */}
      {has('screen') && <g>
        <rect x={bx - 4} y={sy - 46} width="8" height="40" fill={STEEL_DARK} />
        <rect x={bx - 4} y={sy + 6} width="8" height="40" fill={STEEL_DARK} />
        {see && [b1, b2].map((b, i) => (
          <g key={i}>
            <circle cx={bx + 7} cy={sy - b * bpx} r="2.6" fill={i === 0 ? '#d9312b' : '#7b3fe4'} />
            <circle cx={bx + 7} cy={sy + b * bpx} r="2.6" fill={i === 0 ? '#d9312b' : '#7b3fe4'} />
          </g>
        ))}
      </g>}
      {/* rays the eye follows back to the scale */}
      {see && <g>
        <line x1={bx} y1={sy} x2={gx} y2={sy} stroke="#e8c33a" strokeWidth="1.6" />
        {([[b1, '#d9312b'], [b2, '#7b3fe4']] as const).map(([b, c]) => (
          <g key={c}>
            <line x1={gx} y1={sy} x2={bx + 7} y2={sy - b * bpx} stroke={c} strokeWidth="1.3" strokeDasharray="4 4" />
            <line x1={gx} y1={sy} x2={bx + 7} y2={sy + b * bpx} stroke={c} strokeWidth="1.3" strokeDasharray="4 4" />
          </g>
        ))}
      </g>}
      {/* grating in its holder, the eye behind it */}
      {has('grating') && has('bench') && <g>
        <rect x={gx - 5} y={sy - 40} width="10" height="80" rx="2" fill={STEEL} />
        <rect x={gx - 2} y={sy - 32} width="4" height="64" fill="#cfe3f5" />
        <rect x={gx - 12} y="312" width="24" height="10" rx="2" fill={STEEL_DARK} />
        <line x1={gx} y1={sy + 40} x2={gx} y2="312" stroke={STEEL_DARK} strokeWidth="3" />
        <g transform={`translate(${gx + 30} ${sy})`}>
          <path d="M-14 0 Q0 -11 14 0 Q0 11 -14 0 Z" fill="#fff" stroke={INK} strokeWidth="1.8" />
          <circle cx="-4" cy="0" r="4.4" fill={TILE.lapis} />
        </g>
      </g>}
      {has('bench') && has('grating') && <g>
        <path d={`M${bx} 296 v10 M${bx} 301 H${gx} M${gx} 296 v10`} stroke={TILE.goldDeep} strokeWidth="1.5" fill="none" />
        <Label x={(bx + gx) / 2} y={292} size={13} color={TILE.goldDeep}>{`a = ${q(value, 0, 'cm')}`}</Label>
      </g>}
    </g>
  )
}

/* ───────────────────────── 24. Illuminance and luminous intensity (grade 11, topic 31) ───────────────────────── */
const LUX = { lx: 150, sx: 450, ly: 242, top: 330, px: 600 }

function Illuminance({ value, has }: { value: number; has: Has }) {
  const q = useQ()
  const { lx, sx, ly, top, px } = LUX
  const n = Math.round(value)
  const on = has('battery') && has('lamps')
  const I = on ? n * LUX_I1 : 0
  const E = I / LUX_R ** 2
  const bulbs = [194, 226, 258, 290]
  return (
    <g>
      <Floor />
      {/* table */}
      <rect x="36" y={top} width="568" height="16" rx="3" fill={WOOD} />
      <rect x="36" y={top + 16} width="568" height="12" fill={WOOD_DARK} />
      <rect x="56" y={top + 28} width="14" height={FLOOR - top - 28} fill={WOOD_DARK} />
      <rect x="570" y={top + 28} width="14" height={FLOOR - top - 28} fill={WOOD_DARK} />
      {/* light from the lit lamps to the photocell */}
      {on && has('luxmeter') && <path d={`M${lx + 14} ${bulbs[0] - 8} L${sx - 4} ${ly - 24} L${sx - 4} ${ly + 24} L${lx + 14} ${bulbs[3] + 8} Z`} fill="#ffe27a" opacity={0.08 + 0.07 * n} />}
      {/* power supply */}
      {has('battery') && <g>
        <rect x="50" y={top - 40} width="74" height="40" rx="6" fill={STEEL_DARK} />
        <rect x="58" y={top - 32} width="34" height="16" rx="3" fill="#0f1d2e" />
        <circle cx="108" cy={top - 22} r="7" fill={STEEL} stroke="#fff" strokeWidth="1.2" />
        {has('lamps') && <path d={`M100 ${top - 40} C100 ${top - 70} ${lx - 30} ${top - 40} ${lx - 14} ${top - 30}`} fill="none" stroke={INK} strokeWidth="2" />}
      </g>}
      {/* the identical lamps on one stand; the first n are switched on */}
      {has('lamps') && <g>
        <rect x={lx - 16} y="176" width="32" height="132" rx="6" fill={STEEL} />
        <rect x={lx - 4} y="308" width="8" height={top - 308} fill={STEEL_DARK} />
        <rect x={lx - 26} y={top - 6} width="52" height="6" rx="2" fill={STEEL_DARK} />
        {bulbs.map((by, i) => {
          const lit = on && i < n
          return (
            <g key={i}>
              {lit && <circle cx={lx + 6} cy={by} r="20" fill="#fff3b0" opacity="0.55" />}
              <circle cx={lx + 6} cy={by} r="12" fill={lit ? '#ffe27a' : '#e8e2d4'} stroke={lit ? TILE.goldDeep : STEEL_DARK} strokeWidth="2" />
            </g>
          )
        })}
        <Label x={lx} y="166" size={13} color={TILE.goldDeep}>{`I = ${q(I, 0, 'cd')}`}</Label>
      </g>}
      {/* light meter: the photocell faces the lamps, the meter shows lux */}
      {has('luxmeter') && <g>
        <rect x={sx + 2} y={ly + 22} width="6" height={top - ly - 22} fill={STEEL_DARK} />
        <rect x={sx - 18} y={top - 6} width="46" height="6" rx="2" fill={STEEL_DARK} />
        <rect x={sx} y={ly - 26} width="12" height="52" rx="3" fill={STEEL_DARK} />
        <ellipse cx={sx} cy={ly} rx="5" ry="22" fill="#3a4f7a" stroke={INK} strokeWidth="1.5" />
        <path d={`M${sx + 12} ${ly + 10} C${sx + 40} ${ly + 10} ${sx + 30} ${top - 50} ${sx + 46} ${top - 50}`} fill="none" stroke={INK} strokeWidth="2" />
        <rect x={sx + 46} y={top - 84} width="104" height="84" rx="10" fill={STEEL_DARK} />
        <rect x={sx + 56} y={top - 74} width="84" height="36" rx="4" fill="#0f1d2e" />
        <text x={sx + 98} y={top - 49} textAnchor="middle" fontSize="16" fontWeight="700" fill={TILE.turquoiseLight} fontFamily="ui-monospace, monospace">{q(E, 0, 'lx')}</text>
        <text x={sx + 98} y={top - 18} textAnchor="middle" fontSize="12" fontWeight="700" fill="#fff" fontFamily="Manrope Variable, sans-serif">E</text>
      </g>}
      {/* measuring tape from the lamps to the photocell */}
      {has('ruler') && <g>
        <rect x={lx} y={top + 1} width={sx - lx} height="14" fill="#fbf2dd" stroke={TILE.goldDeep} strokeWidth="1" />
        {Array.from({ length: 6 }, (_, i) => (
          <g key={i}>
            <line x1={lx + i * 0.1 * px} y1={top + 1} x2={lx + i * 0.1 * px} y2={top + 7} stroke={INK} strokeWidth="1.2" />
            {i > 0 && <text x={lx + i * 0.1 * px} y={top + 14} textAnchor="middle" fontSize="8" fill={INK} fontFamily="Manrope Variable, sans-serif">{q(i / 10, 1, 'm')}</text>}
          </g>
        ))}
        <path d={`M${lx} 140 v12 M${lx} 146 H${sx} M${sx} 140 v12`} stroke={TILE.goldDeep} strokeWidth="1.5" fill="none" />
        <Label x={(lx + sx) / 2} y={136} size={13} color={TILE.goldDeep}>{`r = ${q(LUX_R, 1, 'm')}`}</Label>
      </g>}
    </g>
  )
}

/* ───────────────────────── 25. Size of a molecule: an oil film on water (grade 9, topic 13) ───────────────────────── */
/** Top view of the tray: spot centre, 10 px per cm, tray rectangle. */
const OIL = { cx: 300, cy: 196, px: 10, tx: 120, ty: 26, tw: 360, th: 330 }
const frac = (v: number) => v - Math.floor(v)
/** Talc specks: fixed pseudo-random positions over the water. */
const TALC = Array.from({ length: 460 }, (_, i) => {
  const a = frac(Math.sin(i * 12.9898) * 43758.5453), b = frac(Math.sin(i * 78.233) * 24634.6345)
  return { x: OIL.tx + 10 + a * (OIL.tw - 20), y: OIL.ty + 10 + b * (OIL.th - 20), r: 0.9 + frac(a * 7.31) * 1 }
})

function OilFilm({ value, reduce, has }: { value: number; reduce: boolean; has: Has }) {
  const q = useQ()
  const { cx, cy, px, tx, ty, tw, th } = OIL
  const n = Math.round(value)
  const { D } = oilFilm(n)
  const spread = has('tray') && has('pipette')
  const R = useSpringValue(spread ? (D / 2) * px : 0, reduce, 9, 7)
  const ry = ty + th + 14 // top edge of the ruler
  const tip = { x: cx + 10, y: cy - 10 }, top = { x: cx + 140, y: cy - 150 } // pipette axis
  const along = (u: number) => ({ x: top.x + (tip.x - top.x) * u, y: top.y + (tip.y - top.y) * u })
  return (
    <g>
      {/* tray of water, seen from above */}
      {has('tray') && <g>
        <rect x={tx - 8} y={ty - 8} width={tw + 16} height={th + 16} rx="22" fill={STEEL} />
        <rect x={tx} y={ty} width={tw} height={th} rx="16" fill="#cfe6f5" />
      </g>}
      {/* the oil patch: a film one molecule thick */}
      {spread && R > 0.5 && <g>
        <circle cx={cx} cy={cy} r={R} fill="#e9f5ff" opacity={has('talc') ? 0.95 : 0.35} />
        <circle cx={cx} cy={cy} r={R} fill="none" stroke="#c9b7e8" strokeWidth="2" opacity="0.6" />
        <circle cx={cx - R * 0.25} cy={cy - R * 0.2} r={R * 0.45} fill="#f6ecb8" opacity="0.22" />
      </g>}
      {/* talc: pushed aside by the oil, piling up at the edge of the patch */}
      {has('tray') && has('talc') && <g>
        {TALC.filter(p => Math.hypot(p.x - cx, p.y - cy) > R + 3).map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={p.r} fill="#fbfbf6" opacity="0.9" />)}
        {spread && R > 0.5 && <circle cx={cx} cy={cy} r={R + 3} fill="none" stroke="#fbfbf6" strokeWidth="4" strokeDasharray="2 2.5" opacity="0.95" />}
      </g>}
      {/* pipette held over the water */}
      {has('tray') && has('pipette') && <g>
        <line x1={top.x} y1={top.y} x2={tip.x} y2={tip.y} stroke="#eef6fb" strokeWidth="12" strokeLinecap="round" />
        <line x1={top.x} y1={top.y} x2={tip.x} y2={tip.y} stroke={STEEL} strokeWidth="12" strokeLinecap="round" opacity="0.35" />
        <line x1={along(0.25).x} y1={along(0.25).y} x2={along(0.96).x} y2={along(0.96).y} stroke="#f2d77a" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx={along(-0.08).x} cy={along(-0.08).y} rx="16" ry="12" fill={TILE.terracotta} transform={`rotate(-47 ${along(-0.08).x} ${along(-0.08).y})`} />
        <circle cx={tip.x - 4} cy={tip.y + 5} r="3.5" fill="#f2d77a" />
        <Label x={tx + tw + 16} y={ty + 34} anchor="start" size={15} color={TILE.lapis}>{`n = ${n}`}</Label>
      </g>}
      {/* ruler under the tray: the patch diameter */}
      {has('ruler') && <g>
        <rect x={cx - 15 * px} y={ry} width={30 * px} height="18" fill="#fbf2dd" stroke={TILE.goldDeep} strokeWidth="1" />
        {Array.from({ length: 31 }, (_, i) => (
          <g key={i}>
            <line x1={cx - 15 * px + i * px} y1={ry} x2={cx - 15 * px + i * px} y2={ry + (i % 5 === 0 ? 9 : 5)} stroke={INK} strokeWidth="1" />
            {i % 5 === 0 && <text x={cx - 15 * px + i * px} y={ry + 17} textAnchor="middle" fontSize="8" fill={INK} fontFamily="Manrope Variable, sans-serif">{i}</text>}
          </g>
        ))}
        {spread && R > 0.5 && <g>
          <line x1={cx - R} y1={cy} x2={cx - R} y2={ry + 24} stroke={TILE.goldDeep} strokeWidth="1.3" strokeDasharray="4 4" />
          <line x1={cx + R} y1={cy} x2={cx + R} y2={ry + 24} stroke={TILE.goldDeep} strokeWidth="1.3" strokeDasharray="4 4" />
          <line x1={cx - R} y1={ry + 22} x2={cx + R} y2={ry + 22} stroke={TILE.goldDeep} strokeWidth="1.5" />
          <Label x={cx} y={ry + 40} size={13} color={TILE.goldDeep}>{`D = ${q(D, 1, 'cm')}`}</Label>
        </g>}
      </g>}
    </g>
  )
}

/* ───────────────────────── 26. Surface tension by counting drops (grade 9, topic 34) ───────────────────────── */
/** Burette axis x, stand rod x and tip y; DROP_N drops take DRP.run seconds. */
const DRP = { bx: 370, sx: 240, tip: 200, run: 10 }

function Drops({ value, runKey, reduce, has }: { value: number; runKey: number; reduce: boolean; has: Has }) {
  const q = useQ()
  const { bx, sx, tip, run } = DRP
  const liq = DROP_LIQUIDS[Math.round(value)] ?? DROP_LIQUIDS[0]
  const m1 = dropsMass(liq.sigma) / DROP_N // g per drop
  const { started, elapsed } = useRun(runKey, run, reduce, value)
  const per = run / DROP_N
  const ready = has('stand') && has('burette')
  const count = ready && started ? Math.min(DROP_N, Math.floor(elapsed / per + 1e-9)) : 0
  const phase = ready && started && count < DROP_N ? frac(elapsed / per) : 0
  const rMax = 3 + 4 * (liq.sigma / 0.073) // smaller σ — smaller drop
  const collect = has('balance') && has('beaker')
  const level = 14 + (count / DROP_N) * 10 // liquid in the beaker, px
  const bottom = collect ? FLOOR - 62 - level : FLOOR - 4
  const growing = phase > 0 && phase < 0.7
  const fallY = phase >= 0.7 ? tip + rMax + ((phase - 0.7) / 0.3) * (bottom - tip - rMax) : null
  return (
    <g>
      <Floor />
      {/* balance with the beaker on its pan */}
      {has('balance') && <g>
        <rect x={bx - 74} y={FLOOR - 54} width="148" height="54" rx="8" fill={STEEL_DARK} />
        <rect x={bx - 62} y={FLOOR - 62} width="124" height="8" rx="3" fill={STEEL} />
        <rect x={bx - 38} y={FLOOR - 42} width="76" height="28" rx="4" fill="#0f1d2e" />
        <text x={bx} y={FLOOR - 22} textAnchor="middle" fontSize="15" fontWeight="700" fill={TILE.turquoiseLight} fontFamily="ui-monospace, monospace">{q(collect ? count * m1 : 0, 2, 'g')}</text>
      </g>}
      {has('balance') && has('beaker') && <g>
        <rect x={bx - 38} y={FLOOR - 62 - level} width="76" height={level} fill={liq.color} opacity="0.9" />
        <path d={`M${bx - 42} ${FLOOR - 140} V${FLOOR - 66} Q${bx - 42} ${FLOOR - 62} ${bx - 38} ${FLOOR - 62} H${bx + 38} Q${bx + 42} ${FLOOR - 62} ${bx + 42} ${FLOOR - 66} V${FLOOR - 140}`} fill="rgb(230 242 250 / 0.35)" stroke={STEEL} strokeWidth="2.4" />
      </g>}
      {/* stand and clamp */}
      {has('stand') && <g>
        <rect x={sx - 54} y={FLOOR - 12} width="106" height="12" rx="3" fill={STEEL_DARK} />
        <rect x={sx - 4} y="40" width="8" height={FLOOR - 52} fill={STEEL} />
        <rect x={sx} y="104" width={bx - sx - 8} height="7" rx="2" fill={STEEL_DARK} />
      </g>}
      {/* burette with the liquid, stopcock and a 2 mm neck */}
      {has('burette') && <g>
        <rect x={bx - 8} y="40" width="16" height="140" rx="3" fill="rgb(230 242 250 / 0.5)" stroke={STEEL} strokeWidth="2" />
        <rect x={bx - 6} y="62" width="12" height="116" fill={liq.color} stroke={STEEL} strokeWidth="0.6" />
        {Array.from({ length: 7 }, (_, i) => <line key={i} x1={bx - 8} y1={70 + i * 16} x2={bx - 2} y2={70 + i * 16} stroke={INK} strokeWidth="1" />)}
        <rect x={bx - 10} y="180" width="20" height="8" rx="2" fill={STEEL_DARK} />
        <rect x={bx + 10} y="182" width="14" height="4" rx="1.5" fill={TILE.terracotta} />
        <path d={`M${bx - 4} 188 L${bx - 2} ${tip} H${bx + 2} L${bx + 4} 188 Z`} fill="rgb(230 242 250 / 0.6)" stroke={STEEL} strokeWidth="1.5" />
        <Label x={bx - 16} y={tip + 4} anchor="end" size={12} color={STEEL_DARK}>{`d = ${q(2, 0, 'mm')}`}</Label>
      </g>}
      {/* the drop growing on the tip, then falling */}
      {ready && growing && <circle cx={bx} cy={tip + rMax * (phase / 0.7)} r={1.5 + rMax * (phase / 0.7)} fill={liq.color} stroke={STEEL} strokeWidth="0.8" />}
      {ready && fallY !== null && <circle cx={bx} cy={fallY} r={rMax} fill={liq.color} stroke={STEEL} strokeWidth="0.8" />}
      {ready && <Label x={bx + 34} y="150" anchor="start" size={15} color={TILE.lapis}>{`N = ${count}`}</Label>}
    </g>
  )
}

/* ───────────────────────── 27. Relative humidity with a psychrometer (grade 9, topic 42) ───────────────────────── */
/** Dry and wet thermometer x, top of the scale (40 °C), 0 °C level, px per °C. */
const PSY = { xd: 270, xw: 370, zero: 310, px: 6, ox: -93 }
/** Psychrometric table: φ (%) for the dry reading t and the difference Δt (same model as the lab). */
const psyPhi = (t: number, dt: number) => Math.max(0, ((satPressure(t - dt) - 0.0667 * dt) / satPressure(t)) * 100)
const PSY_ROWS = [14, 16, 18, 20, 22, 24, 26]
const PSY_COLS = [0, 2, 4, 6, 8, 10]
const PSY_TITLE = { uz: 'Psixrometrik jadval, φ (%)', ru: 'Психрометрическая таблица, φ (%)', en: 'Psychrometric table, φ (%)' }

function Psychrometer({ value, reduce, has }: { value: number; reduce: boolean; has: Has }) {
  const q = useQ()
  const { lang } = useLang()
  const { xd, xw, zero, px } = PSY
  const t1 = value
  const t2Target = wetBulb(t1)
  const cooling = has('wet') && has('water')
  // the wick dries the bulb down slowly
  const t2 = useSpringValue(cooling ? t2Target : t1, reduce, 1.2, 2.4)
  const yOf = (t: number) => zero - t * px
  const dt = t1 - t2Target
  const phi = psyPhi(t1, dt)
  const thermometer = (x: number, t: number, wick: boolean) => (
    <g>
      <rect x={x - 6} y={yOf(40) - 12} width="12" height={zero - yOf(40) + 30} rx="6" fill="#fbfcfd" stroke={STEEL} strokeWidth="1.6" />
      <rect x={x - 2} y={yOf(t)} width="4" height={zero + 18 - yOf(t)} fill={TILE.terracotta} />
      <circle cx={x} cy={zero + 28} r="10" fill={TILE.terracotta} stroke={STEEL} strokeWidth="1.6" />
      {wick && <g>
        <rect x={x - 13} y={zero + 14} width="26" height="30" rx="8" fill="#f4f1ea" stroke="#cfc6b4" strokeWidth="1.5" />
        {[0, 1, 2].map(i => <line key={i} x1={x - 11} y1={zero + 22 + i * 8} x2={x + 11} y2={zero + 22 + i * 8} stroke="#ddd5c4" strokeWidth="1.2" />)}
        <path d={`M${x - 4} ${zero + 44} C${x - 6} ${zero + 56} ${x + 4} ${zero + 58} ${x} ${zero + 70}`} fill="none" stroke="#f4f1ea" strokeWidth="6" strokeLinecap="round" />
      </g>}
      <Label x={x < 320 ? x - 10 : x + 10} y={yOf(t) + 4} anchor={x < 320 ? 'end' : 'start'} size={11} color={TILE.terracotta}>{q(t, 1, 'C')}</Label>
    </g>
  )
  return (
    <g transform={`translate(${PSY.ox} 0)`}>
      {/* board with the scale between the thermometers */}
      {has('board') && <g>
        <rect x="220" y="36" width="200" height="314" rx="12" fill={WOOD} stroke={WOOD_DARK} strokeWidth="2" />
        {Array.from({ length: 21 }, (_, i) => i * 2).map(t => (
          <line key={t} x1={320 - (t % 10 === 0 ? 14 : 8)} y1={yOf(t)} x2={320 + (t % 10 === 0 ? 14 : 8)} y2={yOf(t)} stroke="#4a3522" strokeWidth={t % 10 === 0 ? 1.6 : 1} />
        ))}
        {[0, 10, 20, 30, 40].map(t => <text key={t} x="320" y={yOf(t) - 4} textAnchor="middle" fontSize="10" fontWeight="700" fill="#3a2a1a" fontFamily="Manrope Variable, sans-serif">{t}</text>)}
        <Label x={xd} y="30" size={14} color={TILE.lapis}>t₁</Label>
        <Label x={xw} y="30" size={14} color={TILE.lapis}>t₂</Label>
      </g>}
      {has('board') && has('dry') && thermometer(xd, t1, false)}
      {has('board') && has('wet') && thermometer(xw, cooling ? t2 : t1, true)}
      {/* water cup under the wet thermometer */}
      {has('water') && <g>
        <rect x={xw - 26} y="362" width="52" height="26" fill="#cfe6f5" />
        <path d={`M${xw - 30} 352 V384 Q${xw - 30} 390 ${xw - 24} 390 H${xw + 24} Q${xw + 30} 390 ${xw + 30} 384 V352`} fill="none" stroke={STEEL} strokeWidth="2.4" />
      </g>}
      {/* psychrometric table: φ for t₁ (rows) and Δt (columns) */}
      {has('table') && <g>
        <rect x="432" y="40" width="174" height="190" rx="8" fill="#fffdf6" stroke="#e5d7bb" strokeWidth="1.5" />
        <text x="519" y="57" textAnchor="middle" fontSize="9" fontWeight="700" fill={INK} fontFamily="Manrope Variable, sans-serif">{PSY_TITLE[lang]}</text>
        <text x="442" y="75" fontSize="8" fontWeight="700" fill={STEEL_DARK} fontFamily="Manrope Variable, sans-serif">t₁ \ Δt</text>
        {PSY_COLS.map((c, j) => <text key={c} x={482 + j * 22} y="75" textAnchor="middle" fontSize="9" fontWeight="700" fill={TILE.lapis} fontFamily="Manrope Variable, sans-serif">{c}</text>)}
        {PSY_ROWS.map((r, i) => {
          const on = Math.abs(r - t1) < 1e-9
          return (
            <g key={r}>
              {on && <rect x="436" y={80 + i * 15} width="166" height="15" rx="3" fill="rgb(42 169 163 / 0.16)" />}
              <text x="446" y={91 + i * 15} fontSize="9" fontWeight="700" fill={TILE.terracotta} fontFamily="Manrope Variable, sans-serif">{r}</text>
              {PSY_COLS.map((c, j) => <text key={c} x={482 + j * 22} y={91 + i * 15} textAnchor="middle" fontSize="9" fill={INK} fontFamily="ui-monospace, monospace">{Math.round(psyPhi(r, c))}</text>)}
            </g>
          )
        })}
        {cooling && has('dry') && <text x="519" y="214" textAnchor="middle" fontSize="11" fontWeight="700" fill={TILE.turquoiseDeep} fontFamily="Manrope Variable, sans-serif">{`Δt = ${q(dt, 1, 'C')} → φ ≈ ${Math.round(phi)} %`}</text>}
      </g>}
    </g>
  )
}

/* ───────────────────────── 28. Connecting current sources (grade 8, topic 23) ───────────────────────── */
/** Circuit rectangle; the bank of cells sits on the left side (nodes at `top` and `bot`), branches `gap` apart. */
const CEL = { x0: 230, y0: 150, x1: 540, y1: 340, cy: 245, top: 200, bot: 290, gap: 50 }

function CellBank({ value, reduce, has }: { value: number; reduce: boolean; has: Has }) {
  const q = useQ()
  const { x0, y0, x1, y1, cy, top, bot, gap } = CEL
  const { n, series, U, I } = cellBank(value)
  const closed = has('cells') && has('lamp') && has('ammeter') && has('key')
  const t = useClock(!reduce && closed)
  const Ion = closed ? I : 0
  const lx = (x0 + x1) / 2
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
  const speed = Ion * 120 // px per second, proportional to the current
  // in parallel the left side splits into branches: those carry their own, slower dots
  const electrons = Array.from({ length: 24 }, (_, i) => pointAt((i * perim) / 24 + t * speed))
    .filter(([ex, ey]) => series || !(ex === x0 && ey > top && ey < bot))
  const Pmax = 3 * CELL_E * ((3 * CELL_E) / CELL_R)
  const glow = closed ? Math.min(1, (U * I) / Pmax) : 0
  const cell = (x: number, y: number, key: number) => (
    <g key={key}>
      <rect x={x - 24} y={y - 12} width="48" height="24" fill="#fffaf0" />
      <line x1={x - 20} y1={y - 5} x2={x + 20} y2={y - 5} stroke={INK} strokeWidth="3.5" />
      <line x1={x - 11} y1={y + 5} x2={x + 11} y2={y + 5} stroke={INK} strokeWidth="6" />
    </g>
  )
  const cellsY = Array.from({ length: n }, (_, k) => cy + (k - (n - 1) / 2) * 30)
  const branchX = Array.from({ length: n }, (_, k) => x0 - k * gap)
  return (
    <g>
      <rect x="40" y="20" width="560" height="372" rx="18" fill="#fffaf0" stroke="#e5d7bb" />
      {/* wires */}
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="none" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      {closed && electrons.map(([ex, ey], i) => <circle key={i} cx={ex} cy={ey} r="3.2" fill={TILE.turquoise} opacity={0.35 + glow * 0.6} />)}
      {/* the bank of cells on the left side */}
      {(!has('cells') || series) && <rect x={x0 - 26} y={top} width="52" height={bot - top} fill="#fffaf0" />}
      {has('cells') && series && <g>
        <line x1={x0} y1={top} x2={x0} y2={bot} stroke={INK} strokeWidth="3" />
        {closed && Array.from({ length: 3 }, (_, j) => {
          const y = bot - ((t * speed + (j * (bot - top)) / 3) % (bot - top))
          return <circle key={j} cx={x0} cy={y} r="3.2" fill={TILE.turquoise} opacity={0.35 + glow * 0.6} />
        })}
        {cellsY.map((y, k) => cell(x0, y, k))}
        <Label x={x0 - 30} y={cellsY[0] - 1} anchor="end" size={14} color={TILE.terracotta}>+</Label>
        <Label x={x0 - 30} y={cellsY[n - 1] + 12} anchor="end" size={14}>−</Label>
      </g>}
      {has('cells') && !series && <g>
        <line x1={branchX[n - 1]} y1={top} x2={x0} y2={top} stroke={INK} strokeWidth="3" />
        <line x1={branchX[n - 1]} y1={bot} x2={x0} y2={bot} stroke={INK} strokeWidth="3" />
        {branchX.map((bx, k) => <line key={k} x1={bx} y1={top} x2={bx} y2={bot} stroke={INK} strokeWidth="3" />)}
        {closed && branchX.map((bx, k) => Array.from({ length: 3 }, (_, j) => {
          const y = bot - (((t * speed) / n + (j * (bot - top)) / 3) % (bot - top))
          return <circle key={`${k}-${j}`} cx={bx} cy={y} r="3.2" fill={TILE.turquoise} opacity={0.35 + glow * 0.6} />
        }))}
        {branchX.map((bx, k) => cell(bx, cy, k))}
        {branchX.map((bx, k) => <g key={`n${k}`}><circle cx={bx} cy={top} r="4" fill={INK} /><circle cx={bx} cy={bot} r="4" fill={INK} /></g>)}
        <Label x={branchX[n - 1] - 12} y={top + 5} anchor="end" size={14} color={TILE.terracotta}>+</Label>
        <Label x={branchX[n - 1] - 12} y={bot + 5} anchor="end" size={14}>−</Label>
      </g>}
      {/* lamp on the top wire */}
      <rect x={lx - 36} y={y0 - 30} width="72" height="52" fill="#fffaf0" />
      {has('lamp') && <g>
        {closed && <circle cx={lx} cy={y0 - 4} r={18 + glow * 30} fill={TILE.gold} opacity={0.12 + glow * 0.4} />}
        <line x1={lx - 36} y1={y0} x2={lx - 10} y2={y0} stroke={INK} strokeWidth="3" />
        <line x1={lx + 10} y1={y0} x2={lx + 36} y2={y0} stroke={INK} strokeWidth="3" />
        <circle cx={lx} cy={y0 - 4} r="17" fill={closed ? `rgb(250 ${200 + glow * 40} ${80 + glow * 60})` : '#f3ede0'} stroke={INK} strokeWidth="2.4" />
        <path d={`M${lx - 9} ${y0 + 4} l6 -14 l3 6 l3 -6 l6 14`} fill="none" stroke={closed ? TILE.terracotta : STEEL_DARK} strokeWidth="1.8" strokeLinejoin="round" />
        <Label x={lx} y={y0 + 40} size={12}>{`R = ${q(CELL_R, 0, 'Ohm')}`}</Label>
      </g>}
      {/* voltmeter across the lamp */}
      {has('voltmeter') && <g>
        <path d={`M${lx - 58} ${y0} V72 H${lx - 32} M${lx + 32} 72 H${lx + 58} V${y0}`} fill="none" stroke={INK} strokeWidth="2.4" />
        <circle cx={lx - 58} cy={y0} r="4" fill={INK} />
        <circle cx={lx + 58} cy={y0} r="4" fill={INK} />
        <Dial cx={lx} cy={72} r={32} letter="V" value={closed ? U : 0} max={6} color={TILE.lapis} />
        <Label x={lx + 70} y={77} anchor="start" size={14} color={TILE.lapis}>{q(closed ? U : 0, 1, 'V')}</Label>
      </g>}
      {/* ammeter on the right side */}
      <rect x={x1 - 44} y={cy - 45} width="88" height="90" fill="#fffaf0" />
      {has('ammeter') && <g>
        <Dial cx={x1} cy={cy} r={38} letter="A" value={Ion} max={0.6} color={TILE.terracotta} />
        <Label x={x1 - 50} y={cy + 5} anchor="end" size={14} color={TILE.terracotta}>{q(Ion, 2, 'A')}</Label>
      </g>}
      {/* key at the bottom */}
      <rect x={lx - 24} y={y1 - 6} width="48" height="12" fill="#fffaf0" />
      <circle cx={lx - 20} cy={y1} r="5" fill={INK} />
      <circle cx={lx + 20} cy={y1} r="5" fill={INK} />
      {has('key') && <g>
        <line x1={lx - 20} y1={y1} x2={lx + 20} y2={y1 - 3} stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
        <rect x={lx - 6} y={y1 - 16} width="12" height="12" rx="3" fill={TILE.terracotta} />
      </g>}
    </g>
  )
}

/* ───────────────────────── 29. A simple electromagnet (grade 8, topic 58) ───────────────────────── */
/** Core axis x, bottom end of the core y, stand rod x; the external circuit runs from the top lead round to the bottom lead. */
const EMG = { cx: 260, bottom: 236, rod: 150 }
const EMG_PATH: [number, number][] = [[284, 104], [560, 104], [560, 330], [330, 330], [330, 210], [284, 210]]
/** Nails lying in the dish: fixed positions and angles. */
const EMG_PILE = Array.from({ length: 11 }, (_, i) => ({
  x: 222 + frac(Math.sin(i * 91.7) * 1e4) * 76,
  y: FLOOR - 13 + frac(Math.sin(i * 37.1) * 1e4) * 6,
  a: -35 + frac(Math.sin(i * 13.3) * 1e4) * 70,
}))

function Electromagnet({ value, reduce, has }: { value: number; reduce: boolean; has: Has }) {
  const q = useQ()
  const { cx, bottom, rod } = EMG
  const closed = has('coil') && has('battery') && has('key') && has('rheostat') && has('ammeter')
  const I = closed ? value : 0
  const t = useClock(!reduce && closed)
  const N = closed && has('nails') ? emNails(value) : 0
  // dots moving along the external circuit, speed ∝ current
  const segs = EMG_PATH.slice(1).map((b, i) => ({ a: EMG_PATH[i], b, len: Math.hypot(b[0] - EMG_PATH[i][0], b[1] - EMG_PATH[i][1]) }))
  const total = segs.reduce((s, sg) => s + sg.len, 0)
  const along = (d: number): [number, number] => {
    let s = ((d % total) + total) % total
    for (const sg of segs) {
      if (s <= sg.len) return [sg.a[0] + ((sg.b[0] - sg.a[0]) * s) / sg.len, sg.a[1] + ((sg.b[1] - sg.a[1]) * s) / sg.len]
      s -= sg.len
    }
    return EMG_PATH[EMG_PATH.length - 1]
  }
  const electrons = Array.from({ length: 22 }, (_, i) => along((i * total) / 22 + t * I * 60))
  // nails hanging in chains under the core, fanned out a little
  const cols = Math.ceil(Math.sqrt(N))
  const chains = Array.from({ length: cols }, (_, c) => Math.floor(N / cols) + (c < N % cols ? 1 : 0))
  const slider = (2 - value) / 1.5 // rheostat slider: less resistance — more current
  const strength = I / 2
  return (
    <g>
      <Floor />
      {/* external circuit wires */}
      <polyline points={EMG_PATH.map(p => p.join(',')).join(' ')} fill="none" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      {closed && electrons.map(([ex, ey], i) => <circle key={i} cx={ex} cy={ey} r="3" fill={TILE.turquoise} opacity={0.35 + strength * 0.6} />)}
      {/* rheostat on the top wire */}
      <rect x="364" y="90" width="112" height="28" fill="#fffaf0" />
      {has('rheostat') && <g>
        <line x1="364" y1="104" x2="368" y2="104" stroke={INK} strokeWidth="3" />
        <line x1="472" y1="104" x2="476" y2="104" stroke={INK} strokeWidth="3" />
        <rect x="368" y="92" width="104" height="24" rx="4" fill="#efe3c9" stroke={INK} strokeWidth="2.4" />
        {Array.from({ length: 16 }, (_, i) => <line key={i} x1={374 + i * 6} y1="94" x2={374 + i * 6} y2="114" stroke={TILE.goldDeep} strokeWidth="1.6" />)}
        <path d={`M${372 + slider * 96} 74 v14 l-5 -6 m5 6 l5 -6`} fill="none" stroke={TILE.terracotta} strokeWidth="2.6" strokeLinecap="round" />
        <rect x={364 + slider * 96} y="64" width="16" height="10" rx="2" fill={TILE.terracotta} />
      </g>}
      {/* ammeter on the right */}
      <rect x="522" y="179" width="76" height="76" fill="#fffaf0" />
      {has('ammeter') && <g>
        <Dial cx={560} cy={217} r={34} letter="A" value={I} max={2.5} color={TILE.terracotta} />
        <Label x={516} y={222} anchor="end" size={14} color={TILE.terracotta}>{q(I, 1, 'A')}</Label>
      </g>}
      {/* battery and key on the bottom wire */}
      <rect x="452" y="306" width="52" height="48" fill="#fffaf0" />
      {has('battery') && <g>
        <line x1="452" y1="330" x2="470" y2="330" stroke={INK} strokeWidth="3" />
        <line x1="486" y1="330" x2="504" y2="330" stroke={INK} strokeWidth="3" />
        <line x1="470" y1="310" x2="470" y2="350" stroke={INK} strokeWidth="3.5" />
        <line x1="482" y1="319" x2="482" y2="341" stroke={INK} strokeWidth="6" />
        <Label x={464} y={304} anchor="end" size={13} color={TILE.terracotta}>+</Label>
        <Label x={490} y={304} anchor="start" size={13}>−</Label>
        <Label x={476} y={372} size={12} color={TILE.lapis}>{q(4.5, 1, 'V')}</Label>
      </g>}
      <rect x="380" y="324" width="40" height="12" fill="#fffaf0" />
      <circle cx="384" cy="330" r="5" fill={INK} />
      <circle cx="416" cy="330" r="5" fill={INK} />
      {has('key') && <g>
        <line x1="384" y1="330" x2="416" y2="327" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
        <rect x="394" y="314" width="12" height="12" rx="3" fill={TILE.terracotta} />
      </g>}
      {/* stand with the electromagnet */}
      {has('coil') && <g>
        <rect x={rod - 50} y={FLOOR - 12} width="100" height="12" rx="3" fill={STEEL_DARK} />
        <rect x={rod - 4} y="40" width="8" height={FLOOR - 52} fill={STEEL} />
        <rect x={rod} y="80" width={cx - rod - 8} height="8" rx="2" fill={STEEL_DARK} />
        {closed && <g fill="none" stroke={TILE.lapis} strokeWidth="1.4" strokeDasharray="5 5" opacity={0.12 + strength * 0.45}>
          <path d={`M${cx - 8} 70 C${cx - 70} 80 ${cx - 70} ${bottom - 10} ${cx - 8} ${bottom}`} />
          <path d={`M${cx - 8} 70 C${cx - 108} 66 ${cx - 108} ${bottom + 4} ${cx - 8} ${bottom}`} />
          <path d={`M${cx + 8} 70 C${cx + 46} 76 ${cx + 46} ${bottom - 6} ${cx + 8} ${bottom}`} />
        </g>}
        <rect x={cx - 14} y="62" width="28" height="10" rx="2" fill={STEEL_DARK} />
        <rect x={cx - 8} y="70" width="16" height={bottom - 70} fill="#9aa6b2" stroke={STEEL_DARK} strokeWidth="1.4" />
        <rect x={cx - 24} y="100" width="48" height="114" rx="6" fill="#c8773a" stroke="#8a4a1f" strokeWidth="1.6" />
        {Array.from({ length: 22 }, (_, i) => <line key={i} x1={cx - 23} y1={104 + i * 5} x2={cx + 23} y2={102 + i * 5} stroke="#8a4a1f" strokeWidth="1" opacity="0.7" />)}
      </g>}
      {/* nails held by the core */}
      {chains.map((len, c) => {
        const x = cx + (c - (cols - 1) / 2) * 7
        return (
          <g key={c} transform={`rotate(${(c - (cols - 1) / 2) * 11} ${x} ${bottom})`}>
            {Array.from({ length: len }, (_, k) => (
              <g key={k}>
                <rect x={x - 4} y={bottom + k * 21} width="8" height="3" rx="1" fill={STEEL_DARK} />
                <line x1={x} y1={bottom + 2 + k * 21} x2={x} y2={bottom + 20 + k * 21} stroke="#66717d" strokeWidth="3" strokeLinecap="round" />
              </g>
            ))}
          </g>
        )
      })}
      {/* dish with the rest of the nails */}
      {has('nails') && <g>
        <ellipse cx={cx} cy={FLOOR - 7} rx="56" ry="9" fill="#dfe5ea" stroke={STEEL} strokeWidth="2" />
        {EMG_PILE.map((p, i) => (
          <g key={i} transform={`rotate(${p.a} ${p.x} ${p.y})`}>
            <line x1={p.x - 8} y1={p.y} x2={p.x + 8} y2={p.y} stroke="#7d8894" strokeWidth="2.2" strokeLinecap="round" />
            <rect x={p.x - 9.5} y={p.y - 2.2} width="2.6" height="4.4" fill={STEEL_DARK} />
          </g>
        ))}
        <Label x={cx} y={356} size={15} color={TILE.lapis}>{`N = ${N}`}</Label>
      </g>}
    </g>
  )
}

/* ───────────────────────── Assembly slots ───────────────────────── */
export interface SlotRect { x: number; y: number; w: number; h: number }

/** Where each apparatus part goes on the stage (SVG units, 640 × 420). */
export function partSlots(sim: PhysicsSimId, value: number): Record<string, SlotRect> {
  switch (sim) {
    case 'pendulum': {
      const Lpx = value * 230
      return { stand: { x: 140, y: 36, w: 136, h: FLOOR - 30 }, bob: { x: 352, y: 58 + Lpx - 28, w: 56, h: 56 } }
    }
    case 'spring': {
      const stretch = ((value / 1000) * g / SPRING_K) * 100 * 14
      return {
        stand: { x: 124, y: 40, w: 136, h: FLOOR - 34 },
        spring: { x: 296, y: 60, w: 48, h: 114 },
        weight: { x: 320 - 48, y: 172 + stretch + 4, w: 96, h: 30 + value / 9 },
        ruler: { x: 412, y: 160, w: 60, h: 20 * 14 - 30 },
      }
    }
    case 'ohm':
    case 'rheostat':
      return {
        battery: { x: 82, y: 208, w: 76, h: 74 },
        [sim === 'rheostat' ? 'rheostat' : 'resistor']: { x: 258, y: 104, w: 124, h: 64 },
        voltmeter: { x: 280, y: 32, w: 80, h: 80 },
        ammeter: { x: 472, y: 197, w: 96, h: 96 },
        key: { x: 284, y: 316, w: 72, h: 40 },
      }
    case 'archimedes': {
      const side = 13 * Math.cbrt(value)
      return {
        stand: { x: 116, y: 28, w: 120, h: FLOOR - 22 },
        dynamometer: { x: 292, y: 42, w: 56, h: 124 },
        body: { x: 320 - side / 2 - 8, y: 160, w: side + 16, h: side + 16 },
        beaker: { x: 218, y: 232, w: 204, h: FLOOR - 228 },
      }
    }
    case 'freefall': {
      const topY = FLOOR - 2 - value * 62
      return {
        ruler: { x: 140, y: FLOOR - 2 - 5 * 62 - 14, w: 60, h: 5 * 62 + 18 },
        platform: { x: 248, y: topY + 4, w: 80, h: 26 },
        ball: { x: 312, y: topY - 18, w: 36, h: 36 },
        stopwatch: { x: 434, y: 38, w: 132, h: 60 },
      }
    }
    case 'chute': {
      const A = [70, 120], B = [590, 330]
      const len = Math.hypot(B[0] - A[0], B[1] - A[1])
      const ux = (B[0] - A[0]) / len, uy = (B[1] - A[1]) / len
      const px = len / 1.3
      const sx = A[0] + ux * value * px, sy = A[1] + uy * value * px
      return {
        supports: { x: 50, y: 126, w: 36, h: FLOOR - 122 },
        chute: { x: 96, y: 150, w: 470, h: 120 },
        ball: { x: A[0] + 6, y: A[1] - 32, w: 36, h: 36 },
        stopper: { x: sx - 14, y: sy - 40, w: 34, h: 44 },
        stopwatch: { x: 464, y: 38, w: 132, h: 60 },
      }
    }
    case 'mixing':
      return {
        calorimeter: { x: CAL_X - 102, y: 184, w: 204, h: FLOOR - 176 },
        cold: { x: CAL_X - 80, y: 320, w: 120, h: 56 },
        hot: { x: 98, y: 162, w: 104, h: 144 },
        thermometer: { x: CAL_X + 36, y: 124, w: 40, h: 266 },
      }
    case 'melt':
      return {
        burner: { x: 258, y: 326, w: 84, h: 50 },
        beaker: { x: 206, y: 164, w: 188, h: 156 },
        ice: { x: 250, y: 230, w: 100, h: 84 },
        thermometer: { x: 340, y: 104, w: 26, h: 214 },
      }
    case 'vapor':
      return {
        burner: { x: 258, y: 326, w: 84, h: 50 },
        beaker: { x: 206, y: 164, w: 188, h: 156 },
        water: { x: 226, y: 236, w: 148, h: 70 },
        thermometer: { x: 340, y: 104, w: 26, h: 214 },
      }
    case 'fuel':
      return {
        burner: { x: 258, y: 326, w: 84, h: 50 },
        beaker: { x: 206, y: 164, w: 188, h: 156 },
        water: { x: 226, y: 236, w: 148, h: 70 },
        thermometer: { x: 340, y: 104, w: 26, h: 214 },
      }
    case 'balance':
      return {
        calorimeter: { x: CAL_X - 102, y: 184, w: 204, h: FLOOR - 176 },
        water: { x: CAL_X - 80, y: 320, w: 120, h: 56 },
        body: { x: CAL_X - 50, y: 118, w: 100, h: 72 },
        thermometer: { x: CAL_X + 36, y: 124, w: 40, h: 266 },
      }
    case 'gas':
      return {
        cylinder: { x: 170, y: 110, w: 120, h: FLOOR - 122 },
        piston: { x: 176, y: 110, w: 108, h: 34 },
        manometer: { x: 414, y: 134, w: 112, h: 112 },
      }
    case 'isobar':
      return {
        cylinder: { x: 170, y: 110, w: 120, h: FLOOR - 122 },
        piston: { x: 176, y: 110, w: 108, h: 34 },
        thermometer: { x: 432, y: 110, w: 40, h: 216 },
      }
    case 'induction':
    case 'induction-turns':
      return {
        coil: { x: 280, y: 176, w: 140, h: 108 },
        magnet: { x: 60, y: 190, w: 100, h: 80 },
        galvanometer: { x: 510, y: 110, w: 100, h: 110 },
      }
    case 'lamp':
      return {
        battery: { x: 82, y: 208, w: 76, h: 74 },
        rheostat: { x: 258, y: 104, w: 124, h: 64 },
        lamp: { x: 402, y: 306, w: 66, h: 62 },
        ammeter: { x: 472, y: 197, w: 96, h: 96 },
        key: { x: 284, y: 316, w: 72, h: 40 },
      }
    case 'mirror': {
      const rad = (value * Math.PI) / 180
      return {
        protractor: { x: 104, y: 84, w: 432, h: 212 },
        mirror: { x: 124, y: 296, w: 392, h: 32 },
        laser: { x: 320 - 200 * Math.sin(rad) - 26, y: 300 - 200 * Math.cos(rad) - 26, w: 52, h: 52 },
      }
    }
    case 'refraction': {
      const { cx, cy, r, glassH } = REF
      const rad = (value * Math.PI) / 180
      return {
        protractor: { x: cx - r - 14, y: cy - r - 14, w: 2 * (r + 14), h: r + 14 },
        block: { x: cx - r - 14, y: cy, w: 2 * (r + 14), h: glassH },
        laser: { x: cx - r * Math.sin(rad) - 26, y: cy - r * Math.cos(rad) - 26, w: 52, h: 52 },
      }
    }
    case 'lens': {
      const { cx, ya, hObj, px } = BENCH
      const d = Math.max(LENS_F + 3, value)
      const xo = cx - d * px
      const xi = cx + ((LENS_F * d) / (d - LENS_F)) * px
      return {
        ruler: { x: 40, y: 284, w: 560, h: 24 },
        lens: { x: cx - 14, y: ya - 70, w: 28, h: 140 },
        lamp: { x: xo - 16, y: ya - hObj - 10, w: 32, h: hObj + 20 },
        screen: { x: xi - 14, y: ya - 80, w: 28, h: 160 },
      }
    }
    case 'series':
      return {
        battery: { x: 82, y: 208, w: 76, h: 74 },
        r1: { x: 190, y: 116, w: 100, h: 68 },
        r2: { x: 330, y: 116, w: 100, h: 68 },
        voltmeter: { x: 346, y: 38, w: 68, h: 68 },
        ammeter: { x: 472, y: 197, w: 96, h: 96 },
        key: { x: 284, y: 316, w: 72, h: 40 },
      }
    case 'parallel':
      return {
        battery: { x: 82, y: 208, w: 76, h: 74 },
        r1: { x: 266, y: 124, w: 108, h: 52 },
        r2: { x: 266, y: 226, w: 108, h: 44 },
        ammeter: { x: 472, y: 197, w: 96, h: 96 },
        ammeter2: { x: 222, y: 272, w: 56, h: 56 },
        key: { x: 284, y: 316, w: 72, h: 40 },
      }
    case 'joule':
      return {
        battery: { x: 82, y: 208, w: 76, h: 74 },
        heater: { x: 270, y: 122, w: 100, h: 52 },
        ammeter: { x: 472, y: 197, w: 96, h: 96 },
        key: { x: 284, y: 316, w: 72, h: 40 },
        beaker: { x: 212, y: 190, w: 216, h: 110 },
        water: { x: 226, y: 262, w: 156, h: 50 },
        thermometer: { x: 386, y: 208, w: 16, h: 118 },
      }
    case 'incline': {
      const len = INCLINE_L * SLOPE_PX
      const rad = (value * Math.PI) / 180
      const sn = Math.sin(rad), cs = Math.cos(rad)
      const hy = FLOOR - len * sn
      return {
        incline: { x: 108, y: hy - 12, w: len * cs + 24, h: len * sn + 14 },
        block: { x: 120 + 14 * sn - 30, y: hy - 14 * cs - 26, w: 60, h: 52 },
        stopwatch: { x: 464, y: 38, w: 132, h: 60 },
      }
    }
    case 'cart':
      return {
        track: { x: 60, y: 288, w: 540, h: 26 },
        cart: { x: 72, y: 268, w: 76, h: 36 },
        dynamometer: { x: 160, y: 262, w: 60, h: 36 },
        stopwatch: { x: 464, y: 38, w: 132, h: 60 },
      }
    case 'collision':
      return {
        track: { x: 60, y: 288, w: 540, h: 26 },
        cart1: { x: 90, y: 268, w: 60, h: 36 },
        cart2: { x: 350, y: 268, w: 60, h: 36 },
      }
    case 'springosc': {
      const stretch = ((value / 1000) * g / OSC_K) * 100 * 14
      return {
        stand: { x: 124, y: 40, w: 136, h: FLOOR - 34 },
        spring: { x: 296, y: 60, w: 48, h: 114 },
        weight: { x: 320 - 48, y: 172 + stretch + 4, w: 96, h: 30 + value / 9 },
        stopwatch: { x: 464, y: 38, w: 132, h: 60 },
      }
    }
    case 'density':
      return {
        scale: { x: 104, y: 290, w: 152, h: 90 },
        body: { x: 152, y: 246, w: 56, h: 52 },
        cylinder: { x: 404, y: 100, w: 92, h: FLOOR - 92 },
        water: { x: 416, y: 250, w: 68, h: 120 },
      }
    case 'projectile': {
      const { ox, ty, r, px } = PROJ
      return {
        launcher: { x: 20, y: ty - 64, w: 100, h: FLOOR - ty + 64 },
        ball: { x: ox - 18, y: ty - r - 18, w: 36, h: 36 },
        paper: { x: ox + 0.35 * px, y: ty - 28, w: 0.65 * px, h: 32 },
        ruler: { x: ox + 24, y: ty + 12, w: 1.02 * px - 24, h: 24 },
        stopwatch: { x: 464, y: 38, w: 132, h: 60 },
      }
    }
    case 'incline-eff': {
      const { sin, cos } = inclinePull(value)
      const len = EFF_L * EFF_PX
      const tx = EFF_X0 + len * cos, ty = EFF_Y0 - len * sin
      // a point s metres up the board, lifted off its surface along the outward normal
      const pt = (s: number, lift: number): [number, number] => [EFF_X0 + cos * s * EFF_PX - sin * lift, EFF_Y0 - sin * s * EFF_PX - cos * lift]
      const [bx, by] = pt(EFF_S0, 14)
      const [dx, dy] = pt(EFF_S0 + 0.185, 14)
      return {
        incline: { x: EFF_X0 - 10, y: ty - 16, w: tx - EFF_X0 + 16, h: EFF_Y0 - ty + 22 },
        block: { x: bx - 32, y: by - 28, w: 64, h: 56 },
        dynamometer: { x: dx - 46, y: dy - 26, w: 92, h: 52 },
        ruler: { x: tx + 14, y: ty - 6, w: 30, h: EFF_Y0 - ty + 6 },
      }
    }
    case 'pendulum-g': {
      const Lpx = value * 230
      return {
        stand: { x: 140, y: 36, w: 136, h: FLOOR - 30 },
        bob: { x: 352, y: 58 + Lpx - 28, w: 56, h: 56 },
        ruler: { x: 254, y: 64, w: 34, h: Lpx },
        stopwatch: { x: 464, y: 38, w: 132, h: 60 },
      }
    }
    case 'emf':
      return {
        battery: { x: 186, y: 164, w: 88, h: 132 },
        rheostat: { x: 323, y: 84, w: 124, h: 70 },
        ammeter: { x: 494, y: 184, w: 92, h: 92 },
        voltmeter: { x: 58, y: 188, w: 84, h: 84 },
        key: { x: 349, y: 306, w: 72, h: 40 },
      }
    case 'diode':
      return {
        battery: { x: 82, y: 208, w: 76, h: 74 },
        diode: { x: 272, y: 118, w: 96, h: 62 },
        ammeter: { x: 472, y: 197, w: 96, h: 96 },
        voltmeter: { x: 280, y: 32, w: 80, h: 80 },
        key: { x: 284, y: 316, w: 72, h: 40 },
      }
    case 'resonance': {
      const { x0, y0, x1, y1 } = RES
      const cy = (y0 + y1) / 2
      return {
        generator: { x: x0 - 60, y: cy - 64, w: 120, h: 128 },
        coil: { x: 212, y: y0 - 30, w: 136, h: 54 },
        capacitor: { x: 378, y: y0 - 30, w: 44, h: 58 },
        ammeter: { x: x1 - 46, y: cy - 46, w: 92, h: 92 },
      }
    }
    case 'grating': {
      const { bx, bpx, sy } = GRT
      const gx = bx + value * bpx
      return {
        bench: { x: 66, y: 312, w: 542, h: 42 },
        screen: { x: bx - 16, y: sy - 52, w: 32, h: 104 },
        lamp: { x: 28, y: sy - 28, w: 48, h: 56 },
        grating: { x: gx - 18, y: sy - 46, w: 36, h: 92 },
      }
    }
    case 'illuminance': {
      const { lx, sx, ly, top } = LUX
      return {
        battery: { x: 44, y: top - 46, w: 86, h: 50 },
        lamps: { x: lx - 30, y: 166, w: 60, h: top - 166 },
        luxmeter: { x: sx - 22, y: ly - 34, w: 180, h: top - ly + 34 },
        ruler: { x: lx - 6, y: top - 2, w: sx - lx + 12, h: 22 },
      }
    }
    case 'oil-film': {
      const { cx, cy, tx, ty, tw, th, px } = OIL
      return {
        tray: { x: tx - 10, y: ty - 10, w: tw + 20, h: th + 20 },
        talc: { x: tx + 20, y: ty + 20, w: 90, h: 70 },
        pipette: { x: cx + 90, y: cy - 176, w: 80, h: 80 },
        ruler: { x: cx - 15 * px - 6, y: ty + th + 10, w: 30 * px + 12, h: 26 },
      }
    }
    case 'drops': {
      const { bx, sx } = DRP
      return {
        stand: { x: sx - 58, y: 36, w: 108, h: FLOOR - 34 },
        burette: { x: bx - 16, y: 36, w: 32, h: 168 },
        balance: { x: bx - 78, y: FLOOR - 66, w: 156, h: 66 },
        beaker: { x: bx - 46, y: FLOOR - 144, w: 92, h: 84 },
      }
    }
    case 'psychrometer': {
      const { xd, xw, zero, ox } = PSY
      return {
        board: { x: 216 + ox, y: 32, w: 208, h: 322 },
        dry: { x: xd - 14 + ox, y: 54, w: 28, h: zero - 54 + 42 },
        wet: { x: xw - 16 + ox, y: 54, w: 32, h: zero - 54 + 48 },
        water: { x: xw - 34 + ox, y: 350, w: 68, h: 42 },
        table: { x: 428 + ox, y: 36, w: 182, h: 198 },
      }
    }
    case 'cells': {
      const { x0, y0, x1, y1, cy, top, bot } = CEL
      const lx = (x0 + x1) / 2
      return {
        cells: { x: x0 - 130, y: top - 14, w: 160, h: bot - top + 28 },
        lamp: { x: lx - 38, y: y0 - 32, w: 76, h: 58 },
        voltmeter: { x: lx - 64, y: 34, w: 128, h: 78 },
        ammeter: { x: x1 - 44, y: cy - 44, w: 88, h: 88 },
        key: { x: lx - 30, y: y1 - 22, w: 60, h: 34 },
      }
    }
    case 'electromagnet': {
      const { cx, rod } = EMG
      return {
        coil: { x: rod - 54, y: 40, w: cx + 30 - (rod - 54), h: 200 },
        nails: { x: cx - 64, y: FLOOR - 26, w: 128, h: 30 },
        battery: { x: 448, y: 302, w: 60, h: 56 },
        key: { x: 376, y: 312, w: 48, h: 30 },
        rheostat: { x: 360, y: 60, w: 120, h: 62 },
        ammeter: { x: 522, y: 179, w: 76, h: 76 },
      }
    }
  }
}

function Slots({ slots, open, hint, onSlot }: { slots: Record<string, SlotRect>; open: string[]; hint?: string; onSlot?: (id: string) => void }) {
  return (
    <g>
      {open.map(id => {
        const s = slots[id]
        if (!s) return null
        const hot = hint === id
        return (
          <g key={id} data-slot={id} onClick={() => onSlot?.(id)} style={{ cursor: onSlot ? 'pointer' : undefined }}>
            {/* generous invisible hit area for drops */}
            <rect x={s.x - 14} y={s.y - 14} width={s.w + 28} height={s.h + 28} fill="transparent" />
            <rect
              x={s.x} y={s.y} width={s.w} height={s.h} rx="10"
              fill={hot ? 'rgb(42 169 163 / 0.16)' : 'rgb(29 78 137 / 0.05)'}
              stroke={hot ? TILE.turquoiseDeep : TILE.lapis} strokeWidth={hot ? 2.4 : 1.6} strokeDasharray="7 6"
              opacity={hot ? 1 : 0.7}
            >
              {!hot && <animate attributeName="stroke-dashoffset" from="0" to="26" dur="1.6s" repeatCount="indefinite" />}
            </rect>
            <text x={s.x + s.w / 2} y={s.y + s.h / 2 + 8} textAnchor="middle" fontSize="24" fontWeight="800" fill={TILE.lapis} opacity="0.35" fontFamily="Manrope Variable, sans-serif">+</text>
          </g>
        )
      })}
    </g>
  )
}

export interface PhysicsStageProps {
  sim: PhysicsSimId
  value: number
  /** Archimedes / density: body lowered into the water. EMF lab: the switch is open. */
  dipped?: boolean
  /** Free fall / chute / other motion sims: increments on every run. */
  dropKey?: number
  label: string
  /** Parts already on the bench; undefined = everything is set up. */
  placed?: ReadonlySet<string>
  /** Empty places to show (parts still missing whose prerequisites are on the bench). */
  openSlots?: string[]
  /** Slot to highlight (the part being carried). */
  hintSlot?: string
  onSlot?: (id: string) => void
}

export function PhysicsStage({ sim, value, dipped = false, dropKey = 0, label, placed, openSlots = [], hintSlot, onSlot }: PhysicsStageProps) {
  const reduce = useReducedMotion() ?? false
  const has: Has = id => !placed || placed.has(id)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className="block h-auto w-full max-h-full select-none">
      {sim === 'pendulum' && <Pendulum value={value} reduce={reduce} has={has} />}
      {sim === 'spring' && <Spring value={value} reduce={reduce} has={has} />}
      {sim === 'ohm' && <Ohm value={value} reduce={reduce} has={has} />}
      {sim === 'rheostat' && <Ohm value={value} rheostat reduce={reduce} has={has} />}
      {sim === 'archimedes' && <Archimedes value={value} dipped={dipped} reduce={reduce} has={has} />}
      {sim === 'freefall' && <FreeFall value={value} dropKey={dropKey} reduce={reduce} has={has} />}
      {sim === 'chute' && <Chute value={value} runKey={dropKey} reduce={reduce} has={has} />}
      {sim === 'density' && <Density value={value} dipped={dipped} reduce={reduce} has={has} />}
      {sim === 'mixing' && <Mixing value={value} dipped={dipped} reduce={reduce} has={has} />}
      {sim === 'lamp' && <LampCircuit value={value} reduce={reduce} has={has} />}
      {sim === 'mirror' && <Mirror value={value} reduce={reduce} has={has} />}
      {sim === 'refraction' && <Refraction value={value} reduce={reduce} has={has} />}
      {sim === 'lens' && <Lens value={value} reduce={reduce} has={has} />}
      {sim === 'series' && <TwoResistors mode="series" value={value} reduce={reduce} has={has} />}
      {sim === 'parallel' && <TwoResistors mode="parallel" value={value} reduce={reduce} has={has} />}
      {sim === 'joule' && <Joule value={value} reduce={reduce} has={has} />}
      {sim === 'melt' && <Melt value={value} reduce={reduce} has={has} />}
      {sim === 'vapor' && <Vapor value={value} reduce={reduce} has={has} />}
      {sim === 'fuel' && <Fuel value={value} reduce={reduce} has={has} />}
      {sim === 'balance' && <Balance value={value} reduce={reduce} has={has} />}
      {sim === 'gas' && <Gas value={value} reduce={reduce} has={has} />}
      {sim === 'isobar' && <Gas value={value} reduce={reduce} has={has} isobaric />}
      {sim === 'induction' && <Induction value={value} runKey={dropKey} reduce={reduce} has={has} />}
      {sim === 'induction-turns' && <Induction value={value} runKey={dropKey} reduce={reduce} has={has} byTurns />}
      {sim === 'incline' && <Incline value={value} runKey={dropKey} reduce={reduce} has={has} />}
      {sim === 'cart' && <Cart value={value} runKey={dropKey} reduce={reduce} has={has} />}
      {sim === 'collision' && <Collision value={value} runKey={dropKey} reduce={reduce} has={has} />}
      {sim === 'springosc' && <SpringOsc value={value} reduce={reduce} has={has} />}
      {sim === 'projectile' && <Projectile value={value} runKey={dropKey} reduce={reduce} has={has} />}
      {sim === 'incline-eff' && <InclinePull value={value} runKey={dropKey} reduce={reduce} has={has} />}
      {sim === 'pendulum-g' && <Pendulum value={value} reduce={reduce} has={has} runKey={dropKey} count={PEND_N} />}
      {sim === 'emf' && <EmfCircuit value={value} open={dipped} reduce={reduce} has={has} />}
      {sim === 'diode' && <DiodeCircuit value={value} reduce={reduce} has={has} />}
      {sim === 'resonance' && <Resonance value={value} reduce={reduce} has={has} />}
      {sim === 'grating' && <Grating value={value} has={has} />}
      {sim === 'illuminance' && <Illuminance value={value} has={has} />}
      {sim === 'oil-film' && <OilFilm value={value} reduce={reduce} has={has} />}
      {sim === 'drops' && <Drops value={value} runKey={dropKey} reduce={reduce} has={has} />}
      {sim === 'psychrometer' && <Psychrometer value={value} reduce={reduce} has={has} />}
      {sim === 'cells' && <CellBank value={value} reduce={reduce} has={has} />}
      {sim === 'electromagnet' && <Electromagnet value={value} reduce={reduce} has={has} />}
      {openSlots.length > 0 && <Slots slots={partSlots(sim, value)} open={openSlots} hint={hintSlot} onSlot={onSlot} />}
    </svg>
  )
}
