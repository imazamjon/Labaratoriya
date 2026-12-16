/**
 * Right-hand control panel (like the reference): tabs Tajriba | Nazariya | Test, steps with safety notes,
 * hint & observation, reagent shelf, PPE slot, lab journal; bottom bar with primary action, reset, time speed.
 */
import { Fragment, useEffect, useState, type ReactNode } from 'react'
import { BookOpen, BookOpenCheck, CheckCircle2, FlaskConical, Lightbulb, ListChecks, Pause, Play, Redo2, RotateCcw, ShieldCheck, Eye, NotebookPen, Undo2 } from 'lucide-react'
import type { Lesson, PPE } from '../contracts/types'
import { gradeOf, isDemo, siblingsOf } from '../content/chemistry'
import { FormulaList, HomeworkPanel, useHomeworkRecord } from '../components/Homework'
import { tr, useLang, useT } from '../i18n'
import {
  Badge, Button, ButtonLink, cn, ProgressBar, ReagentButton, SectionTitle, Segmented, StepItem, StepList, TabPanel, Tabs,
} from '../ui'
import { itemActions } from './actions'
import { DEFAULT_MOLL, phaseOf, sub } from './engine/chemistry'
import { def } from './engine/geometry'
import { useLab } from './engine/store'
import { ppeComplete } from './engine/ppe'
import { entryText } from './text'
import { ExamScore } from './ExamScore'
import { FlameLevel } from './FlameLevel'
import { isGasBurner } from './engine/burners'

type Tab = 'experiment' | 'theory' | 'quiz' | 'homework'
const ID_BASE = 'lab-tabs'

/** Renders **bold** segments. */
function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return <>{parts.map((p, i) => (p.startsWith('**') && p.endsWith('**') ? <strong key={i} className="font-semibold text-ink">{p.slice(2, -2)}</strong> : <Fragment key={i}>{p}</Fragment>))}</>
}

export default function SidePanel({ lesson }: { lesson: Lesson }) {
  const t = useT()
  const [tab, setTab] = useState<Tab>('experiment')
  const quizPassed = useLab(s => s.quizPassed)
  const stepIndex = useLab(s => s.stepIndex)
  // jump to the quiz tab when the active step needs it
  const needsQuiz = lesson.steps[stepIndex]?.goal.type === 'quizPassed'
  const hw = useHomeworkRecord(lesson.id)
  const hasHw = !!lesson.homework?.length
  return (
    <div className="flex h-full min-h-0 flex-col bg-surface">
      <Tabs<Tab>
        idBase={ID_BASE}
        value={tab}
        onChange={setTab}
        fullWidth
        className="shrink-0 px-2"
        label={t('lab.tab.experiment')}
        items={[
          { id: 'experiment', label: t('lab.tab.experiment'), icon: <FlaskConical aria-hidden="true" /> },
          { id: 'theory', label: t('lab.tab.theory'), icon: <BookOpen aria-hidden="true" /> },
          {
            id: 'quiz', label: t('lab.tab.quiz'), icon: <ListChecks aria-hidden="true" />,
            badge: quizPassed ? <CheckCircle2 aria-hidden="true" className="text-ok" /> : needsQuiz ? <span className="size-2 rounded-full bg-warn" /> : undefined,
          },
          ...(hasHw ? [{
            id: 'homework' as const, label: t('hw.tab'), icon: <BookOpenCheck aria-hidden="true" />,
            badge: hw?.checked ? <CheckCircle2 aria-hidden="true" className="text-ok" /> : undefined,
          }] : []),
        ]}
      />
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4">
        <TabPanel idBase={ID_BASE} id="experiment" value={tab}><ExperimentTab lesson={lesson} onQuiz={() => setTab('quiz')} onHomework={hasHw ? () => setTab('homework') : undefined} /></TabPanel>
        <TabPanel idBase={ID_BASE} id="theory" value={tab}><TheoryTab lesson={lesson} /></TabPanel>
        <TabPanel idBase={ID_BASE} id="quiz" value={tab}><QuizTab lesson={lesson} /></TabPanel>
        {hasHw && (
          <TabPanel idBase={ID_BASE} id="homework" value={tab}>
            <SectionTitle icon={<BookOpenCheck aria-hidden="true" />}>{t('hw.title')}</SectionTitle>
            <HomeworkPanel id={lesson.id} tasks={lesson.homework} className="mt-3" />
          </TabPanel>
        )}
      </div>
      <BottomBar />
    </div>
  )
}

// ───────────────────────── Experiment ─────────────────────────

