// Results of one test (#/panel/test/:testId): score per student, flags (left the tab, another device…),
// which questions the class got wrong, CSV export, allow a retake. Refreshes every 15 s while the test is open.
import { useEffect, useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Download, RotateCcw, ShieldAlert } from 'lucide-react'
import { api, type TestResults } from '../../account/api'
import { useT, useTr } from '../../i18n'
import { AppHeader, Badge, Button, Card, PageOrnaments, ProgressBar, cn, focusRing } from '../../ui'
import { ErrorNote, useErrorText, useFormatDate } from './shared'
import { STATE_TONE } from './TestsPage'

const minutes = (a?: string, b?: string | null) => (a && b ? Math.max(0, Math.round((Date.parse(b) - Date.parse(a)) / 60000)) : null)

export default function TestResultsPage() {
  const t = useT()
  const tr = useTr()
  const fmt = useFormatDate()
  const errorText = useErrorText()
  const { testId } = useParams()
  const [data, setData] = useState<TestResults | null>(null)
  const [error, setError] = useState('')

  const load = () => api<TestResults>(`/tests/${testId}/results`).then(setData)
  useEffect(() => { void load().catch(e => setError(errorText(e))) }, [testId])
  useEffect(() => {
    if (data?.test.state !== 'open') return
    const id = setInterval(() => void load().catch(() => {}), 15_000)
    return () => clearInterval(id)
  }, [data?.test.state])

  const perQuestion = useMemo(() => {
    if (!data) return []
    const done = data.rows.filter(r => r.status === 'finished')
    return data.questions.map((q, i) => {
      const right = done.filter(r => r.answers?.[q.id] === q.correct).length
      return { n: i + 1, q, pct: done.length ? Math.round((right / done.length) * 100) : null }
    })
  }, [data])

  function exportCsv() {
    if (!data) return
    const head = ['Ism', 'Login', 'Holat', 'Ball', 'Jami', '%', 'Daqiqa', 'Qoidabuzarlik', ...data.questions.map((_, i) => `S${i + 1}`)]
    const lines = data.rows.map(r => [
      r.name, r.login, t(`ex.r.status.${r.status}`), r.score ?? '', r.total ?? '',
      r.score != null && r.total ? Math.round((r.score / r.total) * 100) : '',
      minutes(r.startedAt, r.finishedAt) ?? '', r.events ?? 0,
      ...data.questions.map(q => (r.answers?.[q.id] == null ? '' : r.answers[q.id] === q.correct ? 1 : 0)),
    ])
    const csv = '﻿' + [head, ...lines].map(l => l.map(c => `"${String(c).replace(/"/g, '""')}"`).join(';')).join('\r\n')
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    a.download = `${data.test.title}.csv`
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 1000)
  }

  const test = data?.test
  return (
    <div className="relative isolate min-h-full bg-canvas">
      <PageOrnaments />
      <AppHeader crumbs={[
        { label: t('cls.back'), to: '/panel' },
        ...(test ? [{ label: t('ex.tests'), to: `/panel/sinf/${test.classId}/testlar` }] : []),
        { label: test?.title ?? '…' },
      ]} />
      <main className="mx-auto max-w-6xl px-4 pb-16 pt-6 sm:px-6 sm:pt-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="m-0 flex flex-wrap items-center gap-2 text-3xl font-extrabold tracking-tight text-ink">
              {test?.title ?? '…'}
              {test && <Badge tone={test.kind === 'exam' ? 'gold' : 'brand'}>{t(`ex.kind.${test.kind}`)}</Badge>}
              {test && <Badge tone={STATE_TONE[test.state]} dot>{t(`ex.state.${test.state}`)}</Badge>}
            </h1>
            {test && <p className="mb-0 mt-1 text-sm text-ink-soft">{t('ex.nq', { n: test.questions })} · {test.durationMin ? t('ex.min', { n: test.durationMin }) : t('ex.noLimit')}</p>}
          </div>
          <Button variant="secondary" icon={<Download aria-hidden="true" />} onClick={exportCsv} disabled={!data}>{t('ex.csv')}</Button>
        </div>

        <div className="mt-4"><ErrorNote>{error}</ErrorNote></div>

        <Card className="mt-4 overflow-hidden" padding="none">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left text-sm">
              <thead className="bg-surface-2 text-xs font-bold uppercase tracking-[0.08em] text-ink-soft">
                <tr>
                  <th className="px-4 py-3">{t('cls.student')}</th>
                  <th className="px-3 py-3">{t('ex.r.score')}</th>
                  <th className="px-3 py-3">{t('ex.r.time')}</th>
                  <th className="px-3 py-3">{t('ex.r.flags')}</th>
                  <th className="px-3 py-3" />
                </tr>
              </thead>
              <tbody>
                {(data?.rows ?? []).map(r => {
                  const pct = r.score != null && r.total ? Math.round((r.score / r.total) * 100) : null
                  return (
                    <tr key={r.userId} className="border-t border-line align-middle">
                      <td className="px-4 py-3">
                        <p className="m-0 font-bold text-ink">{r.name}</p>
                        <p className="m-0 font-mono text-xs text-ink-soft">{r.login}</p>
                      </td>
                      <td className="w-56 px-3 py-3">
                        {r.status === 'finished' && pct !== null
                          ? <ProgressBar value={pct / 100} size="xs" tone={pct >= 70 ? 'ok' : pct >= 40 ? 'warn' : 'danger'} label={t('ex.r.score')} valueText={`${r.score}/${r.total} · ${pct}%`} />
                          : <Badge tone={r.status === 'in_progress' ? 'brand' : 'neutral'} dot={r.status === 'in_progress'}>{t(`ex.r.status.${r.status}`)}</Badge>}
                      </td>
                      <td className="whitespace-nowrap px-3 py-3 text-xs text-ink-soft">
                        {r.startedAt ? fmt(r.startedAt, true) : '—'}
                        {r.finishedAt && ` · ${t('ex.min', { n: minutes(r.startedAt, r.finishedAt) ?? 0 })}`}
                      </td>
                      <td className="px-3 py-3">
                        {r.events
                          ? (
                            <span className="inline-flex items-start gap-1.5 text-xs text-danger">
                              <ShieldAlert aria-hidden="true" className="mt-px size-4 shrink-0" />
                              <span>{Object.entries(r.eventTypes ?? {}).map(([k, n]) => `${t(`ex.ev.${k}`)} ×${n}`).join(', ')}</span>
                            </span>
                          )
                          : r.status !== 'not_started' ? <span className="text-xs text-ok">✓</span> : null}
                      </td>
                      <td className="px-3 py-3 text-right">
                        {r.status !== 'not_started' && (
                          <button
                            type="button" title={t('ex.r.retry')} aria-label={t('ex.r.retry')}
                            onClick={() => {
                              if (window.confirm(t('ex.r.retryConfirm', { name: r.name }))) {
                                void api(`/tests/${testId}/attempts/${r.userId}`, { method: 'DELETE' }).then(load).catch(e => setError(errorText(e)))
                              }
                            }}
                            className={cn('inline-flex size-8 items-center justify-center rounded-[8px] text-ink-soft hover:bg-ink/[0.06] hover:text-brand [&_svg]:size-4', focusRing)}
                          ><RotateCcw aria-hidden="true" /></button>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </Card>

        {perQuestion.some(p => p.pct !== null) && (
          <section className="mt-8">
            <h2 className="m-0 text-xl font-extrabold text-ink">{t('ex.r.byQuestion')}</h2>
            <ol className="m-0 mt-3 grid list-none gap-2 p-0">
              {perQuestion.map(({ n, q, pct }) => (
                <li key={q.id}>
                  <Card padding="sm" className="flex items-center gap-4">
                    <span className="w-7 shrink-0 text-center font-mono text-sm font-bold text-ink-soft">{n}</span>
                    <div className="min-w-0 flex-1">
                      <p className="m-0 text-sm font-semibold text-ink">{tr(q.text)}</p>
                      <p className="m-0 text-xs text-ink-soft">✓ {tr(q.options[q.correct])}</p>
                    </div>
                    {pct !== null && <Badge tone={pct >= 70 ? 'ok' : pct >= 40 ? 'warn' : 'danger'}>{t('ex.r.rightPct', { n: pct })}</Badge>}
                  </Card>
                </li>
              ))}
            </ol>
          </section>
        )}
      </main>
    </div>
  )
}
