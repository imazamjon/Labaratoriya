// Equipment catalogue: every lab device with how to use it, and a try page for each.
import { Link } from 'react-router-dom'
import { ArrowRight, Shield } from 'lucide-react'
import { useT, useTr } from '../i18n'
import { DEVICE_KINDS } from '../lab/equipment/catalog'
import { equipment } from '../lab/equipment/registry'
import { AppHeader, Card, cn, focusRing } from '../ui'

export default function Equipment() {
  const t = useT()
  const tr = useTr()
  return (
    <div className="min-h-dvh bg-canvas text-ink">
      <AppHeader crumbs={[{ label: t('nav.home'), to: '/' }, { label: t('dash.devices') }]} />
      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-6">
          <h1 className="m-0 text-3xl font-extrabold text-ink">{t('dash.devices')}</h1>
          <p className="mb-0 mt-1 max-w-2xl text-sm text-ink-soft">{t('dash.devices.lead')}</p>
        </div>
          <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {DEVICE_KINDS.map(kind => {
              const def = equipment[kind]
              const { w, h } = def.size
              return (
                <li key={kind} className="flex">
                  <Card as="article" className="relative flex w-full flex-col gap-3">
                    <div className="flex items-start gap-4">
                      <div className="flex h-24 w-20 shrink-0 items-center justify-center rounded-xl bg-canvas ring-1 ring-line">
                        <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMid meet" className="size-full p-1" role="img" aria-label={tr(def.name)}>
                          <def.View id={`dash-${kind}`} />
                        </svg>
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="m-0 font-display text-lg font-bold leading-snug text-ink">{tr(def.name)}</h3>
                        <p className="mb-0 mt-1 text-[13px] leading-snug text-ink-soft">{t(`device.${kind}.purpose`)}</p>
                      </div>
                    </div>
                    <div>
                      <p className="m-0 text-xs font-bold uppercase tracking-[0.12em] text-ink-soft">{t('dash.devices.how')}</p>
                      <ol className="m-0 mt-1.5 flex list-decimal flex-col gap-1 pl-5 text-[13px] leading-snug text-ink">
                        <li>{t(`device.${kind}.s1`)}</li>
                        <li>{t(`device.${kind}.s2`)}</li>
                        <li>{t(`device.${kind}.s3`)}</li>
                      </ol>
                    </div>
                    <p className="m-0 flex gap-2 rounded-lg bg-danger-soft/60 p-2.5 text-[12px] leading-snug text-ink">
                      <Shield aria-hidden="true" className="mt-px size-3.5 shrink-0 text-danger" />
                      <span><span className="font-bold">{t('dash.devices.safety')}: </span>{t(`device.${kind}.safety`)}</span>
                    </p>
                    <Link
                      to={`/qurilmalar/${kind}`}
                      className={cn('mt-auto inline-flex items-center gap-1.5 self-start rounded-md text-sm font-bold text-brand hover:underline', focusRing)}
                    >
                      {t('dash.devices.try')}
                      <ArrowRight aria-hidden="true" className="size-4" />
                    </Link>
                  </Card>
                </li>
              )
            })}
          </ul>
      </main>
    </div>
  )
}
