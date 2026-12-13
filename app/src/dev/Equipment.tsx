/**
 * #/dev/equipment — playground for the tools agent: every EquipmentKind on a light bench,
 * live controls, anchors overlay and an assembled scene that checks attachment anchors.
 */
import { useState, type ReactNode } from 'react'
import { useSearchParams } from 'react-router-dom'
import type { AnchorName, EquipmentKind, EquipmentViewProps, Lang, Point, VesselVisual } from '../contracts/types'
import { equipment, MAGNIFIER_LENS } from '../lab/equipment/registry'
import { useLang, useT, useTr } from '../i18n'

type LiquidKey = 'water' | 'cuso4' | 'phenol' | 'precip'

const LIQUIDS: Record<LiquidKey, Omit<VesselVisual, 'fill'>> = {
  water: { liquidColor: 'rgba(190,220,240,0.38)' },
  cuso4: { liquidColor: 'rgba(40,110,200,.55)', label: 'CuSO₄  0.1 mol dm⁻³' },
  phenol: { liquidColor: 'rgba(225,50,140,0.55)' },
  precip: { liquidColor: 'rgba(110,170,220,0.6)', precipitate: { color: '#7fb8e6', amount: 0.45 }, cloudiness: 0.6 },
}

interface Controls {
  fill: number; liquid: LiquidKey; on: boolean; intensity: number; airHole: number; reading: number
  open: boolean; hot: number; boil: number; worn: boolean; hover: boolean; anchors: boolean; scale: number
}

function viewProps(kind: EquipmentKind, c: Controls, id: string, caption: string): EquipmentViewProps {
  const def = equipment[kind]
  const liquid = LIQUIDS[c.liquid]
  const visual: VesselVisual | undefined = def.isVessel || kind === 'dropper'
    ? { fill: c.fill, ...liquid, boiling: c.boil, steam: c.boil * 0.8, condensation: c.boil * 0.5 }
    : undefined
  return {
    id, visual, on: c.on, intensity: c.intensity, airHole: c.airHole, reading: c.reading, open: c.open,
    hot: c.hot, worn: c.worn, hover: c.hover,
    label: kind === 'magnifier' ? caption : kind === 'reagentBottle' ? 'CuSO₄ 0.1 mol dm⁻³' : undefined,
  }
}

function Anchors({ kind }: { kind: EquipmentKind }) {
  const def = equipment[kind]
  const acc = new Set((def.accepts ?? []).map(a => a.anchor))
  return (
    <g pointerEvents="none">
      {(Object.entries(def.anchors) as [AnchorName, Point][]).map(([name, p]) => (
        <g key={name}>
          {acc.has(name) && <circle cx={p.x} cy={p.y} r={6} fill="none" stroke="#1d6fe0" strokeWidth={1.6} />}
          <circle cx={p.x} cy={p.y} r={2.6} fill="#e0261d" stroke="#fff" strokeWidth={0.7} />
          <text x={p.x + 7} y={p.y - 4} fontSize={9} fill="#b0201a" fontFamily="system-ui">{name}</text>
        </g>
      ))}
    </g>
  )
}

function Card({ kind, c, caption }: { kind: EquipmentKind; c: Controls; caption: string }) {
  const tr = useTr()
  const def = equipment[kind]
  const { w, h } = def.size
  const pad = 14
  const View = def.View
  return (
    <figure className="m-0 flex flex-col items-center rounded-xl border border-line bg-surface p-2 shadow-sm">
      <svg viewBox={`${-pad} ${-pad} ${w + pad * 2} ${h + pad * 2}`} width={(w + pad * 2) * c.scale} height={(h + pad * 2) * c.scale}
        style={{ overflow: 'visible' }}>
        <rect x={-pad} y={-pad} width={w + pad * 2} height={h + pad * 2} fill="#fbfbfa" />
        <line x1={-pad} x2={w + pad} y1={h} y2={h} stroke="#d9dde0" strokeWidth={1} />
        <View {...viewProps(kind, c, `card-${kind}`, caption)} />
        {c.anchors && <Anchors kind={kind} />}
        {c.anchors && <rect x={0} y={0} width={w} height={h} fill="none" stroke="#9aa7b0" strokeDasharray="3 3" strokeWidth={0.6} />}
      </svg>
      <figcaption className="mt-1 text-center text-xs text-ink-soft">
        <div className="font-semibold text-ink">{tr(def.name)}</div>
        <div>{kind} · {w}×{h} · z{def.z}{def.isVessel ? ` · ${def.capacityMl} mL` : ''}</div>
      </figcaption>
    </figure>
  )
}

