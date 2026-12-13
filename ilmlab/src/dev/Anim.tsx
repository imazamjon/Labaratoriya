/**
 * #/dev/anim — playground for every lab effect, sound and UI motion preset (owner: animator).
 * Every effect is shown inside a sample glass outline on a white bench with sliders for all its props.
 */
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import {
  Flame, Bubbles, Steam, Condensation, Precipitate, LiquidSurface, Drip, Stream, PopFlash, Sparks,
  liquidBodyPath, sound, useSound, pageTransition, panelSlide, listStagger, cardHover, toastIn, successPulse, shake,
  setReducedMotionOverride, usePrefersReducedMotion, subscribeFrame,
} from '../anim'
import { useLang, useT } from '../i18n'
import type { Lang } from '../contracts/types'
import type { SoundName } from '../contracts/anim'

const BENCH = '#fbfbfa'
const WALL = 2.2
const LIQUIDS: Record<string, string> = {
  water: 'rgba(185,215,240,0.45)',
  cuso4: 'rgba(40,110,200,0.55)',
  pink: 'rgba(225,60,150,0.5)',
}
const PRECIP: Record<string, string> = { cuoh2: '#7db7e4', cuo: '#202024' }
const ONE_SHOTS: SoundName[] = ['clink', 'pop', 'ignite', 'drip', 'pour', 'click', 'success', 'warning', 'sizzle']

// ───────────────────────── small UI pieces ─────────────────────────
function Slider({ label, value, min, max, step = 1, onChange }: {
  label: string; value: number; min: number; max: number; step?: number; onChange: (v: number) => void
}) {
  return (
    <label className="flex items-center gap-2 text-xs">
      <span className="w-28 shrink-0 text-ink-soft">{label}</span>
      <input type="range" min={min} max={max} step={step} value={value}
        onChange={e => onChange(Number(e.target.value))} className="min-w-0 flex-1 accent-brand" />
      <span className="w-10 shrink-0 text-right tabular-nums">{step < 1 ? value.toFixed(2) : value}</span>
    </label>
  )
}

function Select<V extends string>({ label, value, options, onChange }: {
  label: string; value: V; options: { value: V; label: string }[]; onChange: (v: V) => void
}) {
  return (
    <label className="flex items-center gap-2 text-xs">
      <span className="w-28 shrink-0 text-ink-soft">{label}</span>
      <select value={value} onChange={e => onChange(e.target.value as V)}
        className="min-w-0 flex-1 rounded-md border border-line bg-surface px-2 py-1">
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </label>
  )
}

function Btn({ children, onClick, active }: { children: ReactNode; onClick: () => void; active?: boolean }) {
  return (
    <button type="button" onClick={onClick}
      className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
        active ? 'border-brand bg-brand text-white' : 'border-line bg-surface text-ink hover:bg-brand-soft'}`}>
      {children}
    </button>
  )
}

function Card({ title, desc, preview, children }: { title: string; desc: string; preview: ReactNode; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-3 rounded-[14px] border border-line bg-surface p-4 shadow-sm">
      <header>
        <h3 className="text-sm font-semibold">{title}</h3>
        <p className="mt-0.5 text-xs text-ink-soft">{desc}</p>
      </header>
      <div className="overflow-hidden rounded-lg border border-line">{preview}</div>
      <div className="flex flex-col gap-1.5">{children}</div>
    </section>
  )
}

/** White lab bench; the bench top line is at y = h − 14. */
function Bench({ w, h, children }: { w: number; h: number; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="block h-auto w-full" style={{ background: BENCH }}>
      <rect y={h - 14} width={w} height={14} fill="#ece8df" />
      <line x1={0} x2={w} y1={h - 14} y2={h - 14} stroke="#d6cfc2" />
      {children}
    </svg>
  )
}

/** Sample glass vessel (beaker or test tube) with liquid; effects go `inside` (clipped) and `above`. */
function Glass({ id, kind, w, h, fill, liquid, slosh = 0, inside, above }: {
  id: string; kind: 'beaker' | 'tube'; w: number; h: number; fill: number; liquid: string; slosh?: number
  inside?: (surfaceY: number) => ReactNode; above?: ReactNode
}) {
  const t = WALL
  const bottom = h - t
  const top = 8 + (1 - fill) * (bottom - 14)
  const r = w / 2
  const interior = kind === 'beaker'
    ? `M${t} 1 L${t} ${h - 9} Q${t} ${bottom} ${t + 7} ${bottom} L${w - t - 7} ${bottom} Q${w - t} ${bottom} ${w - t} ${h - 9} L${w - t} 1 Z`
    : `M${t} 1 L${t} ${h - r} A${r - t} ${r - t} 0 0 0 ${w - t} ${h - r} L${w - t} 1 Z`
  const outer = kind === 'beaker'
    ? `M-3 -1 L0 2 L0 ${h - 9} Q0 ${h} 9 ${h} L${w - 9} ${h} Q${w} ${h} ${w} ${h - 9} L${w} 2 L${w + 3} -1`
    : `M-2 -1 L0 2 L0 ${h - r} A${r} ${r} 0 0 0 ${w} ${h - r} L${w} 2 L${w + 2} -1`
  return (
    <g>
      <defs><clipPath id={`${id}-clip`}><path d={interior} /></clipPath></defs>
      <path d={interior} fill="rgba(235,242,248,0.5)" />
      <g clipPath={`url(#${id}-clip)`}>
        {fill > 0 && (
          <g transform={`translate(${t} 0)`}>
            <path d={liquidBodyPath(w - 2 * t, top, h + 2, slosh)} fill={liquid} />
            <LiquidSurface width={w - 2 * t} y={top} color={liquid} slosh={slosh} />
          </g>
        )}
        {inside?.(top)}
      </g>
      <path d={outer} fill="none" stroke="rgba(80,100,120,0.55)" strokeWidth={1.3} strokeLinejoin="round" strokeLinecap="round" />
      <rect x={w * 0.14} y={10} width={Math.max(1.6, w * 0.045)} height={h * 0.68} rx={2} fill="#fff" opacity={0.55} />
      {kind === 'beaker' && [0.25, 0.45, 0.65].map(f => (
        <line key={f} x1={w - 14} x2={w - 5} y1={h * f} y2={h * f} stroke="rgba(80,100,120,0.35)" strokeWidth={0.8} />
      ))}
      {above}
    </g>
  )
}

