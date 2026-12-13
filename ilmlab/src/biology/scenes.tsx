/**
 * Biology / anatomy lab stages: inline SVG (640 × 420), Samarkand tile palette like the physics and chemistry labs.
 * Apparatus labs show the bench with empty places to fill; model / sorting labs (build) show named places.
 * `runKey` increments on every measurement and replays the scene's short animation.
 */
import { useEffect, useState, type ReactNode } from 'react'
import { useReducedMotion } from 'framer-motion'
import { TILE } from '../assets/art'
import type { BioLab } from '../content/biology'
import { useLang, useTr } from '../i18n'
import type { Lang } from '../contracts/types'

const W = 640
const H = 420
const FLOOR = 392
const INK = '#16263b'
const STEEL = '#6b7c90'
const STEEL_DARK = '#46566a'
const WOOD = '#b98a57'
const WOOD_DARK = '#8a6237'
const FONT = 'Manrope Variable, sans-serif'

type Rect = { x: number; y: number; w: number; h: number }

/* ───────────── timing ───────────── */

/** Seconds since mount (looping clock) while `run`. */
function useClock(run: boolean) {
  const reduced = useReducedMotion()
  const [t, setT] = useState(0)
  useEffect(() => {
    if (!run || reduced) return
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => { setT((now - start) / 1000); raf = requestAnimationFrame(tick) }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [run, reduced])
  return t
}

/** Seconds since `key` last changed, capped at `dur`; `dur` (end state) before the first run or with reduced motion. */
function useSince(key: number, dur: number) {
  const reduced = useReducedMotion()
  const [t, setT] = useState(dur)
  useEffect(() => {
    if (!key || reduced) { setT(dur); return }
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const v = (now - start) / 1000
      setT(Math.min(v, dur))
      if (v < dur) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [key, dur, reduced])
  return t
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v))
const mix = (a: string, b: string, k: number) => {
  const p = (s: string) => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16))
  const A = p(a), B = p(b)
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * clamp01(k))).join(',')})`
}
const num = (lang: Lang, v: number, d: number) => { const s = v.toFixed(d); return lang === 'en' ? s : s.replace('.', ',') }

/* ───────────── shared pieces ───────────── */

function Bench() {
  return (
    <g>
      <rect x="0" y={FLOOR} width={W} height={H - FLOOR} fill={WOOD} />
      <rect x="0" y={FLOOR} width={W} height="5" fill={WOOD_DARK} opacity="0.6" />
    </g>
  )
}

function Txt({ x, y, children, size = 13, weight = 700, fill = INK, anchor = 'middle', opacity }: { x: number; y: number; children: ReactNode; size?: number; weight?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; opacity?: number }) {
  return <text x={x} y={y} fontSize={size} fontWeight={weight} fill={fill} textAnchor={anchor} fontFamily={FONT} opacity={opacity}>{children}</text>
}

/** A placed card (model / sorting labs): part name, role above it. */
function Chip({ r, text, role, tone = TILE.lapis }: { r: Rect; text: string; role?: string; tone?: string }) {
  return (
    <g>
      {role && <Txt x={r.x + r.w / 2} y={r.y - 5} size={10.5} weight={700} fill={TILE.goldDeep}>{role}</Txt>}
      <rect x={r.x} y={r.y} width={r.w} height={r.h} rx="10" fill="#fff" stroke={tone} strokeWidth="2" />
      <rect x={r.x} y={r.y} width="6" height={r.h} rx="3" fill={tone} />
      <Txt x={r.x + r.w / 2 + 3} y={r.y + r.h / 2 + 4.5} size={13}>{text}</Txt>
    </g>
  )
}

interface SlotsProps {
  slots: Record<string, Rect>
  open: string[]
  hint?: string
  onSlot?: (id: string) => void
  /** Text inside each empty place (model labs: the role); '+' when missing. */
  labels?: Record<string, string>
}
function Slots({ slots, open, hint, onSlot, labels }: SlotsProps) {
  return (
    <g>
      {open.map(id => {
        const s = slots[id]
        if (!s) return null
        const hot = hint === id
        const label = labels?.[id]
        return (
          <g key={id} data-slot={id} onClick={() => onSlot?.(id)} style={{ cursor: onSlot ? 'pointer' : undefined }}>
            <rect x={s.x - 12} y={s.y - 12} width={s.w + 24} height={s.h + 24} fill="transparent" />
            <rect
              x={s.x} y={s.y} width={s.w} height={s.h} rx="10"
              fill={hot ? 'rgb(42 169 163 / 0.16)' : 'rgb(29 78 137 / 0.05)'}
              stroke={hot ? TILE.turquoiseDeep : TILE.lapis} strokeWidth={hot ? 2.4 : 1.6} strokeDasharray="7 6" opacity={hot ? 1 : 0.75}
            >
              {!hot && <animate attributeName="stroke-dashoffset" from="0" to="26" dur="1.6s" repeatCount="indefinite" />}
            </rect>
            {label
              ? <Txt x={s.x + s.w / 2} y={s.y + s.h / 2 + 4} size={label.length > 26 ? 10 : 11.5} weight={700} fill={TILE.lapis} opacity={0.85}>{label}</Txt>
              : <Txt x={s.x + s.w / 2} y={s.y + s.h / 2 + 8} size={24} weight={800} fill={TILE.lapis} opacity={0.35}>+</Txt>}
          </g>
        )
      })}
    </g>
  )
}

/* ───────────── slot layouts ───────────── */

const chipRow = (ids: string[], x: number, y0: number, w: number, h: number, gap: number) =>
  Object.fromEntries(ids.map((id, i) => [id, { x, y: y0 + i * (h + gap), w, h }]))

export function sceneSlots(scene: BioLab['scene']): Record<string, Rect> {
  switch (scene) {
    case 'taxonomy':
      return {
        ...chipRow(['algae', 'gymno', 'angio'], 28, 96, 170, 44, 36),
        ...chipRow(['cnid', 'annel', 'moll', 'arthr'], 236, 96, 170, 44, 28),
        ...chipRow(['fish', 'bird', 'mamm'], 444, 96, 170, 44, 36),
      }
    case 'metamorphosis':
      return {
        carrot: { x: 26, y: 120, w: 176, h: 50 },
        potato: { x: 232, y: 96, w: 176, h: 50 }, onion: { x: 232, y: 196, w: 176, h: 50 }, couch: { x: 232, y: 296, w: 176, h: 50 },
        cactus: { x: 438, y: 120, w: 176, h: 50 }, pea: { x: 438, y: 230, w: 176, h: 50 },
      }
    case 'reflexArc':
      return {
        receptor: { x: 16, y: 150, w: 160, h: 44 },
        sensory: { x: 200, y: 64, w: 190, h: 44 },
        inter: { x: 430, y: 150, w: 190, h: 44 },
        motor: { x: 250, y: 304, w: 190, h: 44 },
        muscle: { x: 16, y: 368, w: 200, h: 40 },
      }
    case 'digestion':
      return {
        mouth: { x: 14, y: 40, w: 196, h: 40 }, esoph: { x: 14, y: 116, w: 196, h: 40 }, liver: { x: 14, y: 192, w: 196, h: 40 },
        small: { x: 14, y: 300, w: 196, h: 40 },
        stomach: { x: 430, y: 150, w: 196, h: 40 }, pancreas: { x: 430, y: 230, w: 196, h: 40 }, large: { x: 430, y: 316, w: 196, h: 40 },
      }
    case 'microscope':
      return {
        microscope: { x: 40, y: 70, w: 190, h: FLOOR - 70 },
        slide: { x: 300, y: 340, w: 150, h: 36 },
        water: { x: 316, y: 290, w: 44, h: 44 }, onion: { x: 366, y: 290, w: 44, h: 44 }, cover: { x: 416, y: 290, w: 44, h: 44 },
        iodine: { x: 470, y: 300, w: 52, h: FLOOR - 300 },
      }
    case 'worm':
      return {
        dish: { x: 150, y: 250, w: 340, h: 120 }, paper: { x: 180, y: 268, w: 280, h: 84 }, worm: { x: 210, y: 288, w: 220, h: 44 },
        stick: { x: 520, y: 180, w: 90, h: 70 }, lens: { x: 40, y: 150, w: 80, h: 80 },
      }
    case 'starchLeaf':
      return {
        plant: { x: 40, y: 150, w: 170, h: FLOOR - 150 }, paper: { x: 96, y: 196, w: 90, h: 40 }, lamp: { x: 60, y: 20, w: 130, h: 90 },
        alcohol: { x: 250, y: 290, w: 90, h: FLOOR - 290 }, iodine: { x: 360, y: 300, w: 60, h: FLOOR - 300 },
      }
    case 'bone':
      return {
        scale: { x: 40, y: 290, w: 190, h: FLOOR - 290 }, bones: { x: 250, y: 330, w: 150, h: 50 },
        burner: { x: 430, y: 300, w: 70, h: FLOOR - 300 }, tongs: { x: 440, y: 200, w: 60, h: 90 }, acid: { x: 530, y: 290, w: 90, h: FLOOR - 290 },
      }
    case 'pulse':
      return {
        mat: { x: 140, y: FLOOR - 16, w: 180, h: 16 }, chair: { x: 30, y: 260, w: 90, h: FLOOR - 260 },
        stopwatch: { x: 470, y: 40, w: 130, h: 64 }, notebook: { x: 480, y: 320, w: 120, h: 60 },
      }
    case 'spirometer':
      return {
        spiro: { x: 300, y: 120, w: 170, h: FLOOR - 120 }, mouth: { x: 160, y: 150, w: 70, h: 40 },
        alcohol: { x: 510, y: 310, w: 90, h: FLOOR - 310 }, clip: { x: 40, y: 60, w: 70, h: 50 },
      }
    case 'saliva':
      return {
        tube: { x: 300, y: 110, w: 44, h: 190 }, starch: { x: 120, y: 290, w: 70, h: FLOOR - 290 }, saliva: { x: 40, y: 300, w: 60, h: FLOOR - 300 },
        bath: { x: 230, y: 230, w: 190, h: FLOOR - 230 }, iodine: { x: 470, y: 300, w: 60, h: FLOOR - 300 },
      }
    case 'diet':
      return {
        scale: { x: 60, y: 300, w: 200, h: FLOOR - 300 }, plate: { x: 80, y: 250, w: 160, h: 44 },
        table: { x: 300, y: 40, w: 150, h: 170 }, calc: { x: 480, y: 300, w: 100, h: FLOOR - 300 },
      }
    case 'reaction':
      return {
        table: { x: 120, y: 300, w: 400, h: FLOOR - 300 }, ruler: { x: 290, y: 40, w: 60, h: 250 },
        chair: { x: 30, y: 250, w: 80, h: FLOOR - 250 }, notebook: { x: 520, y: 250, w: 100, h: 46 },
      }
    case 'vision':
      return {
        chart: { x: 30, y: 40, w: 170, h: 300 }, lamp: { x: 60, y: 4, w: 110, h: 34 },
        chair: { x: 480, y: 250, w: 110, h: FLOOR - 250 }, occluder: { x: 470, y: 120, w: 60, h: 60 }, pointer: { x: 220, y: 120, w: 60, h: 160 },
      }
  }
}

/* ───────────── stage ───────────── */

export interface BioStageProps {
  lab: BioLab
  value: number
  /** Increments on every measurement (replays the animation). */
  runKey: number
  label: string
  /** Parts already in place; undefined = everything is set up. */
  placed?: ReadonlySet<string>
  openSlots?: string[]
  hintSlot?: string
  onSlot?: (id: string) => void
}

export function BioStage({ lab, value, runKey, label, placed, openSlots = [], hintSlot, onSlot }: BioStageProps) {
  const tr = useTr()
  const has = (id: string) => !placed || placed.has(id)
  const ready = !placed || lab.parts.every(p => placed.has(p.id))
  const slots = sceneSlots(lab.scene)
  const build = !lab.measure
  const labels = build ? Object.fromEntries(lab.parts.map(p => [p.id, tr(p.slot)])) : undefined
  const props: SceneProps = { lab, value, runKey, has, ready, slots }
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label} className="block h-auto w-full select-none">
      <Scene {...props} />
      <Slots slots={slots} open={openSlots} hint={hintSlot} onSlot={onSlot} labels={labels} />
    </svg>
  )
}

interface SceneProps {
  lab: BioLab
  value: number
  runKey: number
  has: (id: string) => boolean
  ready: boolean
  slots: Record<string, Rect>
}

function Scene(p: SceneProps) {
  switch (p.lab.scene) {
    case 'taxonomy': return <Taxonomy {...p} />
    case 'metamorphosis': return <Metamorphosis {...p} />
    case 'reflexArc': return <ReflexArc {...p} />
    case 'digestion': return <Digestion {...p} />
    case 'microscope': return <MicroscopeScene {...p} />
    case 'worm': return <Worm {...p} />
    case 'starchLeaf': return <StarchLeaf {...p} />
    case 'bone': return <Bone {...p} />
    case 'pulse': return <Pulse {...p} />
    case 'spirometer': return <Spirometer {...p} />
    case 'saliva': return <Saliva {...p} />
    case 'diet': return <Diet {...p} />
    case 'reaction': return <Reaction {...p} />
    case 'vision': return <Vision {...p} />
  }
}

/** Placed chips for a model / sorting lab. */
function PlacedChips({ lab, has, slots, tone }: SceneProps & { tone?: (id: string) => string }) {
  const tr = useTr()
  return (
    <g>
      {lab.parts.filter(pt => has(pt.id)).map(pt => (
        <Chip key={pt.id} r={slots[pt.id]} text={tr(pt.name)} role={tr(pt.slot)} tone={tone?.(pt.id)} />
      ))}
    </g>
  )
}

/* ───────────── 1.9 taxonomy ───────────── */
function Taxonomy(p: SceneProps) {
  const { lang } = useLang()
  const t = (uz: string, ru: string, en: string) => ({ uz, ru, en })[lang]
  const plants = ['algae', 'gymno', 'angio']
  return (
    <g>
      <rect x="12" y="20" width="202" height="380" rx="16" fill="rgb(42 169 163 / 0.08)" stroke={TILE.turquoise} strokeOpacity="0.4" />
      <rect x="222" y="20" width="406" height="380" rx="16" fill="rgb(208 162 74 / 0.09)" stroke={TILE.gold} strokeOpacity="0.45" />
      <Txt x={113} y={48} size={15} weight={800} fill={TILE.turquoiseDeep}>{t('O‘simliklar dunyosi', 'Царство растений', 'Plant kingdom')}</Txt>
      <Txt x={425} y={48} size={15} weight={800} fill={TILE.goldDeep}>{t('Hayvonot dunyosi', 'Царство животных', 'Animal kingdom')}</Txt>
      <Txt x={321} y={72} size={11.5} weight={700} fill={INK} opacity={0.6}>{t('Umurtqasizlar', 'Беспозвоночные', 'Invertebrates')}</Txt>
      <Txt x={529} y={72} size={11.5} weight={700} fill={INK} opacity={0.6}>{t('Umurtqalilar', 'Позвоночные', 'Vertebrates')}</Txt>
      {/* evolution arrows */}
      <path d="M113 380 V 80" stroke={TILE.turquoise} strokeWidth="2" strokeDasharray="4 5" opacity="0.5" markerEnd="" />
      <Txt x={113} y={392} size={10.5} weight={700} fill={TILE.turquoiseDeep} opacity={0.8}>{t('oddiy → murakkab', 'простые → сложные', 'simple → complex')}</Txt>
      <PlacedChips {...p} tone={id => (plants.includes(id) ? TILE.turquoiseDeep : TILE.goldDeep)} />
      {p.ready && <Txt x={425} y={392} size={11} weight={700} fill={TILE.turquoiseDeep}>{t('✓ Barcha organizmlar o‘z guruhida', '✓ Все организмы в своих группах', '✓ Every organism is in its group')}</Txt>}
    </g>
  )
}

/* ───────────── 3.3 metamorphosis ───────────── */
function Metamorphosis(p: SceneProps) {
  const { lang } = useLang()
  const t = (uz: string, ru: string, en: string) => ({ uz, ru, en })[lang]
  const cols = [
    { x: 14, w: 200, title: t('Ildiz', 'Корень', 'Root'), c: TILE.terracotta },
    { x: 220, w: 200, title: t('Poya', 'Стебель', 'Stem'), c: TILE.turquoiseDeep },
    { x: 426, w: 200, title: t('Barg', 'Лист', 'Leaf'), c: '#3f8a3a' },
  ]
  const tone = (id: string) => (id === 'carrot' ? TILE.terracotta : id === 'cactus' || id === 'pea' ? '#3f8a3a' : TILE.turquoiseDeep)
  return (
    <g>
      {cols.map(c => (
        <g key={c.title}>
          <rect x={c.x} y="20" width={c.w} height="370" rx="16" fill={c.c} opacity="0.07" />
          <rect x={c.x} y="20" width={c.w} height="40" rx="16" fill={c.c} opacity="0.16" />
          <Txt x={c.x + c.w / 2} y={47} size={16} weight={800} fill={c.c}>{c.title}</Txt>
        </g>
      ))}
      <PlacedChips {...p} tone={tone} />
      {p.ready && <Txt x={320} y={404} size={11.5} weight={700} fill={TILE.turquoiseDeep}>{t('Kurtakli yer osti organlari — poya, kurtaksiz — ildiz', 'Подземные органы с почками — стебли, без почек — корни', 'Underground organs with buds are stems, without buds roots')}</Txt>}
    </g>
  )
}

/* ───────────── 4.2 reflex arc ───────────── */
function ReflexArc(p: SceneProps) {
  const { has, ready } = p
  const time = useClock(ready)
  // impulse path: fingertip → up the sensory nerve → spinal cord → down the motor nerve → arm muscle
  const path: [number, number][] = [[104, 236], [160, 160], [295, 108], [470, 150], [525, 172], [520, 230], [430, 300], [345, 326], [210, 350], [120, 336]]
  const segLen = path.slice(1).map((pt, i) => Math.hypot(pt[0] - path[i][0], pt[1] - path[i][1]))
  const total = segLen.reduce((a, b) => a + b, 0)
  const k = (time % 2.4) / 2.4
  let d = k * total, i = 0
  while (i < segLen.length - 1 && d > segLen[i]) { d -= segLen[i]; i++ }
  const f = segLen[i] ? d / segLen[i] : 0
  const dot = [path[i][0] + (path[i + 1][0] - path[i][0]) * f, path[i][1] + (path[i + 1][1] - path[i][1]) * f]
  const jerk = ready ? Math.max(0, Math.sin(Math.min(1, Math.max(0, (k - 0.85) / 0.15)) * Math.PI)) * 14 : 0
  return (
    <g>
      {/* candle */}
      <g transform="translate(70 268)">
        <rect x="-10" y="0" width="20" height="56" rx="3" fill={TILE.ivoryDeep} stroke="#c9b48a" />
        <path d="M0 -26 C 10 -12 8 -2 0 0 C -8 -2 -10 -12 0 -26 Z" fill="#f2a83a" />
        <path d="M0 -16 C 4 -9 3 -3 0 -2 C -3 -3 -4 -9 0 -16 Z" fill="#fde7a1" />
      </g>
      {/* hand and arm */}
      <g transform={`translate(${-jerk} ${-jerk * 0.6})`}>
        <path d="M96 236 C 120 228 150 238 175 260 L 230 330 C 238 346 222 360 206 352 L 150 300 C 128 290 108 262 96 236 Z" fill="#e7b48f" stroke="#b9805c" strokeWidth="1.5" />
        <ellipse cx={200} cy={322} rx={26} ry={13} fill="#d68f73" opacity={has('muscle') ? 0.9 : 0.25} transform="rotate(48 200 322)" />
      </g>
      {/* spinal cord cross-section */}
      <g transform="translate(540 196)">
        <ellipse rx="64" ry="54" fill="#f4e7d4" stroke="#c9b48a" strokeWidth="2" />
        <path d="M-34 -22 C -12 -34 -6 -6 0 -6 C 6 -6 12 -34 34 -22 C 46 -4 22 4 22 14 C 22 30 40 34 28 42 C 10 46 6 22 0 22 C -6 22 -10 46 -28 42 C -40 34 -22 30 -22 14 C -22 4 -46 -4 -34 -22 Z" fill="#c9b3c9" opacity="0.8" />
        <circle r="4" fill="#fff" />
      </g>
      {/* nerves (shown when placed) */}
      {has('receptor') && <circle cx={104} cy={236} r={7} fill={TILE.gold} stroke="#fff" strokeWidth="2" />}
      {has('sensory') && <path d="M104 236 C 150 150 300 90 470 150 L 525 172" fill="none" stroke={TILE.turquoiseDeep} strokeWidth="4" strokeLinecap="round" />}
      {has('inter') && <path d="M525 172 C 540 196 532 214 520 230" fill="none" stroke="#8f5aa8" strokeWidth="4" strokeLinecap="round" />}
      {has('motor') && <path d="M520 230 C 470 280 400 320 345 326 L 210 350 L 200 330" fill="none" stroke={TILE.terracotta} strokeWidth="4" strokeLinecap="round" />}
      {ready && <circle cx={dot[0]} cy={dot[1]} r={8} fill="#ffd34d" stroke="#fff" strokeWidth="2"><animate attributeName="r" values="7;10;7" dur="0.5s" repeatCount="indefinite" /></circle>}
      <PlacedChips {...p} />
    </g>
  )
}

/* ───────────── 5.6 digestion ───────────── */
const ORGAN_AT: Record<string, [number, number]> = {
  mouth: [320, 64], esoph: [320, 132], liver: [284, 200], stomach: [350, 204], pancreas: [334, 238], small: [318, 296], large: [318, 300],
}
function Digestion(p: SceneProps) {
  const { has, slots, ready } = p
  const time = useClock(ready)
  const k = (time % 4) / 4
  const foodY = 60 + k * 270
  return (
    <g>
      {/* body outline */}
      <g fill="#f4e2cf" stroke="#c9a47e" strokeWidth="2">
        <ellipse cx="320" cy="62" rx="40" ry="46" />
        <path d="M300 104 H 340 L 342 126 C 392 132 412 150 414 190 L 410 392 H 230 L 226 190 C 228 150 248 132 298 126 Z" />
      </g>
      {/* organs */}
      {has('mouth') && <path d="M302 74 Q 320 88 338 74" fill="none" stroke="#b5562f" strokeWidth="4" strokeLinecap="round" />}
      {has('esoph') && <rect x="314" y="90" width="12" height="100" rx="6" fill="#e59a8c" />}
      {has('liver') && <path d="M250 176 C 266 160 330 166 336 184 C 330 206 280 214 252 206 Z" fill="#8e3b2e" opacity="0.92" />}
      {has('stomach') && <path d="M330 186 C 360 172 392 186 388 214 C 384 236 352 240 338 228 C 330 222 336 206 330 196 Z" fill="#d97a6b" />}
      {has('pancreas') && <path d="M300 236 C 320 226 356 228 372 238 C 356 246 320 248 300 242 Z" fill="#e9c36a" />}
      {has('large') && <path d="M262 362 V 268 H 378 V 362" fill="none" stroke="#b7865a" strokeWidth="14" strokeLinejoin="round" />}
      {has('small') && <path d="M282 280 C 300 266 338 266 356 280 C 340 296 300 296 284 304 C 300 318 340 318 356 330 C 338 346 300 346 284 334" fill="none" stroke="#e2a06e" strokeWidth="9" strokeLinecap="round" />}
      {/* leader lines from placed chips to organs */}
      {p.lab.parts.filter(pt => has(pt.id)).map(pt => {
        const s = slots[pt.id]
        const [ox, oy] = ORGAN_AT[pt.id]
        const sx = s.x > 320 ? s.x : s.x + s.w
        return <line key={pt.id} x1={sx} y1={s.y + s.h / 2} x2={ox} y2={oy} stroke={TILE.lapis} strokeWidth="1.2" strokeDasharray="3 4" opacity="0.55" />
      })}
      {ready && <circle cx={foodY < 190 ? 320 : foodY < 240 ? 360 : 318} cy={foodY} r="7" fill="#8a6237" stroke="#fff" strokeWidth="2" />}
      <PlacedChips {...p} />
    </g>
  )
}

/* ───────────── 2.3 microscope ───────────── */
function MicroscopeBody() {
  return (
    <g>
      <path d="M70 392 H 200 L 190 370 H 80 Z" fill={STEEL_DARK} />
      <path d="M150 370 C 150 300 170 250 160 170 L 140 160 C 150 240 128 300 126 370 Z" fill={STEEL} />
      <rect x="84" y="258" width="120" height="12" rx="3" fill={STEEL_DARK} />
      <rect x="96" y="150" width="34" height="80" rx="6" fill={STEEL} transform="rotate(-12 113 190)" />
      <rect x="92" y="96" width="26" height="60" rx="5" fill={STEEL_DARK} transform="rotate(-12 105 126)" />
      <rect x="88" y="86" width="30" height="12" rx="3" fill={INK} transform="rotate(-12 103 92)" />
      <circle cx="170" cy="290" r="13" fill={STEEL_DARK} /><circle cx="170" cy="290" r="6" fill={STEEL} />
      <circle cx="174" cy="318" r="9" fill={STEEL_DARK} />
      <path d="M100 236 h 30 l -4 14 h -22 z" fill={INK} />
      <ellipse cx="128" cy="352" rx="18" ry="6" fill="#cfe2f5" stroke={STEEL_DARK} />
    </g>
  )
}

function MicroscopeScene({ lab, value, has, ready }: SceneProps) {
  const { lang } = useLang()
  const row = lab.measure!.fn(value)
  const stained = has('iodine')
  const R = 112
  const cx = 470, cy = 146
  const pxPerMm = (2 * R) / row.d
  const cw = 0.25 * pxPerMm, ch = 0.06 * pxPerMm
  const cells: ReactNode[] = []
  if (ready && ch > 1.2) {
    const rows = Math.ceil((2 * R) / ch) + 2
    const colsN = Math.ceil((2 * R) / cw) + 2
    if (rows * colsN < 2600) {
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < colsN; c++) {
          const x = cx - R + c * cw - (r % 2 ? cw / 2 : 0)
          const y = cy - R + r * ch
          cells.push(<rect key={`${r}-${c}`} x={x} y={y} width={cw} height={ch} fill="none" stroke={stained ? '#9a6a1f' : '#9db7a6'} strokeWidth={Math.max(0.4, ch / 14)} />)
          if (stained && ch > 6) cells.push(<ellipse key={`n${r}-${c}`} cx={x + cw * 0.5} cy={y + ch / 2} rx={ch * 0.22} ry={ch * 0.18} fill="#7a4a12" opacity="0.8" />)
        }
      }
    }
  }
  return (
    <g>
      <Bench />
      {has('microscope') && <MicroscopeBody />}
      {/* preparation tray */}
      <rect x="290" y="376" width="240" height="16" rx="4" fill={TILE.ivoryDeep} stroke="#c9b48a" />
      {has('slide') && !ready && <rect x="305" y="350" width="140" height="22" rx="2" fill="#dcecf8" stroke={STEEL} />}
      {has('water') && !ready && <ellipse cx="375" cy="361" rx="16" ry="6" fill="#8ec7f0" opacity="0.7" />}
      {has('onion') && !ready && <path d="M362 358 q 13 -6 26 0 q -13 8 -26 0 Z" fill="#f2e3a6" opacity="0.9" />}
      {has('cover') && !ready && <rect x="355" y="353" width="40" height="16" fill="#e8f3fc" stroke={STEEL} opacity="0.8" />}
      {has('iodine') && (
        <g transform="translate(496 316)">
          <rect x="-16" y="10" width="32" height="66" rx="4" fill="#7a4a12" opacity="0.85" />
          <rect x="-8" y="-6" width="16" height="18" rx="2" fill={INK} />
        </g>
      )}
      {ready && <rect x="92" y="252" width="56" height="8" fill="#dcecf8" stroke={STEEL} />}
      {/* field of view */}
      <defs><clipPath id="bio-fov"><circle cx={cx} cy={cy} r={R} /></clipPath></defs>
      <circle cx={cx} cy={cy} r={R + 8} fill={INK} />
      <circle cx={cx} cy={cy} r={R} fill={ready ? (stained ? '#fbf3dc' : '#f3f9f1') : '#2a3b52'} />
      <g clipPath="url(#bio-fov)">{cells}</g>
      {ready && ch <= 1.2 && <circle cx={cx} cy={cy} r={R} fill="url(#bio-hatch)" opacity="0.4" />}
      {ready && (
        <g>
          <Txt x={cx} y={cy + R + 30} size={14} weight={800} fill={TILE.lapis}>{`K = 10 × ${[4, 10, 40][value]} = ${row.k}×`}</Txt>
          <Txt x={cx} y={cy + R + 48} size={12} weight={700} fill={INK} opacity={0.7}>{`d = ${num(lang, row.d, 2)} mm · N ≈ ${row.n}`}</Txt>
        </g>
      )}
      {!ready && <Txt x={cx} y={cy + 5} size={30} weight={800} fill="#fff" opacity={0.4}>?</Txt>}
    </g>
  )
}

/* ───────────── 4.4 worm ───────────── */
function Worm({ lab, value, runKey, has, ready }: SceneProps) {
  const t = useSince(runKey, 2.6)
  const row = lab.measure!.fn(value)
  const start = 0.4 + row.time * 0.5
  const k = runKey ? clamp01((t - start) / 0.25) * (1 - clamp01((t - start - 1.0) / 0.8)) : 0
  const len = 200 * (1 - (row.short / 100) * k)
  const cx = 320, cy = 310
  const segs = 22
  const x0 = cx - len / 2
  return (
    <g>
      <Bench />
      {has('dish') && <g><ellipse cx="320" cy="320" rx="170" ry="58" fill="#e6f1f8" stroke={TILE.glass} strokeWidth="3" /><ellipse cx="320" cy="314" rx="160" ry="50" fill="none" stroke="#fff" strokeWidth="2" opacity="0.6" /></g>}
      {has('paper') && <ellipse cx="320" cy="318" rx="142" ry="42" fill="#f4f1e8" stroke="#d7cfb8" />}
      {has('worm') && (
        <g>
          {Array.from({ length: segs }, (_, i) => {
            const x = x0 + (i + 0.5) * (len / segs)
            const wob = Math.sin(i * 0.7) * 4
            const r = i === 6 ? 11 : 8.5 - Math.abs(i - segs / 2) * 0.12
            return <ellipse key={i} cx={x} cy={cy + wob} rx={len / segs * 0.75 + 1} ry={r * (1 + 0.35 * k)} fill={i === 6 ? '#c97a6c' : '#d9928a'} stroke="#a85f55" strokeWidth="0.8" />
          })}
          <circle cx={x0 + 3} cy={cy + Math.sin(0) * 4} r={3} fill="#a85f55" />
        </g>
      )}
      {has('lens') && <g transform="translate(80 190)"><circle r="30" fill="#e8f4fb" stroke={STEEL_DARK} strokeWidth="6" /><rect x="22" y="20" width="12" height="46" rx="5" fill={WOOD_DARK} transform="rotate(-40 28 43)" /></g>}
      {has('stick') && ready && runKey > 0 && (() => {
        const front = value === 0 || value === 1
        const back = value === 2
        const tx = front ? x0 - 6 : x0 + len + 6
        if (value === 3) return <g><path d={`M ${tx - 60} 150 L ${x0 - 10} ${cy - 16} L ${x0 + 60} ${cy - 16} Z`} fill="#ffe680" opacity={0.45 * clamp01(t / 0.3)} /><rect x={tx - 84} y="130" width="44" height="26" rx="6" fill={STEEL_DARK} /></g>
        if (value === 4) return <g><circle cx={x0 - 24} cy={cy - 8} r="14" fill="#fff" stroke="#ccc" /><Txt x={x0 - 24} y={cy - 28} size={11} fill={TILE.terracotta}>~</Txt></g>
        return <line x1={tx + (back ? 60 : -60)} y1={cy - 70} x2={tx} y2={cy - 6} stroke={WOOD_DARK} strokeWidth={value === 1 ? 6 : 4} strokeLinecap="round" />
      })()}
      {has('stick') && (!ready || runKey === 0) && <line x1="530" y1="190" x2="600" y2="240" stroke={WOOD_DARK} strokeWidth="5" strokeLinecap="round" />}
      {ready && runKey > 0 && <Txt x={320} y={60} size={18} weight={800} fill={TILE.lapis}>{`ΔL = ${row.short} %   t = ${row.time.toFixed(1)} s`}</Txt>}
    </g>
  )
}

/* ───────────── 5.3 starch in the leaf ───────────── */
function StarchLeaf({ lab, value, runKey, has, ready }: SceneProps) {
  const { lang } = useLang()
  const row = lab.measure!.fn(value)
  const t = useSince(runKey, 1.2)
  const dev = runKey ? clamp01(t / 1.2) : 0
  const tested = ready && runKey > 0
  const open = tested ? mix('#c8b46a', '#1d2350', (row.open / 100) * dev) : '#6fae4f'
  const closed = tested ? '#c8b46a' : '#6fae4f'
  const leaf = 'M0 -70 C 60 -60 78 0 0 80 C -78 0 -60 -60 0 -70 Z'
  return (
    <g>
      <Bench />
      {/* plant */}
      {has('plant') && (
        <g>
          <path d="M80 392 L 72 330 H 178 L 170 392 Z" fill={TILE.terracotta} />
          <path d="M125 330 C 125 290 120 260 128 210" stroke="#3f7a2f" strokeWidth="5" fill="none" />
          <ellipse cx="96" cy="270" rx="30" ry="18" fill="#5f9e44" transform="rotate(-25 96 270)" />
          <ellipse cx="160" cy="250" rx="30" ry="18" fill="#5f9e44" transform="rotate(25 160 250)" />
          <ellipse cx="140" cy="214" rx="38" ry="24" fill="#6fae4f" />
        </g>
      )}
      {has('paper') && <rect x="122" y="202" width="40" height="24" fill="#1c1c1c" />}
      {has('lamp') && (
        <g>
          <path d="M90 40 H 160 L 176 80 H 74 Z" fill={STEEL_DARK} />
          <circle cx="125" cy="84" r="12" fill="#fff4b0" />
          {ready && Array.from({ length: 5 }, (_, i) => <line key={i} x1={100 + i * 12} y1="98" x2={90 + i * 16} y2={180} stroke="#ffd94d" strokeWidth="3" opacity={0.25 + 0.08 * value} />)}
        </g>
      )}
      {has('alcohol') && (
        <g>
          <rect x="258" y="320" width="74" height="72" rx="8" fill="#e6f1f8" stroke={TILE.glass} strokeWidth="2.5" />
          <rect x="261" y="342" width="68" height="47" rx="6" fill={tested ? '#8fbf5a' : '#f6f2d8'} opacity="0.75" />
          <Txt x={295} y={312} size={11} fill={INK} opacity={0.7}>{lang === 'ru' ? 'спирт' : lang === 'en' ? 'alcohol' : 'spirt'}</Txt>
        </g>
      )}
      {has('iodine') && (
        <g transform="translate(390 322)">
          <rect x="-16" y="6" width="32" height="64" rx="4" fill="#7a4a12" opacity="0.85" />
          <rect x="-8" y="-10" width="16" height="18" rx="2" fill={INK} />
        </g>
      )}
      {/* the tested leaf */}
      <g transform="translate(530 180)">
        <defs><clipPath id="bio-leaf"><path d={leaf} /></clipPath></defs>
        <path d={leaf} fill={open} />
        <g clipPath="url(#bio-leaf)"><rect x="-80" y="-12" width="160" height="34" fill={closed} /></g>
        <path d={leaf} fill="none" stroke="#3f6a2a" strokeWidth="2" />
        <path d="M0 -66 V 76" stroke="#3f6a2a" strokeWidth="2" opacity="0.6" />
        {ready && (
          <g>
            <Txt x={0} y={118} size={14} weight={800} fill={TILE.lapis}>{`t = ${value} ${lang === 'ru' ? 'ч' : lang === 'en' ? 'h' : 'soat'}`}</Txt>
            {tested && <Txt x={0} y={138} size={12} weight={700} fill={INK} opacity={0.75}>{`S: ${row.open} % / ${row.closed} %`}</Txt>}
          </g>
        )}
      </g>
    </g>
  )
}

/* ───────────── anatomy 1: bone ───────────── */
function Bone({ lab, value, runKey, has, ready }: SceneProps) {
  const { lang } = useLang()
  const row = lab.measure!.fn(value)
  const t = useSince(runKey, 1.4)
  const shown = ready && runKey > 0
  const bend = shown ? row.bend * clamp01(t / 1.2) : 0
  const color = value === 1 ? '#d9d6cf' : value === 2 ? '#f1e6c9' : TILE.ivory
  const bone = (len: number, angle: number) => {
    const r = Math.max(0.0001, (angle * Math.PI) / 180)
    const R = len / r
    const a = r / 2
    const x1 = -R * Math.sin(a), y1 = R * (1 - Math.cos(a))
    return angle < 1 ? `M ${-len / 2} 0 H ${len / 2}` : `M ${x1} ${-y1} A ${R} ${R} 0 0 1 ${-x1} ${-y1}`
  }
  return (
    <g>
      <Bench />
      {has('scale') && (
        <g>
          <rect x="50" y="340" width="170" height="52" rx="8" fill={STEEL_DARK} />
          <rect x="70" y="352" width="80" height="26" rx="4" fill="#d5f0d0" />
          <Txt x={110} y={370} size={15} weight={800} fill={INK}>{ready && runKey ? `${num(lang, row.m, 1)} g` : '0,0 g'}</Txt>
          <rect x="60" y="324" width="150" height="14" rx="5" fill={STEEL} />
        </g>
      )}
      {has('bones') && !ready && <g>{[0, 1, 2].map(i => <path key={i} d={`M ${270 + i * 42} 366 h 26`} stroke={TILE.ivoryDeep} strokeWidth="10" strokeLinecap="round" />)}</g>}
      {ready && (
        <g transform={`translate(135 ${runKey ? 312 : 312})`}>
          <path d={bone(120, bend)} stroke={color} strokeWidth="14" strokeLinecap="round" fill="none" />
          <path d={bone(120, bend)} stroke="#b9a27c" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity="0.6" />
          {value === 1 && shown && <path d="M-20 -4 l 8 8 l 6 -6 M 18 -5 l 6 9" stroke="#8d8a83" strokeWidth="1.5" fill="none" />}
        </g>
      )}
      {has('burner') && (
        <g transform="translate(465 330)">
          <path d="M-26 62 H 26 L 18 18 H -18 Z" fill="#cfe2f5" stroke={TILE.glass} strokeWidth="2" />
          <rect x="-5" y="4" width="10" height="16" fill={INK} />
          {value === 1 && ready && <path d="M0 -26 C 10 -10 8 2 0 4 C -8 2 -10 -10 0 -26 Z" fill="#6fa8ff" opacity="0.85" />}
        </g>
      )}
      {has('tongs') && <path d="M450 210 L 478 284 M 466 206 L 482 284" stroke={STEEL_DARK} strokeWidth="4" strokeLinecap="round" />}
      {has('acid') && (
        <g>
          <rect x="538" y="312" width="74" height="80" rx="8" fill="#e6f1f8" stroke={TILE.glass} strokeWidth="2.5" />
          <rect x="541" y="336" width="68" height="53" rx="6" fill="#e8f6d6" opacity="0.8" />
          <Txt x={575} y={306} size={12} fill={INK} opacity={0.75}>HCl</Txt>
        </g>
      )}
      {shown && (
        <g>
          <Txt x={320} y={60} size={17} weight={800} fill={TILE.lapis}>{`α = ${Math.round(bend)}°`}</Txt>
          <Txt x={320} y={84} size={12.5} weight={700} fill={INK} opacity={0.7}>{lang === 'ru' ? `органич. ${row.org} % · минер. ${row.min} %` : lang === 'en' ? `organic ${row.org}% · mineral ${row.min}%` : `organik ${row.org} % · mineral ${row.min} %`}</Txt>
        </g>
      )}
    </g>
  )
}

/* ───────────── anatomy 2: pulse ───────────── */
function Pulse({ lab, value, runKey, has, ready }: SceneProps) {
  const row = lab.measure!.fn(value)
  const clock = useClock(ready)
  const t = useSince(runKey, 3)
  const exercising = ready && runKey > 0 && t < 2.2
  const squat = exercising ? (1 - Math.cos(t * Math.PI * 2.4)) / 2 : 0
  const bpm = ready ? row.pulse : 72
  const beat = Math.pow(Math.max(0, Math.sin((clock * bpm) / 60 * Math.PI)), 12)
  const hipY = 250 + squat * 50
  const ecg = Array.from({ length: 60 }, (_, i) => {
    const x = 380 + i * 4
    const ph = ((i / 60) * 4 + clock * (bpm / 60)) % 1
    const y = 200 - (ph > 0.46 && ph < 0.5 ? 34 : ph > 0.5 && ph < 0.54 ? -14 : 0)
    return `${x},${y}`
  }).join(' ')
  return (
    <g>
      <Bench />
      {has('mat') && <rect x="140" y={FLOOR - 10} width="180" height="10" rx="4" fill={TILE.turquoise} opacity="0.7" />}
      {has('chair') && <g stroke={WOOD_DARK} strokeWidth="6" strokeLinecap="round" fill="none"><path d="M45 270 V 392 M 45 330 H 105 V 392 M 45 330 H 105" /><path d="M45 270 V 330" /></g>}
      {/* person */}
      <g stroke={INK} strokeWidth="7" strokeLinecap="round" fill="none">
        <circle cx="230" cy={hipY - 110} r="20" fill="#e7b48f" stroke="none" />
        <path d={`M230 ${hipY - 88} V ${hipY}`} />
        <path d={`M230 ${hipY - 70} L ${200} ${hipY - 40 + squat * 10} M 230 ${hipY - 70} L ${262} ${hipY - 40 + squat * 10}`} />
        <path d={`M230 ${hipY} L ${210 - squat * 26} ${hipY + 70 - squat * 30} L 205 ${FLOOR - 12} M 230 ${hipY} L ${250 + squat * 26} ${hipY + 70 - squat * 30} L 255 ${FLOOR - 12}`} />
      </g>
      {/* heart */}
      <g transform={`translate(232 ${hipY - 66}) scale(${0.5 + 0.18 * beat})`}>
        <path d="M0 14 C -26 -6 -16 -30 0 -16 C 16 -30 26 -6 0 14 Z" fill="#d6383c" />
      </g>
      {has('stopwatch') && (
        <g>
          <rect x="474" y="44" width="122" height="56" rx="12" fill={INK} />
          <rect x="484" y="54" width="102" height="36" rx="6" fill="#d5f0d0" />
          <Txt x={535} y={79} size={18} weight={800} fill={INK}>{`${ready ? Math.round(bpm) : 72}`}</Txt>
        </g>
      )}
      {ready && <polyline points={ecg} fill="none" stroke="#d6383c" strokeWidth="2.5" strokeLinejoin="round" />}
      {ready && <Txt x={500} y={250} size={13} weight={700} fill={INK} opacity={0.7}>{`n = ${value}`}</Txt>}
      {has('notebook') && <g><rect x="488" y="330" width="104" height="52" rx="4" fill="#fff" stroke="#c9b48a" />{[0, 1, 2].map(i => <line key={i} x1="498" x2="582" y1={346 + i * 12} y2={346 + i * 12} stroke="#c7d6e8" />)}</g>}
    </g>
  )
}

/* ───────────── anatomy 3: spirometer ───────────── */
function Spirometer({ lab, value, runKey, has, ready }: SceneProps) {
  const { lang } = useLang()
  const row = lab.measure!.fn(value)
  const t = useSince(runKey, 1.6)
  const v = ready && runKey ? row.v * clamp01(t / 1.4) : 0
  const pxPerL = 24
  return (
    <g>
      <Bench />
      {has('spiro') && (
        <g>
          <rect x="316" y="180" width="140" height="212" rx="8" fill="#e6f1f8" stroke={TILE.glass} strokeWidth="3" />
          <rect x="319" y="260" width="134" height="129" rx="6" fill="#8ec7f0" opacity="0.6" />
          <rect x="330" y={150 - v * pxPerL} width="112" height="200" rx="6" fill="#f8fbff" stroke={STEEL_DARK} strokeWidth="2.5" opacity="0.95" />
          {/* scale */}
          <rect x="470" y="22" width="14" height="370" fill={WOOD} />
          {[0, 1, 2, 3, 4, 5].map(l => (
            <g key={l}>
              <line x1="470" x2="490" y1={150 - l * pxPerL} y2={150 - l * pxPerL} stroke={INK} strokeWidth="2" />
              <Txt x={500} y={154 - l * pxPerL} size={11} anchor="start">{`${l}`}</Txt>
            </g>
          ))}
          <path d={`M442 ${150 - v * pxPerL} H 474`} stroke={TILE.terracotta} strokeWidth="3" />
          <path d="M310 360 H 240 C 220 360 214 340 214 320 V 190" fill="none" stroke={STEEL} strokeWidth="8" />
        </g>
      )}
      {has('mouth') && <rect x="200" y="160" width="28" height="34" rx="6" fill={TILE.turquoise} />}
      {has('alcohol') && <g><rect x="524" y="330" width="44" height="62" rx="6" fill="#e6f1f8" stroke={TILE.glass} strokeWidth="2" /><circle cx="584" cy="380" r="12" fill="#fff" stroke="#ddd" /></g>}
      {has('clip') && <path d="M60 82 q 14 -20 28 0" stroke={STEEL_DARK} strokeWidth="5" fill="none" strokeLinecap="round" />}
      {/* lungs */}
      <g transform="translate(110 250)">
        <path d="M-6 -60 V -20 M -6 -20 C -30 -10 -50 10 -50 50 C -50 70 -20 76 -10 60 C -6 40 -6 10 -6 -20 M -6 -20 C 18 -10 38 10 38 50 C 38 70 8 76 -2 60 C -6 40 -6 10 -6 -20" fill="#f1a7a0" stroke="#c46d66" strokeWidth="2" transform={`scale(${1 + (ready && runKey ? 0.08 * Math.sin(clamp01(t / 1.4) * Math.PI) : 0)})`} />
      </g>
      {ready && runKey > 0 && <Txt x={385} y={60} size={18} weight={800} fill={TILE.lapis}>{`V = ${num(lang, v, 1)} ${lang === 'ru' ? 'л' : lang === 'en' ? 'L' : 'l'}`}</Txt>}
    </g>
  )
}

/* ───────────── anatomy 4: saliva ───────────── */
function Saliva({ lab, value, runKey, has, ready }: SceneProps) {
  const row = lab.measure!.fn(value)
  const t = useSince(runKey, 1.5)
  const tested = ready && runKey > 0
  const k = tested ? clamp01(t / 1.2) : 0
  const color = tested ? mix('#efe2b0', '#1c2a7a', (row.left / 100) * k) : has('starch') ? '#f6f1e2' : '#ffffff'
  const water = row.T <= 0 ? '#d9eefc' : row.T >= 70 ? '#f6c9b0' : row.T >= 37 ? '#f9dfc4' : '#cfe7f7'
  const thermoH = 20 + (row.T / 100) * 120
  return (
    <g>
      <Bench />
      {has('bath') && (
        <g>
          <rect x="236" y="250" width="178" height="142" rx="10" fill="#e6f1f8" stroke={TILE.glass} strokeWidth="3" />
          <rect x="239" y="280" width="172" height="109" rx="8" fill={ready ? water : '#cfe7f7'} opacity="0.85" />
          {ready && row.T <= 0 && [0, 1, 2].map(i => <rect key={i} x={256 + i * 50} y={284} width="22" height="18" rx="4" fill="#fff" opacity="0.85" transform={`rotate(${i * 12 - 10} ${267 + i * 50} 293)`} />)}
          {ready && row.T >= 70 && [0, 1, 2].map(i => <path key={i} d={`M${270 + i * 40} 270 c -8 -14 8 -20 0 -34`} stroke="#c9d3de" strokeWidth="3" fill="none" />)}
          {/* thermometer */}
          <rect x="384" y="180" width="12" height="170" rx="6" fill="#fff" stroke={STEEL} />
          <rect x="387" y={346 - thermoH} width="6" height={thermoH} rx="3" fill="#d6383c" />
          <circle cx="390" cy="352" r="9" fill="#d6383c" />
        </g>
      )}
      {has('tube') && (
        <g>
          <path d="M306 116 V 290 a 16 16 0 0 0 32 0 V 116" fill="#f3f8fc" stroke={TILE.glass} strokeWidth="2.5" />
          {has('starch') && <path d="M309 200 V 290 a 13 13 0 0 0 26 0 V 200 Z" fill={color} />}
        </g>
      )}
      {has('starch') && <g><rect x="128" y="320" width="56" height="72" rx="6" fill="#f6f1e2" stroke={TILE.glass} strokeWidth="2" /></g>}
      {has('saliva') && <g><rect x="52" y="330" width="36" height="62" rx="5" fill="#eef6fb" stroke={TILE.glass} strokeWidth="2" /><rect x="64" y="304" width="12" height="28" rx="3" fill={INK} /></g>}
      {has('iodine') && <g transform="translate(500 322)"><rect x="-16" y="6" width="32" height="64" rx="4" fill="#7a4a12" opacity="0.85" /><rect x="-8" y="-10" width="16" height="18" rx="2" fill={INK} /></g>}
      {ready && (
        <g>
          <Txt x={320} y={60} size={18} weight={800} fill={TILE.lapis}>{`T = ${row.T} °C`}</Txt>
          {tested && <Txt x={320} y={84} size={13} weight={700} fill={INK} opacity={0.75}>{`${row.left} %`}</Txt>}
        </g>
      )}
    </g>
  )
}

/* ───────────── anatomy 5: food and energy ───────────── */
function FoodShape({ i }: { i: number }) {
  switch (i) {
    case 0: return <path d="M-50 0 C -50 -34 50 -34 50 0 Z" fill="#c98b45" stroke="#8a5a22" strokeWidth="2" />
    case 1: return <path d="M-46 0 C -36 -30 36 -30 46 0 Z" fill="#fbf7ec" stroke="#d6cfb8" strokeWidth="2" />
    case 2: return <path d="M-40 0 C -46 -26 10 -34 40 -18 C 48 -10 40 0 30 0 Z" fill="#b0453b" stroke="#7b2a22" strokeWidth="2" />
    case 3: return <g><rect x="-18" y="-56" width="36" height="56" rx="5" fill="#ffffff" stroke={TILE.glass} strokeWidth="2" /><rect x="-15" y="-44" width="30" height="41" rx="3" fill="#fbfbf6" /></g>
    case 4: return <g><circle cx="0" cy="-22" r="22" fill="#d9483b" /><path d="M0 -44 q 4 -10 10 -12" stroke="#5a3a1a" strokeWidth="3" fill="none" /></g>
    case 5: return <ellipse cx="0" cy="-18" rx="16" ry="20" fill="#f6ecd6" stroke="#d6c7a4" strokeWidth="2" />
    default: return <g>{[-22, 0, 22].map(x => <circle key={x} cx={x} cy={-12} r="12" fill="#a77a4c" stroke="#6e4b27" strokeWidth="2" />)}</g>
  }
}

function Diet({ lab, value, runKey, has, ready }: SceneProps) {
  const { lang } = useLang()
  const row = lab.measure!.fn(value)
  const t = useSince(runKey, 1)
  const k = ready && runKey ? clamp01(t) : 0
  const bars = [
    { key: 'o', v: row.o, c: TILE.terracotta, l: lang === 'ru' ? 'Б' : lang === 'en' ? 'P' : 'O' },
    { key: 'y', v: row.y, c: TILE.gold, l: lang === 'ru' ? 'Ж' : lang === 'en' ? 'F' : 'Y' },
    { key: 'u', v: row.u, c: TILE.turquoise, l: lang === 'ru' ? 'У' : lang === 'en' ? 'C' : 'U' },
  ]
  return (
    <g>
      <Bench />
      {has('scale') && (
        <g>
          <rect x="70" y="330" width="180" height="62" rx="10" fill={STEEL_DARK} />
          <rect x="100" y="346" width="90" height="28" rx="4" fill="#d5f0d0" />
          <Txt x={145} y={366} size={15} weight={800}>{ready ? '100 g' : '0 g'}</Txt>
        </g>
      )}
      {has('plate') && <ellipse cx="160" cy="318" rx="78" ry="12" fill="#fff" stroke="#cfd8e3" strokeWidth="2" />}
      {ready && <g transform="translate(160 312)"><FoodShape i={value} /></g>}
      {has('table') && (
        <g>
          <rect x="306" y="46" width="138" height="158" rx="6" fill="#fff" stroke="#c9b48a" />
          {Array.from({ length: 8 }, (_, i) => <line key={i} x1="316" x2="434" y1={70 + i * 16} y2={70 + i * 16} stroke="#c7d6e8" />)}
          <line x1="370" x2="370" y1="56" y2="196" stroke="#c7d6e8" />
        </g>
      )}
      {has('calc') && <g><rect x="490" y="310" width="80" height="82" rx="8" fill={INK} /><rect x="498" y="318" width="64" height="18" rx="3" fill="#d5f0d0" />{Array.from({ length: 9 }, (_, i) => <rect key={i} x={500 + (i % 3) * 21} y={342 + Math.floor(i / 3) * 16} width="15" height="11" rx="2" fill={STEEL} />)}</g>}
      {ready && runKey > 0 && (
        <g>
          {bars.map((b, i) => (
            <g key={b.key}>
              <rect x={480 + i * 40} y={250 - b.v * 2.4 * k} width="28" height={b.v * 2.4 * k} rx="4" fill={b.c} />
              <Txt x={494 + i * 40} y={268} size={13} weight={800} fill={b.c}>{b.l}</Txt>
            </g>
          ))}
          <Txt x={535} y={40} size={18} weight={800} fill={TILE.lapis}>{`E = ${Math.round(row.e * k)} ${lang === 'ru' ? 'ккал' : lang === 'en' ? 'kcal' : 'kkal'}`}</Txt>
        </g>
      )}
    </g>
  )
}

/* ───────────── anatomy 6: reaction time ───────────── */
function Reaction({ lab, value, runKey, has, ready }: SceneProps) {
  const { lang } = useLang()
  const row = lab.measure!.fn(value)
  const t = useSince(runKey, 1.6)
  const delay = 0.4
  const ft = Math.max(0, Math.min(t - delay, row.t))
  const fall = ready && runKey ? 0.5 * 9.8 * ft * ft * 100 : 0 // cm
  const pxPerCm = 4
  const caught = ready && runKey > 0 && t - delay >= row.t
  return (
    <g>
      <Bench />
      {has('table') && <g><rect x="110" y="270" width="180" height="16" rx="4" fill={WOOD_DARK} /><rect x="126" y="286" width="12" height="106" fill={WOOD_DARK} /><rect x="262" y="286" width="12" height="106" fill={WOOD_DARK} /></g>}
      {has('chair') && <g stroke={WOOD_DARK} strokeWidth="6" strokeLinecap="round" fill="none"><path d="M40 260 V 392 M 40 330 H 100 V 392" /></g>}
      {/* partner's hand at the top */}
      <path d="M380 40 C 360 40 352 56 340 60 L 340 74 C 356 74 368 66 384 66 Z" fill="#e7b48f" stroke="#b9805c" />
      {has('ruler') && (
        <g transform={`translate(306 ${60 + fall * pxPerCm * (ready ? 1 : 0)})`}>
          <rect x="0" y="0" width="30" height={50 * pxPerCm} fill="#f3d36b" stroke="#a8861f" strokeWidth="1.5" />
          {Array.from({ length: 51 }, (_, i) => <line key={i} x1="0" x2={i % 5 ? 7 : 14} y1={(50 - i) * pxPerCm} y2={(50 - i) * pxPerCm} stroke={INK} strokeWidth="1" />)}
          {[0, 10, 20, 30, 40].map(c => <Txt key={c} x={22} y={(50 - c) * pxPerCm + 4} size={9} anchor="middle">{c}</Txt>)}
        </g>
      )}
      {/* student's hand (catching at the 0 mark) */}
      <path transform="translate(0 -32)" d={`M ${caught ? 288 : 280} 292 C 290 284 ${caught ? 300 : 296} 280 ${caught ? 306 : 300} 284 L ${caught ? 342 : 350} 284 C ${caught ? 348 : 352} 290 340 300 330 300 L 280 304 Z`} fill="#e7b48f" stroke="#b9805c" />
      {has('notebook') && <g><rect x="528" y="256" width="86" height="40" rx="4" fill="#fff" stroke="#c9b48a" /></g>}
      {caught && (
        <g>
          <Txt x={480} y={120} size={18} weight={800} fill={TILE.lapis}>{`d = ${row.d} ${lang === 'ru' ? 'см' : lang === 'en' ? 'cm' : 'sm'}`}</Txt>
          <Txt x={480} y={146} size={15} weight={800} fill={INK}>{`t = ${num(lang, row.t, 2)} s`}</Txt>
        </g>
      )}
    </g>
  )
}

/* ───────────── anatomy 7: visual acuity ───────────── */
const LETTERS = ['Ш Б', 'М Н К', 'Ы М Б Ш', 'Б Ы Н К М', 'И Н Ш М К', 'Н Ш Ы И К Б', 'Ш И Н Б К Ы', 'К Н Ш М Ы Б И', 'Б К Ш М И Ы Н', 'Н К И Б М Ш Ы К']
const ROW_SIZE = LETTERS.map((_, i) => 26 / Math.pow(1.32, i))
const ROW_Y = LETTERS.map((_, i) => 64 + ROW_SIZE.slice(0, i).reduce((s, v) => s + v + 8, 0) + ROW_SIZE[i] * 0.7)
function Vision({ value, runKey, has, ready }: SceneProps) {
  const { lang } = useLang()
  const n = Math.round(value)
  const t = useSince(runKey, 0.6)
  return (
    <g>
      <Bench />
      {has('lamp') && <g><rect x="64" y="8" width="102" height="22" rx="6" fill={STEEL_DARK} /><path d="M70 30 L 40 70 M 160 30 L 190 70" stroke="#ffe680" strokeWidth="2" opacity="0.6" /></g>}
      {has('chart') && (
        <g>
          <rect x="36" y="44" width="158" height="290" rx="6" fill="#fff" stroke="#c9b48a" strokeWidth="2" />
          {LETTERS.map((row, i) => {
            const size = ROW_SIZE[i]
            const y = ROW_Y[i]
            const hot = ready && i + 1 === n
            return (
              <g key={i}>
                {hot && <rect x="40" y={y - size * 0.95} width="150" height={size + 6} rx="3" fill={TILE.turquoise} opacity={0.22 * clamp01(runKey ? t / 0.4 : 1)} />}
                <Txt x={115} y={y} size={Math.max(3, size)} weight={800} fill={INK}>{row}</Txt>
              </g>
            )
          })}
        </g>
      )}
      {has('pointer') && <line x1="262" y1="300" x2={ready ? 192 : 270} y2={ready ? ROW_Y[n - 1] - ROW_SIZE[n - 1] * 0.3 : 160} stroke={WOOD_DARK} strokeWidth="5" strokeLinecap="round" />}
      {has('chair') && <g stroke={WOOD_DARK} strokeWidth="6" strokeLinecap="round" fill="none"><path d="M560 260 V 392 M 500 330 H 560 M 500 330 V 392" /></g>}
      {/* student */}
      <g>
        <circle cx="528" cy="230" r="22" fill="#e7b48f" />
        <path d="M528 252 V 320 L 500 330" stroke={INK} strokeWidth="9" strokeLinecap="round" fill="none" />
        {has('occluder') && <ellipse cx="514" cy="226" rx="9" ry="13" fill={INK} />}
      </g>
      <path d="M200 380 H 470" stroke={TILE.lapis} strokeWidth="2" markerEnd="" strokeDasharray="6 5" />
      <Txt x={335} y={372} size={13} weight={800} fill={TILE.lapis}>{`d = 5 ${lang === 'ru' ? 'м' : 'm'}`}</Txt>
      {ready && (
        <g>
          <Txt x={420} y={64} size={18} weight={800} fill={TILE.lapis}>{`V = 5 / ${num(lang, 50 / n, 1)} = ${num(lang, n / 10, 1)}`}</Txt>
          <Txt x={420} y={90} size={12.5} weight={700} fill={INK} opacity={0.7}>{`${n}-${lang === 'ru' ? 'я строка' : lang === 'en' ? 'th row' : 'qator'}`}</Txt>
        </g>
      )}
    </g>
  )
}
