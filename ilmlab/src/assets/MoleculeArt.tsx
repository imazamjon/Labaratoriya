// Hero art: a slowly spinning ball-and-stick molecule drawn as pseudo-3D SVG (no 3D library).
// Glossy balls, two-tone bonds (each half in its atom's colour), depth fog and a gold orbit backdrop.
// Drag (mouse or touch) or use the arrow keys to turn it; the chips switch the molecule.
// The molecules change by themselves every few seconds until the visitor touches the model.
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactElement } from 'react'
import type { LocalizedText } from '../contracts/types'
import { useTr } from '../i18n'
import { cn, focusRing } from '../ui/cn'
import { useSvgId } from './useSvgId'

type El = 'H' | 'C' | 'N' | 'O'
type Vec = [number, number, number]

interface Molecule {
  id: string
  formula: string
  name: LocalizedText
  shape: LocalizedText
  atoms: { el: El; p: Vec }[]
  /** [atom index, atom index, bond order] */
  bonds: [number, number, 1 | 2][]
}

const deg = Math.PI / 180
const around = (n: number, r: number, y: number, start = 90): Vec[] =>
  Array.from({ length: n }, (_, i) => {
    const a = (start + (360 / n) * i) * deg
    return [r * Math.cos(a), y, r * Math.sin(a)]
  })

// Real geometry (ångström): bond lengths and angles from textbook values.
const benzeneC = Array.from({ length: 6 }, (_, i): Vec => [1.39 * Math.cos(i * 60 * deg), 0, 1.39 * Math.sin(i * 60 * deg)])
const benzeneH = Array.from({ length: 6 }, (_, i): Vec => [2.47 * Math.cos(i * 60 * deg), 0, 2.47 * Math.sin(i * 60 * deg)])
const t = 1.09 / Math.sqrt(3)

const MOLECULES: Molecule[] = [
  {
    id: 'c6h6', formula: 'C₆H₆',
    name: { uz: 'Benzol', ru: 'Бензол', en: 'Benzene' },
    shape: { uz: 'Yassi halqa · 120°', ru: 'Плоское кольцо · 120°', en: 'Flat ring · 120°' },
    atoms: [...benzeneC.map(p => ({ el: 'C' as const, p })), ...benzeneH.map(p => ({ el: 'H' as const, p }))],
    bonds: [
      ...benzeneC.map((_, i): [number, number, 1 | 2] => [i, (i + 1) % 6, i % 2 === 0 ? 2 : 1]),
      ...benzeneC.map((_, i): [number, number, 1 | 2] => [i, i + 6, 1]),
    ],
  },
  {
    id: 'ch4', formula: 'CH₄',
    name: { uz: 'Metan', ru: 'Метан', en: 'Methane' },
    shape: { uz: 'Tetraedr · 109,5°', ru: 'Тетраэдр · 109,5°', en: 'Tetrahedron · 109.5°' },
    atoms: [
      { el: 'C', p: [0, 0, 0] },
      { el: 'H', p: [t, t, t] }, { el: 'H', p: [t, -t, -t] }, { el: 'H', p: [-t, t, -t] }, { el: 'H', p: [-t, -t, t] },
    ],
    bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]],
  },
  {
    id: 'h2o', formula: 'H₂O',
    name: { uz: 'Suv', ru: 'Вода', en: 'Water' },
    shape: { uz: 'Burchakli · 104,5°', ru: 'Угловая · 104,5°', en: 'Bent · 104.5°' },
    atoms: [{ el: 'O', p: [0, 0.2, 0] }, { el: 'H', p: [0.757, -0.386, 0] }, { el: 'H', p: [-0.757, -0.386, 0] }],
    bonds: [[0, 1, 1], [0, 2, 1]],
  },
  {
    id: 'nh3', formula: 'NH₃',
    name: { uz: 'Ammiak', ru: 'Аммиак', en: 'Ammonia' },
    shape: { uz: 'Piramida · 107°', ru: 'Пирамида · 107°', en: 'Pyramid · 107°' },
    atoms: [{ el: 'N', p: [0, 0.28, 0] }, ...around(3, 0.94, -0.1).map(p => ({ el: 'H' as const, p }))],
    bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1]],
  },
  {
    id: 'co2', formula: 'CO₂',
    name: { uz: 'Karbonat angidrid', ru: 'Углекислый газ', en: 'Carbon dioxide' },
    shape: { uz: 'Chiziqli · 180°', ru: 'Линейная · 180°', en: 'Linear · 180°' },
    atoms: [{ el: 'C', p: [0, 0, 0] }, { el: 'O', p: [-1.16, 0, 0] }, { el: 'O', p: [1.16, 0, 0] }],
    bonds: [[0, 1, 2], [0, 2, 2]],
  },
]

