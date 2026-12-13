// Biology / anatomy lab: assemble the apparatus (or the model) → experiment (measure rows) → conclusion → quiz.
// Layout mirrors the physics lab (stage left, "Experiment | Theory" panel right; stacked on phones).
import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Eye, FlaskConical, HelpCircle, Lightbulb, Lock, Plus, Sigma, Target, Trash2, XCircle } from 'lucide-react'
import type { Lang, LocalizedText } from '../contracts/types'
import { bioLabs, bioProgressId, labsOf, type BioLab, type BioSubject } from '../content/biology'
import { PartsShelf, useAssembly } from '../physics/Assembly'
import { subjects } from '../content/chemistry'
import { useLang, useT, useTr } from '../i18n'
import { BioStage } from '../biology/scenes'
import {
  AppHeader, Badge, Button, ButtonLink, Card, CornerBrackets, EmptyState, GirihPattern, IslimiBorder, ProgressBar, SectionTitle,
  StepItem, StepList, TabPanel, Tabs, PROGRESS_KEY, cn, focusRing, readProgress, type StepStatus,
} from '../ui'

type Row = Record<string, number>
interface Saved { rows: Row[]; answers: (number | null)[] }

const stateKey = (lab: BioLab) => `zehnup-${lab.subject}-${lab.id}`
function load(lab: BioLab): Saved {
  const empty: Saved = { rows: [], answers: lab.quiz.map(() => null) }
  try {
    const raw = localStorage.getItem(stateKey(lab))
    const v = raw ? (JSON.parse(raw) as Partial<Saved>) : null
    if (!v) return empty
    const rows = Array.isArray(v.rows) ? v.rows.filter(r => r && typeof r === 'object') : []
    const answers = Array.isArray(v.answers) ? lab.quiz.map((_, i) => (typeof v.answers![i] === 'number' ? v.answers![i] : null)) : empty.answers
    return { rows, answers }
  } catch { return empty }
}
function save(lab: BioLab, s: Saved) {
  try { localStorage.setItem(stateKey(lab), JSON.stringify(s)) } catch { /* storage unavailable */ }
}
function saveProgress(lab: BioLab, stepIndex: number, total: number, done: boolean) {
  try {
    const map = readProgress()
    map[bioProgressId(lab.subject, lab.id)] = { done, stepIndex: done ? total : stepIndex, total, updatedAt: Date.now() }
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(map))
  } catch { /* storage unavailable */ }
}

const fmt = (lang: Lang, v: number, digits: number) => {
  const s = v.toFixed(digits)
  return lang === 'en' ? s : s.replace('.', ',')
}

function Rich({ text }: { text: string }) {
  return <>{text.split('**').map((part, i) => (i % 2 ? <strong key={i} className="font-bold text-ink">{part}</strong> : part))}</>
}

export default function BioLabPage({ subject }: { subject: BioSubject }) {
  const { labId } = useParams()
  const lab = bioLabs.find(l => l.subject === subject && l.id === labId)
  const t = useT()
  if (!lab) {
    return (
      <div className="min-h-full bg-canvas">
        <AppHeader crumbs={[{ label: t('nav.home'), to: '/' }, { label: t(`bio.back.${subject}`), to: `/${subject}` }]} />
        <main className="mx-auto max-w-xl px-4 py-16">
          <EmptyState title={t('bio.notFound')} action={<ButtonLink to={`/${subject}`} icon={<ArrowLeft aria-hidden="true" />}>{t(`bio.back.${subject}`)}</ButtonLink>} />
        </main>
      </div>
    )
  }
  return <Lab key={lab.id} lab={lab} />
}

