// Physics: /physics = grade picker (7, 8, 9); /physics/sinf/:grade = that grade's labs. Same look as the chemistry page.
import { Navigate, useParams } from 'react-router-dom'
import { ArrowRight, BookOpenCheck, Clock, Play, RotateCcw, Ruler } from 'lucide-react'
import type { Grade } from '../contracts/types'
import { physicsLabs, physicsLabsOfGrade, physicsProgressId, type PhysicsLab } from '../content/physics'
import { GRADES } from '../content/chemistry'
import { GradeCards } from '../components/GradeCards'
import { useHomeworkRecord } from '../components/Homework'
import { subjects } from '../content/chemistry'
import { useT, useTr } from '../i18n'
import { AtomTileArt } from '../assets/art'
import {
  AppHeader, Badge, ButtonLink, Card, CornerBrackets, GirihPattern, HoshiyaBand, IslimiBorder, PageOrnaments, ProgressBar, ProgressRing,
  StarMedallion, cn, lessonFraction, lessonStatus, useCardLink, useProgress, type BadgeTone, type LessonProgress, type MedallionTone,
} from '../ui'

const levelTone: Record<PhysicsLab['level'], BadgeTone> = { basic: 'accent', intermediate: 'brand', advanced: 'gold' }

export default function PhysicsSubjectPage() {
  const t = useT()
  const tr = useTr()
  const progress = useProgress()
  const params = useParams()
  const physics = subjects.find(s => s.id === 'physics')
  const gradeParam = params.grade ? Number(params.grade) : null
  if (gradeParam !== null && !GRADES.includes(gradeParam as Grade)) return <Navigate to="/physics" replace />
  const grade = gradeParam as Grade | null
  const labs = grade ? physicsLabsOfGrade(grade) : [...physicsLabs].sort((a, b) => a.order - b.order)
  const count = labs.length
  const doneCount = labs.filter(l => progress[physicsProgressId(l.id)]?.done).length
  const totalMin = labs.reduce((s, l) => s + l.durationMin, 0)
  const name = physics ? tr(physics.name) : ''

  return (
    <div className="relative isolate min-h-full overflow-x-clip bg-canvas">
      <PageOrnaments spin={false} />
      <AppHeader crumbs={grade
        ? [{ label: t('nav.home'), to: '/' }, { label: name, to: '/physics' }, { label: t('grade.n', { n: grade }) }]
        : [{ label: t('nav.home'), to: '/' }, { label: name }]} />
      <main className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        {/* ── Intro ── */}
        <section className="relative mt-5 overflow-hidden rounded-[24px] border border-line bg-surface shadow-card sm:mt-8">
          <GirihPattern tone="brand" opacity={0.06} size={64} fade="left" />
          <div className="relative flex flex-col gap-6 p-5 sm:flex-row sm:items-center sm:p-8">
            <AtomTileArt className="size-24 shrink-0 drop-shadow-[0_10px_18px_rgb(14_42_77/0.22)] sm:size-32" />
            <div className="min-w-0 flex-1">
              <p className="m-0 text-xs font-bold uppercase tracking-[0.16em] text-gold">{grade ? name : physics ? tr(physics.tagline) : ''}</p>
              <h1 className="mb-0 mt-2 text-[34px] font-extrabold leading-tight text-ink sm:text-[40px]">{grade ? t('grade.n', { n: grade }) : name}</h1>
              <p className="mb-0 mt-2 max-w-2xl text-[15px] leading-relaxed text-ink-soft">{grade ? t(`grade.phys.${grade}`) : t('physics.lead')}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Badge tone="neutral" size="md">{t('common.lessonsCount', { n: count })}</Badge>
                {totalMin > 0 && <Badge tone="neutral" size="md" icon={<Clock aria-hidden="true" />}>{t('subject.totalTime', { n: totalMin })}</Badge>}
              </div>
              <p className="mb-0 mt-3 flex items-start gap-2 text-sm font-medium text-ok">
                <Ruler aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                {t('physics.note')}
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

        {!grade && (
          <section className="mt-8" aria-labelledby="physics-grades">
            <div className="mb-2 flex items-center gap-3">
              <h2 id="physics-grades" className="m-0 text-2xl font-extrabold text-ink">{t('grade.pick')}</h2>
              <IslimiBorder tone="gold" className="flex-1" opacity={0.7} />
            </div>
            <p className="mb-4 mt-0 text-sm text-ink-soft">{t('grade.pickLead')}</p>
            <GradeCards
              items={GRADES.map(g => {
                const list = physicsLabsOfGrade(g)
                return {
                  key: `g${g}`, to: `/physics/sinf/${g}`, mark: String(g), title: t('grade.n', { n: g }), subtitle: t(`grade.phys.${g}`),
                  count: list.length, minutes: list.reduce((s, l) => s + l.durationMin, 0), done: list.filter(l => progress[physicsProgressId(l.id)]?.done).length,
                }
              })}
            />
          </section>
        )}

        {grade && (
          <>
            <HoshiyaBand className="mt-8" opacity={0.5} />
            <section className="mt-6" aria-labelledby="physics-labs">
              <div className="mb-4 flex items-center gap-3">
                <h2 id="physics-labs" className="m-0 text-2xl font-extrabold text-ink">{t('grade.labsTitle')}</h2>
                <IslimiBorder tone="gold" className="flex-1" opacity={0.7} />
              </div>
              {labs.length === 0 && <p className="m-0 rounded-[14px] border border-dashed border-line bg-surface p-6 text-center text-sm text-ink-soft">{t('grade.empty')}</p>}
              <ol className="m-0 grid list-none gap-4 p-0">
                {labs.map((l, i) => (
                  <LabRow key={l.id} lab={l} p={progress[physicsProgressId(l.id)]} delay={i * 50} />
                ))}
              </ol>
            </section>
          </>
        )}
      </main>
    </div>
  )
}

