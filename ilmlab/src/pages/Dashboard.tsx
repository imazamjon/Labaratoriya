// Design agent owns this page: ZehnUp home (hero, continue card, subjects).
import { Link } from 'react-router-dom'
import { ArrowRight, Atom, Clock, Dna, FlaskConical, HeartPulse, Languages, Lock, Sigma, Users, WifiOff, type LucideIcon } from 'lucide-react'
import type { SubjectDef } from '../contracts/types'
import { lessons, subjects } from '../content/chemistry'
import { simulations } from '../content/simulations'
import { physicsLabs } from '../content/physics'
import { labsOf } from '../content/biology'
import { useT, useTr } from '../i18n'
import { useVisitCount } from '../stats/visits'
import { FlaskTileArt, PortalArt } from '../assets/art'
import {
  AppHeader, Badge, ButtonLink, Card, CornerBrackets, CornerMotif, GirihPattern, HoshiyaBand, IslimiBorder, Logo,
  PageOrnaments, PeshtoqArch, ProgressBar, ProgressRing, Rosette, SectionTitle, StarMedallion, buttonClass, cn, focusRing,
  lessonFraction, useProgress,
} from '../ui'

const subjectIcon: Record<SubjectDef['id'], LucideIcon> = { chemistry: FlaskConical, physics: Atom, biology: Dna, anatomy: HeartPulse, math: Sigma }
const labCount = (id: SubjectDef['id']) =>
  id === 'physics' ? physicsLabs.length : id === 'biology' ? labsOf('biology').length + simulations.biology.length : id === 'anatomy' ? labsOf('anatomy').length : 0

