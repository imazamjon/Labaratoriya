// Device try page (added by coder): #/qurilmalar/:kind. Puts one device on a small stage and lets the user
// light a gas burner, set the flame level 0–100 % (slider, +/- buttons, mouse wheel over the device, + / − keys)
// and see the flame and the heating power change. Uses the same equipment Views as the lab; no lesson state.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Flame, Power, PowerOff, Minus, Plus, Shield } from 'lucide-react'
import type { EquipmentKind } from '../contracts/types'
import { useT, useTr } from '../i18n'
import { burnerPowerW, clampLevel, LEVEL_STEP } from '../lab/engine/burners'
import { equipment } from '../lab/equipment/registry'
import { TRY_FLAME_KINDS } from '../lab/equipment/catalog'
import {
  AppHeader, Button, ButtonLink, Card, CornerBrackets, PageOrnaments, SectionTitle, cn, focusRing,
} from '../ui'

const PAD_X = 48
const PAD_TOP = 24
const PAD_BOTTOM = 20

export default function EquipmentTry() {
  const t = useT()
  const tr = useTr()
  const { kind } = useParams()
  const def = kind && (kind as EquipmentKind) in equipment ? equipment[kind as EquipmentKind] : undefined

  const isGas = !!def && (def.kind === 'bunsenBurner' || def.kind === 'microBurner')
  const isBurner = !!def && TRY_FLAME_KINDS.includes(def.kind)
  const isBunsen = def?.kind === 'bunsenBurner'

  const [gas, setGas] = useState(false)
  const [lit, setLit] = useState(false)
  const [lvl, setLvl] = useState(0.6)
  const [air, setAir] = useState(0)
  const stageRef = useRef<HTMLDivElement>(null)

  // reset the sandbox when another device is opened
  useEffect(() => { setGas(false); setLit(false); setLvl(0.6); setAir(0) }, [kind])

  const adjust = (delta: number) => setLvl(l => clampLevel(l + delta / 100))

  // mouse wheel over the device changes the flame level (Shift = 1 % steps); ctrl+wheel keeps zooming the page
  useEffect(() => {
    const el = stageRef.current
    if (!el || !isGas) return
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return
      const target = e.target instanceof Element ? e.target.closest('[data-device]') : null
      if (!target) return
      e.preventDefault()
      const step = e.shiftKey ? 1 : LEVEL_STEP
      setLvl(l => clampLevel(l + (e.deltaY < 0 ? step : -step) / 100))
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [isGas])

  // keyboard: + / − change the level while the page is open
  useEffect(() => {
    if (!isGas) return
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const tg = e.target as HTMLElement | null
      if (tg && (tg.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName))) return
      if (e.key === '+' || e.key === '=') adjust(LEVEL_STEP)
      else if (e.key === '-' || e.key === '_') adjust(-LEVEL_STEP)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isGas])

  if (!def) {
    return (
      <Page>
        <p className="text-ink-soft">{t('device.try.none')}</p>
        <ButtonLink to="/" variant="secondary" className="mt-4">{t('device.try.back')}</ButtonLink>
      </Page>
    )
  }

  const { w, h } = def.size
  const percent = Math.round(lvl * 100)
  const power = isGas ? Math.round(burnerPowerW({ kind: def.kind, flags: { intensity: lvl, airHole: air } })) : 0
  const flameOn = lit && (isGas ? gas : true)
  const status = isGas
    ? (lit ? t('device.try.stateLit') : gas ? t('device.try.stateGas') : t('device.try.stateOff'))
    : null

  const light = () => { if (!isGas || gas) setLit(true) }
  const out = () => setLit(false)
  const gasToggle = () => { if (gas) { setGas(false); setLit(false) } else setGas(true) }

  return (
    <Page>
      <Link to="/" className={cn('inline-flex items-center gap-2 rounded-md text-sm font-semibold text-brand hover:underline', focusRing)}>
        <ArrowLeft aria-hidden="true" className="size-4" />
        {t('device.try.back')}
      </Link>

      <header className="mt-4">
        <h1 className="m-0 text-[28px] font-extrabold leading-tight tracking-[-0.02em] text-ink sm:text-[34px]">{tr(def.name)}</h1>
        <p className="mb-0 mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-soft">{t(`device.${def.kind}.purpose`)}</p>
      </header>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1.15fr_1fr]">
        {/* ── stage ── */}
        <Card as="section" padding="sm" className="relative overflow-hidden" aria-label={tr(def.name)}>
          <CornerBrackets corners={['tl', 'br']} size={14} inset={6} opacity={0.5} />
          <div ref={stageRef} className="relative mx-auto aspect-[4/5] w-full max-w-[420px] select-none sm:aspect-[5/4]">
            <svg
              viewBox={`${-PAD_X} ${-PAD_TOP} ${w + 2 * PAD_X} ${h + PAD_TOP + PAD_BOTTOM}`}
              className="h-full w-full"
              role="img"
              aria-label={tr(def.name)}
            >
              <rect x={-PAD_X} y={h - 4} width={w + 2 * PAD_X} height={PAD_BOTTOM + 4} fill="#e9eef3" />
              <line x1={-PAD_X} x2={w + PAD_X} y1={h - 4} y2={h - 4} stroke="#c9d3dc" strokeWidth={1.5} />
              <g data-device={def.kind}>
                <def.View
                  id={`try-${def.kind}`}
                  on={flameOn}
                  intensity={isGas ? lvl : undefined}
                  airHole={isBunsen ? air : undefined}
                  hover={false}
                />
              </g>
            </svg>
          </div>
          {isGas && (
            <p className="mb-0 mt-2 text-center text-xs text-ink-soft">{t('device.try.wheel')}</p>
          )}
        </Card>

        {/* ── controls + how to ── */}
        <div className="flex flex-col gap-5">
          {isBurner && (
            <Card as="section" className="flex flex-col gap-4" aria-labelledby="try-controls">
              <SectionTitle as="h2" id="try-controls">{tr(def.name)}</SectionTitle>
              {isGas && (
                <p className="m-0 text-sm font-semibold text-ink-soft" aria-live="polite">{status}</p>
              )}
              <div className="flex flex-wrap gap-2">
                {isGas && (
                  <Button variant={gas ? 'secondary' : 'primary'} onClick={gasToggle} icon={gas ? <PowerOff aria-hidden="true" /> : <Power aria-hidden="true" />}>
                    {gas ? t('device.try.gasClose') : t('device.try.gasOpen')}
                  </Button>
                )}
                <Button
                  variant="primary"
                  disabled={isGas ? !gas || lit : lit}
                  onClick={light}
                  icon={<Flame aria-hidden="true" />}
                >
                  {t('device.try.light')}
                </Button>
                {lit && (
                  <Button variant="secondary" onClick={out}>{t('device.try.out')}</Button>
                )}
              </div>

              {isGas && (
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-3">
                    <label htmlFor="try-level" className="text-[15px] font-bold tabular-nums text-ink">
                      {t('lab.flame.readout', { p: percent })}
                    </label>
                    <div className="flex items-center gap-1.5">
                      <Button size="sm" variant="secondary" aria-label={t('lab.act.flameLess')} onClick={() => adjust(-LEVEL_STEP)} icon={<Minus aria-hidden="true" />} />
                      <Button size="sm" variant="secondary" aria-label={t('lab.act.flameMore')} onClick={() => adjust(LEVEL_STEP)} icon={<Plus aria-hidden="true" />} />
                    </div>
                  </div>
                  <input
                    id="try-level"
                    type="range"
                    min={0}
                    max={100}
                    step={1}
                    value={percent}
                    aria-valuetext={`${percent}%`}
                    onChange={e => setLvl(clampLevel(Number(e.target.value) / 100))}
                    className={cn('h-6 w-full cursor-pointer accent-brand rounded', focusRing)}
                  />
                  <div className="flex justify-between text-[11px] font-medium text-ink-soft">
                    <span>0 %</span><span>100 %</span>
                  </div>
                  {isGas && (
                    <p className="m-0 text-sm text-ink-soft tabular-nums">{t('device.try.heat', { w: power })}</p>
                  )}
                </div>
              )}

              {isBunsen && (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold text-ink">{t('device.try.air', { p: Math.round(air * 100) })}</span>
                  <Button size="sm" variant="secondary" onClick={() => setAir(a => (a < 0.25 ? 0.5 : a < 0.75 ? 1 : 0))}>
                    0 / 50 / 100 %
                  </Button>
                </div>
              )}
            </Card>
          )}

          {!isBurner && (
            <p className="m-0 rounded-card border border-line bg-surface p-4 text-sm text-ink-soft">{t('device.try.none')}</p>
          )}

          <Card as="section" className="flex flex-col gap-3" aria-labelledby="try-how">
            <SectionTitle as="h2" id="try-how">{t('dash.devices.how')}</SectionTitle>
            <ol className="m-0 flex list-decimal flex-col gap-2 pl-5 text-[15px] leading-relaxed text-ink">
              {(['s1', 's2', 's3'] as const).map(k => <li key={k}>{t(`device.${def.kind}.${k}`)}</li>)}
            </ol>
            <div className="mt-1 flex gap-2 rounded-xl bg-danger-soft p-3 text-sm leading-relaxed text-ink">
              <Shield aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-danger" />
              <p className="m-0"><span className="font-bold">{t('dash.devices.safety')}: </span>{t(`device.${def.kind}.safety`)}</p>
            </div>
          </Card>

          <ButtonLink to="/" variant="ghost" iconRight={<ArrowRight aria-hidden="true" />} className="self-start">
            {t('device.try.back')}
          </ButtonLink>
        </div>
      </div>
    </Page>
  )
}

function Page({ children }: { children: ReactNode }) {
  return (
    <div className="relative isolate min-h-full overflow-x-clip bg-canvas">
      <PageOrnaments />
      <AppHeader />
      <main className="mx-auto max-w-5xl px-4 pb-16 pt-5 sm:px-6 sm:pt-8">{children}</main>
    </div>
  )
}
