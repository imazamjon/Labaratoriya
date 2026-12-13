// Design agent owns this page: chemistry lesson list.
import { ArrowRight, Clock, Play, RotateCcw, ShieldCheck } from 'lucide-react'
import type { Lesson } from '../contracts/types'
import { lessons, subjects } from '../content/chemistry'
import { useT, useTr } from '../i18n'
import { FlaskTileArt } from '../assets/art'
import {
  AppHeader, Badge, ButtonLink, Card, CornerBrackets, GirihPattern, HoshiyaBand, IslimiBorder, PageOrnaments, ProgressBar, ProgressRing, Skeleton, SkeletonText,
  StarMedallion, cn, lessonFraction, lessonStatus, useCardLink, useProgress, type BadgeTone, type LessonProgress, type MedallionTone,
} from '../ui'

/** Placeholder rows shown only while no lessons are loaded yet (lesson count comes from content). */
const SKELETON_ROWS = 3
const levelTone: Record<Lesson['level'], BadgeTone> = { basic: 'accent', intermediate: 'brand', advanced: 'gold' }

export default function SubjectPage() {
  const t = useT()
  const tr = useTr()
  const progress = useProgress()
  const chemistry = subjects.find(s => s.id === 'chemistry')
  const sorted = [...lessons].sort((a, b) => a.order - b.order)
  const lessonCount = sorted.length
  const missing = sorted.length === 0 ? SKELETON_ROWS : 0
  const doneCount = sorted.filter(l => progress[l.id]?.done).length
  const totalMin = sorted.reduce((s, l) => s + l.durationMin, 0)
  const name = chemistry ? tr(chemistry.name) : ''

  return (
    <div className="relative isolate min-h-full overflow-x-clip bg-canvas">
      <PageOrnaments spin={false} />
      <AppHeader crumbs={[{ label: t('nav.home'), to: '/' }, { label: name }]} />
      <main className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        {/* ── Intro ── */}
        <section className="relative mt-5 overflow-hidden rounded-[24px] border border-line bg-surface shadow-card sm:mt-8">
          <GirihPattern tone="brand" opacity={0.06} size={64} fade="left" />
          <div className="relative flex flex-col gap-6 p-5 sm:flex-row sm:items-center sm:p-8">
            <FlaskTileArt className="size-24 shrink-0 drop-shadow-[0_10px_18px_rgb(14_42_77/0.22)] sm:size-32" />
            <div className="min-w-0 flex-1">
              <p className="m-0 text-xs font-bold uppercase tracking-[0.16em] text-gold">{chemistry ? tr(chemistry.tagline) : ''}</p>
              <h1 className="mb-0 mt-2 text-[34px] font-extrabold leading-tight text-ink sm:text-[40px]">{name}</h1>
              <p className="mb-0 mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-soft">{t('subject.chemistry.lead')}</p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <Badge tone="neutral" size="md">{t('common.lessonsCount', { n: lessonCount })}</Badge>
                {totalMin > 0 && <Badge tone="neutral" size="md" icon={<Clock aria-hidden="true" />}>{t('subject.totalTime', { n: totalMin })}</Badge>}
                <ButtonLink to="/davriy-jadval" variant="secondary" size="sm" iconRight={<ArrowRight aria-hidden="true" />}>
                  {t('dash.pt.open')}
                </ButtonLink>
              </div>
              <p className="mb-0 mt-3 flex items-start gap-2 text-sm font-medium text-ok">
                <ShieldCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                {t('subject.safetyNote')}
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-3 sm:flex-col sm:gap-2">
              <ProgressRing value={lessonCount ? doneCount / lessonCount : 0} size={84} thickness={7} tone="ok" label={t('common.progress')}>
                <span className="text-base">{doneCount}/{lessonCount}</span>
              </ProgressRing>
              <span className="text-xs font-bold uppercase tracking-[0.12em] text-ink-soft">{t('common.progress')}</span>
            </div>
          </div>
          <IslimiBorder variant="band" tone="gold" height={10} opacity={0.5} />
        </section>

        <HoshiyaBand className="mt-8" opacity={0.5} />

        {/* ── Lessons ── */}
        <section className="mt-6" aria-labelledby="subject-lessons">
          <div className="mb-4 flex items-center gap-3">
            <h2 id="subject-lessons" className="m-0 text-2xl font-extrabold text-ink">{t('common.lessons')}</h2>
            <IslimiBorder tone="gold" className="flex-1" opacity={0.7} />
          </div>
          {sorted.length === 0 && <p className="sr-only" aria-live="polite">{t('subject.loading')}</p>}
          <ol className="m-0 grid list-none gap-4 p-0">
            {sorted.map((l, i) => (
              <LessonRow key={l.id} lesson={l} p={progress[l.id]} delay={i * 50} />
            ))}
            {Array.from({ length: missing }, (_, i) => (
              <li key={`sk${i}`} aria-hidden="true">
                <Card className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <StarMedallion tone="muted" size={52}>{sorted.length + i + 1}</StarMedallion>
                  <div className="min-w-0 flex-1 space-y-3">
                    <Skeleton className="h-3 w-24" rounded="full" />
                    <Skeleton className="h-5 w-3/5" />
                    <SkeletonText lines={2} className="max-w-xl" />
                  </div>
                  <Skeleton className="h-10 w-32 shrink-0" />
                </Card>
              </li>
            ))}
          </ol>
        </section>
      </main>
    </div>
  )
}