function ExperimentTab({ lesson, onQuiz, onHomework }: { lesson: Lesson; onQuiz: () => void; onHomework?: () => void }) {
  const t = useT()
  const trL = useTrL()
  const stepIndex = useLab(s => s.stepIndex)
  const stepDone = useLab(s => s.stepDone)
  const completed = useLab(s => s.completed)
  const obsStep = useLab(s => s.observationStep)
  const hintOpen = useLab(s => s.hintOpen)
  const stepSince = useLab(s => s.stepSince)
  const [, force] = useState(0)
  // hint becomes available automatically after 30 s
  useEffect(() => {
    const id = window.setTimeout(() => force(x => x + 1), Math.max(0, 30000 - (performance.now() - stepSince)) + 50)
    return () => window.clearTimeout(id)
  }, [stepSince])
  const autoHint = performance.now() - stepSince > 30000
  const done = stepDone.filter(Boolean).length
  const total = lesson.steps.length
  const obs = obsStep != null ? lesson.steps[obsStep] : null
  const ppeOk = useLab(s => ppeComplete(s.ppe))

  return (
    <div className="flex flex-col gap-5">
      <div>
        <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-ink-soft">
          <span>{t('lab.stepOf', { n: Math.min(total, stepIndex + 1), total })}</span>
          <span className="tabular-nums">{done}/{total}</span>
        </div>
        <ProgressBar value={total ? done / total : 0} tone={completed ? 'ok' : 'brand'} label={t('lab.steps')} />
      </div>

      {!ppeOk && <PpeSlot />}

      {completed && <CompletionCard lesson={lesson} onHomework={onHomework} />}

      {obs?.observation && (
        <div className="rounded-[12px] border border-ok/25 bg-ok/[0.07] p-3" role="status" aria-live="polite">
          <p className="m-0 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-ok">
            <Eye aria-hidden="true" className="size-3.5" /> {t('lab.observation')} · {t('lab.step', { n: (obsStep ?? 0) + 1 })}
          </p>
          <p className="mb-0 mt-1 text-[13px] leading-snug text-ink">{trL(obs.observation)}</p>
        </div>
      )}

      <StepList label={t('lab.steps')}>
        {lesson.steps.map((st, i) => {
          const status = stepDone[i] ? 'done' : i === stepIndex && !completed ? 'active' : 'todo'
          return (
            <StepItem
              key={st.id}
              index={i + 1}
              title={trL(st.title)}
              status={status}
              instruction={trL(st.instruction)}
              safety={status === 'active' ? st.safety.map(x => trL(x)) : undefined}
              connector={i < lesson.steps.length - 1}
            >
              {status === 'active' && (
                <div className="flex flex-col gap-2">
                  {st.goal.type === 'quizPassed' && (
                    <Button size="sm" variant="soft" icon={<ListChecks aria-hidden="true" />} onClick={onQuiz}>{t('lab.tab.quiz')}</Button>
                  )}
                  {st.hint && (hintOpen || autoHint ? (
                    <p className="m-0 flex gap-2 rounded-[10px] bg-brand-soft/70 px-3 py-2 text-[12.5px] leading-snug text-ink">
                      <Lightbulb aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brand" />
                      <span>{trL(st.hint)}</span>
                    </p>
                  ) : (
                    <Button size="sm" variant="ghost" className="self-start" icon={<Lightbulb aria-hidden="true" />} onClick={() => useLab.getState().showHint()}>
                      {t('lab.showHint')}
                    </Button>
                  ))}
                </div>
              )}
            </StepItem>
          )
        })}
      </StepList>

      <ReagentShelf lesson={lesson} />
      {ppeOk && <PpeSlot />}
      <Journal />
    </div>
  )
}

function useTrL() {
  const { lang } = useLang()
  return (x: Parameters<typeof tr>[0]) => tr(x, lang)
}

function CompletionCard({ lesson, onHomework }: { lesson: Lesson; onHomework?: () => void }) {
  const t = useT()
  const next = siblingsOf(lesson).find(l => l.order > lesson.order)
  const back = isDemo(lesson) ? '/chemistry/tajribalar' : `/chemistry/sinf/${gradeOf(lesson)}`
  return (
    <div className="rounded-card border border-ok/30 bg-ok/[0.08] p-4">
      <p className="m-0 flex items-center gap-2 font-display text-base font-bold text-ok">
        <CheckCircle2 aria-hidden="true" className="size-5" /> {t('lab.done.title')}
      </p>
      {lesson.exam && <div className="mt-2"><ExamScore lesson={lesson} /></div>}
      <p className="mb-3 mt-1 text-[13px] leading-snug text-ink">{t('lab.done.text')}</p>
      <div className="flex flex-wrap gap-2">
        {onHomework && <Button size="sm" icon={<BookOpenCheck aria-hidden="true" />} onClick={onHomework}>{t('hw.title')}</Button>}
        <ButtonLink to={back} size="sm" variant="secondary">{t('lab.done.back')}</ButtonLink>
        {next && <ButtonLink to={`/chemistry/${next.id}`} size="sm" variant={onHomework ? 'secondary' : 'primary'}>{t('lab.done.next')}</ButtonLink>}
      </div>
    </div>
  )
}