/** Ball radius (Å, drawing scale), glossy gradient (light → body → rim) and the colour of its half-bonds. */
const ATOM: Record<El, { r: number; c: [string, string, string]; bond: string }> = {
  H: { r: 0.34, c: ['#ffffff', '#eef1f5', '#a9b3bf'], bond: '#d5dbe2' },
  C: { r: 0.5, c: ['#6d7a8a', '#2c3846', '#0e151e'], bond: '#3a4654' },
  N: { r: 0.48, c: ['#a9c6f5', '#2f63b5', '#11305f'], bond: '#3c6fbd' },
  O: { r: 0.48, c: ['#ffb1a3', '#d8473b', '#7a1c14'], bond: '#d2493e' },
}

const SIZE = 400
const CX = 200
const CY = 196
const AUTO_SPIN = 0.42 // rad/s
const CYCLE_MS = 7000
const L = {
  hint: { uz: 'Aylantirish uchun suring', ru: 'Потяните, чтобы повернуть', en: 'Drag to rotate' },
  pick: { uz: 'Molekulani tanlang', ru: 'Выберите молекулу', en: 'Choose a molecule' },
  model: { uz: 'molekulasining 3D modeli', ru: '— 3D-модель молекулы', en: 'molecule, 3D model' },
} satisfies Record<string, LocalizedText>

