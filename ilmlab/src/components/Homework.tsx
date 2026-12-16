/**
 * Homework of a lab (chemistry lesson or physics lab): auto-checked tasks and the lesson's formula list.
 * Answers and the last check live in localStorage['ilm-homework'][id]; a check is also reported to the server
 * as progress key `hw:<id>` (right / total of the scored tasks), so the teacher sees it.
 */
import { useState, useSyncExternalStore } from 'react'
import { Check, ClipboardCheck, RotateCcw, Sigma, X } from 'lucide-react'
import type { FormulaNote, HomeworkTask, LocalizedText } from '../contracts/types'
import { useT, useTr } from '../i18n'
import { reportHomework } from '../account/sync'
import { Badge, Button, cn, focusRing } from '../ui'

const STORE_KEY = 'ilm-homework'

export interface HomeworkRecord {
  answers: Record<string, string>
  checked: boolean
  right: number
  total: number
  at: number
}

type Store = Record<string, HomeworkRecord>
const listeners = new Set<() => void>()
let cache: Store | null = null

function read(): Store {
  if (cache) return cache
  try {
    const v = JSON.parse(localStorage.getItem(STORE_KEY) ?? '{}') as unknown
    cache = v && typeof v === 'object' ? (v as Store) : {}
  } catch {
    cache = {}
  }
  return cache
}

function write(id: string, rec: HomeworkRecord | null) {
  const next = { ...read() }
  if (rec) next[id] = rec
  else delete next[id]
  cache = next
  try { localStorage.setItem(STORE_KEY, JSON.stringify(next)) } catch { /* storage full or blocked */ }
  listeners.forEach(l => l())
}

function subscribe(l: () => void) {
  listeners.add(l)
  const onStorage = (e: StorageEvent) => { if (e.key === STORE_KEY) { cache = null; l() } }
  window.addEventListener('storage', onStorage)
  return () => { listeners.delete(l); window.removeEventListener('storage', onStorage) }
}

/** The saved homework of one lab (or null). */
export function useHomeworkRecord(id: string): HomeworkRecord | null {
  return useSyncExternalStore(subscribe, () => read()[id] ?? null, () => null)
}

/** Parses "1,25", "1.25", " 12 " → number; '' → NaN. */
function parseNum(s: string): number {
  const v = s.trim().replace(/\s+/g, '').replace(',', '.')
  return v === '' ? NaN : Number(v)
}

function numberOk(task: Extract<HomeworkTask, { kind: 'number' }>, raw: string): boolean {
  const v = parseNum(raw)
  if (!Number.isFinite(v)) return false
  const tol = task.tolerance ?? Math.max(0.01, Math.abs(task.answer) * 0.01)
  return Math.abs(v - task.answer) <= tol + 1e-9
}

function taskOk(task: HomeworkTask, raw: string | undefined): boolean | null {
  if (task.kind === 'open') return null
  if (raw === undefined || raw === '') return false
  if (task.kind === 'choice') return Number(raw) === task.correct
  return numberOk(task, raw)
}

const fmt = (n: number) => String(Math.round(n * 1000) / 1000).replace('.', ',')

/** Renders **bold** segments. */
function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g)
  return <>{parts.map((p, i) => (p.startsWith('**') && p.endsWith('**') ? <strong key={i} className="font-semibold text-ink">{p.slice(2, -2)}</strong> : <span key={i}>{p}</span>))}</>
}