function ReagentShelf({ lesson }: { lesson: Lesson }) {
  const t = useT()
  const { lang } = useLang()
  const selReagent = useLab(s => (s.selectedId ? s.items[s.selectedId]?.flags.reagent ?? null : null))
  if (!lesson.reagents.length) return null
  return (
    <section>
      <SectionTitle icon={<FlaskConical aria-hidden="true" />}>{t('lab.reagents')}</SectionTitle>
      <p className="mb-2 mt-1 text-xs leading-snug text-ink-soft">{t('lab.reagents.hint')}</p>
      <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        {lesson.reagents.map(id => {
          const d = sub(id)
          const molL = lesson.bench.flatMap(b => b.contents ?? []).find(c => c.substance === id && c.molL)?.molL ?? DEFAULT_MOLL[id]
          const meta = phaseOf(id) === 'aqueous' && molL ? `${String(molL).replace('.', lang === 'en' ? '.' : ',')} ${t('lab.unit.molL')}` : t('lab.state.' + (phaseOf(id) === 'water' ? 'liquid' : d.state))
          return (
            <ReagentButton
              key={id}
              formula={d.formula}
              name={tr(d.name, lang)}
              color={d.color}
              meta={meta}
              hazards={d.hazards}
              selected={selReagent === id}
              onClick={() => useLab.getState().spawnReagent(id)}
            />
          )
        })}
      </div>
    </section>
  )
}

const PPE_LIST: PPE[] = ['goggles', 'gloves', 'labCoat']