/** "12-mavzu · Laboratoriya ishi" for textbook labs, "1-dars" for extra labs. */
export function labCaption(t: (key: string, vars?: Record<string, string | number>) => string, lab: PhysicsLab) {
  return lab.topic ? `${t('physics.topicN', { n: String(lab.topic) })} · ${t(lab.practice ? 'physics.practice' : 'physics.labWork')}` : t('common.lessonN', { n: String(lab.order) })
}

function LabRow({ lab, p, delay }: { lab: PhysicsLab; p?: LessonProgress; delay: number }) {
  const t = useT()
  const tr = useTr()
  const status = lessonStatus(p)
  const medal: MedallionTone = status === 'done' ? 'ok' : status === 'inProgress' ? 'brand' : 'gold'
  const statusBadge =
    status === 'done' ? <Badge tone="ok" dot>{t('subject.status.done')}</Badge>
    : status === 'inProgress' ? <Badge tone="brand" dot>{t('subject.status.inProgress')}</Badge>
    : <Badge tone="gold" dot>{t('subject.status.new')}</Badge>
  const titleId = `physics-lab-${lab.id}`
  const to = `/physics/${lab.id}`
  const cardLink = useCardLink(to)
  const hw = useHomeworkRecord(physicsProgressId(lab.id))

  return (
    <li className="animate-fade-up" style={{ animationDelay: `${delay}ms` }}>
      <Card interactive onClick={cardLink.onClick} className={cn('flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5', cardLink.className)}>
        <CornerBrackets corners={['tl', 'br']} size={14} inset={5} opacity={0.45} />
        <StarMedallion tone={medal} size={56} label={labCaption(t, lab)}>{lab.topic ?? lab.order}</StarMedallion>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-[0.12em] text-ink-soft">{labCaption(t, lab)}</span>
            {statusBadge}
          </div>
          <h3 id={titleId} className="mb-0 mt-1.5 text-lg font-bold leading-snug text-ink sm:text-xl">{tr(lab.title)}</h3>
          <p className="mb-0 mt-1 line-clamp-2 text-sm leading-relaxed text-ink-soft">{tr(lab.summary)}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Badge tone="neutral" icon={<Clock aria-hidden="true" />}>{t('common.minutes', { n: lab.durationMin })}</Badge>
            <Badge tone={levelTone[lab.level]}>{t(`level.${lab.level}`)}</Badge>
            <Badge tone="neutral" className="font-mono">{lab.formula}</Badge>
            {!!lab.homework?.length && (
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