export function HomeworkPanel({ id, tasks, className }: { id: string; tasks: HomeworkTask[] | undefined; className?: string }) {
  const t = useT()
  const tr = useTr()
  const saved = useHomeworkRecord(id)
  const [draft, setDraft] = useState<Record<string, string>>(() => saved?.answers ?? {})
  const [warn, setWarn] = useState(false)
  const list = tasks ?? []
  const checked = saved?.checked === true
  const answers = checked ? saved.answers : draft

  if (list.length === 0) return <p className={cn('m-0 text-sm text-ink-soft', className)}>{t('hw.empty')}</p>

  const scored = list.filter(x => x.kind !== 'open')
  const set = (taskId: string, v: string) => {
    if (checked) return
    setWarn(false)
    setDraft(d => ({ ...d, [taskId]: v }))
  }
  const check = () => {
    const missing = list.some(x => (draft[x.id] ?? '').trim() === '')
    if (missing) { setWarn(true); return }
    const right = scored.filter(x => taskOk(x, draft[x.id])).length
    write(id, { answers: draft, checked: true, right, total: scored.length, at: Date.now() })
    reportHomework(id, right, scored.length)
  }
  const retry = () => {
    write(id, { answers: {}, checked: false, right: 0, total: scored.length, at: Date.now() })
    setDraft({})
  }

  return (
    <div className={cn('grid gap-4', className)}>
      <p className="m-0 text-[13.5px] leading-relaxed text-ink-soft">{t('hw.lead')}</p>
      {checked && (
        <div className="flex flex-wrap items-center gap-3 rounded-[14px] border border-ok/30 bg-ok/[0.07] px-4 py-3">
          <ClipboardCheck aria-hidden="true" className="size-5 text-ok" />
          <strong className="text-base text-ink">{t('hw.score', { right: saved.right, total: saved.total })}</strong>
          {list.some(x => x.kind === 'open') && <span className="text-xs text-ink-soft">{t('hw.scoreLead')}</span>}
        </div>
      )}
      <ol className="m-0 grid list-none gap-3 p-0">
        {list.map((task, i) => {
          const raw = answers[task.id] ?? ''
          const ok = checked ? taskOk(task, raw) : null
          return (
            <li key={task.id} className={cn(
              'rounded-[14px] border bg-surface p-4',
              ok === true ? 'border-ok/40' : ok === false ? 'border-danger/40' : 'border-line',
            )}>
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-[0.1em] text-ink-soft">{t('hw.taskN', { n: i + 1 })}</span>
                <Badge tone="neutral">{t(`hw.kind.${task.kind}`)}</Badge>
                {ok === true && <Badge tone="ok" icon={<Check aria-hidden="true" />}>{t('hw.right')}</Badge>}
                {ok === false && <Badge tone="danger" icon={<X aria-hidden="true" />}>{t('hw.wrong')}</Badge>}
              </div>
              <p className="m-0 text-[14.5px] font-semibold leading-relaxed text-ink"><Rich text={tr(task.question)} /></p>

              {task.kind === 'choice' && (
                <div role="radiogroup" aria-label={tr(task.question)} className="mt-3 grid gap-2">
                  {task.options.map((o, oi) => {
                    const chosen = raw === String(oi)
                    const isRight = checked && oi === task.correct
                    return (
                      <button
                        key={oi}
                        type="button"
                        role="radio"
                        aria-checked={chosen}
                        disabled={checked}
                        onClick={() => set(task.id, String(oi))}
                        className={cn(
                          'flex items-start gap-3 rounded-[10px] border px-3 py-2 text-left text-sm transition-colors',
                          focusRing,
                          isRight ? 'border-ok/50 bg-ok/[0.08] text-ink'
                            : chosen && checked ? 'border-danger/50 bg-danger/[0.06] text-ink'
                            : chosen ? 'border-brand bg-brand/[0.07] text-ink'
                            : 'border-line bg-canvas text-ink-soft hover:border-brand/40 hover:text-ink',
                          checked && 'cursor-default',
                        )}
                      >
                        <span className={cn('mt-0.5 grid size-4 shrink-0 place-items-center rounded-full border', chosen ? 'border-brand' : 'border-line')}>
                          {chosen && <span className="size-2 rounded-full bg-brand" />}
                        </span>
                        <span><Rich text={tr(o)} /></span>
                      </button>
                    )
                  })}
                </div>
              )}

              {task.kind === 'number' && (
                <label className="mt-3 flex flex-wrap items-center gap-2 text-sm text-ink-soft">
                  <span>{t('hw.answer')}:</span>
                  <input
                    inputMode="decimal"
                    value={raw}
                    disabled={checked}
                    onChange={e => set(task.id, e.target.value)}
                    onKeyDown={e => { if (e.key === 'Enter') check() }}
                    className={cn('w-36 rounded-[10px] border border-line bg-canvas px-3 py-2 text-[15px] font-semibold tabular-nums text-ink', focusRing)}
                  />
                  {task.unit && <span className="font-semibold text-ink">{task.unit}</span>}
                </label>
              )}

              {task.kind === 'open' && (
                <textarea
                  value={raw}
                  disabled={checked}
                  rows={3}
                  placeholder={t('hw.openPlaceholder')}
                  onChange={e => set(task.id, e.target.value)}
                  className={cn('mt-3 w-full resize-y rounded-[10px] border border-line bg-canvas px-3 py-2 text-sm leading-relaxed text-ink', focusRing)}
                />
              )}

              {checked && task.kind === 'number' && ok === false && (
                <p className="mb-0 mt-2 text-sm font-semibold text-ink">{t('hw.correctIs', { answer: `${fmt(task.answer)}${task.unit ? ` ${task.unit}` : ''}` })}</p>
              )}
              {checked && task.kind !== 'open' && (
                <p className="mb-0 mt-2 text-[13px] leading-relaxed text-ink-soft"><Rich text={tr(task.explanation)} /></p>
              )}
              {checked && task.kind === 'open' && (
                <div className="mt-3 rounded-[10px] bg-chip px-3 py-2">
                  <p className="m-0 text-xs font-bold uppercase tracking-[0.08em] text-ink-soft">{t('hw.sample')}</p>
                  <p className="mb-0 mt-1 text-[13.5px] leading-relaxed text-ink"><Rich text={tr(task.sample)} /></p>
                </div>
              )}
            </li>
          )
        })}
      </ol>
      <div className="flex flex-wrap items-center gap-3">
        {checked
          ? <Button variant="secondary" icon={<RotateCcw aria-hidden="true" />} onClick={retry}>{t('hw.retry')}</Button>
          : <Button icon={<ClipboardCheck aria-hidden="true" />} onClick={check}>{t('hw.check')}</Button>}
        {warn && <span role="alert" className="text-sm font-semibold text-danger">{t('hw.fillAll')}</span>}
      </div>
    </div>
  )
}

/** Key formulas of a lesson with what each letter means. */
export function FormulaList({ items, title, className }: { items: FormulaNote[] | undefined; title?: boolean; className?: string }) {
  const t = useT()
  const tr = useTr()
  if (!items?.length) return null
  return (
    <section className={cn('grid gap-2', className)}>
      {title !== false && (
        <h3 className="m-0 flex items-center gap-2 text-sm font-bold text-ink">
          <Sigma aria-hidden="true" className="size-4 text-brand" />{t('hw.formulas')}
        </h3>
      )}
      <ul className="m-0 grid list-none gap-2 p-0">
        {items.map((f, i) => (
          <li key={i} className="rounded-[10px] border border-line bg-surface px-3 py-2">
            <div className="font-display text-[15px] font-bold tabular-nums text-ink">{f.formula}</div>
            <div className="mt-0.5 text-[12.5px] leading-relaxed text-ink-soft">{tr(f.meaning as LocalizedText)}</div>
          </li>
        ))}
      </ul>
    </section>
  )
}
