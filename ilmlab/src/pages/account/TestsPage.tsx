// Tests of one class (#/panel/sinf/:classId/testlar): build a test or a timed exam from the question bank,
// open / close it, see how many submitted. Own questions (Premium) are added here too.
// Correct answers are visible only to staff; the student's copy never contains them (see server/src/exams.ts).
import { useEffect, useMemo, useState, type FormEvent } from 'react'
import { Link, useParams } from 'react-router-dom'
import { BarChart3, Lock, Play, Plus, Shuffle, Square, Trash2, X } from 'lucide-react'
import { useAccount } from '../../account/AccountContext'
import { api, type BankQuestion, type ClassDetail, type StaffTest, type TestKind, type TestState } from '../../account/api'
import { useT, useTr } from '../../i18n'
import { AppHeader, Badge, Button, Card, PageOrnaments, buttonClass, cn, focusRing, type BadgeTone } from '../../ui'
import { ErrorNote, Field, useErrorText, useFormatDate } from './shared'

export const STATE_TONE: Record<TestState, BadgeTone> = { scheduled: 'neutral', open: 'ok', closed: 'warn' }

export default function TestsPage() {
  const t = useT()
  const fmt = useFormatDate()
  const errorText = useErrorText()
  const { classId } = useParams()
  const { tenant } = useAccount()
  const features = tenant?.kind === 'org' ? tenant.org.features : null
  const [cls, setCls] = useState<ClassDetail | null>(null)
  const [tests, setTests] = useState<StaffTest[] | null>(null)
  const [creating, setCreating] = useState(false)
  const [error, setError] = useState('')

  const load = () => api<{ tests: StaffTest[] }>(`/classes/${classId}/tests`).then(r => setTests(r.tests))
  useEffect(() => {
    void api<ClassDetail>(`/classes/${classId}`).then(setCls).catch(() => {})
    if (features?.tests) void load().catch(e => setError(errorText(e)))
  }, [classId])

  async function act(fn: () => Promise<unknown>) {
    setError('')
    try { await fn(); await load() } catch (e) { setError(errorText(e)) }
  }

  const name = cls?.class.name ?? '…'
  return (
    <div className="relative isolate min-h-full bg-canvas">
      <PageOrnaments />
      <AppHeader crumbs={[{ label: t('cls.back'), to: '/panel' }, { label: name, to: `/panel/sinf/${classId}` }, { label: t('ex.tests') }]} />
      <main className="mx-auto max-w-5xl px-4 pb-16 pt-6 sm:px-6 sm:pt-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="m-0 text-3xl font-extrabold tracking-tight text-ink">{t('ex.tests')} · {name}</h1>
            <p className="mb-0 mt-1 text-sm text-ink-soft">{t('ex.lead')}</p>
          </div>
          {features?.tests && <Button icon={<Plus aria-hidden="true" />} onClick={() => setCreating(v => !v)}>{t('ex.new')}</Button>}
        </div>

        {features && !features.tests && (
          <Card className="mt-6 flex items-center gap-3" padding="md"><Lock aria-hidden="true" className="size-5 shrink-0 text-gold" /><p className="m-0 text-sm text-ink">{t('ex.planLocked')}</p></Card>
        )}

        {creating && features && (
          <NewTestForm
            classId={Number(classId)}
            canExam={features.exams}
            onCancel={() => setCreating(false)}
            onCreated={async () => { setCreating(false); await load() }}
          />
        )}

        <div className="mt-4"><ErrorNote>{error}</ErrorNote></div>

        {tests && tests.length === 0 && !creating && <Card className="mt-4" padding="lg"><p className="m-0 text-center text-sm text-ink-soft">{t('ex.empty')}</p></Card>}
        <ul className="m-0 mt-4 grid list-none gap-3 p-0">
          {(tests ?? []).map(x => (
            <li key={x.id}>
              <Card padding="md" className="flex flex-wrap items-center gap-4">
                <div className="min-w-0 flex-1">
                  <p className="m-0 flex flex-wrap items-center gap-2 text-base font-extrabold text-ink">
                    {x.title}
                    <Badge tone={x.kind === 'exam' ? 'gold' : 'brand'} size="sm">{t(`ex.kind.${x.kind}`)}</Badge>
                    <Badge tone={STATE_TONE[x.state]} size="sm" dot>{t(`ex.state.${x.state}`)}</Badge>
                  </p>
                  <p className="m-0 mt-1 text-xs text-ink-soft">
                    {t('ex.nq', { n: x.questions })} · {x.durationMin ? t('ex.min', { n: x.durationMin }) : t('ex.noLimit')}
                    {x.opensAt && x.state === 'scheduled' && ` · ${t('ex.from', { date: fmt(x.opensAt, true) })}`}
                    {x.closesAt && x.state !== 'closed' && ` · ${t('ex.until', { date: fmt(x.closesAt, true) })}`}
                    {' · '}{t('ex.doneOf', { done: x.finished, all: cls?.students.length ?? x.started })}
                    {x.avgPct !== null && ` · ${t('ex.avg', { n: x.avgPct })}`}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {x.state !== 'open' && <Button size="sm" variant="soft" icon={<Play aria-hidden="true" />} onClick={() => void act(() => api(`/tests/${x.id}`, { method: 'PATCH', body: { action: 'open' } }))}>{t('ex.openNow')}</Button>}
                  {x.state === 'open' && <Button size="sm" variant="secondary" icon={<Square aria-hidden="true" />} onClick={() => void act(() => api(`/tests/${x.id}`, { method: 'PATCH', body: { action: 'close' } }))}>{t('ex.closeNow')}</Button>}
                  <Link to={`/panel/test/${x.id}`} className={buttonClass('primary', 'sm')}><BarChart3 aria-hidden="true" />{t('ex.results')}</Link>
                  <button
                    type="button" title={t('ex.delete')} aria-label={t('ex.delete')}
                    onClick={() => { if (window.confirm(t('ex.deleteConfirm', { name: x.title }))) void act(() => api(`/tests/${x.id}`, { method: 'DELETE' })) }}
                    className={cn('inline-flex size-8 items-center justify-center rounded-[8px] text-ink-soft hover:bg-ink/[0.06] hover:text-danger [&_svg]:size-4', focusRing)}
                  ><Trash2 aria-hidden="true" /></button>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </main>
    </div>
  )
}

/** "2026-12-15T09:00" (local input) → ISO, or null */
const localToIso = (v: string) => (v ? new Date(v).toISOString() : null)

function NewTestForm({ classId, canExam, onCancel, onCreated }: { classId: number; canExam: boolean; onCancel: () => void; onCreated: () => Promise<void> }) {
  const t = useT()
  const tr = useTr()
  const errorText = useErrorText()
  const [bank, setBank] = useState<{ questions: BankQuestion[]; canAdd: boolean } | null>(null)
  const [f, setF] = useState({ title: '', kind: 'test' as TestKind, duration: '', opens: '', closes: '', showAnswers: true })
  const [picked, setPicked] = useState<number[]>([])
  const [topic, setTopic] = useState('')
  const [query, setQuery] = useState('')
  const [adding, setAdding] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const loadBank = () => api<{ questions: BankQuestion[]; canAdd: boolean }>('/bank').then(setBank)
  useEffect(() => { void loadBank().catch(e => setError(errorText(e))) }, [])

  const topics = useMemo(() => [...new Set((bank?.questions ?? []).map(q => tr(q.topic)))], [bank, tr])
  const shown = useMemo(() => (bank?.questions ?? []).filter(q =>
    (!topic || tr(q.topic) === topic) && (!query || tr(q.text).toLowerCase().includes(query.toLowerCase()))), [bank, topic, query, tr])

  const toggle = (id: number) => setPicked(p => (p.includes(id) ? p.filter(x => x !== id) : [...p, id]))
  const randomPick = (n: number) => {
    const pool = shown.map(q => q.id).filter(id => !picked.includes(id))
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j]!, pool[i]!] }
    setPicked(p => [...p, ...pool.slice(0, n)])
  }

  async function submit(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      await api(`/classes/${classId}/tests`, {
        body: {
          title: f.title, kind: f.kind, questionIds: picked, durationMin: f.duration ? Number(f.duration) : null,
          opensAt: localToIso(f.opens), closesAt: localToIso(f.closes), showAnswers: f.showAnswers,
        },
      })
      await onCreated()
    } catch (err) { setError(errorText(err)) } finally { setBusy(false) }
  }

  return (
    <Card as="section" className="mt-5" padding="lg" aria-label={t('ex.new')}>
      <form onSubmit={e => void submit(e)}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Field label={t('ex.f.title')} required autoFocus value={f.title} onChange={e => setF(p => ({ ...p, title: e.target.value }))} className="sm:col-span-2" placeholder="Nazorat ishi №1" />
          <fieldset className="m-0 flex flex-col gap-1.5 border-0 p-0 sm:col-span-2">
            <legend className="mb-1.5 text-[13px] font-semibold text-ink">{t('ex.f.kind')}</legend>
            <div className="flex flex-wrap gap-2">
              {(['test', 'exam'] as const).map(k => (
                <label key={k} className={cn('flex cursor-pointer items-center gap-2 rounded-control border px-3 py-2 text-sm', f.kind === k ? 'border-brand bg-brand-soft text-brand' : 'border-line-strong text-ink', k === 'exam' && !canExam && 'cursor-not-allowed opacity-50')}>
                  <input type="radio" name="kind" className="accent-[var(--color-brand)]" disabled={k === 'exam' && !canExam} checked={f.kind === k}
                    onChange={() => setF(p => ({ ...p, kind: k, duration: k === 'exam' && !p.duration ? '40' : p.duration, showAnswers: k === 'test' }))} />
                  <span className="font-bold">{t(`ex.kind.${k}`)}</span>
                  {k === 'exam' && <span className="text-xs text-ink-soft">{t('ex.kind.examHint')}</span>}
                </label>
              ))}
            </div>
          </fieldset>
          <Field label={t('ex.f.duration')} type="number" min={1} max={300} required={f.kind === 'exam'} value={f.duration} onChange={e => setF(p => ({ ...p, duration: e.target.value }))} hint={f.kind === 'test' ? t('ex.f.durationHint') : undefined} />
          <Field label={t('ex.f.opens')} type="datetime-local" value={f.opens} onChange={e => setF(p => ({ ...p, opens: e.target.value }))} hint={t('ex.f.opensHint')} />
          <Field label={t('ex.f.closes')} type="datetime-local" value={f.closes} onChange={e => setF(p => ({ ...p, closes: e.target.value }))} />
          {f.kind === 'test' && (
            <label className="flex items-start gap-2 self-center text-sm text-ink">
              <input type="checkbox" className="mt-0.5 size-4 accent-[var(--color-brand)]" checked={f.showAnswers} onChange={e => setF(p => ({ ...p, showAnswers: e.target.checked }))} />
              {t('ex.f.showAnswers')}
            </label>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <h3 className="m-0 text-base font-extrabold text-ink">{t('ex.pick')} <span className="ml-1 text-sm font-bold text-brand">{t('ex.picked', { n: picked.length })}</span></h3>
          <div className="flex flex-wrap gap-2">
            <Button size="sm" variant="soft" icon={<Shuffle aria-hidden="true" />} onClick={() => randomPick(10)}>{t('ex.random', { n: 10 })}</Button>
            {picked.length > 0 && <Button size="sm" variant="ghost" icon={<X aria-hidden="true" />} onClick={() => setPicked([])}>{t('ex.clear')}</Button>}
            {bank && (bank.canAdd
              ? <Button size="sm" variant="secondary" icon={<Plus aria-hidden="true" />} onClick={() => setAdding(v => !v)}>{t('ex.addQuestion')}</Button>
              : <span className="inline-flex items-center gap-1 text-xs text-ink-soft"><Lock aria-hidden="true" className="size-3.5" />{t('ex.addQuestionLocked')}</span>)}
          </div>
        </div>

        {adding && <OwnQuestionForm onSaved={async id => { setAdding(false); await loadBank(); setPicked(p => [...p, id]) }} onCancel={() => setAdding(false)} />}

        <div className="mt-3 flex flex-wrap gap-2">
          <select value={topic} onChange={e => setTopic(e.target.value)} className="h-9 max-w-xs rounded-control border border-line-strong bg-surface px-2 text-sm text-ink">
            <option value="">{t('ex.allTopics')}</option>
            {topics.map(x => <option key={x} value={x}>{x}</option>)}
          </select>
          <input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder={t('ex.search')} className="h-9 min-w-48 flex-1 rounded-control border border-line-strong bg-surface px-3 text-sm text-ink" />
        </div>

        <ul className="m-0 mt-3 max-h-[26rem] list-none overflow-y-auto rounded-card border border-line p-0">
          {shown.map(q => (
            <li key={q.id} className="border-b border-line last:border-0">
              <label className={cn('flex cursor-pointer gap-3 px-3 py-2.5 hover:bg-surface-2', picked.includes(q.id) && 'bg-brand-soft/50')}>
                <input type="checkbox" className="mt-1 size-4 shrink-0 accent-[var(--color-brand)]" checked={picked.includes(q.id)} onChange={() => toggle(q.id)} />
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-ink">{tr(q.text)}</span>
                  <span className="mt-0.5 block text-xs text-ink-soft">
                    {tr(q.topic)}{q.own && <> · <b className="text-gold">{t('ex.own')}</b></>} · ✓ {tr(q.options[q.correct])}
                  </span>
                </span>
              </label>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex flex-col gap-3">
          <ErrorNote>{error}</ErrorNote>
          <div className="flex flex-wrap gap-2">
            <Button type="submit" loading={busy} disabled={!picked.length} icon={<Plus aria-hidden="true" />}>{t('ex.create')}</Button>
            <Button variant="ghost" onClick={onCancel}>{t('adm.cancel')}</Button>
          </div>
        </div>
      </form>
    </Card>
  )
}

function OwnQuestionForm({ onSaved, onCancel }: { onSaved: (id: number) => Promise<void>; onCancel: () => void }) {
  const t = useT()
  const errorText = useErrorText()
  const [q, setQ] = useState({ text: '', topic: '', options: ['', '', '', ''], correct: 0, explanation: '' })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function save() {
    setBusy(true)
    setError('')
    try {
      const options = q.options.map(o => o.trim())
      const kept = options.map((o, i) => [o, i] as const).filter(([o]) => o)
      const correct = kept.findIndex(([, i]) => i === q.correct)
      const r = await api<{ question: BankQuestion }>('/bank', { body: { ...q, subject: 'chemistry', options: kept.map(([o]) => o), correct } })
      await onSaved(r.question.id)
    } catch (err) { setError(errorText(err)) } finally { setBusy(false) }
  }

  // not a <form>: it sits inside the test form
  return (
    <div className="mt-3 grid gap-3 rounded-card border border-gold-bright/50 bg-surface-2 p-4">
      <div className="grid gap-3 sm:grid-cols-[1fr_14rem]">
        <Field label={t('ex.q.text')} value={q.text} onChange={e => setQ(p => ({ ...p, text: e.target.value }))} />
        <Field label={t('ex.q.topic')} value={q.topic} onChange={e => setQ(p => ({ ...p, topic: e.target.value }))} />
      </div>
      <p className="m-0 text-xs text-ink-soft">{t('ex.q.correctHint')}</p>
      <div className="grid gap-2 sm:grid-cols-2">
        {q.options.map((o, i) => (
          <label key={i} className="flex items-center gap-2">
            <input type="radio" name="own-correct" className="size-4 accent-[var(--color-ok)]" checked={q.correct === i} onChange={() => setQ(p => ({ ...p, correct: i }))} aria-label={t('ex.q.option', { n: i + 1 })} />
            <input
              value={o} placeholder={t('ex.q.option', { n: i + 1 })}
              onChange={e => setQ(p => ({ ...p, options: p.options.map((x, j) => (j === i ? e.target.value : x)) }))}
              className={cn('h-9 flex-1 rounded-control border bg-surface px-3 text-sm text-ink', q.correct === i ? 'border-ok' : 'border-line-strong')}
            />
          </label>
        ))}
      </div>
      <Field label={t('ex.q.explanation')} value={q.explanation} onChange={e => setQ(p => ({ ...p, explanation: e.target.value }))} />
      <ErrorNote>{error}</ErrorNote>
      <div className="flex gap-2">
        <Button size="sm" loading={busy} onClick={() => void save()}>{t('ex.q.save')}</Button>
        <Button size="sm" variant="ghost" onClick={onCancel}>{t('adm.cancel')}</Button>
      </div>
    </div>
  )
}