function LessonRow({ lesson, p, delay }: { lesson: Lesson; p?: LessonProgress; delay: number }) {
  const t = useT()
  const tr = useTr()
  const status = lessonStatus(p)
  const medal: MedallionTone = status === 'done' ? 'ok' : status === 'inProgress' ? 'brand' : 'gold'
  const statusBadge =
    status === 'done' ? <Badge tone="ok" dot>{t('subject.status.done')}</Badge>
    : status === 'inProgress' ? <Badge tone="brand" dot>{t('subject.status.inProgress')}</Badge>
    : <Badge tone="gold" dot>{t('subject.status.new')}</Badge>
  const titleId = `lesson-${lesson.id}`
  const cardLink = useCardLink(`/chemistry/${lesson.id}`)

  return (
    <li className="animate-fade-up" style={{ animationDelay: `${delay}ms` }}>
      <Card interactive onClick={cardLink.onClick} className={cn('flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5', cardLink.className)}>
        <CornerBrackets corners={['tl', 'br']} size={14} inset={5} opacity={0.45} />
        <StarMedallion tone={medal} size={56} label={t('common.lessonN', { n: String(lesson.order) })}>{lesson.order}</StarMedallion>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-[0.12em] text-ink-soft">{t('common.lessonN', { n: String(lesson.order) })}</span>
            {statusBadge}
          </div>
          <h3 id={titleId} className="mb-0 mt-1.5 text-lg font-bold leading-snug text-ink sm:text-xl">{tr(lesson.title)}</h3>
          <p className="mb-0 mt-1 line-clamp-2 text-sm leading-relaxed text-ink-soft">{tr(lesson.summary)}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Badge tone="neutral" icon={<Clock aria-hidden="true" />}>{t('common.minutes', { n: lesson.durationMin })}</Badge>
            <Badge tone={levelTone[lesson.level]}>{t(`level.${lesson.level}`)}</Badge>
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
            <ButtonLink to={`/chemistry/${lesson.id}`} variant="secondary" icon={<RotateCcw aria-hidden="true" />} aria-describedby={titleId}>
              {t('subject.repeat')}
            </ButtonLink>
          ) : status === 'inProgress' ? (
            <ButtonLink to={`/chemistry/${lesson.id}`} iconRight={<ArrowRight aria-hidden="true" />} aria-describedby={titleId}>
              {t('common.continue')}
            </ButtonLink>
          ) : (
            <ButtonLink to={`/chemistry/${lesson.id}`} icon={<Play aria-hidden="true" />} aria-describedby={titleId}>
              {t('common.start')}
            </ButtonLink>
          )}
        </div>
      </Card>
    </li>
  )
}
