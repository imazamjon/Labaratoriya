// Physics lab: animated stage + one control → measurement table → conclusion. Layout mirrors the chemistry lab
// (stage on the left, "Experiment | Theory" side panel on the right; stacked on phones).
import { useEffect, useMemo, useState } from 'react'
import { reportProgress } from '../account/sync'
import { Link, useParams } from 'react-router-dom'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, BookOpen, BookOpenCheck, CheckCircle2, FlaskConical, Lightbulb, Lock, Play, Plus, Sigma, Target, ToggleLeft, ToggleRight, Trash2 } from 'lucide-react'
import type { Lang, LocalizedText } from '../contracts/types'
import { LAB_PARTS, physicsGradeOf, physicsLabsOfGrade, physicsLabs, physicsProgressId, type PhysicsLab } from '../content/physics'
import { PartsShelf, useAssembly } from '../physics/Assembly'
import { subjects } from '../content/chemistry'
import { useLang, useT, useTr } from '../i18n'
import { PhysicsStage } from '../physics/sims'
import { FormulaList, HomeworkPanel, useHomeworkRecord } from '../components/Homework'
import {
  AppHeader, Badge, Button, ButtonLink, Card, CornerBrackets, EmptyState, GirihPattern, IslimiBorder, ProgressBar, SectionTitle,
  StepItem, StepList, TabPanel, Tabs, PROGRESS_KEY, cn, focusRing, readProgress, type StepStatus,
} from '../ui'

type Row = Record<string, number>
type Tab = 'lab' | 'theory' | 'homework'
/** Sims with a run button: the stage animates a motion and the table row is recorded with it. */
const RUN_SIMS = new Set<string>(['freefall', 'chute', 'incline', 'cart', 'collision', 'induction', 'induction-turns', 'projectile', 'incline-eff', 'pendulum-g', 'drops'])

const rowsKey = (id: string) => `zehnup-physics-${id}`
function loadRows(id: string): Row[] {
  try {
    const raw = localStorage.getItem(rowsKey(id))
    const v: unknown = raw ? JSON.parse(raw) : []
    return Array.isArray(v) ? (v.filter(r => r && typeof r === 'object') as Row[]) : []
  } catch { return [] }
}
function saveRows(id: string, rows: Row[]) {
  try { localStorage.setItem(rowsKey(id), JSON.stringify(rows)) } catch { /* storage unavailable */ }
}
/** Writes this lab into the shared progress map so the subject page shows "In progress / Completed". */
function saveProgress(lab: PhysicsLab, rows: number, done: boolean) {
  try {
    const map = readProgress()
    const total = lab.minRows + 1
    const entry = { done, stepIndex: done ? total : Math.min(rows, lab.minRows), total, updatedAt: Date.now() }
    map[physicsProgressId(lab.id)] = entry
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(map))
    reportProgress(physicsProgressId(lab.id), entry)
  } catch { /* storage unavailable */ }
}

/** Fixed digits, decimal comma for uz/ru. */
const fmt = (lang: Lang, v: number, digits: number) => {
  const s = v.toFixed(digits)
  return lang === 'en' ? s : s.replace('.', ',')
}

/** Renders **bold** segments. */
function Rich({ text }: { text: string }) {
  return <>{text.split('**').map((part, i) => (i % 2 ? <strong key={i} className="font-bold text-ink">{part}</strong> : part))}</>
}

export default function PhysicsLabPage() {
  const { labId } = useParams()
  const lab = physicsLabs.find(l => l.id === labId)
  const t = useT()
  if (!lab) {
    return (
      <div className="min-h-full bg-canvas">
        <AppHeader crumbs={[{ label: t('nav.home'), to: '/' }, { label: t('physics.back'), to: '/physics' }]} />
        <main className="mx-auto max-w-xl px-4 py-16">
          <EmptyState title={t('physics.notFound')} action={<ButtonLink to="/physics" icon={<ArrowLeft aria-hidden="true" />}>{t('physics.back')}</ButtonLink>} />
        </main>
      </div>
    )
  }
  return <Lab key={lab.id} lab={lab} />
}

