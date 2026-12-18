// One class (#/panel/sinf/:id): add students (printable sign-in sheet), see each student's results per lesson,
// export to Excel (CSV), reset a password, remove a student, delete the class.
import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ClipboardCheck, Download, KeyRound, Trash2, UserPlus } from 'lucide-react'
import { ApiError, api, type ClassDetail, type Credentials, type RemoteProgress } from '../../account/api'
import { GRADES, demos, lessonsOfGrade } from '../../content/chemistry'
import { physicsLabsOfGrade, physicsProgressId } from '../../content/physics'
import type { Grade, LocalizedText } from '../../contracts/types'
import { useT, useTr } from '../../i18n'
import { AppHeader, Badge, Button, Card, PageOrnaments, Segmented, buttonClass, cn, focusRing } from '../../ui'
import { CredentialSheet, ErrorNote, useErrorText, useFormatDate } from './shared'

type Subject = 'chemistry' | 'physics'
type Section = Grade | 'demos'
interface Column { key: string; n: number; title: LocalizedText }

/** Lesson columns of one subject and grade (or the chemistry demos). */
function columnsOf(subject: Subject, section: Section): Column[] {
  if (subject === 'physics') {
    return section === 'demos' ? [] : physicsLabsOfGrade(section).map((l, i) => ({ key: physicsProgressId(l.id), n: i + 1, title: l.title }))
  }
  const list = section === 'demos' ? demos() : lessonsOfGrade(section)
  return list.map((l, i) => ({ key: l.id, n: i + 1, title: l.title }))
}

/** Average % of the quizzes (prefix '') or of the homework (prefix 'hw:') over the columns. */
function quizPct(p: Record<string, RemoteProgress>, cols: Column[], prefix = '') {
  let right = 0, total = 0
  for (const c of cols) {
    const e = p[prefix + c.key]
    if (e?.quizTotal) { right += e.quizRight ?? 0; total += e.quizTotal }
  }
  return total ? Math.round((right / total) * 100) : null
}