// ───────────── assembled scene (verifies anchors line up) ─────────────
interface Placed { key: string; kind: EquipmentKind; x: number; y: number; props?: Partial<EquipmentViewProps> }
const BENCH = 760

function onBench(kind: EquipmentKind, x: number): { x: number; y: number } {
  const def = equipment[kind]
  return { x, y: BENCH - (def.anchors.base?.y ?? def.size.h) }
}
function attach(child: EquipmentKind, parent: Placed, anchor: AnchorName, childAnchor: AnchorName, dx = 0, dy = 0) {
  const pa = equipment[parent.kind].anchors[anchor]!
  const ca = equipment[child].anchors[childAnchor]!
  return { x: parent.x + pa.x - ca.x + dx, y: parent.y + pa.y - ca.y + dy }
}

function Scene({ c, caption }: { c: Controls; caption: string }) {
  const liquid = LIQUIDS[c.liquid]
  const vis = (fill: number, extra?: Partial<VesselVisual>): VesselVisual => ({ fill, ...liquid, ...extra })
  const stand: Placed = { key: 'stand', kind: 'retortStand', ...onBench('retortStand', 30) }
  const tube: Placed = { key: 'tube', kind: 'testTube', ...attach('testTube', stand, 'clamp', 'grip'), props: { visual: vis(c.fill * 0.5, { boiling: c.boil, steam: c.boil }) } }
  const burner1: Placed = { key: 'b1', kind: 'bunsenBurner', x: tube.x + 22 - 70, y: BENCH - 159, props: { on: c.on, intensity: c.intensity, airHole: c.airHole } }
  const rack: Placed = { key: 'rack', kind: 'testTubeRack', ...onBench('testTubeRack', 400) }
  const rackTubes: Placed[] = [
    { key: 'rt1', kind: 'testTube', ...attach('testTube', rack, 'slot1', 'base'), props: { visual: { fill: 0.4, liquidColor: 'rgba(40,110,200,.55)', label: 'CuSO₄  0.1 mol dm⁻³' } } },
    { key: 'rt2', kind: 'testTube', ...attach('testTube', rack, 'slot2', 'base'), props: { visual: { fill: 0.35, liquidColor: 'rgba(110,170,220,0.6)', precipitate: { color: '#7fb8e6', amount: 0.5 }, cloudiness: 0.4 } } },
    { key: 'rt3', kind: 'testTube', ...attach('testTube', rack, 'slot3', 'base'), props: { visual: { fill: 0.3, liquidColor: 'rgba(225,50,140,0.55)' } } },
    { key: 'rt5', kind: 'testTube', ...attach('testTube', rack, 'slot5', 'base'), props: { visual: { fill: 0, liquidColor: '' } } },
  ]
  const tripod: Placed = { key: 'tripod', kind: 'tripod', ...onBench('tripod', 720), props: { hot: c.hot } }
  const beaker: Placed = { key: 'beaker', kind: 'beaker', ...attach('beaker', tripod, 'top', 'base'), props: { visual: vis(c.fill, { boiling: c.boil, steam: c.boil, condensation: c.boil * 0.6 }) } }
  const burner2: Placed = { key: 'b2', kind: 'bunsenBurner', x: tripod.x + 90 - 70, y: BENCH - 159, props: { on: c.on, intensity: c.intensity, airHole: c.airHole } }
  const thermo: Placed = { key: 'th', kind: 'thermometer', ...attach('thermometer', beaker, 'mouth', 'tip', 18, 126), props: { reading: c.reading } }
  const flask: Placed = { key: 'flask', kind: 'erlenmeyer', ...onBench('erlenmeyer', 930), props: { visual: { fill: 0.55, liquidColor: 'rgba(225,50,140,0.5)' } } }
  const dropper: Placed = { key: 'drop', kind: 'dropper', ...attach('dropper', flask, 'mouth', 'tip', 0, -14), props: { visual: { fill: 0.5, liquidColor: 'rgba(225,50,140,0.5)' } } }
  const bottle1: Placed = { key: 'rb1', kind: 'reagentBottle', ...onBench('reagentBottle', 1095), props: { label: 'CuSO₄ 0.1 mol dm⁻³', visual: { fill: 0.7, liquidColor: 'rgba(40,110,200,.55)' } } }
  const bottle2: Placed = { key: 'rb2', kind: 'reagentBottle', ...onBench('reagentBottle', 1180), props: { label: 'NaOH 1 mol dm⁻³', visual: { fill: 0.6, liquidColor: 'rgba(235,240,245,0.4)' } } }
  const wash: Placed = { key: 'wash', kind: 'washBottle', ...onBench('washBottle', 1268), props: { visual: { fill: 0.65, liquidColor: 'rgba(190,220,240,0.38)' } } }
  const h2: Placed = { key: 'h2', kind: 'gasCylinderH2', ...onBench('gasCylinderH2', 1376), props: { open: c.open } }
  const o2: Placed = { key: 'o2', kind: 'gasCylinderO2', ...onBench('gasCylinderO2', 1486), props: { open: c.open } }
  const lamp: Placed = { key: 'lamp', kind: 'spiritLamp', ...onBench('spiritLamp', 300), props: { on: c.on } }

  const items = [stand, rack, tripod, h2, o2, burner1, burner2, lamp, tube, ...rackTubes, beaker, flask, bottle1, bottle2, wash, thermo, dropper]
  const low = items.filter(i => equipment[i.kind].z <= 20).sort((a, b) => equipment[a.kind].z - equipment[b.kind].z)
  const high = items.filter(i => equipment[i.kind].z > 20)
  const render = (p: Placed) => {
    const View = equipment[p.kind].View
    return (
      <g key={p.key} transform={`translate(${p.x} ${p.y})`}>
        <View id={`sc-${p.key}`} hover={c.hover && p.key === 'beaker'} {...p.props} />
        {c.anchors && <Anchors kind={p.kind} />}
      </g>
    )
  }
  const fronts = items.filter(i => equipment[i.kind].Front)
  // magnifier: emulate the engine — draw the clamped tube ×1.6 inside the lens
  const mag = { x: 250, y: 120 }
  const focus = { x: tube.x + 22, y: tube.y + 175 }
  const MagView = equipment.magnifier.View
  const TubeView = equipment.testTube.View
  return (
    <svg viewBox="0 0 1600 900" className="w-full rounded-xl border border-line" style={{ background: '#fff' }}>
      <defs>
        <linearGradient id="sc-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3f5f6" /><stop offset="1" stopColor="#e9edef" />
        </linearGradient>
        <linearGradient id="sc-bench" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#f6f7f7" /><stop offset="1" stopColor="#eceeef" />
        </linearGradient>
        <clipPath id="sc-lens"><circle cx={mag.x + MAGNIFIER_LENS.cx} cy={mag.y + MAGNIFIER_LENS.cy} r={MAGNIFIER_LENS.r} /></clipPath>
      </defs>
      <rect width={1600} height={BENCH} fill="url(#sc-wall)" />
      <rect y={BENCH} width={1600} height={140} fill="url(#sc-bench)" />
      <line x1={0} x2={1600} y1={BENCH} y2={BENCH} stroke="#d5dadd" strokeWidth={1.2} />
      {/* soft contact shadows (engine draws these in the real stage) */}
      {items.filter(i => !equipment[i.kind].anchors.base || Math.abs(i.y + equipment[i.kind].anchors.base!.y - BENCH) < 2).map(i => (
        <ellipse key={'sh' + i.key} cx={i.x + (equipment[i.kind].anchors.base?.x ?? 0)} cy={BENCH + 2} rx={equipment[i.kind].size.w * 0.45} ry={5} fill="#000" opacity={0.07} />
      ))}
      {low.map(render)}
      {fronts.map(p => {
        const Front = equipment[p.kind].Front!
        return <g key={'f' + p.key} transform={`translate(${p.x} ${p.y})`}><Front id={`scf-${p.key}`} /></g>
      })}
      {high.map(render)}
      <line x1={mag.x + MAGNIFIER_LENS.cx + 60} y1={mag.y + MAGNIFIER_LENS.cy + 60} x2={focus.x} y2={focus.y - 10} stroke="#1b242c" strokeOpacity={0.25} strokeWidth={1.2} strokeDasharray="4 4" />
      <g clipPath="url(#sc-lens)">
        <rect x={mag.x} y={mag.y} width={220} height={220} fill="#f6f8f9" />
        <g transform={`translate(${mag.x + MAGNIFIER_LENS.cx} ${mag.y + MAGNIFIER_LENS.cy}) scale(1.6) translate(${-focus.x} ${-focus.y})`}>
          <g transform={`translate(${tube.x} ${tube.y})`}><TubeView id="sc-magtube" {...tube.props} /></g>
        </g>
      </g>
      <g transform={`translate(${mag.x} ${mag.y})`}><MagView id="sc-mag" label={caption} /></g>
    </svg>
  )
}