function Lab({ lab }: { lab: PhysicsLab }) {
  const t = useT()
  const tr = useTr()
  const { lang } = useLang()
  const physics = subjects.find(s => s.id === 'physics')
  const [value, setValue] = useState(lab.param.initial)
  const [touched, setTouched] = useState(false)
  const [rows, setRows] = useState<Row[]>(() => loadRows(lab.id))
  const [done, setDone] = useState(() => readProgress()[physicsProgressId(lab.id)]?.done === true)
  const [dup, setDup] = useState(false)
  const [dipped, setDipped] = useState(false)
  const [dropKey, setDropKey] = useState(0)
  const [tab, setTab] = useState<Tab>('lab')
  const idBase = 'physics-tabs'
  const parts = LAB_PARTS[lab.sim]
  const asm = useAssembly(parts)
  const hasHw = !!lab.homework?.length
  const hw = useHomeworkRecord(physicsProgressId(lab.id))

  useEffect(() => { saveRows(lab.id, rows) }, [lab.id, rows])
  useEffect(() => {
    setDup(false)
    // a newly chosen body starts on the scale again
    if (lab.sim === 'density' || lab.sim === 'mixing') setDipped(false)
  }, [value, lab.sim])

  const enough = rows.length >= lab.minRows
  const unit = (u: LocalizedText) => tr(u)
  const pKey = lab.columns[0].key
  // next lab of the same grade (orders of different grades may repeat)
  const sameGrade = physicsLabsOfGrade(physicsGradeOf(lab))
  const next = sameGrade[sameGrade.indexOf(lab) + 1]
  const labels = lab.param.labels
  const valueText = (v: number) => (labels ? tr(labels[Math.round(v)]) : `${fmt(lang, v, lab.param.digits)} ${unit(lab.param.unit)}`)

  const measure = () => {
    const row = lab.measure(value)
    if (RUN_SIMS.has(lab.sim)) setDropKey(k => k + 1)
    if (lab.sim === 'archimedes' || lab.sim === 'density' || lab.sim === 'mixing') setDipped(true)
    // EMF lab: the row is the closed-circuit reading, so the switch closes
    if (lab.sim === 'emf') setDipped(false)
    if (rows.some(r => Math.abs(r[pKey] - row[pKey]) < 1e-9)) { setDup(true); return }
    const nextRows = [...rows, row].sort((a, b) => a[pKey] - b[pKey])
    setRows(nextRows)
    setTouched(true)
    if (!done) saveProgress(lab, nextRows.length, false)
  }
  const clear = () => {
    setRows([])
    setDone(false)
    saveProgress(lab, 0, false)
  }
  const finish = () => {
    setDone(true)
    saveProgress(lab, rows.length, true)
  }

  const s0: StepStatus = asm.done ? 'done' : 'active'
  const s1: StepStatus = !asm.done ? 'todo' : touched || rows.length > 0 ? 'done' : 'active'
  const s2: StepStatus = enough ? 'done' : s1 === 'done' ? 'active' : 'todo'
  const s3: StepStatus = done ? 'done' : enough ? 'active' : 'todo'

  const paramText = labels ? valueText(value) : `${lab.param.symbol} = ${valueText(value)}`
  const partList = parts.map(p => tr(p.name)).join(', ')
  const steps = useMemo(() => [
    { title: t('physics.step0'), text: t('physics.step0.text', { parts: partList }), status: s0 },
    { title: t('physics.step1'), text: t('physics.step1.text', { p: tr(lab.param.label).toLowerCase() }), status: s1 },
    { title: t('physics.step2'), text: t('physics.step2.text'), status: s2 },
    { title: t('physics.step3'), text: t('physics.step3.text'), status: s3 },
  ], [t, tr, lab, partList, s0, s1, s2, s3])

  return (
    <div className="flex min-h-full flex-col bg-canvas lg:h-dvh lg:overflow-hidden">
      <AppHeader
        width="max-w-none"
        crumbs={[
          { label: t('nav.home'), to: '/' },
          { label: physics ? tr(physics.name) : '', to: '/physics' },
          { label: `${lab.topic ? t('physics.topicN', { n: String(lab.topic) }) : t('common.lessonN', { n: String(lab.order) })} · ${tr(lab.title)}` },
        ]}
      />
      <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-[minmax(0,1fr)_400px]">
        {/* ── Stage ── */}
        <section className="flex min-h-0 flex-col gap-3 p-3 sm:p-4" aria-label={tr(lab.title)}>
          <div
            className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-card border border-line bg-surface shadow-card"
            style={{
              backgroundImage:
                'linear-gradient(rgb(29 78 137 / 0.06) 1px, transparent 1px), linear-gradient(90deg, rgb(29 78 137 / 0.06) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          >
            <div className="pointer-events-none absolute left-3 top-3 z-10 flex flex-wrap gap-2">
              <Badge tone="brand" size="md" className="font-mono">{paramText}</Badge>
              <Badge tone="neutral" size="md" className="hidden font-mono sm:inline-flex">{lab.formula}</Badge>
            </div>
            <div className="w-full max-w-[920px] p-2 pt-12 sm:p-6 sm:pt-12">
              <PhysicsStage
                sim={lab.sim}
                value={value}
                dipped={dipped}
                dropKey={dropKey}
                label={t('physics.sim.label', { name: tr(lab.title) })}
                placed={asm.done ? undefined : asm.placed}
                openSlots={asm.done ? [] : asm.open}
                hintSlot={asm.hint ?? asm.active ?? undefined}
                onSlot={asm.onSlot}
              />
            </div>
          </div>

          {/* ── Assembly: carry the apparatus to the bench ── */}
          {!asm.done && (
            <Card padding="sm">
              <PartsShelf parts={parts} asm={asm} />
            </Card>
          )}

          {/* ── Controls ── */}
          {asm.done && asm.message?.kind === 'ok' && (
            <p role="status" className="m-0 -mb-1 flex items-center gap-1.5 text-sm font-semibold text-ok"><CheckCircle2 aria-hidden="true" className="size-4" />{asm.message.text}</p>
          )}
          {asm.done && <Card padding="sm" className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
            <label className="flex min-w-0 flex-1 flex-col gap-1.5">
              <span className="flex items-baseline justify-between gap-2 text-sm font-semibold text-ink">
                <span>{tr(lab.param.label)}</span>
                <span className={cn('tabular-nums text-brand', !labels && 'font-mono')}>{valueText(value)}</span>
              </span>
              <input
                type="range"
                min={lab.param.min}
                max={lab.param.max}
                step={lab.param.step}
                value={value}
                onChange={e => { setValue(Number(e.target.value)); setTouched(true) }}
                className={cn('h-2 w-full cursor-pointer accent-brand', focusRing)}
              />
              <span className="flex justify-between gap-2 text-xs text-ink-soft tabular-nums">
                {labels
                  ? labels.map((l, i) => <span key={i} className={cn('min-w-0 truncate', i === Math.round(value) && 'font-semibold text-brand')}>{tr(l)}</span>)
                  : <><span>{fmt(lang, lab.param.min, lab.param.digits)}</span><span>{fmt(lang, lab.param.max, lab.param.digits)}</span></>}
              </span>
            </label>
            <div className="flex flex-wrap gap-2">
              {lab.sim === 'archimedes' && (
                <Button variant="secondary" icon={dipped ? <ArrowUp aria-hidden="true" /> : <ArrowDown aria-hidden="true" />} onClick={() => setDipped(d => !d)}>
                  {t(dipped ? 'physics.sim.lift' : 'physics.sim.dip')}
                </Button>
              )}
              {lab.sim === 'density' && (
                <Button variant="secondary" icon={dipped ? <ArrowUp aria-hidden="true" /> : <ArrowDown aria-hidden="true" />} onClick={() => setDipped(d => !d)}>
                  {t(dipped ? 'physics.sim.toScale' : 'physics.sim.immerse')}
                </Button>
              )}
              {lab.sim === 'mixing' && (
                <Button variant="secondary" icon={dipped ? <ArrowUp aria-hidden="true" /> : <ArrowDown aria-hidden="true" />} onClick={() => setDipped(d => !d)}>
                  {t(dipped ? 'physics.sim.refill' : 'physics.sim.pour')}
                </Button>
              )}
              {lab.sim === 'freefall' && (
                <Button variant="secondary" icon={<ArrowDown aria-hidden="true" />} onClick={() => setDropKey(k => k + 1)}>{t('physics.sim.drop')}</Button>
              )}
              {(lab.sim === 'chute' || lab.sim === 'incline') && (
                <Button variant="secondary" icon={<Play aria-hidden="true" />} onClick={() => setDropKey(k => k + 1)}>{t('physics.sim.roll')}</Button>
              )}
              {lab.sim === 'cart' && (
                <Button variant="secondary" icon={<Play aria-hidden="true" />} onClick={() => setDropKey(k => k + 1)}>{t('physics.sim.pull')}</Button>
              )}
              {lab.sim === 'collision' && (
                <Button variant="secondary" icon={<Play aria-hidden="true" />} onClick={() => setDropKey(k => k + 1)}>{t('physics.sim.push')}</Button>
              )}
              {lab.sim === 'projectile' && (
                <Button variant="secondary" icon={<Play aria-hidden="true" />} onClick={() => setDropKey(k => k + 1)}>{t('physics.sim.launch')}</Button>
              )}
              {lab.sim === 'incline-eff' && (
                <Button variant="secondary" icon={<Play aria-hidden="true" />} onClick={() => setDropKey(k => k + 1)}>{t('physics.sim.pullBlock')}</Button>
              )}
              {lab.sim === 'pendulum-g' && (
                <Button variant="secondary" icon={<Play aria-hidden="true" />} onClick={() => setDropKey(k => k + 1)}>{t('physics.sim.swing')}</Button>
              )}
              {lab.sim === 'drops' && (
                <Button variant="secondary" icon={<Play aria-hidden="true" />} onClick={() => setDropKey(k => k + 1)}>{t('physics.sim.drip')}</Button>
              )}
              {lab.sim === 'emf' && (
                <Button variant="secondary" icon={dipped ? <ToggleLeft aria-hidden="true" /> : <ToggleRight aria-hidden="true" />} onClick={() => setDipped(d => !d)}>
                  {t(dipped ? 'physics.sim.keyClose' : 'physics.sim.keyOpen')}
                </Button>
              )}
              <Button icon={<Plus aria-hidden="true" />} onClick={measure}>{t('physics.measure')}</Button>
            </div>
          </Card>}
          {dup && <p role="status" className="m-0 -mt-1 text-sm font-medium text-warn">{t('physics.table.dup')}</p>}
        </section>

        {/* ── Side panel ── */}
        <aside className="flex min-h-0 flex-col border-line bg-surface lg:border-l">
          <Tabs
            idBase={idBase}
            fullWidth
            value={tab}
            onChange={setTab}
            items={[
              { id: 'lab', label: t('physics.lab'), icon: <FlaskConical aria-hidden="true" /> },
              { id: 'theory', label: t('physics.theory'), icon: <BookOpen aria-hidden="true" /> },
              ...(hasHw ? [{
                id: 'homework' as const, label: t('physics.homework'), icon: <BookOpenCheck aria-hidden="true" />,
                badge: hw?.checked ? <CheckCircle2 aria-hidden="true" className="text-ok" /> : undefined,
              }] : []),
            ]}
            className="px-3"
          />
          <div className="min-h-0 flex-1 overflow-y-auto p-4">
            <TabPanel idBase={idBase} id="lab" value={tab} className="flex flex-col gap-5">
              {/* task */}
              <div className="relative overflow-hidden rounded-xl border border-dashed border-gold/60 bg-gold-soft/40 p-3.5">
                <SectionTitle icon={<Target aria-hidden="true" />}>{t('physics.task')}</SectionTitle>
                <p className="mb-0 mt-2 text-sm leading-relaxed text-ink">{tr(lab.task)}</p>
              </div>

              <StepList label={t('common.lessons')}>
                {steps.map((s, i) => (
                  <StepItem key={i} index={i + 1} title={s.title} status={s.status} instruction={s.text} />
                ))}
              </StepList>

              {/* table */}
              <section aria-labelledby="physics-table">
                <SectionTitle
                  as="h2"
                  id="physics-table"
                  action={rows.length > 0 && (
                    <button type="button" onClick={clear} className={cn('inline-flex items-center gap-1 rounded-md px-1.5 py-1 text-xs font-semibold text-ink-soft hover:text-danger', focusRing)}>
                      <Trash2 aria-hidden="true" className="size-3.5" />{t('physics.table.clear')}
                    </button>
                  )}
                >
                  {t('physics.table')}
                </SectionTitle>
                <ProgressBar
                  className="mt-2"
                  value={Math.min(1, rows.length / lab.minRows)}
                  tone={enough ? 'ok' : 'brand'}
                  label={t('physics.table')}
                  valueText={t('physics.rows', { n: Math.min(rows.length, lab.minRows), total: lab.minRows })}
                />
                {rows.length === 0 ? (
                  <p className="mb-0 mt-3 rounded-xl bg-surface-2 p-3 text-sm text-ink-soft ring-1 ring-line">{t('physics.table.empty')}</p>
                ) : (
                  <div className="mt-3 overflow-x-auto rounded-xl ring-1 ring-line">
                    <table className="w-full border-collapse text-sm tabular-nums">
                      <thead className="bg-surface-2 text-ink-soft">
                        <tr>
                          <th scope="col" className="px-2.5 py-2 text-left font-semibold">№</th>
                          {lab.columns.map(c => (
                            <th key={c.key} scope="col" className="px-2.5 py-2 text-right font-semibold">
                              {c.key === 'idx' ? unit(c.unit) : <><span className="font-mono text-ink">{c.symbol}</span>{unit(c.unit) && <>, {unit(c.unit)}</>}</>}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {rows.map((r, i) => (
                          <tr key={i} className="border-t border-line">
                            <td className="px-2.5 py-2 text-ink-soft">{i + 1}</td>
                            {lab.columns.map((c, ci) => (
                              <td key={c.key} className={cn('px-2.5 py-2 text-right', ci === 0 ? 'font-semibold text-brand' : 'text-ink')}>
                                {c.key === 'idx' && labels ? tr(labels[r.idx]) : fmt(lang, r[c.key], c.digits)}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>

              {/* conclusion */}
              <Card padding="sm" tone={enough ? 'ivory' : 'muted'} className="overflow-hidden">
                {enough && <CornerBrackets corners={['tl', 'br']} size={12} inset={4} opacity={0.5} />}
                <SectionTitle icon={enough ? <Lightbulb aria-hidden="true" /> : <Lock aria-hidden="true" />}>{t('physics.conclusion')}</SectionTitle>
                <p className={cn('mb-0 mt-2 text-sm leading-relaxed', enough ? 'text-ink' : 'text-ink-soft')}>
                  {enough ? tr(lab.conclusion) : t('physics.conclusion.locked', { n: lab.minRows })}
                </p>
              </Card>

              {done ? (
                <div className="flex flex-col gap-3 rounded-xl bg-ok-soft p-4 ring-1 ring-ok/20">
                  <p className="m-0 flex items-center gap-2 font-bold text-ok"><CheckCircle2 aria-hidden="true" className="size-5" />{t('physics.finished')}</p>
                  <div className="flex flex-wrap gap-2">
                    {next && <ButtonLink to={`/physics/${next.id}`} iconRight={<ArrowRight aria-hidden="true" />}>{t('physics.next')}</ButtonLink>}
                    <ButtonLink to="/physics" variant="secondary" icon={<ArrowLeft aria-hidden="true" />}>{t('physics.back')}</ButtonLink>
                  </div>
                </div>
              ) : (
                <Button fullWidth disabled={!enough} icon={<CheckCircle2 aria-hidden="true" />} onClick={finish}>{t('physics.finish')}</Button>
              )}
            </TabPanel>

            <TabPanel idBase={idBase} id="theory" value={tab} className="flex flex-col gap-5">
              <section>
                <SectionTitle icon={<Target aria-hidden="true" />}>{t('physics.goals')}</SectionTitle>
                <ul className="m-0 mt-2 flex list-none flex-col gap-1.5 p-0 text-sm text-ink">
                  {lab.goals.map((gl, i) => (
                    <li key={i} className="flex gap-2"><span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 rotate-45 bg-gold" />{tr(gl)}</li>
                  ))}
                </ul>
              </section>
              {lab.theory.map((p, i) => (
                <p key={i} className="m-0 text-[15px] leading-relaxed text-ink-soft"><Rich text={tr(p)} /></p>
              ))}
              <div className="relative overflow-hidden rounded-xl border border-line bg-surface-2 p-4 text-center">
                <GirihPattern tone="brand" opacity={0.06} size={48} fade="radial" />
                <SectionTitle icon={<Sigma aria-hidden="true" />} className="relative justify-center">{t('physics.formula')}</SectionTitle>
                <p className="relative mb-0 mt-2 font-mono text-2xl font-bold text-brand">{lab.formula}</p>
              </div>
              <FormulaList items={lab.formulas} />
              <IslimiBorder tone="gold" opacity={0.6} />
              <Link to="/physics" className={cn('inline-flex items-center gap-1.5 self-start rounded-md text-sm font-bold text-brand hover:underline', focusRing)}>
                <ArrowLeft aria-hidden="true" className="size-4" />{t('physics.back')}
              </Link>
            </TabPanel>

            {hasHw && (
              <TabPanel idBase={idBase} id="homework" value={tab} className="flex flex-col gap-5">
                <SectionTitle icon={<BookOpenCheck aria-hidden="true" />}>{t('hw.title')}</SectionTitle>
                <HomeworkPanel id={physicsProgressId(lab.id)} tasks={lab.homework} />
              </TabPanel>
            )}
          </div>
        </aside>
      </div>
    </div>
  )
}
