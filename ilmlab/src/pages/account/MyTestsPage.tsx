// Student: tests of my class (#/testlar) — what is open, what I submitted and my score.
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ClipboardCheck, Clock, Lock } from 'lucide-react'
import { api, type MyTest } from '../../account/api'
import { useT } from '../../i18n'
import { AppHeader, Badge, Card, PageOrnaments, buttonClass } from '../../ui'
import { ErrorNote, useErrorText, useFormatDate } from './shared'

export default function MyTestsPage() {
  const t = useT()
  const fmt = useFormatDate()
  const errorText = useErrorText()
  const [tests, setTests] = useState<MyTest[] | null>(null)
  const [error, setError] = useState('')

  useEffect(() => { void api<{ tests: MyTest[] }>('/my/tests').then(r => setTests(r.tests)).catch(e => setError(errorText(e))) }, [])

  return (
    <div className="relative isolate min-h-full bg-canvas">
      <PageOrnaments />
      <AppHeader crumbs={[{ label: t('ex.myTests') }]} />
      <main className="mx-auto max-w-3xl px-4 pb-16 pt-6 sm:px-6 sm:pt-8">
        <h1 className="m-0 text-3xl font-extrabold tracking-tight text-ink">{t('ex.myTests')}</h1>
        <div className="mt-4"><ErrorNote>{error}</ErrorNote></div>
        {tests && tests.length === 0 && <Card className="mt-4" padding="lg"><p className="m-0 text-center text-sm text-ink-soft">{t('ex.s.empty')}</p></Card>}
        <ul className="m-0 mt-4 grid list-none gap-3 p-0">
          {(tests ?? []).map(x => {
            const a = x.attempt
            const pct = a?.finished && a.score != null && a.total ? Math.round((a.score / a.total) * 100) : null
            return (
              <li key={x.id}>
                <Card padding="md" className="flex flex-wrap items-center gap-4">
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand"><ClipboardCheck aria-hidden="true" className="size-5" /></span>
                  <div className="min-w-0 flex-1">
                    <p className="m-0 flex flex-wrap items-center gap-2 text-base font-extrabold text-ink">
                      {x.title}
                      <Badge tone={x.kind === 'exam' ? 'gold' : 'brand'} size="sm">{t(`ex.kind.${x.kind}`)}</Badge>
                    </p>
                    <p className="m-0 mt-1 flex flex-wrap items-center gap-1 text-xs text-ink-soft">
                      <Clock aria-hidden="true" className="size-3.5" />
                      {t('ex.nq', { n: x.questions })} · {x.durationMin ? t('ex.min', { n: x.durationMin }) : t('ex.noLimit')}
                      {x.state === 'scheduled' && x.opensAt && ` · ${t('ex.from', { date: fmt(x.opensAt, true) })}`}
                      {x.state === 'open' && x.closesAt && ` · ${t('ex.until', { date: fmt(x.closesAt, true) })}`}
                    </p>
                  </div>
                  {a?.finished
                    ? (
                      <div className="flex items-center gap-3">
                        <span className="text-right">
                          <span className="block text-xl font-extrabold text-ink">{a.score}/{a.total}</span>
                          {pct !== null && <span className="block text-xs font-bold text-ink-soft">{pct}%</span>}
                        </span>
                        <Link to={`/testlar/${x.id}`} className={buttonClass('soft', 'sm')}>{t('ex.s.view')}</Link>
                      </div>
                    )
                    : x.state === 'open'
                      ? <Link to={`/testlar/${x.id}`} className={buttonClass('primary', 'md')}>{a ? t('ex.s.continue') : t('ex.s.start')}</Link>
                      : x.state === 'scheduled'
                        ? <Badge tone="neutral"><Lock aria-hidden="true" className="size-3" />{t('ex.s.notOpen')}</Badge>
                        : <Badge tone="danger">{t('ex.s.missed')}</Badge>}
                </Card>
              </li>
            )
          })}
        </ul>
      </main>
    </div>
  )
}