export default function ClassPage() {
  const t = useT()
  const tr = useTr()
  const fmt = useFormatDate()
  const errorText = useErrorText()
  const navigate = useNavigate()
  const { classId } = useParams()
  const [data, setData] = useState<ClassDetail | null>(null)
  const [subject, setSubject] = useState<Subject>('chemistry')
  const [section, setSection] = useState<Section>(7)
  const [adding, setAdding] = useState(false)
  const [names, setNames] = useState('')
  const [busy, setBusy] = useState(false)
  const [sheet, setSheet] = useState<Credentials[] | null>(null)
  const [error, setError] = useState('')

  const [denied, setDenied] = useState(false)
  const load = () => api<ClassDetail>(`/classes/${classId}`).then(setData)
  useEffect(() => {
    void load().catch(e => {
      if (e instanceof ApiError && (e.status === 403 || e.status === 404)) setDenied(true)
      else setError(errorText(e))
    })
  }, [classId])

  const cols = useMemo(() => columnsOf(subject, subject === 'physics' && section === 'demos' ? 7 : section), [subject, section])
  const rows = useMemo(() => (data?.students ?? []).map(s => ({
    ...s,
    done: cols.filter(c => s.progress[c.key]?.done).length,
    quiz: quizPct(s.progress, cols),
    hw: quizPct(s.progress, cols, 'hw:'),
  })), [data, cols])

  async function addStudents() {
    const list = names.split(/\r?\n/).map(s => s.trim()).filter(Boolean)
    if (!list.length) return
    setBusy(true)
    setError('')
    try {
      const r = await api<{ created: Credentials[] }>(`/classes/${classId}/students`, { body: { names: list } })
      setSheet(r.created)
      setNames('')
      setAdding(false)
      await load()
    } catch (e) {
      setError(errorText(e))
    } finally {
      setBusy(false)
    }
  }

  async function act(fn: () => Promise<unknown>) {
    setError('')
    try { await fn(); await load() } catch (e) { setError(errorText(e)) }
  }

  function exportCsv() {
    if (!data) return
    const head = [t('cls.student'), t('acc.login.login'), ...cols.map(c => `${c.n}. ${tr(c.title)}`), t('cls.done'), `${t('cls.quiz')} %`, `${t('grade.homework')} %`, t('cls.seen')]
    const body = rows.map(s => [
      s.name, s.login,
      ...cols.map(c => {
        const p = s.progress[c.key]
        if (!p) return ''
        const quiz = p.quizTotal ? ` (${p.quizRight}/${p.quizTotal})` : ''
        const h = s.progress[`hw:${c.key}`]
        const hw = h?.quizTotal ? ` [${t('grade.homework')} ${h.quizRight}/${h.quizTotal}]` : ''
        return (p.done ? `✓${quiz}` : `${p.stepIndex}/${p.total}`) + hw
      }),
      `${s.done}/${cols.length}`, s.quiz ?? '', s.hw ?? '', s.lastSeen ?? '',
    ])
    const csv = [head, ...body].map(r => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(';')).join('\r\n')
    const blob = new Blob(['﻿', csv], { type: 'text/csv;charset=utf-8' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `${data.class.name} — ${subject === 'chemistry' ? 'kimyo' : 'fizika'}.csv`
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 1000)
  }

  if (denied) {
    return (
      <div className="relative isolate min-h-full bg-canvas">
        <PageOrnaments />
        <AppHeader crumbs={[{ label: t('cls.back'), to: '/panel' }]} />
        <main className="mx-auto max-w-xl px-4 pb-16 pt-16 text-center sm:px-6">
          <h1 className="m-0 text-2xl font-extrabold text-ink">{t('cls.denied')}</h1>
          <p className="mb-6 mt-2 text-sm text-ink-soft">{t('cls.deniedLead')}</p>
          <Link to="/panel" className={buttonClass('secondary', 'md')}>{t('cls.back')}</Link>
        </main>
      </div>
    )
  }

  return (
    <div className="relative isolate min-h-full bg-canvas">
      <PageOrnaments />
      <AppHeader crumbs={[{ label: t('cls.back'), to: '/panel' }, { label: data?.class.name ?? '…' }]} />
      <main className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 sm:pt-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="m-0 text-3xl font-extrabold tracking-tight text-ink">{data?.class.name ?? '…'}</h1>
            <p className="mb-0 mt-1 text-sm text-ink-soft">
              {t('pnl.teacher')}: {data?.class.teacherName ?? t('pnl.noTeacher')} · {t('pnl.students', { n: data?.students.length ?? 0 })}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link to={`/panel/sinf/${classId}/testlar`} className={buttonClass('primary', 'md')}><ClipboardCheck aria-hidden="true" />{t('ex.tests')}</Link>
            <Button variant="soft" icon={<UserPlus aria-hidden="true" />} onClick={() => setAdding(v => !v)}>{t('cls.addStudents')}</Button>
            <Button variant="secondary" icon={<Download aria-hidden="true" />} onClick={exportCsv} disabled={!rows.length}>{t('cls.csv')}</Button>
            <Button
              variant="ghost" icon={<Trash2 aria-hidden="true" />}
              onClick={() => {
                if (data && window.confirm(t('cls.deleteConfirm', { name: data.class.name }))) {
                  void api(`/classes/${classId}`, { method: 'DELETE' }).then(() => navigate('/panel')).catch(e => setError(errorText(e)))
                }
              }}
            >
              {t('cls.delete')}
            </Button>
          </div>
        </div>

        {adding && (
          <Card className="mt-5" padding="md">
            <label className="flex flex-col gap-1.5">
              <span className="text-[13px] font-semibold text-ink">{t('cls.addHint')}</span>
              <textarea
                rows={6} value={names} onChange={e => setNames(e.target.value)} autoFocus
                placeholder={'Ali Valiyev\nMadina Karimova\nJasur Toshmatov'}
                className="rounded-control border border-line-strong bg-surface px-3 py-2 text-sm text-ink focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/25"
              />
            </label>
            <div className="mt-3 flex gap-2">
              <Button loading={busy} onClick={() => void addStudents()}>{t('cls.create')}</Button>
              <Button variant="ghost" onClick={() => setAdding(false)}>{t('adm.cancel')}</Button>
            </div>
          </Card>
        )}

        {sheet && <CredentialSheet title={data?.class.name ?? ''} items={sheet} onClose={() => setSheet(null)} />}
        <div className="mt-4"><ErrorNote>{error}</ErrorNote></div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <Segmented<Subject>
            label={t('cls.done')}
            value={subject}
            onChange={setSubject}
            items={[{ id: 'chemistry', label: t('acc.subject.chemistry') }, { id: 'physics', label: t('acc.subject.physics') }]}
          />
          <Segmented<string>
            label={t('grade.pick')}
            value={String(subject === 'physics' && section === 'demos' ? 7 : section)}
            onChange={v => setSection(v === 'demos' ? 'demos' : (Number(v) as Grade))}
            items={[
              ...GRADES.map(g => ({ id: String(g), label: t('grade.n', { n: g }) })),
              ...(subject === 'chemistry' ? [{ id: 'demos', label: t('demo.title') }] : []),
            ]}
          />
          <div className="flex flex-wrap items-center gap-3 text-xs text-ink-soft">
            <Legend className="bg-ok text-white" label={t('cls.legend.done')} />
            <Legend className="bg-warn-soft ring-1 ring-warn/30" label={t('cls.legend.progress')} />
            <Legend className="bg-chip ring-1 ring-line" label={t('cls.legend.none')} />
          </div>
        </div>

        <Card className="mt-3 overflow-hidden" padding="none">
          {data && rows.length === 0 && <p className="m-0 p-8 text-center text-sm text-ink-soft">{t('cls.empty')}</p>}
          {rows.length > 0 && (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-sm">
                <thead className="bg-surface-2 text-xs font-bold text-ink-soft">
                  <tr>
                    <th className="sticky left-0 z-10 bg-surface-2 px-3 py-3 text-left uppercase tracking-[0.08em]">{t('cls.student')}</th>
                    <th className="px-2 py-3 text-left uppercase tracking-[0.08em]">{t('cls.done')}</th>
                    <th className="px-2 py-3 text-left uppercase tracking-[0.08em]">{t('cls.quiz')}</th>
                    <th className="px-2 py-3 text-left uppercase tracking-[0.08em]">{t('hw.tab')}</th>
                    {cols.map(c => <th key={c.key} title={tr(c.title)} className="w-[26px] px-px py-3 text-center font-mono text-[10px] font-semibold">{c.n}</th>)}
                    <th className="px-3 py-3 text-left uppercase tracking-[0.08em]">{t('cls.seen')}</th>
                    <th className="px-3 py-3" />
                  </tr>
                </thead>
                <tbody>
                  {rows.map(s => (
                    <tr key={s.id} className="border-t border-line">
                      <td className="sticky left-0 z-10 bg-surface px-3 py-2.5">
                        <p className="m-0 whitespace-nowrap font-bold text-ink">{s.name}</p>
                        <p className="m-0 font-mono text-xs text-ink-soft">{s.login}</p>
                      </td>
                      <td className="px-2 py-2.5"><Badge tone={s.done === cols.length ? 'ok' : 'neutral'}>{s.done}/{cols.length}</Badge></td>
                      <td className="px-2 py-2.5 font-bold text-ink">{s.quiz === null ? '—' : `${s.quiz}%`}</td>
                      <td className="px-2 py-2.5 font-bold text-ink">{s.hw === null ? '—' : `${s.hw}%`}</td>
                      {cols.map(c => <Cell key={c.key} p={s.progress[c.key]} hw={s.progress[`hw:${c.key}`]} title={`${c.n}. ${tr(c.title)}`} hwLabel={t('grade.homework')} />)}
                      <td className="whitespace-nowrap px-3 py-2.5 text-xs text-ink-soft">{s.lastSeen ? fmt(s.lastSeen, true) : t('adm.never')}</td>
                      <td className="px-3 py-2.5">
                        <div className="flex justify-end gap-1">
                          <RowAction label={t('pnl.newPassword')} onClick={() => void act(async () => { const c = await api<Credentials>(`/users/${s.id}/reset-password`, { body: {} }); setSheet([c]) })}><KeyRound /></RowAction>
                          <RowAction label={t('cls.remove')} danger onClick={() => { if (window.confirm(t('cls.removeConfirm', { name: s.name }))) void act(() => api(`/users/${s.id}`, { method: 'DELETE' })) }}><Trash2 /></RowAction>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </main>
    </div>
  )
}

function Cell({ p, hw, title, hwLabel }: { p?: RemoteProgress; hw?: RemoteProgress; title: string; hwLabel: string }) {
  const pct = p?.quizTotal ? Math.round(((p.quizRight ?? 0) / p.quizTotal) * 100) : null
  const hwText = hw?.quizTotal ? ` · ${hwLabel} ${hw.quizRight ?? 0}/${hw.quizTotal}` : ''
  const label = (p?.done ? `${title} — ✓${pct !== null ? ` ${pct}%` : ''}` : p ? `${title} — ${p.stepIndex}/${p.total}` : title) + hwText
  return (
    <td className="px-px py-2.5 text-center">
      <span
        title={label}
        aria-label={label}
        className={cn(
          'relative mx-auto flex size-6 items-center justify-center rounded-[5px] text-[9px] font-bold',
          hw?.quizTotal && 'after:absolute after:-right-0.5 after:-top-0.5 after:size-2 after:rounded-full after:bg-brand after:ring-1 after:ring-surface',
          p?.done ? 'bg-ok text-white' : p && p.stepIndex > 0 ? 'bg-warn-soft text-warn ring-1 ring-warn/30' : 'bg-chip text-ink-faint ring-1 ring-line',
        )}
      >
        {p?.done ? (pct !== null ? pct : '✓') : p && p.stepIndex > 0 && p.total ? `${Math.round((p.stepIndex / p.total) * 100)}` : ''}
      </span>
    </td>
  )
}

function Legend({ className, label }: { className: string; label: string }) {
  return <span className="inline-flex items-center gap-1.5"><span className={cn('size-3.5 rounded', className)} aria-hidden="true" />{label}</span>
}

function RowAction({ label, onClick, children, danger }: { label: string; onClick: () => void; children: React.ReactNode; danger?: boolean }) {
  return (
    <button
      type="button" title={label} aria-label={label} onClick={onClick}
      className={cn('inline-flex size-8 items-center justify-center rounded-[8px] text-ink-soft hover:bg-ink/[0.06] [&_svg]:size-4', danger ? 'hover:text-danger' : 'hover:text-brand', focusRing)}
    >
      {children}
    </button>
  )
}