export default function Dashboard() {
  const t = useT()
  const tr = useTr()
  const progress = useProgress()
  const visits = useVisitCount()
  const sorted = [...lessons].sort((a, b) => a.order - b.order)
  const lessonCount = sorted.length
  const doneCount = sorted.filter(l => progress[l.id]?.done).length
  const totalMin = sorted.reduce((s, l) => s + l.durationMin, 0)

  // Most recently touched lesson that is not finished yet.
  const last = sorted
    .map(l => ({ lesson: l, p: progress[l.id] }))
    .filter(x => x.p && !x.p.done && x.p.updatedAt > 0)
    .sort((a, b) => b.p!.updatedAt - a.p!.updatedAt)[0]

  const chemistry = subjects.find(s => s.id === 'chemistry')
  const others = subjects.filter(s => s.id !== 'chemistry')

  return (
    <div className="relative isolate min-h-full overflow-x-clip bg-canvas">
      <PageOrnaments />
      <AppHeader />
      <main className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        {/* ── Hero ── */}
        <section className="relative mt-5 overflow-hidden rounded-[24px] border border-line bg-surface shadow-card sm:mt-8">
          <GirihPattern tone="brand" opacity={0.07} size={72} fade="left" />
          <CornerMotif position="tl" size={110} opacity={0.22} className="hidden sm:block" />
          <div className="relative grid items-center gap-8 px-5 pb-9 pt-9 sm:px-10 sm:py-10 md:grid-cols-[1.3fr_1fr]">
            <div className="animate-fade-up">
              <p className="m-0 text-xs font-bold uppercase tracking-[0.16em] text-gold">{t('app.tagline')}</p>
              <h1 className="mb-0 mt-3 max-w-[19ch] text-[34px] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[44px]">{t('dash.title')}</h1>
              <p className="mb-0 mt-4 max-w-xl text-[15px] leading-relaxed text-ink-soft sm:text-base">{t('dash.lead')}</p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <ButtonLink to="/chemistry" size="lg" iconRight={<ArrowRight aria-hidden="true" />} className="h-auto! min-h-12 py-3 text-left whitespace-normal!">
                  {t('dash.cta')}
                </ButtonLink>
              </div>
              <ul className="m-0 mt-6 flex list-none flex-wrap gap-x-5 gap-y-2 p-0 text-sm font-medium text-ink-soft">
                <li className="flex items-center gap-2"><FlaskConical aria-hidden="true" className="size-4 text-accent" />{t('common.lessonsCount', { n: lessonCount + labCount('physics') + labCount('biology') + labCount('anatomy') })}</li>
                <li className="flex items-center gap-2"><Languages aria-hidden="true" className="size-4 text-accent" />{t('dash.stat.langs')}</li>
                <li className="flex items-center gap-2"><WifiOff aria-hidden="true" className="size-4 text-accent" />{t('dash.stat.offline')}</li>
                {visits && (
                  <li className="flex animate-fade-up items-center gap-2"><Users aria-hidden="true" className="size-4 text-accent" />{t('dash.stat.visits', { n: visits })}</li>
                )}
              </ul>
            </div>
            <div className="relative hidden justify-center md:flex">
              <Rosette
                variant="kosa"
                spin
                className="absolute left-1/2 top-1/2 size-[420px] -translate-x-1/2 -translate-y-1/2 opacity-[0.09]"
              />
              <PeshtoqArch className="absolute left-1/2 top-1/2 h-[118%] w-auto -translate-x-1/2 -translate-y-1/2 aspect-[400/460]" opacity={0.28} />
              <PortalArt className="relative h-auto w-full max-w-[276px] drop-shadow-[0_14px_22px_rgb(14_42_77/0.14)]" />
            </div>
          </div>
          <IslimiBorder variant="band" tone="gold" height={6} opacity={0.32} />
        </section>

        {/* ── Continue ── */}
        {last && (
          <Card as="section" className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center" aria-labelledby="dash-continue">
            <CornerBrackets corners={['tl', 'br']} size={14} inset={5} opacity={0.55} />
            <StarMedallion tone="brand" size={52}>{last.lesson.order}</StarMedallion>
            <div className="min-w-0 flex-1">
              <SectionTitle as="h2" id="dash-continue">{t('dash.continue')}</SectionTitle>
              <p className="mb-0 mt-1.5 font-display text-lg font-bold leading-snug text-ink">{tr(last.lesson.title)}</p>
              <ProgressBar
                className="mt-2 max-w-md"
                value={lessonFraction(last.p)}
                label={t('common.progress')}
                valueText={t('common.stepOf', { n: Math.min(last.p!.stepIndex + 1, last.p!.total), total: last.p!.total })}
              />
            </div>
            <ButtonLink to={`/chemistry/${last.lesson.id}`} iconRight={<ArrowRight aria-hidden="true" />} className="self-start sm:self-center">
              {t('common.continue')}
            </ButtonLink>
          </Card>
        )}

        <HoshiyaBand medallion className="mt-10" />

        {/* ── Subjects ── */}
        <section className="mt-8" aria-labelledby="dash-subjects">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 id="dash-subjects" className="m-0 text-2xl font-extrabold text-ink">{t('dash.subjects')}</h2>
              <p className="mb-0 mt-1 text-sm text-ink-soft">{t('dash.subjects.lead')}</p>
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-[1.35fr_1fr]">
            {chemistry && (
              <Link
                to="/chemistry"
                className={cn(
                  'group relative block overflow-hidden rounded-card border border-line bg-surface p-5 shadow-card transition-[box-shadow,transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-raised sm:p-7',
                  focusRing,
                )}
              >
                <GirihPattern tone="gold" opacity={0.08} size={60} fade="radial" />
                <CornerMotif position="bl" size={72} opacity={0.22} />
                <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start">
                  <FlaskTileArt className="size-24 shrink-0 rounded-xl drop-shadow-[0_6px_12px_rgb(14_42_77/0.12)] sm:size-28" />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone="ok" dot>{t('common.open')}</Badge>
                      <Badge tone="neutral" icon={<FlaskConical aria-hidden="true" />}>{t('common.lessonsCount', { n: lessonCount })}</Badge>
                      {totalMin > 0 && <Badge tone="neutral" icon={<Clock aria-hidden="true" />}>{t('common.minutes', { n: totalMin })}</Badge>}
                    </div>
                    <h3 className="mb-0 mt-3 text-[28px] font-extrabold leading-tight text-ink">{tr(chemistry.name)}</h3>
                    <p className="mb-0 mt-1 text-[15px] font-medium text-brand">{tr(chemistry.tagline)}</p>
                    <p className="mb-0 mt-2 text-sm leading-relaxed text-ink-soft">{t('subject.chemistry.lead')}</p>
                  </div>
                </div>
                <div className="relative mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                  <div className="flex items-center gap-3">
                    <ProgressRing value={lessonCount ? doneCount / lessonCount : 0} size={48} tone="ok" label={t('common.progress')}>
                      <span className="text-[11px]">{doneCount}/{lessonCount}</span>
                    </ProgressRing>
                    <span className="text-sm font-medium text-ink-soft">{t('dash.completed', { done: doneCount, total: lessonCount })}</span>
                  </div>
                  <span className={buttonClass('primary', 'md', false, 'pointer-events-none')} aria-hidden="true">
                    {t('common.open')}
                    <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            )}

            <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-1">
              {others.map(s => {
                const Icon = subjectIcon[s.id]
                if (s.id === 'physics' || s.id === 'biology' || s.id === 'anatomy') {
                  return (
                    <li key={s.id}>
                      <Link to={`/${s.id}`} className={cn('flex h-full flex-wrap items-center gap-3 rounded-card border border-line bg-surface p-4 shadow-card hover:shadow-raised', focusRing)}>
                        <StarMedallion tone="brand" size={48}><Icon aria-hidden="true" className="size-5" /></StarMedallion>
                        <div className="min-w-0 flex-1">
                          <p className="m-0 font-display text-lg font-bold text-ink">{tr(s.name)}</p>
                          <p className="m-0 text-[13px] text-ink-soft">{tr(s.tagline)}</p>
                        </div>
                        <Badge tone="ok">{t('common.lessonsCount', { n: labCount(s.id) })}</Badge>
                        <ArrowRight className="size-4 text-brand" aria-hidden="true" />
                      </Link>
                    </li>
                  )
                }
                return (
                  <li key={s.id} aria-disabled="true" className="relative flex items-center gap-4 overflow-hidden rounded-card border border-line bg-surface/80 p-4 sm:flex-col sm:items-start lg:flex-row lg:items-center">
                    <CornerBrackets corners={['tr', 'bl']} size={16} inset={6} opacity={0.5} />
                    <StarMedallion tone="muted" size={48}>
                      <Icon aria-hidden="true" className="size-5" />
                    </StarMedallion>
                    <div className="min-w-0 flex-1">
                      <p className="m-0 font-display text-lg font-bold text-ink-soft">{tr(s.name)}</p>
                      <p className="m-0 text-[13px] text-ink-soft">{tr(s.tagline)}</p>
                    </div>
                    <Badge tone="gold" icon={<Lock aria-hidden="true" />}>{t('common.soon')}</Badge>
                  </li>
                )
              })}
            </ul>
          </div>
        </section>

        <div className="relative mt-10 h-40 overflow-hidden rounded-3xl ring-1 ring-line" aria-hidden="true">
          <GirihPattern tone="brand" opacity={0.14} size={80} fade="radial" className="absolute inset-0 size-full" />
          <div className="absolute inset-0 flex items-center justify-center"><Rosette variant="suzani" size={120} opacity={0.5} spin /></div>
        </div>

        {/* ── Periodic table (#/davriy-jadval) ── */}
        <section className="mt-10 flex flex-col items-start gap-3 rounded-2xl bg-surface-2 p-6 ring-1 ring-line" aria-labelledby="dash-pt">
          <h2 id="dash-pt" className="m-0 text-2xl font-extrabold text-ink">{t('dash.pt')}</h2>
          <p className="m-0 max-w-2xl text-sm text-ink-soft">{t('dash.pt.lead')}</p>
          <Link to="/davriy-jadval" className={cn('inline-flex items-center gap-1.5 rounded-md text-sm font-bold text-brand hover:underline', focusRing)}>
            {t('dash.pt.open')}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </section>

        {/* ── Equipment: every device lives on its own page (#/qurilmalar) ── */}
        <section className="mt-10 flex flex-col items-start gap-3 rounded-2xl bg-surface-2 p-6 ring-1 ring-line" aria-labelledby="dash-devices">
          <h2 id="dash-devices" className="m-0 text-2xl font-extrabold text-ink">{t('dash.devices')}</h2>
          <p className="m-0 max-w-2xl text-sm text-ink-soft">{t('dash.devices.lead')}</p>
          <Link to="/qurilmalar" className={cn('inline-flex items-center gap-1.5 rounded-md text-sm font-bold text-brand hover:underline', focusRing)}>
            {t('dash.devices.all')}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </section>

        {/* ── Footer ── */}
        <footer className="mt-10 text-center">
          <HoshiyaBand medallion className="mx-auto max-w-xl" />
          <div className="mt-5 flex justify-center"><Logo size="sm" /></div>
          <p className="mb-0 mt-3 text-sm text-ink-soft">{t('dash.footer')}</p>
          <p className="mb-0 mt-1 text-xs text-ink-soft">{t('dash.footer.private')}</p>
          <section aria-labelledby="project-founder" className="mt-5">
            <h2 id="project-founder" className="mb-1 text-sm font-semibold text-ink">{t('dash.footer.founder')}</h2>
            <p className="m-0 text-sm text-ink-soft">Abdullayev Azamjon</p>
            <a href="https://t.me/azamjonbro" className={cn('mt-1 inline-block rounded-sm text-sm text-ink underline underline-offset-4', focusRing)}>
              Telegram · @azamjonbro
            </a>
          </section>
          <p className="mb-0 mt-5 text-xs text-ink-soft">© {new Date().getFullYear()} IlmLab. {t('dash.footer.rights')}</p>
        </footer>
      </main>
    </div>
  )
}