function PpeSlot() {
  const t = useT()
  const { lang } = useLang()
  const ppe = useLab(s => s.ppe)
  const draggingPpe = useLab(s => !!s.dragId && PPE_LIST.includes(s.items[s.dragId]?.kind as PPE))
  const ok = ppeComplete(ppe)
  const paused = useLab(s => !!s.stepDone[0] && !s.completed)
  const hint = useLab(s => s.ppeHint)
  const [pulse, setPulse] = useState(false)
  useEffect(() => {
    if (!hint) return
    setPulse(true)
    const id = window.setTimeout(() => setPulse(false), 1200)
    return () => window.clearTimeout(id)
  }, [hint])
  return (
    <section>
      <SectionTitle icon={<ShieldCheck aria-hidden="true" />}>{t('lab.ppe')}</SectionTitle>
      <div
        data-ppe-slot=""
        className={cn(
          'mt-2 rounded-[14px] border-2 border-dashed p-2 transition-colors',
          draggingPpe ? 'border-brand bg-brand-soft/60' : ok ? 'border-ok/40' : 'border-danger/70 bg-danger-soft/50',
          pulse && !ok && 'animate-pulse',
        )}
      >
        {draggingPpe && <p className="m-0 mb-1.5 text-center text-xs font-semibold text-brand">{t('lab.ppe.drop')}</p>}
        {!ok && !draggingPpe && (
          <p role="status" className="m-0 mb-1.5 text-center text-xs font-semibold text-danger">{t(paused ? 'lab.warn.ppePaused' : 'lab.warn.ppeFirst')}</p>
        )}
        <ul className="m-0 grid list-none grid-cols-3 gap-1.5 p-0">
          {PPE_LIST.map(p => {
            const worn = ppe.includes(p)
            const View = def(p).View
            return (
              <li key={p}>
                <button
                  type="button"
                  aria-pressed={worn}
                  onClick={() => (worn ? useLab.getState().takeOff(p) : useLab.getState().wear(p))}
                  className={cn(
                    'flex w-full flex-col items-center gap-1 rounded-[10px] border p-1.5 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand',
                    worn ? 'border-2 border-ok bg-ok/[0.1]' : 'border-2 border-dashed border-danger/60 bg-surface hover:bg-surface-2',
                  )}
                >
                  <svg viewBox={`-6 -6 ${def(p).size.w + 12} ${def(p).size.h + 12}`} className={cn('h-9 w-full', !worn && 'opacity-60 grayscale')} aria-hidden="true">
                    <View id={`ppe-slot-${p}`} />
                  </svg>
                  <span className="line-clamp-2 text-[11px] font-semibold leading-tight text-ink">{tr(def(p).name, lang)}</span>
                  <Badge tone={worn ? 'ok' : 'danger'} size="sm">{worn ? '✓ ' : ''}{t(worn ? 'lab.insp.worn' : 'lab.act.wear')}</Badge>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

function Journal() {
  const t = useT()
  const { lang } = useLang()
  const journal = useLab(s => s.journal)
  const tone: Record<string, string> = { ok: 'bg-ok', info: 'bg-brand/50', warn: 'bg-warn', danger: 'bg-danger' }
  const items = journal.slice(-8).reverse()
  return (
    <section>
      <SectionTitle icon={<NotebookPen aria-hidden="true" />}>{t('lab.journal')}</SectionTitle>
      {items.length === 0 ? (
        <p className="mb-0 mt-2 text-xs text-ink-soft">{t('lab.journal.empty')}</p>
      ) : (
        <ul className="m-0 mt-2 flex list-none flex-col gap-1.5 p-0" aria-live="polite">
          {items.map(e => (
            <li key={e.id} className="flex gap-2 text-[12.5px] leading-snug text-ink">
              <span aria-hidden="true" className={cn('mt-1.5 size-2 shrink-0 rounded-full', tone[e.kind])} />
              <span className="min-w-0 flex-1">{entryText(e, lang)}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

// ───────────────────────── Theory ─────────────────────────

function TheoryTab({ lesson }: { lesson: Lesson }) {
  const t = useT()
  const trL = useTrL()
  return (
    <div className="flex flex-col gap-5">
      {lesson.goals.length > 0 && (
        <section>
          <SectionTitle>{t('lab.goals')}</SectionTitle>
          <ul className="mb-0 mt-2 list-disc space-y-1 pl-5 text-[13.5px] leading-snug text-ink">
            {lesson.goals.map((g, i) => <li key={i}>{trL(g)}</li>)}
          </ul>
        </section>
      )}
      <section className="flex flex-col gap-3">
        <SectionTitle icon={<BookOpen aria-hidden="true" />}>{t('lab.tab.theory')}</SectionTitle>
        {lesson.theory.map((p, i) => <p key={i} className="m-0 text-[13.5px] leading-relaxed text-ink-soft"><Rich text={trL(p)} /></p>)}
      </section>
      {lesson.equations.length > 0 && (
        <section>
          <SectionTitle>{t('lab.equations')}</SectionTitle>
          <ul className="mb-0 mt-2 flex list-none flex-col gap-1.5 p-0">
            {lesson.equations.map((e, i) => <li key={i} className="rounded-[10px] bg-chip px-3 py-2 font-semibold tabular-nums text-ink">{e}</li>)}
          </ul>
        </section>
      )}
      <FormulaList items={lesson.formulas} />
    </div>
  )
}

// ───────────────────────── Quiz ─────────────────────────

function QuizTab({ lesson }: { lesson: Lesson }) {
  const t = useT()
  const trL = useTrL()
  const answers = useLab(s => s.quizAnswers)
  const passed = useLab(s => s.quizPassed)
  const q = lesson.quiz
  if (!q.length) return <p className="m-0 text-sm text-ink-soft">{t('lab.quiz.empty')}</p>
  const need = Math.ceil(q.length * 0.8)
  const answered = q.filter(x => answers[x.id] !== undefined).length
  const right = q.filter(x => answers[x.id] === x.correct).length
  const finished = answered === q.length
  return (
    <div className="flex flex-col gap-4">
      <p className="m-0 text-[13px] text-ink-soft">{t('lab.quiz.intro', { n: need })}</p>
      {q.map((x, qi) => {
        const a = answers[x.id]
        return (
          <fieldset key={x.id} className="m-0 rounded-[14px] border border-line p-3">
            <legend className="px-1 text-sm font-semibold leading-snug text-ink">{qi + 1}. {trL(x.question)}</legend>
            <div className="mt-1 flex flex-col gap-1.5">
              {x.options.map((o, oi) => {
                const chosen = a === oi
                const showRight = a !== undefined && oi === x.correct
                return (
                  <button
                    key={oi}
                    type="button"
                    disabled={a !== undefined}
                    onClick={() => useLab.getState().answer(x.id, oi)}
                    className={cn(
                      'rounded-[10px] border px-3 py-2 text-left text-[13px] leading-snug transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-default',
                      showRight ? 'border-ok/50 bg-ok/[0.1] text-ink' : chosen ? 'border-danger/50 bg-danger/[0.08] text-ink' : 'border-line bg-surface text-ink hover:bg-surface-2',
                    )}
                  >
                    {trL(o)}
                  </button>
                )
              })}
            </div>
            {a !== undefined && (
              <p className="mb-0 mt-2 text-[12.5px] leading-snug text-ink-soft">
                <strong className={a === x.correct ? 'text-ok' : 'text-danger'}>{t(a === x.correct ? 'lab.quiz.correct' : 'lab.quiz.wrong')}</strong>{' '}
                {trL(x.explanation)}
              </p>
            )}
          </fieldset>
        )
      })}
      {finished && (
        <div className={cn('rounded-[12px] p-3', passed ? 'bg-ok/[0.08]' : 'bg-warn-soft')} role="status">
          <p className="m-0 text-sm font-bold text-ink">{t('lab.quiz.score', { n: right, total: q.length })}</p>
          <p className="mb-2 mt-0.5 text-[13px] text-ink-soft">{t(passed ? 'lab.quiz.passed' : 'lab.quiz.failed')}</p>
          {!passed && <Button size="sm" variant="secondary" icon={<RotateCcw aria-hidden="true" />} onClick={() => useLab.getState().resetQuiz()}>{t('lab.quiz.retry')}</Button>}
        </div>
      )}
    </div>
  )
}

// ───────────────────────── Bottom bar ─────────────────────────

function BottomBar() {
  const t = useT()
  const speed = useLab(s => s.timeSpeed)
  const paused = useLab(s => s.paused)
  const canUndo = useLab(s => s.undoStack.length > 0)
  const canRedo = useLab(s => s.redoStack.length > 0)
  const sel = useLab(s => (s.selectedId ? s.items[s.selectedId] : undefined))
  const items = useLab(s => s.items)
  const ppe = useLab(s => s.ppe)
  const [confirm, setConfirm] = useState(false)
  const actions = itemActions({ ...useLab.getState(), items, ppe }, sel)
  const primary = actions[0]
  let body: ReactNode
  if (confirm) {
    body = (
      <div className="flex flex-col gap-2" role="alertdialog" aria-label={t('lab.reset')}>
        <p className="m-0 text-[13px] leading-snug text-ink">{t('lab.resetConfirm')}</p>
        <div className="flex gap-2">
          <Button size="sm" variant="danger" onClick={() => { setConfirm(false); useLab.getState().reset() }}>{t('lab.yes')}</Button>
          <Button size="sm" variant="secondary" onClick={() => setConfirm(false)}>{t('lab.no')}</Button>
        </div>
      </div>
    )
  } else {
    body = (
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" className="min-w-0 flex-1" disabled={!primary} onClick={primary?.run}>
          <span className="truncate">{primary ? t(primary.key, primary.vars) : t('lab.select')}</span>
        </Button>
        <Segmented<'1' | '5' | '20'>
          size="sm"
          label={t('lab.speed')}
          value={String(speed) as '1' | '5' | '20'}
          onChange={v => useLab.getState().setTimeSpeed(Number(v) as 1 | 5 | 20)}
          items={[{ id: '1', label: '1×' }, { id: '5', label: '5×' }, { id: '20', label: '20×' }]}
        />
        <Button size="sm" variant="ghost" aria-label={t(paused ? 'lab.resume' : 'lab.pause')} title={t(paused ? 'lab.resume' : 'lab.pause')} onClick={() => useLab.getState().togglePause()} icon={paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />} />
        <Button size="sm" variant="ghost" aria-label={t('lab.undo')} title={`${t('lab.undo')} (Ctrl+Z)`} disabled={!canUndo} onClick={() => useLab.getState().undo()} icon={<Undo2 aria-hidden="true" />} />
        <Button size="sm" variant="ghost" aria-label={t('lab.redo')} title={`${t('lab.redo')} (Ctrl+Shift+Z)`} disabled={!canRedo} onClick={() => useLab.getState().redo()} icon={<Redo2 aria-hidden="true" />} />
        <Button size="sm" variant="ghost" aria-label={t('lab.reset')} title={t('lab.reset')} onClick={() => setConfirm(true)} icon={<RotateCcw aria-hidden="true" />} />
      </div>
    )
  }
  return (
    <div className="shrink-0 border-t border-line bg-surface px-4 py-3">
      {sel && isGasBurner(sel.kind) && !confirm && <div className="mb-3"><FlameLevel id={sel.id} /></div>}
      {body}
    </div>
  )
}
