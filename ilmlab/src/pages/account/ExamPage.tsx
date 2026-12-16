// Student: take a test or exam (#/testlar/:testId).
// The server holds the clock, the answers and the order; this page only shows what it gets and reports
// leaving the tab / window, copy and paste. Each answer is saved at once, so a reload loses nothing.
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { CheckCircle2, ChevronLeft, ChevronRight, Clock, ShieldCheck, XCircle } from 'lucide-react'
import { ApiError, api, type MyTest, type Paper } from '../../account/api'
import { useT, useTr } from '../../i18n'
import { AppHeader, Badge, Button, Card, PageOrnaments, ProgressBar, buttonClass, cn, focusRing } from '../../ui'
import { ErrorNote, LoadingScreen, useErrorText } from './shared'

const mmss = (ms: number) => {
  const s = Math.max(0, Math.ceil(ms / 1000))
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  const p = (n: number) => String(n).padStart(2, '0')
  return h ? `${h}:${p(m)}:${p(s % 60)}` : `${p(m)}:${p(s % 60)}`
}

export default function ExamPage() {
  const t = useT()
  const errorText = useErrorText()
  const { testId } = useParams()
  const [info, setInfo] = useState<MyTest | null>(null)
  const [paper, setPaper] = useState<Paper | null>(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const start = useCallback(async () => {
    setBusy(true)
    setError('')
    try { setPaper(await api<Paper>(`/my/tests/${testId}/start`, { method: 'POST' })) } catch (e) { setError(errorText(e)) } finally { setBusy(false) }
  }, [testId])

  useEffect(() => {
    void api<{ tests: MyTest[] }>('/my/tests').then(r => {
      const x = r.tests.find(v => v.id === Number(testId)) ?? null
      setInfo(x)
      if (x?.attempt) void start() // continue (or view the result) at once
    }).catch(e => setError(errorText(e)))
  }, [testId])

  const title = paper?.test.title ?? info?.title ?? '…'
  return (
    <div className="relative isolate min-h-full bg-canvas">
      <PageOrnaments />
      <AppHeader crumbs={[{ label: t('ex.myTests'), to: '/testlar' }, { label: title }]} />
      <main className="mx-auto max-w-3xl px-4 pb-16 pt-6 sm:px-6 sm:pt-8">
        {error && (
          <Card padding="lg" className="grid gap-4">
            <ErrorNote>{error}</ErrorNote>
            <Link to="/testlar" className={buttonClass('soft', 'md', false, 'justify-self-start')}>{t('ex.s.back')}</Link>
          </Card>
        )}
        {!error && !paper && info && !info.attempt && (
          <Card padding="lg">
            <Badge tone={info.kind === 'exam' ? 'gold' : 'brand'}>{t(`ex.kind.${info.kind}`)}</Badge>
            <h1 className="mb-0 mt-2 text-3xl font-extrabold tracking-tight text-ink">{info.title}</h1>
            <p className="mb-0 mt-2 text-sm text-ink-soft">{t('ex.nq', { n: info.questions })} · {info.durationMin ? t('ex.min', { n: info.durationMin }) : t('ex.noLimit')}</p>
            <p className="mb-0 mt-5 flex gap-2 rounded-xl bg-surface-2 p-3 text-sm text-ink ring-1 ring-line">
              <ShieldCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-brand" />{t('ex.s.rules')}
            </p>
            <Button className="mt-5" size="lg" loading={busy} disabled={info.state !== 'open'} onClick={() => void start()}>
              {info.state === 'open' ? t('ex.s.start') : t('ex.s.notOpen')}
            </Button>
          </Card>
        )}
        {!error && !paper && (!info || info.attempt) && <LoadingScreen />}
        {paper && !paper.finished && <Runner paper={paper} onDone={setPaper} onError={e => setError(errorText(e))} />}
        {paper?.finished && <Result paper={paper} />}
      </main>
    </div>
  )
}

function Runner({ paper, onDone, onError }: { paper: Paper; onDone: (p: Paper) => void; onError: (e: unknown) => void }) {
  const t = useT()
  const tr = useTr()
  const id = paper.test.id
  const [chosen, setChosen] = useState<Record<number, number | null>>(() => Object.fromEntries(paper.questions.map(q => [q.id, q.chosen])))
  const [i, setI] = useState(0)
  const [saveError, setSaveError] = useState(false)
  const [finishing, setFinishing] = useState(false)
  // server clock: deadline is compared with the server's "now", corrected by our offset
  const offset = useRef(Date.parse(paper.serverNow) - Date.now())
  const [now, setNow] = useState(() => Date.now() + offset.current)
  const deadline = paper.deadline ? Date.parse(paper.deadline) : null
  const left = deadline ? deadline - now : null
  const doneRef = useRef(false)

  /** finish (or, after the deadline, fetch the paper the server already graded) */
  const finish = useCallback(async (auto: boolean) => {
    if (doneRef.current) return
    doneRef.current = true
    setFinishing(true)
    try {
      onDone(await api<Paper>(`/my/tests/${id}/finish`, { method: 'POST' }))
    } catch (e) {
      if (auto || (e instanceof ApiError && e.code === 'finished')) {
        try { onDone(await api<Paper>(`/my/tests/${id}/start`, { method: 'POST' })) } catch (e2) { onError(e2) }
      } else { doneRef.current = false; onError(e) }
    } finally { setFinishing(false) }
  }, [id])

  useEffect(() => {
    if (!deadline) return
    const tick = setInterval(() => setNow(Date.now() + offset.current), 500)
    return () => clearInterval(tick)
  }, [deadline])
  useEffect(() => { if (left !== null && left <= 0) void finish(true) }, [left !== null && left <= 0])

  // report leaving; the teacher sees counts. Throttled so one switch is one event.
  useEffect(() => {
    let last = 0
    const send = (type: string) => {
      const n = Date.now()
      if (n - last < 1500) return
      last = n
      void api(`/my/tests/${id}/event`, { body: { type } }).catch(() => {})
    }
    const onVis = () => { if (document.visibilityState === 'hidden') send('tab_hidden') }
    const onBlur = () => { if (document.visibilityState === 'visible') send('window_blur') }
    const onCopy = () => send('copy')
    const onPaste = () => send('paste')
    document.addEventListener('visibilitychange', onVis)
    window.addEventListener('blur', onBlur)
    document.addEventListener('copy', onCopy)
    document.addEventListener('paste', onPaste)
    return () => {
      document.removeEventListener('visibilitychange', onVis)
      window.removeEventListener('blur', onBlur)
      document.removeEventListener('copy', onCopy)
      document.removeEventListener('paste', onPaste)
    }
  }, [id])

  async function choose(qid: number, option: number) {
    const prev = chosen[qid] ?? null
    const next = prev === option ? null : option
    setChosen(c => ({ ...c, [qid]: next }))
    try {
      await api(`/my/tests/${id}/answer`, { method: 'PUT', body: { questionId: qid, option: next } })
      setSaveError(false)
    } catch (e) {
      setChosen(c => ({ ...c, [qid]: prev }))
      if (e instanceof ApiError && (e.code === 'finished' || e.code === 'closed')) void finish(true)
      else if (e instanceof ApiError && e.code === 'other_device') onError(e)
      else setSaveError(true)
    }
  }

  const qs = paper.questions
  const q = qs[i]!
  const answered = qs.filter(x => chosen[x.id] != null).length
  const urgent = left !== null && left < 60_000

  return (
    <div className="grid gap-4">
      <Card padding="md" className="sticky top-2 z-10 flex flex-wrap items-center gap-4">
        <div className="min-w-0 flex-1">
          <p className="m-0 truncate text-sm font-extrabold text-ink">{paper.test.title}</p>
          <ProgressBar className="mt-1.5" value={answered / qs.length} size="xs" label={t('ex.s.answered', { n: answered, all: qs.length })} valueText={t('ex.s.answered', { n: answered, all: qs.length })} />
        </div>
        {left !== null && (
          <span role="timer" aria-label={t('ex.s.left')} className={cn('inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono text-lg font-extrabold tabular-nums', urgent ? 'bg-danger/10 text-danger' : 'bg-surface-2 text-ink')}>
            <Clock aria-hidden="true" className="size-4" />{mmss(left)}
          </span>
        )}
      </Card>

      <Card padding="lg">
        <p className="m-0 text-xs font-bold uppercase tracking-[0.08em] text-ink-soft">{i + 1} / {qs.length}</p>
        <h2 className="mb-0 mt-2 select-none text-xl font-extrabold leading-snug text-ink">{tr(q.text)}</h2>
        <div role="radiogroup" aria-label={tr(q.text)} className="mt-5 grid gap-2">
          {q.options.map((o, k) => {
            const on = chosen[q.id] === k
            return (
              <button
                key={k} type="button" role="radio" aria-checked={on}
                onClick={() => void choose(q.id, k)}
                className={cn('flex select-none items-center gap-3 rounded-xl border px-4 py-3 text-left text-[15px] transition-colors', on ? 'border-brand bg-brand-soft font-bold text-brand' : 'border-line-strong bg-surface text-ink hover:border-brand/50', focusRing)}
              >
                <span className={cn('inline-flex size-7 shrink-0 items-center justify-center rounded-full text-sm font-bold', on ? 'bg-brand text-white' : 'bg-surface-2 text-ink-soft ring-1 ring-line')}>{String.fromCharCode(65 + k)}</span>
                {tr(o)}
              </button>
            )
          })}
        </div>
        {saveError && <p className="mb-0 mt-3 text-sm font-semibold text-danger">{t('ex.s.saveFailed')}</p>}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
          <Button variant="ghost" icon={<ChevronLeft aria-hidden="true" />} disabled={i === 0} onClick={() => setI(i - 1)}>{t('ex.s.prev')}</Button>
          {i < qs.length - 1
            ? <Button variant="soft" iconRight={<ChevronRight aria-hidden="true" />} onClick={() => setI(i + 1)}>{t('ex.s.next')}</Button>
            : <Button loading={finishing} onClick={() => { if (window.confirm(t('ex.s.finishConfirm', { left: qs.length - answered }))) void finish(false) }}>{t('ex.s.finish')}</Button>}
        </div>
      </Card>

      <Card padding="md">
        <div className="flex flex-wrap gap-1.5">
          {qs.map((x, k) => (
            <button
              key={x.id} type="button" onClick={() => setI(k)} aria-label={`${k + 1}`} aria-current={k === i ? 'step' : undefined}
              className={cn('inline-flex size-9 items-center justify-center rounded-lg text-sm font-bold', k === i ? 'ring-2 ring-brand' : '', chosen[x.id] != null ? 'bg-brand text-white' : 'bg-surface-2 text-ink-soft ring-1 ring-line', focusRing)}
            >{k + 1}</button>
          ))}
        </div>
        <div className="mt-4 flex justify-end">
          <Button variant="secondary" loading={finishing} onClick={() => { if (window.confirm(t('ex.s.finishConfirm', { left: qs.length - answered }))) void finish(false) }}>{t('ex.s.finish')}</Button>
        </div>
      </Card>
    </div>
  )
}

function Result({ paper }: { paper: Paper }) {
  const t = useT()
  const tr = useTr()
  const pct = paper.total ? Math.round(((paper.score ?? 0) / paper.total) * 100) : 0
  const reveal = paper.questions.some(q => q.correct !== undefined)
  return (
    <div className="grid gap-4">
      <Card padding="lg" className="text-center">
        <p className="m-0 text-sm font-bold uppercase tracking-[0.08em] text-ink-soft">{t('ex.s.result')}</p>
        <p className="m-0 mt-2 text-5xl font-extrabold text-ink">{paper.score}/{paper.total}</p>
        <p className={cn('m-0 mt-1 text-lg font-bold', pct >= 70 ? 'text-ok' : pct >= 40 ? 'text-warn' : 'text-danger')}>{pct}%</p>
        {!reveal && <p className="mb-0 mt-4 text-sm text-ink-soft">{paper.test.kind === 'exam' || !paper.test.showAnswers ? t('ex.s.answersHidden') : t('ex.s.answersLater')}</p>}
        <Link to="/testlar" className={buttonClass('soft', 'md', false, 'mt-5')}>{t('ex.s.back')}</Link>
      </Card>
      {reveal && paper.questions.map((q, i) => {
        const ok = q.chosen === q.correct
        return (
          <Card key={q.id} padding="md">
            <p className="m-0 flex items-start gap-2 text-[15px] font-bold text-ink">
              {ok ? <CheckCircle2 aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-ok" /> : <XCircle aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-danger" />}
              {i + 1}. {tr(q.text)}
            </p>
            <ul className="m-0 mt-2 grid list-none gap-1 p-0 pl-7 text-sm">
              {q.options.map((o, k) => (
                <li key={k} className={cn(k === q.correct && 'font-bold text-ok', k === q.chosen && k !== q.correct && 'text-danger line-through')}>
                  {String.fromCharCode(65 + k)}. {tr(o)}{k === q.chosen && <span className="ml-1 text-xs font-medium text-ink-soft">· {t('ex.s.yourAnswer')}</span>}
                </li>
              ))}
            </ul>
            {q.explanation && tr(q.explanation) && <p className="mb-0 mt-2 pl-7 text-xs text-ink-soft">{tr(q.explanation)}</p>}
          </Card>
        )
      })}
    </div>
  )
}
