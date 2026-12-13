// Biology (grade 7) and human anatomy (grade 8) lab lists — same layout as the physics subject page.
import { Link } from 'react-router-dom'
import { ArrowRight, Clock, FlaskConical, HeartPulse, Leaf, Microscope, Play, RotateCcw } from 'lucide-react'
import { bioProgressId, labsOf, type BioLab, type BioSubject } from '../content/biology'
import { subjects } from '../content/chemistry'
import { simulations } from '../content/simulations'
import { useT, useTr } from '../i18n'
import {
  AppHeader, Badge, ButtonLink, Card, CornerBrackets, GirihPattern, HoshiyaBand, IslimiBorder, PageOrnaments, ProgressBar, ProgressRing,
  StarMedallion, cn, focusRing, lessonFraction, lessonStatus, useCardLink, useProgress, type BadgeTone, type LessonProgress, type MedallionTone,
} from '../ui'

const levelTone: Record<BioLab['level'], BadgeTone> = { basic: 'accent', intermediate: 'brand', advanced: 'gold' }

export default function BioSubjectPage({ subject }: { subject: BioSubject }) {
  const t = useT()
  const tr = useTr()
  const progress = useProgress()
  const def = subjects.find(s => s.id === subject)
  const labs = labsOf(subject)
  const count = labs.length
  const doneCount = labs.filter(l => progress[bioProgressId(subject, l.id)]?.done).length
  const totalMin = labs.reduce((s, l) => s + l.durationMin, 0)
  const name = def ? tr(def.name) : ''
  const Icon = subject === 'anatomy' ? HeartPulse : Leaf
  const extras = subject === 'biology' ? simulations.biology : []

  return (
    <div className="relative isolate min-h-full overflow-x-clip bg-canvas">
      <PageOrnaments spin={false} />
      <AppHeader crumbs={[{ label: t('nav.home'), to: '/' }, { label: name }]} />
      <main className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <section className="relative mt-5 overflow-hidden rounded-[24px] border border-line bg-surface shadow-card sm:mt-8">
          <GirihPattern tone="brand" opacity={0.06} size={64} fade="left" />
          <div className="relative flex flex-col gap-6 p-5 sm:flex-row sm:items-center sm:p-8">
            <div className="grid size-24 shrink-0 place-items-center rounded-[28px] bg-gradient-to-br from-accent to-brand text-white shadow-[0_10px_18px_rgb(14_42_77/0.22)] ring-4 ring-gold/40 sm:size-32">
              <Icon aria-hidden="true" className="size-12 sm:size-16" strokeWidth={1.6} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="m-0 text-xs font-bold uppercase tracking-[0.16em] text-gold">{def ? tr(def.tagline) : ''}</p>
              <h1 className="mb-0 mt-2 text-[34px] font-extrabold leading-tight text-ink sm:text-[40px]">{name}</h1>
              <p className="mb-0 mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-soft">{t(`bio.lead.${subject}`)}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge tone="neutral" size="md">{t('common.lessonsCount', { n: count })}</Badge>
                {totalMin > 0 && <Badge tone="neutral" size="md" icon={<Clock aria-hidden="true" />}>{t('subject.totalTime', { n: totalMin })}</Badge>}
              </div>
              <p className="mb-0 mt-3 flex items-start gap-2 text-sm font-medium text-ok">
                <Microscope aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                {t('bio.note')}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-3 sm:flex-col sm:gap-2">
              <ProgressRing value={count ? doneCount / count : 0} size={84} thickness={7} tone="ok" label={t('common.progress')}>
                <span className="text-base">{doneCount}/{count}</span>
              </ProgressRing>
              <span className="text-xs font-bold uppercase tracking-[0.12em] text-ink-soft">{t('common.progress')}</span>
            </div>
          </div>
          <IslimiBorder variant="band" tone="gold" height={10} opacity={0.5} />
        </section>

        <HoshiyaBand className="mt-8" opacity={0.5} />

        <section className="mt-6" aria-labelledby={`${subject}-labs`}>
          <div className="mb-1 flex items-center gap-3">
            <h2 id={`${subject}-labs`} className="m-0 text-2xl font-extrabold text-ink">{t(`bio.group.${subject}`)}</h2>
            <IslimiBorder tone="gold" className="flex-1" opacity={0.7} />
          </div>
          <p className="mb-4 mt-0 text-sm text-ink-soft">{t(`bio.group.${subject}.lead`)}</p>
          <ol className="m-0 grid list-none gap-4 p-0">
            {labs.map((l, i) => <LabRow key={l.id} lab={l} p={progress[bioProgressId(subject, l.id)]} delay={i * 50} />)}
          </ol>
        </section>

        {extras.length > 0 && (
          <section className="mt-12" aria-labelledby={`${subject}-extra`}>
            <HoshiyaBand className="mb-8" opacity={0.5} />
            <div className="mb-1 flex items-center gap-3">
              <h2 id={`${subject}-extra`} className="m-0 text-2xl font-extrabold text-ink">{t('bio.group.extra')}</h2>
              <IslimiBorder tone="gold" className="flex-1" opacity={0.7} />
            </div>
            <p className="mb-4 mt-0 text-sm text-ink-soft">{t('bio.group.extra.lead')}</p>
            <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-3">
              {extras.map(s => (
                <li key={s.id}>
                  <Link to={`/${subject}/sim/${s.id}`} className={cn('flex h-full items-start gap-3 rounded-card border border-line bg-surface p-4 shadow-card transition-shadow hover:shadow-raised', focusRing)}>
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent"><FlaskConical aria-hidden="true" className="size-5" /></span>
                    <span className="min-w-0">
                      <span className="block font-bold text-ink">{tr(s.title)}</span>
                      <span className="mt-1 line-clamp-2 block text-sm text-ink-soft">{tr(s.task)}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
    </div>
  )
}

export function bioCaption(t: (key: string, vars?: Record<string, string | number>) => string, lab: BioLab) {
  return lab.subject === 'biology'
    ? `${t('bio.topicN', { n: lab.topic })} · ${t(lab.kind === 'practice' ? 'bio.practice' : 'bio.labWork')}`
    : t('bio.labN', { n: lab.topic })
}

function LabRow({ lab, p, delay }: { lab: BioLab; p?: LessonProgress; delay: number }) {
  const t = useT()
  const tr = useTr()
  const status = lessonStatus(p)
  const medal: MedallionTone = status === 'done' ? 'ok' : status === 'inProgress' ? 'brand' : 'gold'
  const statusBadge =
    status === 'done' ? <Badge tone="ok" dot>{t('subject.status.done')}</Badge>
    : status === 'inProgress' ? <Badge tone="brand" dot>{t('subject.status.inProgress')}</Badge>
    : <Badge tone="gold" dot>{t('subject.status.new')}</Badge>
  const titleId = `bio-lab-${lab.id}`
  const to = `/${lab.subject}/${lab.id}`
  const caption = bioCaption(t, lab)
  const cardLink = useCardLink(to)

  return (
    <li className="animate-fade-up" style={{ animationDelay: `${delay}ms` }}>
      <Card interactive onClick={cardLink.onClick} className={cn('flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5', cardLink.className)}>
        <CornerBrackets corners={['tl', 'br']} size={14} inset={5} opacity={0.45} />
        <StarMedallion tone={medal} size={56} label={caption}>{lab.topic}</StarMedallion>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-[0.12em] text-ink-soft">{caption}</span>
            {statusBadge}
          </div>
          <h3 id={titleId} className="mb-0 mt-1.5 text-lg font-bold leading-snug text-ink sm:text-xl">{tr(lab.title)}</h3>
          <p className="mb-0 mt-1 line-clamp-2 text-sm leading-relaxed text-ink-soft">{tr(lab.summary)}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Badge tone="neutral" icon={<Clock aria-hidden="true" />}>{t('common.minutes', { n: lab.durationMin })}</Badge>
            <Badge tone={levelTone[lab.level]}>{t(`level.${lab.level}`)}</Badge>
            <Badge tone="neutral" className="font-mono">{lab.key}</Badge>
          </div>
          {status === 'inProgress' && p && (
            <ProgressBar
              className="mt-3 max-w-sm"
              value={lessonFraction(p)}
              label={t('common.progress')}
              valueText={t('common.stepOf', { n: Math.min(p.stepIndex + 1, p.total), total: p.total })}
            />
          )}
        </div>
        <div className="shrink-0">
          {status === 'done' ? (
            <ButtonLink to={to} variant="secondary" icon={<RotateCcw aria-hidden="true" />} aria-describedby={titleId}>{t('subject.repeat')}</ButtonLink>
          ) : status === 'inProgress' ? (
            <ButtonLink to={to} iconRight={<ArrowRight aria-hidden="true" />} aria-describedby={titleId}>{t('common.continue')}</ButtonLink>
          ) : (
            <ButtonLink to={to} icon={<Play aria-hidden="true" />} aria-describedby={titleId}>{t('common.start')}</ButtonLink>
          )}
        </div>
      </Card>
    </li>
  )
}
