// Chemistry: /chemistry = grade picker (7, 8, 9 + the demos); /chemistry/sinf/:grade and /chemistry/tajribalar = lesson list.
import { Navigate, useParams } from 'react-router-dom'
import { ArrowRight, BookOpenCheck, Clock, Play, RotateCcw, ShieldCheck, Sparkles } from 'lucide-react'
import type { Grade, Lesson } from '../contracts/types'
import { GRADES, demos, isDemo, lessons, lessonsOfGrade, subjects } from '../content/chemistry'
import { useT, useTr } from '../i18n'
import { GradeCards } from '../components/GradeCards'
import { useHomeworkRecord } from '../components/Homework'
import { FlaskTileArt } from '../assets/art'
import {
  AppHeader, Badge, ButtonLink, Card, CornerBrackets, GirihPattern, HoshiyaBand, IslimiBorder, PageOrnaments, ProgressBar, ProgressRing,
  StarMedallion, cn, lessonFraction, lessonStatus, useCardLink, useProgress, type BadgeTone, type LessonProgress, type MedallionTone,
} from '../ui'

const levelTone: Record<Lesson['level'], BadgeTone> = { basic: 'accent', intermediate: 'brand', advanced: 'gold' }

export default function SubjectPage({ view }: { view?: 'demos' }) {
  const t = useT()
  const tr = useTr()
  const progress = useProgress()
  const params = useParams()
  const chemistry = subjects.find(s => s.id === 'chemistry')
  const name = chemistry ? tr(chemistry.name) : ''
  const gradeParam = params.grade ? Number(params.grade) : null
  if (gradeParam !== null && !GRADES.includes(gradeParam as Grade)) return <Navigate to="/chemistry" replace />
  const grade = gradeParam as Grade | null
  const listMode = view === 'demos' || grade !== null
  const sorted = view === 'demos' ? demos() : grade ? lessonsOfGrade(grade) : lessons.filter(l => !isDemo(l))
  const lessonCount = sorted.length
  const doneCount = sorted.filter(l => progress[l.id]?.done).length
  const totalMin = sorted.reduce((s, l) => s + l.durationMin, 0)
  const listTitle = view === 'demos' ? t('demo.title') : grade ? t('grade.n', { n: grade }) : ''
  const crumbs = listMode
    ? [{ label: t('nav.home'), to: '/' }, { label: name, to: '/chemistry' }, { label: listTitle }]
    : [{ label: t('nav.home'), to: '/' }, { label: name }]
  const stat = (list: Lesson[]) => ({ count: list.length, minutes: list.reduce((s, l) => s + l.durationMin, 0), done: list.filter(l => progress[l.id]?.done).length })

  return (
    <div className="relative isolate min-h-full overflow-x-clip bg-canvas">
      <PageOrnaments spin={false} />
      <AppHeader crumbs={crumbs} />
      <main className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        {/* ── Intro ── */}
        <section className="relative mt-5 overflow-hidden rounded-[24px] border border-line bg-surface shadow-card sm:mt-8">
          <GirihPattern tone="brand" opacity={0.06} size={64} fade="left" />
          <div className="relative flex flex-col gap-6 p-5 sm:flex-row sm:items-center sm:p-8">
            <FlaskTileArt className="size-24 shrink-0 drop-shadow-[0_10px_18px_rgb(14_42_77/0.22)] sm:size-32" />
            <div className="min-w-0 flex-1">
              <p className="m-0 text-xs font-bold uppercase tracking-[0.16em] text-gold">{listMode ? name : chemistry ? tr(chemistry.tagline) : ''}</p>
              <h1 className="mb-0 mt-2 text-[34px] font-extrabold leading-tight text-ink sm:text-[40px]">{listMode ? listTitle : name}</h1>
              <p className="mb-0 mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-soft">
                {view === 'demos' ? t('demo.lead') : grade ? t(`grade.chem.${grade}`) : t('subject.chemistry.lead')}
              </p>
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

        {!listMode && (
          <section className="mt-8" aria-labelledby="subject-grades">
            <div className="mb-2 flex items-center gap-3">
              <h2 id="subject-grades" className="m-0 text-2xl font-extrabold text-ink">{t('grade.pick')}</h2>
              <IslimiBorder tone="gold" className="flex-1" opacity={0.7} />
            </div>
            <p className="mb-4 mt-0 text-sm text-ink-soft">{t('grade.pickLead')}</p>
            <GradeCards
              items={[
                ...GRADES.map(g => ({ key: `g${g}`, to: `/chemistry/sinf/${g}`, mark: String(g), title: t('grade.n', { n: g }), subtitle: t(`grade.chem.${g}`), ...stat(lessonsOfGrade(g)) })),
                { key: 'demos', to: '/chemistry/tajribalar', icon: <Sparkles aria-hidden="true" className="size-6" />, tone: 'gold' as const, title: t('demo.title'), subtitle: t('demo.lead'), ...stat(demos()) },
              ]}
            />
          </section>
        )}

        {listMode && <HoshiyaBand className="mt-8" opacity={0.5} />}

        {/* ── Lessons ── */}
        {listMode && <section className="mt-6" aria-labelledby="subject-lessons">
          <div className="mb-4 flex items-center gap-3">
            <h2 id="subject-lessons" className="m-0 text-2xl font-extrabold text-ink">{view === 'demos' ? t('demo.title') : t('grade.labsTitle')}</h2>
            <IslimiBorder tone="gold" className="flex-1" opacity={0.7} />
          </div>
          {sorted.length === 0 && <p className="m-0 rounded-[14px] border border-dashed border-line bg-surface p-6 text-center text-sm text-ink-soft">{t('grade.empty')}</p>}
          <ol className="m-0 grid list-none gap-4 p-0">
            {sorted.map((l, i) => (
              <LessonRow key={l.id} lesson={l} p={progress[l.id]} delay={i * 50} />
            ))}
          </ol>
        </section>}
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
  const hw = useHomeworkRecord(lesson.id)
  const caption = isDemo(lesson) ? t('demo.n', { n: lesson.order }) : t('common.lessonN', { n: String(lesson.order) })

  return (
    <li className="animate-fade-up" style={{ animationDelay: `${delay}ms` }}>
      <Card interactive onClick={cardLink.onClick} className={cn('flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5', cardLink.className)}>
        <CornerBrackets corners={['tl', 'br']} size={14} inset={5} opacity={0.45} />
        <StarMedallion tone={medal} size={56} label={caption}>{lesson.order}</StarMedallion>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-[0.12em] text-ink-soft">{caption}</span>
            {statusBadge}
          </div>
          <h3 id={titleId} className="mb-0 mt-1.5 text-lg font-bold leading-snug text-ink sm:text-xl">{tr(lesson.title)}</h3>
          <p className="mb-0 mt-1 line-clamp-2 text-sm leading-relaxed text-ink-soft">{tr(lesson.summary)}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Badge tone="neutral" icon={<Clock aria-hidden="true" />}>{t('common.minutes', { n: lesson.durationMin })}</Badge>
            <Badge tone={levelTone[lesson.level]}>{t(`level.${lesson.level}`)}</Badge>
            {isDemo(lesson) && <Badge tone="gold" icon={<Sparkles aria-hidden="true" />}>{t('demo.badge')}</Badge>}
            {!!lesson.homework?.length && (
              hw?.checked
                ? <Badge tone="ok" icon={<BookOpenCheck aria-hidden="true" />}>{t('grade.homeworkDone', { right: hw.right, total: hw.total })}</Badge>
                : <Badge tone="neutral" icon={<BookOpenCheck aria-hidden="true" />}>{t('grade.homework')}</Badge>
            )}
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