// ───────────────────────── effect cards ─────────────────────────
function FlameCard() {
  const t = useT()
  const [w, setW] = useState(56)
  const [h, setH] = useState(150)
  const [intensity, setI] = useState(1)
  const [airHole, setA] = useState(0)
  const [color, setColor] = useState<'gas' | 'spirit' | 'splint'>('gas')
  const W = 260, H = 330, bench = H - 14, cx = W / 2
  const baseY = color === 'gas' ? bench - 78 : color === 'spirit' ? bench - 62 : bench - 120
  return (
    <Card title={t('anim.flame')} desc={t('anim.flame.desc')} preview={
      <Bench w={W} h={H}>
        <defs>
          <linearGradient id="dev-metal" x1="0" x2="1">
            <stop offset="0" stopColor="#8d969e" /><stop offset="0.45" stopColor="#e6eaee" /><stop offset="1" stopColor="#7b848c" />
          </linearGradient>
        </defs>
        {color === 'gas' && (
          <g>
            <ellipse cx={cx} cy={bench - 4} rx={34} ry={6} fill="url(#dev-metal)" />
            <rect x={cx - 8} y={baseY} width={16} height={bench - baseY - 6} fill="url(#dev-metal)" />
            <rect x={cx - 10} y={bench - 40} width={20} height={9} rx={2} fill="#6c757d" opacity={0.85} />
          </g>
        )}
        {color === 'spirit' && (
          <g>
            <path d={`M${cx - 30} ${bench} Q${cx - 34} ${bench - 40} ${cx - 10} ${bench - 50} L${cx + 10} ${bench - 50} Q${cx + 34} ${bench - 40} ${cx + 30} ${bench} Z`} fill="rgba(220,235,245,0.6)" stroke="rgba(80,100,120,0.5)" />
            <rect x={cx - 7} y={bench - 58} width={14} height={9} fill="#b9b2a6" />
            <rect x={cx - 1.5} y={baseY} width={3} height={5} fill="#3d3a36" />
          </g>
        )}
        {color === 'splint' && (
          <rect x={cx - 2.5} y={baseY} width={5} height={bench - baseY - 2} rx={1.5} fill="#c79a5b" stroke="#a37a43" strokeWidth={0.6} />
        )}
        <g transform={`translate(${cx - w / 2} ${baseY - h})`}>
          <Flame width={w} height={h} intensity={intensity} airHole={airHole} color={color} />
        </g>
      </Bench>
    }>
      <Select label={t('anim.p.kind')} value={color} onChange={setColor} options={[
        { value: 'gas', label: t('anim.o.gas') }, { value: 'spirit', label: t('anim.o.spirit') }, { value: 'splint', label: t('anim.o.splint') },
      ]} />
      <Slider label={t('anim.p.intensity')} value={intensity} min={0} max={1} step={0.01} onChange={setI} />
      <Slider label={t('anim.p.airHole')} value={airHole} min={0} max={1} step={0.01} onChange={setA} />
      <Slider label={t('anim.p.width')} value={w} min={10} max={140} onChange={setW} />
      <Slider label={t('anim.p.height')} value={h} min={20} max={230} onChange={setH} />
    </Card>
  )
}