function reducedMotion() {
  return typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

export function MoleculeArt({ className }: { className?: string }) {
  const tr = useTr()
  const id = useSvgId('zu-mol')
  const [index, setIndex] = useState(0)
  const [, setFrame] = useState(0)
  const rot = useRef({ yaw: 0.4, pitch: -0.55, vYaw: AUTO_SPIN, vPitch: 0 })
  const drag = useRef<{ x: number; y: number; t: number } | null>(null)
  const touched = useRef(false)
  const changedAt = useRef(performance.now())
  const reduce = useRef(reducedMotion())

  // Animation loop: spin with inertia that settles back to the slow auto-spin.
  useEffect(() => {
    let raf = 0
    let last = performance.now()
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const r = rot.current
      if (!drag.current) {
        const target = reduce.current ? 0 : AUTO_SPIN
        r.vYaw += (target - r.vYaw) * Math.min(1, dt * 1.6)
        r.vPitch += (0 - r.vPitch) * Math.min(1, dt * 2.2)
        r.yaw += r.vYaw * dt
        r.pitch = Math.max(-1.3, Math.min(1.3, r.pitch + r.vPitch * dt))
      }
      setFrame(f => (f + 1) % 1_000_000)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  // Show the next molecule every few seconds until the visitor interacts.
  useEffect(() => {
    if (reduce.current) return
    const timer = window.setInterval(() => {
      if (!touched.current) select((index + 1) % MOLECULES.length, false)
    }, CYCLE_MS)
    return () => window.clearInterval(timer)
  }, [index])

  function select(i: number, byUser: boolean) {
    if (byUser) touched.current = true
    changedAt.current = performance.now()
    setIndex(i)
  }

  const onPointerDown = (e: PointerEvent<SVGSVGElement>) => {
    touched.current = true
    e.currentTarget.setPointerCapture(e.pointerId)
    drag.current = { x: e.clientX, y: e.clientY, t: performance.now() }
    rot.current.vYaw = 0
    rot.current.vPitch = 0
  }
  const onPointerMove = (e: PointerEvent<SVGSVGElement>) => {
    const d = drag.current
    if (!d) return
    const now = performance.now()
    const dx = (e.clientX - d.x) * 0.012
    const dy = (e.clientY - d.y) * 0.012
    const r = rot.current
    r.yaw += dx
    r.pitch = Math.max(-1.3, Math.min(1.3, r.pitch + dy))
    const dt = Math.max(0.008, (now - d.t) / 1000)
    r.vYaw = dx / dt
    r.vPitch = dy / dt
    drag.current = { x: e.clientX, y: e.clientY, t: now }
  }
  const onPointerUp = () => {
    drag.current = null
  }
  const onKeyDown = (e: KeyboardEvent<SVGSVGElement>) => {
    const r = rot.current
    const step = 0.2
    if (e.key === 'ArrowLeft') r.yaw -= step
    else if (e.key === 'ArrowRight') r.yaw += step
    else if (e.key === 'ArrowUp') r.pitch = Math.max(-1.3, r.pitch - step)
    else if (e.key === 'ArrowDown') r.pitch = Math.min(1.3, r.pitch + step)
    else return
    e.preventDefault()
    touched.current = true
  }

  const mol = MOLECULES[index]

  // Centre the molecule and fit it into the frame.
  const n = mol.atoms.length
  const c: Vec = [0, 1, 2].map(k => mol.atoms.reduce((s, a) => s + a.p[k], 0) / n) as Vec
  const local = mol.atoms.map(a => [a.p[0] - c[0], a.p[1] - c[1], a.p[2] - c[2]] as Vec)
  const maxR = Math.max(...local.map((p, i) => Math.hypot(...p) + ATOM[mol.atoms[i].el].r))
  const grow = reduce.current ? 1 : easeOut(Math.min(1, (performance.now() - changedAt.current) / 560))
  const scale = Math.min(112, 138 / maxR) * (0.6 + 0.4 * grow)

  const { yaw, pitch } = rot.current
  const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch)
  const projected = local.map(([x, y, z]) => {
    const x1 = x * cy + z * sy
    const z1 = -x * sy + z * cy
    const y2 = y * cp - z1 * sp
    const z2 = y * sp + z1 * cp
    const k = 8 / (8 - z2) // gentle perspective
    return { sx: CX + x1 * scale * k, sy: CY - y2 * scale * k, z: z2, k }
  })
  // 0 (front) … 1 (back): far parts fade slightly into the background.
  const fog = (z: number) => Math.max(0, Math.min(1, (maxR - z) / (2 * maxR)))

  type Item = { z: number; node: ReactElement }
  const items: Item[] = []
  mol.bonds.forEach(([a, b, order], i) => {
    const A = projected[a], B = projected[b]
    const k = (A.k + B.k) / 2
    const dx = B.sx - A.sx, dy = B.sy - A.sy
    const len = Math.hypot(dx, dy) || 1
    const nx = -dy / len, ny = dx / len
    const w = (order === 2 ? 0.13 : 0.19) * scale * k
    const offsets = order === 2 ? [-0.13 * scale * k, 0.13 * scale * k] : [0]
    const mx = (A.sx + B.sx) / 2, my = (A.sy + B.sy) / 2
    const ca = ATOM[mol.atoms[a].el].bond, cb = ATOM[mol.atoms[b].el].bond
    const zMid = (A.z + B.z) / 2
    items.push({
      z: zMid - 0.01,
      node: (
        <g key={`b${i}`} opacity={1 - 0.35 * fog(zMid)}>
          {offsets.map(o => {
            const ox = nx * o, oy = ny * o
            const hx = nx * w * 0.22, hy = ny * w * 0.22
            return (
              <g key={o} strokeLinecap="round">
                <line x1={A.sx + ox} y1={A.sy + oy} x2={mx + ox} y2={my + oy} stroke={ca} strokeWidth={w} />
                <line x1={mx + ox} y1={my + oy} x2={B.sx + ox} y2={B.sy + oy} stroke={cb} strokeWidth={w} />
                <line x1={A.sx + ox - hx} y1={A.sy + oy - hy} x2={B.sx + ox - hx} y2={B.sy + oy - hy} stroke="#fff" strokeOpacity="0.32" strokeWidth={w * 0.28} />
              </g>
            )
          })}
        </g>
      ),
    })
  })
  mol.atoms.forEach((a, i) => {
    const P = projected[i]
    const r = ATOM[a.el].r * scale * P.k
    const f = fog(P.z)
    items.push({
      z: P.z,
      node: (
        <g key={`a${i}`}>
          <circle cx={P.sx} cy={P.sy} r={r} fill={`url(#${id}-${a.el})`} stroke={ATOM[a.el].c[2]} strokeOpacity="0.35" strokeWidth="1" />
          <ellipse cx={P.sx - r * 0.32} cy={P.sy - r * 0.38} rx={r * 0.42} ry={r * 0.3} fill={`url(#${id}-spec)`} />
          {f > 0.05 && <circle cx={P.sx} cy={P.sy} r={r + 0.5} fill="#f7f4ee" opacity={0.42 * f} />}
        </g>
      ),
    })
  })
  items.sort((p, q) => p.z - q.z)

  const label = `${mol.formula} — ${tr(mol.name)} ${tr(L.model)}`
  const orbit = `${id}-orbit`

  return (
    <div className={cn('flex w-full flex-col items-center', className)}>
      <svg
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        role="img"
        aria-label={label}
        tabIndex={0}
        className={cn('w-full max-w-[290px] cursor-grab touch-none select-none rounded-full active:cursor-grabbing', focusRing)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
      >
        <style>{`
          .${orbit} { transform-box: view-box; transform-origin: ${CX}px ${CY}px; animation: ${orbit} 60s linear infinite; }
          .${orbit}-r { animation-direction: reverse; animation-duration: 80s; }
          @keyframes ${orbit} { to { transform: rotate(360deg); } }
          @media (prefers-reduced-motion: reduce) { .${orbit} { animation: none; } }
        `}</style>
        <defs>
          {(Object.keys(ATOM) as El[]).map(el => (
            <radialGradient key={el} id={`${id}-${el}`} cx="0.38" cy="0.34" r="0.7">
              <stop offset="0" stopColor={ATOM[el].c[0]} />
              <stop offset="0.5" stopColor={ATOM[el].c[1]} />
              <stop offset="1" stopColor={ATOM[el].c[2]} />
            </radialGradient>
          ))}
          <radialGradient id={`${id}-spec`} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#fff" stopOpacity="0.85" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={`${id}-disc`} cx="0.5" cy="0.45" r="0.55">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.7" stopColor="#eef4f8" />
            <stop offset="1" stopColor="#e1ecf3" />
          </radialGradient>
          <radialGradient id={`${id}-shadow`} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#0e2a4d" stopOpacity="0.22" />
            <stop offset="1" stopColor="#0e2a4d" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* backdrop: soft disc + two gold orbits */}
        <circle cx={CX} cy={CY} r={176} fill={`url(#${id}-disc)`} />
        <circle cx={CX} cy={CY} r={176} fill="none" stroke="#d0a24a" strokeOpacity="0.45" strokeWidth="1.2" />
        <g className={orbit}>
          <ellipse cx={CX} cy={CY} rx={168} ry={62} fill="none" stroke="#d0a24a" strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="2 7" transform={`rotate(-28 ${CX} ${CY})`} />
          <circle cx={CX + 168 * Math.cos(-28 * deg)} cy={CY + 168 * Math.sin(-28 * deg)} r="4" fill="#d0a24a" opacity="0.7" />
        </g>
        <g className={`${orbit} ${orbit}-r`}>
          <ellipse cx={CX} cy={CY} rx={168} ry={62} fill="none" stroke="#2aa9a3" strokeOpacity="0.3" strokeWidth="1.2" strokeDasharray="2 7" transform={`rotate(32 ${CX} ${CY})`} />
          <circle cx={CX - 168 * Math.cos(32 * deg)} cy={CY - 168 * Math.sin(32 * deg)} r="3.5" fill="#2aa9a3" opacity="0.7" />
        </g>
        <ellipse cx={CX} cy={352} rx={110 * (0.6 + 0.4 * grow)} ry={12} fill={`url(#${id}-shadow)`} />

        {items.map(it => it.node)}
      </svg>

      <div className="mt-1 text-center" aria-live="polite">
        <p className="m-0 font-display text-2xl font-extrabold tracking-tight text-ink">
          {mol.formula} <span className="text-lg font-bold text-ink-soft">· {tr(mol.name)}</span>
        </p>
        <p className="m-0 mt-0.5 text-[13px] font-medium text-accent">{tr(mol.shape)}</p>
      </div>

      <div role="group" aria-label={tr(L.pick)} className="mt-2.5 flex flex-wrap justify-center gap-1.5">
        {MOLECULES.map((m, i) => (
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
            {m.formula}
          </button>
        ))}
      </div>
      <p className="m-0 mt-1.5 text-xs text-ink-faint">{tr(L.hint)}</p>
    </div>
  )
}

function easeOut(x: number) {
  return 1 - Math.pow(1 - x, 3)
}
