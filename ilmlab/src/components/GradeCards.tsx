// Grade picker of a subject page: one card per grade (7, 8, 9) and optional extra cards (the demos).
import type { ReactNode } from 'react'
import { ArrowRight, Clock, Sparkles } from 'lucide-react'
import { useT } from '../i18n'
import { Badge, ButtonLink, Card, CornerBrackets, ProgressBar, StarMedallion, cn, useCardLink, type MedallionTone } from '../ui'

export interface GradeCardItem {
  key: string
  to: string
  /** Big medallion text: the grade number, or empty for an icon card. */
  mark?: string
  icon?: ReactNode
  title: string
  subtitle: string
  count: number
  minutes: number
  done: number
  tone?: MedallionTone
}

export function GradeCards({ items, className }: { items: GradeCardItem[]; className?: string }) {
  return (
    <ul className={cn('m-0 grid list-none gap-4 p-0 sm:grid-cols-2', items.length > 3 && 'lg:grid-cols-4', items.length === 3 && 'lg:grid-cols-3', className)}>
      {items.map((it, i) => <GradeCard key={it.key} it={it} delay={i * 60} />)}
    </ul>
  )
}

function GradeCard({ it, delay }: { it: GradeCardItem; delay: number }) {
  const t = useT()
  const soon = it.count === 0
  const link = useCardLink(it.to)
  const tone: MedallionTone = soon ? 'muted' : it.done >= it.count ? 'ok' : it.tone ?? 'brand'
  const titleId = `grade-${it.key}`
  return (
    <li className="animate-fade-up" style={{ animationDelay: `${delay}ms` }}>
      <Card
        interactive={!soon}
        onClick={soon ? undefined : link.onClick}
        className={cn('flex h-full flex-col gap-4', !soon && link.className, soon && 'opacity-70')}
      >
        <CornerBrackets corners={['tl', 'br']} size={14} inset={5} opacity={0.45} />
        <div className="flex items-center gap-4">
          <StarMedallion tone={tone} size={64} label={it.title}>
            {it.mark ?? it.icon ?? <Sparkles aria-hidden="true" className="size-6" />}
          </StarMedallion>
          <div className="min-w-0">
            <h3 id={titleId} className="m-0 text-xl font-extrabold leading-tight text-ink">{it.title}</h3>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {soon
                ? <Badge tone="gold">{t('grade.soon')}</Badge>
                : <Badge tone="neutral">{t('grade.labs', { n: it.count })}</Badge>}
              {it.minutes > 0 && <Badge tone="neutral" icon={<Clock aria-hidden="true" />}>{t('common.minutes', { n: it.minutes })}</Badge>}
            </div>
          </div>
        </div>
        <p className="m-0 flex-1 text-sm leading-relaxed text-ink-soft">{it.subtitle}</p>
        {!soon && (
          <ProgressBar
            value={it.count ? it.done / it.count : 0}
            label={t('common.progress')}
            valueText={t('grade.doneOf', { done: it.done, total: it.count })}
          />
        )}
        {!soon && (
          <ButtonLink to={it.to} variant="secondary" iconRight={<ArrowRight aria-hidden="true" />} aria-describedby={titleId} className="self-start">
            {t('grade.enter')}
          </ButtonLink>
        )}
      </Card>
    </li>
  )
}