function LiquidSelect({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const t = useT()
  return <Select label={t('anim.p.liquid')} value={value} onChange={onChange} options={[
    { value: 'water', label: t('anim.c.water') }, { value: 'cuso4', label: t('anim.c.cuso4') }, { value: 'pink', label: t('anim.c.pink') },
  ]} />
}

function BubblesCard() {
  const t = useT()
  const [w, setW] = useState(120)
  const [h, setH] = useState(150)
  const [fill, setFill] = useState(0.7)
  const [intensity, setI] = useState(0.8)
  const [kind, setKind] = useState<'boil' | 'gas'>('boil')
  const [seed, setSeed] = useState(1)
  const [liquid, setLiquid] = useState('water')
  const W = 260, H = 240, bench = H - 14
  return (
    <Card title={t('anim.bubbles')} desc={t('anim.bubbles.desc')} preview={
      <Bench w={W} h={H}>
        <g transform={`translate(${(W - w) / 2} ${bench - h})`}>
          <Glass id="dev-bub" kind="beaker" w={w} h={h} fill={fill} liquid={LIQUIDS[liquid]}
            inside={top => <Bubbles width={w} height={h - WALL} intensity={intensity} kind={kind} seed={seed} surfaceY={top} />} />
        </g>
      </Bench>
    }>
      <Select label={t('anim.p.kind')} value={kind} onChange={setKind} options={[
        { value: 'boil', label: t('anim.o.boil') }, { value: 'gas', label: t('anim.o.gasEvolution') },
      ]} />
      <Slider label={t('anim.p.intensity')} value={intensity} min={0} max={1} step={0.01} onChange={setI} />
      <Slider label={t('anim.p.fill')} value={fill} min={0} max={1} step={0.01} onChange={setFill} />
      <Slider label={t('anim.p.width')} value={w} min={30} max={220} onChange={setW} />
      <Slider label={t('anim.p.height')} value={h} min={60} max={200} onChange={setH} />
      <Slider label={t('anim.p.seed')} value={seed} min={1} max={50} onChange={setSeed} />
      <LiquidSelect value={liquid} onChange={setLiquid} />
    </Card>
  )
}

function SteamCard() {
  const t = useT()
  const [w, setW] = useState(100)
  const [sh, setSh] = useState(150)
  const [intensity, setI] = useState(0.8)
  const W = 260, H = 340, bench = H - 14, bh = 110
  return (
    <Card title={t('anim.steam')} desc={t('anim.steam.desc')} preview={
      <Bench w={W} h={H}>
        <g transform={`translate(${(W - w) / 2} ${bench - bh})`}>
          <Glass id="dev-steam" kind="beaker" w={w} h={bh} fill={0.6} liquid={LIQUIDS.water}
            inside={top => <Bubbles width={w} height={bh - WALL} intensity={intensity * 0.7} surfaceY={top} seed={3} />}
            above={<g transform={`translate(${WALL} 0)`}><Steam width={w - 2 * WALL} height={sh} intensity={intensity} /></g>} />
        </g>
      </Bench>
    }>
      <Slider label={t('anim.p.intensity')} value={intensity} min={0} max={1} step={0.01} onChange={setI} />
      <Slider label={t('anim.p.width')} value={w} min={20} max={200} onChange={setW} />
      <Slider label={t('anim.p.height')} value={sh} min={30} max={200} onChange={setSh} />
    </Card>
  )
}

function CondensationCard() {
  const t = useT()
  const [w, setW] = useState(110)
  const [h, setH] = useState(160)
  const [amount, setAmount] = useState(0.6)
  const [fill, setFill] = useState(0.3)
  const [seed, setSeed] = useState(1)
  const W = 260, H = 240, bench = H - 14
  return (
    <Card title={t('anim.condensation')} desc={t('anim.condensation.desc')} preview={
      <Bench w={W} h={H}>
        <g transform={`translate(${(W - w) / 2} ${bench - h})`}>
          <Glass id="dev-cond" kind="beaker" w={w} h={h} fill={fill} liquid={LIQUIDS.water}
            inside={top => <Condensation width={w} height={h - WALL} amount={amount} seed={seed} surfaceY={top} />} />
        </g>
      </Bench>
    }>
      <Slider label={t('anim.p.amount')} value={amount} min={0} max={1} step={0.01} onChange={setAmount} />
      <Slider label={t('anim.p.fill')} value={fill} min={0} max={1} step={0.01} onChange={setFill} />
      <Slider label={t('anim.p.width')} value={w} min={30} max={220} onChange={setW} />
      <Slider label={t('anim.p.height')} value={h} min={60} max={210} onChange={setH} />
      <Slider label={t('anim.p.seed')} value={seed} min={1} max={50} onChange={setSeed} />
    </Card>
  )
}

function PrecipitateCard() {
  const t = useT()
  const [w, setW] = useState(44)
  const [h, setH] = useState(200)
  const [fill, setFill] = useState(0.55)
  const [amount, setAmount] = useState(0.4)
  const [cloud, setCloud] = useState(0.6)
  const [color, setColor] = useState('cuoh2')
  const [seed, setSeed] = useState(1)
  const W = 260, H = 240, bench = H - 14
  return (
    <Card title={t('anim.precipitate')} desc={t('anim.precipitate.desc')} preview={
      <Bench w={W} h={H}>
        <g transform={`translate(${(W - w) / 2} ${bench - h - 4})`}>
          <Glass id="dev-pre" kind="tube" w={w} h={h} fill={fill} liquid={color === 'cuo' ? 'rgba(190,210,225,0.4)' : 'rgba(150,195,235,0.45)'}
            inside={top => <Precipitate width={w} height={h - WALL} amount={amount} cloudiness={cloud} color={PRECIP[color]} seed={seed} surfaceY={top} />} />
        </g>
      </Bench>
    }>
      <Slider label={t('anim.p.amount')} value={amount} min={0} max={1} step={0.01} onChange={setAmount} />
      <Slider label={t('anim.p.cloudiness')} value={cloud} min={0} max={1} step={0.01} onChange={setCloud} />
      <Select label={t('anim.p.color')} value={color} onChange={setColor} options={[
        { value: 'cuoh2', label: t('anim.c.cuoh2') }, { value: 'cuo', label: t('anim.c.cuo') },
      ]} />
      <Slider label={t('anim.p.fill')} value={fill} min={0.05} max={1} step={0.01} onChange={setFill} />
      <Slider label={t('anim.p.width')} value={w} min={20} max={160} onChange={setW} />
      <Slider label={t('anim.p.height')} value={h} min={60} max={215} onChange={setH} />
      <Slider label={t('anim.p.seed')} value={seed} min={1} max={50} onChange={setSeed} />
    </Card>
  )
}

function LiquidSurfaceCard() {
  const t = useT()
  const [w, setW] = useState(130)
  const [y, setY] = useState(60)
  const [slosh, setSlosh] = useState(0)
  const [liquid, setLiquid] = useState('cuso4')
  const stopRef = useRef<null | (() => void)>(null)
  useEffect(() => () => stopRef.current?.(), [])
  // What the engine does after a drag: a damped oscillation of the slosh value.
  function jolt() {
    stopRef.current?.()
    let e = 0
    stopRef.current = subscribeFrame((_, dt) => {
      e += dt
      const v = 0.9 * Math.exp(-2.2 * e) * Math.cos(2 * Math.PI * 1.4 * e)
      setSlosh(Math.round(v * 100) / 100)
      if (e > 2.6) { setSlosh(0); stopRef.current?.(); stopRef.current = null }
    })
  }
  const H = 240, W = 260, bench = H - 14, bh = 150
  const fill = Math.max(0, Math.min(1, 1 - (y - 8) / (bh - WALL - 14))) // inverse of Glass' level formula
  return (
    <Card title={t('anim.liquidSurface')} desc={t('anim.liquidSurface.desc')} preview={
      <Bench w={W} h={H}>
        <g transform={`translate(${(W - w) / 2} ${bench - bh})`}>
          <Glass id="dev-surf" kind="beaker" w={w} h={bh} fill={fill} liquid={LIQUIDS[liquid]} slosh={slosh} />
        </g>
      </Bench>
    }>
      <Slider label={t('anim.p.slosh')} value={slosh} min={-1} max={1} step={0.01} onChange={setSlosh} />
      <div><Btn onClick={jolt}>{t('anim.b.jolt')}</Btn></div>
      <Slider label={t('anim.p.y')} value={y} min={10} max={130} onChange={setY} />
      <Slider label={t('anim.p.width')} value={w} min={30} max={220} onChange={setW} />
      <LiquidSelect value={liquid} onChange={setLiquid} />
    </Card>
  )
}

function DripCard() {
  const t = useT()
  const [x, setX] = useState(130)
  const [y, setY] = useState(100)
  const [length, setLength] = useState(104)
  const [liquid, setLiquid] = useState('pink')
  const [trigger, setTrigger] = useState(0)
  const [auto, setAuto] = useState(false)
  const [pour, setPour] = useState(false)
  useEffect(() => {
    if (!auto) return
    const id = window.setInterval(() => { setTrigger(v => v + 1); sound.play('drip', { volume: 0.6 }) }, 800)
    return () => window.clearInterval(id)
  }, [auto])
  const W = 260, H = 260, bench = H - 14, bw = 130, bh = 80
  return (
    <Card title={t('anim.drip')} desc={t('anim.drip.desc')} preview={
      <Bench w={W} h={H}>
        <g transform={`translate(${(W - bw) / 2} ${bench - bh})`}>
          <Glass id="dev-drip" kind="beaker" w={bw} h={bh} fill={0.5} liquid={LIQUIDS.water} />
        </g>
        {/* dropper: glass tube tapering to the tip at (x, y) + rubber bulb */}
        <path d={`M${x - 4} ${y - 60} L${x + 4} ${y - 60} L${x + 4} ${y - 14} L${x + 1} ${y} L${x - 1} ${y} L${x - 4} ${y - 14} Z`} fill="rgba(235,242,248,0.6)" stroke="rgba(80,100,120,0.55)" strokeWidth={0.9} />
        <path d={`M${x - 2.6} ${y - 30} L${x + 2.6} ${y - 30} L${x + 2.6} ${y - 14} L${x + 0.6} ${y - 1} L${x - 0.6} ${y - 1} L${x - 2.6} ${y - 14} Z`} fill={LIQUIDS[liquid]} />
        <path d={`M${x - 6} ${y - 60} Q${x - 9} ${y - 84} ${x} ${y - 88} Q${x + 9} ${y - 84} ${x + 6} ${y - 60} Z`} fill="#b8483b" />
        <Drip x={x} y={y} length={length} color={LIQUIDS[liquid]} trigger={trigger} />
        <Stream x={170} y={60} length={146} color={LIQUIDS[liquid]} active={pour} />
      </Bench>
    }>
      <div className="flex flex-wrap gap-2">
        <Btn onClick={() => { setTrigger(v => v + 1); sound.play('drip') }}>{t('anim.b.release')}</Btn>
        <Btn active={auto} onClick={() => setAuto(a => !a)}>{t('anim.b.auto')}</Btn>
        <Btn active={pour} onClick={() => { setPour(p => !p); if (!pour) sound.play('pour') }}>{t('anim.b.pour')}</Btn>
      </div>
      <Slider label={t('anim.p.x')} value={x} min={20} max={240} onChange={setX} />
      <Slider label={t('anim.p.y')} value={y} min={92} max={140} onChange={setY} />
      <Slider label={t('anim.p.length')} value={length} min={10} max={140} onChange={setLength} />
      <LiquidSelect value={liquid} onChange={setLiquid} />
    </Card>
  )
}

function PopFlashCard() {
  const t = useT()
  const [size, setSize] = useState(70)
  const [trigger, setTrigger] = useState(0)
  const [tint, setTint] = useState<'warm' | 'paleBlue'>('warm')
  const W = 260, H = 260, bench = H - 14, tw = 34, th = 150
  const tx = (W - tw) / 2, ty = bench - th - 30
  return (
    <Card title={t('anim.popFlash')} desc={t('anim.popFlash.desc')} preview={
      <Bench w={W} h={H}>
        <g transform={`translate(${tx} ${ty}) rotate(180 ${tw / 2} ${th / 2})`}>
          <Glass id="dev-pop" kind="tube" w={tw} h={th} fill={0} liquid="" />
        </g>
        {/* inverted tube collected H₂ — the mouth (bottom) meets the burning splint */}
        <g transform={`translate(${W / 2 - size / 2} ${ty + th - size / 2 + 4})`}>
          <PopFlash size={size} trigger={trigger} color={tint === 'paleBlue' ? '#9fd0ff' : undefined} />
        </g>
      </Bench>
    }>
      <div><Btn onClick={() => { setTrigger(v => v + 1); sound.play('pop') }}>{t('anim.b.fire')}</Btn></div>
      <Slider label={t('anim.p.size')} value={size} min={16} max={180} onChange={setSize} />
      <Select label={t('anim.p.tint')} value={tint} onChange={setTint} options={[
        { value: 'warm', label: t('anim.o.warm') }, { value: 'paleBlue', label: t('anim.o.paleBlue') },
      ]} />
    </Card>
  )
}

function SparksCard() {
  const t = useT()
  const [size, setSize] = useState(40)
  const [trigger, setTrigger] = useState(0)
  const W = 260, H = 200, tipX = 140, tipY = 90
  return (
    <Card title={t('anim.sparks')} desc={t('anim.sparks.desc')} preview={
      <Bench w={W} h={H}>
        {/* piezo igniter: body + long nozzle ending at (tipX, tipY) */}
        <rect x={20} y={tipY - 9} width={60} height={18} rx={6} fill="#2f3b47" />
        <rect x={80} y={tipY - 4} width={tipX - 80} height={8} rx={2} fill="#aeb6bd" />
        <rect x={tipX - 4} y={tipY - 4.5} width={4} height={9} fill="#7c868f" />
        <g transform={`translate(${tipX - size * 0.32} ${tipY - size / 2})`}>
          <Sparks size={size} trigger={trigger} />
        </g>
      </Bench>
    }>
      <div><Btn onClick={() => { setTrigger(v => v + 1); sound.play('click', { pitch: 1.8 }) }}>{t('anim.b.fire')}</Btn></div>
      <Slider label={t('anim.p.size')} value={size} min={10} max={140} onChange={setSize} />
    </Card>
  )
}

// ───────────────────────── stress test ─────────────────────────
function FpsMeter() {
  const [fps, setFps] = useState(0)
  useEffect(() => {
    let frames = 0
    let acc = 0
    return subscribeFrame((_, dt) => {
      frames++
      acc += dt
      if (acc >= 0.5) { setFps(Math.round(frames / acc)); frames = 0; acc = 0 }
    })
  }, [])
  const color = fps >= 55 ? 'text-ok' : fps >= 40 ? 'text-warn' : 'text-danger'
  return <span className={`tabular-nums font-semibold ${color}`}>{fps}</span>
}

function StressTest() {
  const t = useT()
  const [on, setOn] = useState(false)
  const [count, setCount] = useState(20)
  const cols = 10, cw = 150, ch = 270
  const rows = Math.ceil(count / cols)
  return (
    <section className="flex flex-col gap-3 rounded-[14px] border border-line bg-surface p-4 shadow-sm">
      <header className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-semibold">{t('anim.stress')}</h2>
          <p className="text-xs text-ink-soft">{t('anim.stress.desc')}</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-ink-soft">{t('anim.fps')}: <FpsMeter /></span>
          <Btn active={on} onClick={() => setOn(v => !v)}>{t('anim.stress.on')}</Btn>
        </div>
      </header>
      <div className="max-w-md"><Slider label={t('anim.stress.count')} value={count} min={1} max={40} onChange={setCount} /></div>
      {on && (
        <svg viewBox={`0 0 ${cols * cw} ${rows * ch}`} className="block h-auto w-full rounded-lg border border-line" style={{ background: BENCH }}>
          {Array.from({ length: count }, (_, i) => {
            const x = (i % cols) * cw, y = Math.floor(i / cols) * ch
            const bench = ch - 10, bw = 90, bh = 100, burnerTop = bench - 70
            return (
              <g key={i} transform={`translate(${x} ${y})`}>
                <line x1={0} x2={cw} y1={bench} y2={bench} stroke="#d6cfc2" />
                <rect x={cw / 2 - 7} y={burnerTop} width={14} height={70} fill="#a9b1b8" />
                <g transform={`translate(${cw / 2 - 25} ${burnerTop - 60})`}>
                  <Flame width={50} height={60} intensity={0.9} airHole={i % 2 ? 1 : 0.1} />
                </g>
                <g transform={`translate(${(cw - bw) / 2} ${burnerTop - 58 - bh})`}>
                  <Glass id={`dev-st${i}`} kind="beaker" w={bw} h={bh} fill={0.6} liquid={LIQUIDS[i % 3 === 0 ? 'cuso4' : 'water']}
                    inside={top => (
                      <>
                        <Bubbles width={bw} height={bh - WALL} intensity={0.9} seed={i + 1} surfaceY={top} />
                        <Condensation width={bw} height={bh} amount={0.5} seed={i + 1} surfaceY={top} />
                      </>
                    )}
                    above={<g transform={`translate(${WALL} 0)`}><Steam width={bw - 2 * WALL} height={80} intensity={0.8} /></g>} />
                </g>
              </g>
            )
          })}
        </svg>
      )}
    </section>
  )
}

// ───────────────────────── sound panel ─────────────────────────
function SoundPanel() {
  const t = useT()
  const { enabled, volume, setEnabled, setVolume } = useSound()
  const [hiss, setHiss] = useState(0)
  const [boil, setBoil] = useState(0)
  useEffect(() => { sound.loop('gasHiss', hiss) }, [hiss])
  useEffect(() => { sound.loop('boil', boil) }, [boil])
  useEffect(() => () => { sound.loop('gasHiss', 0); sound.loop('boil', 0) }, [])
  return (
    <section className="flex flex-col gap-3 rounded-[14px] border border-line bg-surface p-4 shadow-sm">
      <header>
        <h2 className="text-base font-semibold">{t('anim.sound')}</h2>
        <p className="text-xs text-ink-soft">{t('anim.sound.desc')}</p>
      </header>
      <div className="flex flex-wrap items-center gap-4">
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={enabled} onChange={e => setEnabled(e.target.checked)} className="accent-brand" />
          {t('anim.sound.enabled')}
        </label>
        <div className="w-64 max-w-full"><Slider label={t('anim.sound.volume')} value={volume} min={0} max={1} step={0.01} onChange={setVolume} /></div>
      </div>
      <div className="flex flex-wrap gap-2">
        {ONE_SHOTS.map(n => <Btn key={n} onClick={() => sound.play(n)}>{t(`anim.s.${n}`)}</Btn>)}
      </div>
      <div className="grid max-w-xl gap-1.5">
        <span className="text-xs font-semibold text-ink-soft">{t('anim.sound.loops')}</span>
        <Slider label={t('anim.s.gasHiss')} value={hiss} min={0} max={1} step={0.01} onChange={setHiss} />
        <Slider label={t('anim.s.boil')} value={boil} min={0} max={1} step={0.01} onChange={setBoil} />
      </div>
    </section>
  )
}

// ───────────────────────── UI motion panel ─────────────────────────
function MotionPanel() {
  const t = useT()
  const [panel, setPanel] = useState(true)
  const [listKey, setListKey] = useState(0)
  const [toast, setToast] = useState(false)
  const [pulse, setPulse] = useState(0)
  const [shakeKey, setShakeKey] = useState(0)
  useEffect(() => {
    if (!toast) return
    const id = window.setTimeout(() => setToast(false), 2500)
    return () => window.clearTimeout(id)
  }, [toast])
  const box = 'rounded-xl border border-line bg-canvas p-3'
  return (
    <section className="flex flex-col gap-3 rounded-[14px] border border-line bg-surface p-4 shadow-sm">
      <header>
        <h2 className="text-base font-semibold">{t('anim.ui')}</h2>
        <p className="text-xs text-ink-soft">{t('anim.ui.desc')}</p>
      </header>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        <div className={box}>
          <div className="mb-2 flex items-center justify-between gap-2"><b className="text-xs">{t('anim.ui.panelSlide')}</b><Btn onClick={() => setPanel(v => !v)}>{t('anim.ui.toggle')}</Btn></div>
          <div className="relative h-24 overflow-hidden rounded-lg bg-surface">
            <AnimatePresence>
              {panel && (
                <motion.aside {...panelSlide} className="absolute inset-y-2 right-2 w-2/3 rounded-lg border border-line bg-brand-soft p-2 text-xs">
                  {t('anim.ui.panelText')}
                </motion.aside>
              )}
            </AnimatePresence>
          </div>
        </div>
        <div className={box}>
          <div className="mb-2 flex items-center justify-between gap-2"><b className="text-xs">{t('anim.ui.listStagger')}</b><Btn onClick={() => setListKey(k => k + 1)}>{t('anim.ui.replay')}</Btn></div>
          <motion.ul key={listKey} {...listStagger.container} className="flex flex-col gap-1">
            {[1, 2, 3, 4].map(n => (
              <motion.li key={n} {...listStagger.item} className="rounded-md border border-line bg-surface px-2 py-1 text-xs">{t('anim.ui.item', { n })}</motion.li>
            ))}
          </motion.ul>
        </div>
        <div className={box}>
          <b className="mb-2 block text-xs">{t('anim.ui.cardHover')}</b>
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3].map(n => (
              <motion.div key={n} {...cardHover} tabIndex={0}
                className="cursor-pointer rounded-lg border border-line bg-surface p-3 text-center text-xs shadow-sm transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-brand">
                {t('anim.ui.card', { n })}
              </motion.div>
            ))}
          </div>
        </div>
        <div className={box}>
          <div className="mb-2 flex items-center justify-between gap-2"><b className="text-xs">{t('anim.ui.toastIn')}</b><Btn onClick={() => { setToast(true); sound.play('success') }}>{t('anim.ui.show')}</Btn></div>
          <div className="relative h-20 overflow-hidden rounded-lg bg-surface">
            <AnimatePresence>
              {toast && (
                <motion.div {...toastIn} className="absolute left-1/2 top-2 w-[90%] rounded-lg border border-ok/40 bg-white px-3 py-2 text-xs shadow-md" style={{ x: '-50%' }}>
                  ✓ {t('anim.ui.toastText')}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        <div className={box}>
          <div className="mb-2 flex items-center justify-between gap-2"><b className="text-xs">{t('anim.ui.successPulse')}</b><Btn onClick={() => { setPulse(p => p + 1); sound.play('success') }}>{t('anim.ui.replay')}</Btn></div>
          <div className="flex h-16 items-center justify-center">
            <motion.div key={pulse} {...(pulse > 0 ? successPulse : {})} className="rounded-full bg-ok px-4 py-2 text-xs font-semibold text-white">{t('anim.ui.done')}</motion.div>
          </div>
        </div>
        <div className={box}>
          <div className="mb-2 flex items-center justify-between gap-2"><b className="text-xs">{t('anim.ui.shake')}</b><Btn onClick={() => { setShakeKey(k => k + 1); sound.play('warning') }}>{t('anim.ui.replay')}</Btn></div>
          <div className="flex h-16 items-center justify-center">
            <motion.div key={shakeKey} {...(shakeKey > 0 ? shake : {})} className="rounded-lg border border-warn/50 bg-warn/10 px-4 py-2 text-xs font-semibold text-warn">⚠ {t('anim.ui.warn')}</motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ───────────────────────── page ─────────────────────────
type RM = 'system' | 'on' | 'off'

export default function AnimPlayground() {
  const t = useT()
  const { lang, setLang } = useLang()
  const [rm, setRm] = useState<RM>('system')
  const reduced = usePrefersReducedMotion()
  useEffect(() => {
    setReducedMotionOverride(rm === 'system' ? null : rm === 'on')
  }, [rm])
  useEffect(() => () => setReducedMotionOverride(null), [])
  const langs: Lang[] = ['uz', 'ru', 'en']
  return (
    <MotionConfig reducedMotion={rm === 'on' ? 'always' : rm === 'off' ? 'never' : 'user'}>
      <motion.div {...pageTransition} className="mx-auto flex max-w-7xl flex-col gap-5 p-4 sm:p-6">
        <header className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <a href="#/" className="text-xs text-brand hover:underline">← {t('nav.home')}</a>
            <h1 className="text-xl font-bold">{t('anim.title')}</h1>
            <p className="text-sm text-ink-soft">{t('anim.subtitle')}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="flex items-center gap-1">
              <span className="text-ink-soft">{t('anim.lang')}:</span>
              {langs.map(l => <Btn key={l} active={lang === l} onClick={() => setLang(l)}>{l.toUpperCase()}</Btn>)}
            </span>
            <span className="flex items-center gap-1">
              <span className="text-ink-soft">{t('anim.reduced')}:</span>
              {(['system', 'on', 'off'] as RM[]).map(m => <Btn key={m} active={rm === m} onClick={() => setRm(m)}>{t(`anim.reduced.${m}`)}</Btn>)}
            </span>
            {reduced && <span className="rounded-md bg-warn/10 px-2 py-1 text-warn">{t('anim.reduced.active')}</span>}
            <span className="text-ink-soft">{t('anim.fps')}: <FpsMeter /></span>
          </div>
        </header>

        <h2 className="text-base font-semibold">{t('anim.effects')}</h2>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <FlameCard />
          <BubblesCard />
          <PrecipitateCard />
          <CondensationCard />
          <SteamCard />
          <DripCard />
          <PopFlashCard />
          <SparksCard />
          <LiquidSurfaceCard />
        </div>
        <StressTest />
        <SoundPanel />
        <MotionPanel />
      </motion.div>
    </MotionConfig>
  )
}