function Lab({ lab }: { lab: BioLab }) {
  const t = useT()
  const tr = useTr()
  const { lang } = useLang()
  const subject = subjects.find(s => s.id === lab.subject)
  const base = `/${lab.subject}`
  const m = lab.measure
  const initial = useMemo(() => load(lab), [lab])
  const [value, setValue] = useState(m?.param.initial ?? 0)
  const [touched, setTouched] = useState(false)
  const [rows, setRows] = useState<Row[]>(initial.rows)
  const [answers, setAnswers] = useState<(number | null)[]>(initial.answers)
  const [done, setDone] = useState(() => readProgress()[bioProgressId(lab.subject, lab.id)]?.done === true)
  const [dup, setDup] = useState(false)
  const [runKey, setRunKey] = useState(0)
  const [tab, setTab] = useState<'lab' | 'theory'>('lab')
  const idBase = 'bio-tabs'
  const asm = useAssembly(lab.parts)
  const assembled = asm.done || done

  useEffect(() => { save(lab, { rows, answers }) }, [lab, rows, answers])
  useEffect(() => { setDup(false) }, [value])

  const labels = m?.param.labels
  const pKey = m?.columns[0].key ?? ''
  const enough = !m || rows.length >= m.minRows
  const expDone = assembled && enough
  const answered = answers.filter(a => a !== null).length
  const correct = answers.filter((a, i) => a === lab.quiz[i].answer).length
  const quizDone = answered === lab.quiz.length
  const list = labsOf(lab.subject)
  const next = list.find(l => l.order === lab.order + 1)
  const unit = (u: LocalizedText) => tr(u)
  const valueText = (v: number) => (!m ? '' : labels ? tr(labels[Math.round(v)]) : `${fmt(lang, v, m.param.digits)} ${unit(m.param.unit)}`.trim())

  // progress: 0 assembled, 1 experiment, 2 quiz answered, total 3 (+ done)
  const stepIndex = (assembled ? 1 : 0) + (expDone ? 1 : 0) + (quizDone ? 1 : 0)
  useEffect(() => {
    if (!done && (stepIndex > 0)) saveProgress(lab, stepIndex, 4, false)
  }, [lab, stepIndex, done])

  const measure = () => {
    if (!m) return
    const row = m.fn(value)
    setRunKey(k => k + 1)
    if (rows.some(r => Math.abs(r[pKey] - row[pKey]) < 1e-9)) { setDup(true); return }
    setRows([...rows, row].sort((a, b) => a[pKey] - b[pKey]))
    setTouched(true)
  }
  const clear = () => { setRows([]); setDone(false); saveProgress(lab, 1, 4, false) }
  const answer = (qi: number, oi: number) => {
    if (answers[qi] !== null) return
    setAnswers(a => a.map((v, i) => (i === qi ? oi : v)))
  }
  const retry = () => setAnswers(lab.quiz.map(() => null))
  const finish = () => { setDone(true); saveProgress(lab, 4, 4, true) }

  const sA: StepStatus = assembled ? 'done' : 'active'
  const sE: StepStatus = !assembled ? 'todo' : enough && (touched || rows.length > 0 || !m) ? 'done' : 'active'
  const sC: StepStatus = expDone ? 'done' : 'todo'
  const sQ: StepStatus = quizDone ? 'done' : expDone ? 'active' : 'todo'
  const partList = lab.parts.map(p => tr(p.name)).join(', ')
  const build = !m
  const steps = [
    { title: t(build ? 'bio.step.build' : 'bio.step.assemble'), text: t(build ? 'bio.step.build.text' : 'bio.step.assemble.text', { parts: partList }), status: sA },
    ...(m ? [{ title: t('bio.step.measure'), text: t('bio.step.measure.text', { p: tr(m.param.label).toLowerCase(), n: m.minRows }), status: sE }] : []),
    { title: t('bio.step.conclusion'), text: t('bio.step.conclusion.text'), status: sC },
    { title: t('bio.step.quiz'), text: t('bio.step.quiz.text', { n: lab.quiz.length }), status: sQ },
  ]
  const crumb = `${lab.kind === 'practice' ? t('bio.practice') : t('bio.labWork')} ${lab.subject === 'biology' ? `§${lab.topic}` : `№${lab.topic}`} · ${tr(lab.title)}`

  return (
    <div className="flex min-h-full flex-col bg-canvas lg:h-dvh lg:overflow-hidden">
      <AppHeader
        width="max-w-none"
        crumbs={[
          { label: t('nav.home'), to: '/' },
          { label: subject ? tr(subject.name) : '', to: base },
          { label: crumb },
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
              {m && <Badge tone="brand" size="md">{labels ? valueText(value) : `${m.param.symbol} = ${valueText(value)}`}</Badge>}
              <Badge tone="neutral" size="md" className="hidden font-mono sm:inline-flex">{lab.key}</Badge>
            </div>
            <div className="w-full max-w-[920px] p-2 pt-12 sm:p-6 sm:pt-12">
              <BioStage
                lab={lab}
                value={value}
                runKey={runKey}
                label={t('bio.stage.label', { name: tr(lab.title) })}
                placed={assembled ? undefined : asm.placed}
                openSlots={assembled ? [] : asm.open}
                hintSlot={asm.hint ?? asm.active ?? undefined}
                onSlot={asm.onSlot}
              />
            </div>
          </div>

          {!assembled && (
            <Card padding="sm">
              <PartsShelf parts={lab.parts} asm={asm} />
            </Card>
          )}

          {asm.done && asm.message?.kind === 'ok' && (
            <p role="status" className="m-0 -mb-1 flex items-center gap-1.5 text-sm font-semibold text-ok"><CheckCircle2 aria-hidden="true" className="size-4" />{asm.message.text}</p>
          )}
          {assembled && m && (
            <Card padding="sm" className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
              <label className="flex min-w-0 flex-1 flex-col gap-1.5">
                <span className="flex items-baseline justify-between gap-2 text-sm font-semibold text-ink">
                  <span>{tr(m.param.label)}</span>
                  <span className={cn('tabular-nums text-brand', !labels && 'font-mono')}>{valueText(value)}</span>
                </span>
                <input
                  type="range"
                  min={m.param.min}
                  max={m.param.max}
                  step={m.param.step}
                  value={value}
                  onChange={e => { setValue(Number(e.target.value)); setTouched(true) }}
                  className={cn('h-2 w-full cursor-pointer accent-brand', focusRing)}
                />
                <span className="flex justify-between gap-2 text-xs text-ink-soft tabular-nums">
                  {labels
                    ? labels.map((l, i) => <span key={i} className={cn('min-w-0 truncate', i === Math.round(value) && 'font-semibold text-brand')}>{tr(l)}</span>)
                    : <><span>{fmt(lang, m.param.min, m.param.digits)}</span><span>{fmt(lang, m.param.max, m.param.digits)}</span></>}
                </span>
              </label>
              <Button icon={<Plus aria-hidden="true" />} onClick={measure}>{t('bio.measure')}</Button>
            </Card>
          )}
          {dup && <p role="status" className="m-0 -mt-1 text-sm font-medium text-warn">{t('physics.table.dup')}</p>}
          {assembled && build && lab.observation && (
            <Card padding="sm" tone="ivory">
              <SectionTitle icon={<Eye aria-hidden="true" />}>{t('bio.observation')}</SectionTitle>
              <p className="mb-0 mt-2 text-sm leading-relaxed text-ink"><Rich text={tr(lab.observation)} /></p>
            </Card>
          )}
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
            ]}
            className="px-3"
          />
          <div className="min-h-0 flex-1 overflow-y-auto p-4">
            <TabPanel idBase={idBase} id="lab" value={tab} className="flex flex-col gap-5">
              <div className="relative overflow-hidden rounded-xl border border-dashed border-gold/60 bg-gold-soft/40 p-3.5">
                <SectionTitle icon={<Target aria-hidden="true" />}>{t('physics.task')}</SectionTitle>
                <p className="mb-0 mt-2 text-sm leading-relaxed text-ink">{tr(lab.task)}</p>
              </div>

              <StepList label={t('common.lessons')}>
                {steps.map((s, i) => <StepItem key={i} index={i + 1} title={s.title} status={s.status} instruction={s.text} />)}
              </StepList>

              {m && (
                <section aria-labelledby="bio-table">
                  <SectionTitle
                    as="h2"
                    id="bio-table"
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
                    value={Math.min(1, rows.length / m.minRows)}
                    tone={enough ? 'ok' : 'brand'}
                    label={t('physics.table')}
                    valueText={t('physics.rows', { n: Math.min(rows.length, m.minRows), total: m.minRows })}
                  />
                  {rows.length === 0 ? (
                    <p className="mb-0 mt-3 rounded-xl bg-surface-2 p-3 text-sm text-ink-soft ring-1 ring-line">{t('bio.table.empty')}</p>
                  ) : (
                    <div className="mt-3 overflow-x-auto rounded-xl ring-1 ring-line">
                      <table className="w-full border-collapse text-sm tabular-nums">
                        <thead className="bg-surface-2 text-ink-soft">
                          <tr>
                            <th scope="col" className="px-2.5 py-2 text-left font-semibold">№</th>
                            {m.columns.map(c => (
                              <th key={c.key} scope="col" className="px-2.5 py-2 text-right font-semibold">
                                {c.key === 'idx' || !c.symbol ? unit(c.unit) : <><span className="font-mono text-ink">{c.symbol}</span>{unit(c.unit) && <>, {unit(c.unit)}</>}</>}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {rows.map((r, i) => (
                            <tr key={i} className="border-t border-line">
                              <td className="px-2.5 py-2 text-ink-soft">{i + 1}</td>
                              {m.columns.map((c, ci) => (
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
              )}

              <Card padding="sm" tone={expDone ? 'ivory' : 'muted'} className="overflow-hidden">
                {expDone && <CornerBrackets corners={['tl', 'br']} size={12} inset={4} opacity={0.5} />}
                <SectionTitle icon={expDone ? <Lightbulb aria-hidden="true" /> : <Lock aria-hidden="true" />}>{t('physics.conclusion')}</SectionTitle>
                <p className={cn('mb-0 mt-2 text-sm leading-relaxed', expDone ? 'text-ink' : 'text-ink-soft')}>
                  {expDone ? <Rich text={tr(lab.conclusion)} /> : m ? t('physics.conclusion.locked', { n: m.minRows }) : t('bio.conclusion.lockedBuild')}
                </p>
              </Card>

              {/* quiz */}
              <section aria-labelledby="bio-quiz" className={cn('flex flex-col gap-3', !expDone && 'opacity-60')}>
                <SectionTitle as="h2" id="bio-quiz" icon={<HelpCircle aria-hidden="true" />}>
                  {t('bio.quiz')}{quizDone ? ` · ${correct}/${lab.quiz.length}` : ''}
                </SectionTitle>
                {!expDone ? (
                  <p className="m-0 text-sm text-ink-soft">{t('bio.quiz.locked')}</p>
                ) : lab.quiz.map((q, qi) => {
                  const a = answers[qi]
                  return (
                    <fieldset key={qi} className="m-0 rounded-xl border border-line p-3">
                      <legend className="px-1 text-sm font-bold text-ink">{qi + 1}. {tr(q.q)}</legend>
                      <div className="mt-1 flex flex-col gap-1.5">
                        {q.options.map((o, oi) => {
                          const picked = a === oi
                          const right = oi === q.answer
                          return (
                            <button
                              key={oi}
                              type="button"
                              disabled={a !== null}
                              onClick={() => answer(qi, oi)}
                              aria-pressed={picked}
                              className={cn(
                                'flex items-center gap-2 rounded-lg px-3 py-2 text-left text-sm ring-1 transition-colors',
                                a === null && 'bg-surface ring-line hover:bg-brand-soft hover:ring-brand/40',
                                a !== null && right && 'bg-ok-soft font-semibold text-ok ring-ok/30',
                                a !== null && picked && !right && 'bg-danger-soft text-danger ring-danger/30',
                                a !== null && !picked && !right && 'bg-surface text-ink-soft ring-line',
                                focusRing,
                              )}
                            >
                              {a !== null && right && <CheckCircle2 aria-hidden="true" className="size-4 shrink-0" />}
                              {a !== null && picked && !right && <XCircle aria-hidden="true" className="size-4 shrink-0" />}
                              <span>{tr(o)}</span>
                            </button>
                          )
                        })}
                      </div>
                      {a !== null && <p className="mb-0 mt-2 text-xs leading-relaxed text-ink-soft">{tr(q.explain)}</p>}
                    </fieldset>
                  )
                })}
                {quizDone && correct < lab.quiz.length && !done && (
                  <Button variant="secondary" size="sm" className="self-start" onClick={retry}>{t('bio.quiz.retry')}</Button>
                )}
              </section>

              {done ? (
                <div className="flex flex-col gap-3 rounded-xl bg-ok-soft p-4 ring-1 ring-ok/20">
                  <p className="m-0 flex items-center gap-2 font-bold text-ok"><CheckCircle2 aria-hidden="true" className="size-5" />{t('physics.finished')}</p>
                  <div className="flex flex-wrap gap-2">
                    {next && <ButtonLink to={`${base}/${next.id}`} iconRight={<ArrowRight aria-hidden="true" />}>{t('physics.next')}</ButtonLink>}
                    <ButtonLink to={base} variant="secondary" icon={<ArrowLeft aria-hidden="true" />}>{t(`bio.back.${lab.subject}`)}</ButtonLink>
                  </div>
                </div>
              ) : (
                <Button fullWidth disabled={!expDone || !quizDone} icon={<CheckCircle2 aria-hidden="true" />} onClick={finish}>{t('physics.finish')}</Button>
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
                <SectionTitle icon={<Sigma aria-hidden="true" />} className="relative justify-center">{t('bio.key')}</SectionTitle>
                <p className="relative mb-0 mt-2 font-mono text-xl font-bold text-brand">{lab.key}</p>
              </div>
              <IslimiBorder tone="gold" opacity={0.6} />
              <Link to={base} className={cn('inline-flex items-center gap-1.5 self-start rounded-md text-sm font-bold text-brand hover:underline', focusRing)}>
                <ArrowLeft aria-hidden="true" className="size-4" />{t(`bio.back.${lab.subject}`)}
              </Link>
            </TabPanel>
          </div>
        </aside>
      </div>
    </div>
  )
}