function Range({ label, value, min, max, step, onChange }: { label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void }) {
  return (
    <label className="flex items-center gap-2 text-xs text-ink-soft">
      <span className="w-28">{label}</span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={e => onChange(Number(e.target.value))} className="w-28 accent-[var(--color-brand)]" />
      <span className="w-8 tabular-nums text-ink">{value}</span>
    </label>
  )
}
function Toggle({ label, value, onChange }: { label: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex items-center gap-2 text-xs text-ink-soft">
      <input type="checkbox" checked={value} onChange={e => onChange(e.target.checked)} className="accent-[var(--color-brand)]" />
      {label}
    </label>
  )
}
function Group({ children }: { children: ReactNode }) {
  return <div className="flex flex-col gap-1.5">{children}</div>
}

export default function EquipmentPlayground() {
  const t = useT()
  const { lang, setLang } = useLang()
  // review helpers: #/dev/equipment?only=testTube,beaker&s=3&scene=0&anchors=1
  const [params] = useSearchParams()
  const only = params.get('only')?.split(',').filter(k => k in equipment) as EquipmentKind[] | undefined
  const [c, setC] = useState<Controls>({
    fill: 0.6, liquid: 'cuso4', on: true, intensity: 0.8, airHole: 0.8, reading: 22, open: false,
    hot: 0, boil: 0, worn: false, hover: false, anchors: params.get('anchors') === '1', scale: Number(params.get('s')) || 1,
  })
  const set = <K extends keyof Controls>(k: K) => (v: Controls[K]) => setC(s => ({ ...s, [k]: v }))
  const caption = t('equipment.magnifier.caption')
  const kinds = only?.length ? only : (Object.keys(equipment) as EquipmentKind[])
  const showScene = params.get('scene') !== '0'
  return (
    <div className="min-h-full bg-canvas p-4 text-ink">
      <header className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h1 className="m-0 text-xl font-bold">{t('equipment.dev.title')}</h1>
        <div className="flex gap-1">
          {(['uz', 'ru', 'en'] as Lang[]).map(l => (
            <button key={l} onClick={() => setLang(l)}
              className={`rounded-md border px-2 py-0.5 text-xs ${l === lang ? 'border-brand bg-brand text-white' : 'border-line bg-surface'}`}>{l}</button>
          ))}
        </div>
      </header>
      <div className="mb-4 flex flex-wrap gap-6 rounded-xl border border-line bg-surface/95 p-3 shadow-sm backdrop-blur">
        <Group>
          <Range label={t('equipment.dev.fill')} value={c.fill} min={0} max={1} step={0.05} onChange={set('fill')} />
          <label className="flex items-center gap-2 text-xs text-ink-soft">
            <span className="w-28">{t('equipment.dev.liquid')}</span>
            <select value={c.liquid} onChange={e => set('liquid')(e.target.value as LiquidKey)} className="rounded border border-line bg-surface px-1 py-0.5 text-xs">
              <option value="water">{t('equipment.dev.liquid.water')}</option>
              <option value="cuso4">{t('equipment.dev.liquid.cuso4')}</option>
              <option value="phenol">{t('equipment.dev.liquid.phenol')}</option>
              <option value="precip">{t('equipment.dev.liquid.precip')}</option>
            </select>
          </label>
          <Range label={t('equipment.dev.boil')} value={c.boil} min={0} max={1} step={0.05} onChange={set('boil')} />
        </Group>
        <Group>
          <Toggle label={t('equipment.dev.on')} value={c.on} onChange={set('on')} />
          <Range label={t('equipment.dev.intensity')} value={c.intensity} min={0} max={1} step={0.05} onChange={set('intensity')} />
          <Range label={t('equipment.dev.airHole')} value={c.airHole} min={0} max={1} step={0.05} onChange={set('airHole')} />
        </Group>
        <Group>
          <Range label={t('equipment.dev.reading')} value={c.reading} min={-10} max={110} step={1} onChange={set('reading')} />
          <Range label={t('equipment.dev.hot')} value={c.hot} min={0} max={1} step={0.05} onChange={set('hot')} />
          <Range label={t('equipment.dev.scale')} value={c.scale} min={0.5} max={4} step={0.25} onChange={set('scale')} />
        </Group>
        <Group>
          <Toggle label={t('equipment.dev.open')} value={c.open} onChange={set('open')} />
          <Toggle label={t('equipment.dev.worn')} value={c.worn} onChange={set('worn')} />
          <Toggle label={t('equipment.dev.hover')} value={c.hover} onChange={set('hover')} />
          <Toggle label={t('equipment.dev.anchors')} value={c.anchors} onChange={set('anchors')} />
        </Group>
      </div>
      {showScene && <h2 className="mb-2 text-sm font-semibold text-ink-soft">{t('equipment.dev.scene')}</h2>}
      {showScene && <Scene c={c} caption={caption} />}
      <h2 className="mb-2 mt-6 text-sm font-semibold text-ink-soft">{t('equipment.dev.all')}</h2>
      <div className="flex flex-wrap items-end gap-3">
        {kinds.map(k => <Card key={k} kind={k} c={c} caption={caption} />)}
      </div>
    </div>
  )
}
