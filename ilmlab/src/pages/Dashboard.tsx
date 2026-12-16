// Design agent owns this page: ZehnUp home (hero, continue card, subjects).
import { Link } from 'react-router-dom'
import { ArrowRight, Atom, Clock, Dna, FlaskConical, HeartPulse, Languages, Lock, Sigma, Users, WifiOff, type LucideIcon } from 'lucide-react'
import type { ComponentType, ReactNode, SVGProps } from 'react'
import type { LocalizedText, SubjectDef } from '../contracts/types'
import { lessons, subjects } from '../content/chemistry'
import { simulations } from '../content/simulations'
import { physicsLabs, physicsProgressId } from '../content/physics'
import { labsOf } from '../content/biology'
import { useT, useTr } from '../i18n'
import { useVisitCount } from '../stats/visits'
import { AtomTileArt, FlaskTileArt } from '../assets/art'
import { elements, type ElementCategory } from '../content/elements'
import { HeroSlider } from './HeroSlider'
import {
  AppHeader, Badge, ButtonLink, Card, CornerBrackets, CornerMotif, GirihPattern, HoshiyaBand, IslimiBorder, Logo,
  PageOrnaments, ProgressBar, ProgressRing, SectionTitle, StarMedallion, buttonClass, cn, focusRing,
  lessonFraction, useProgress,
} from '../ui'

const subjectIcon: Record<SubjectDef['id'], LucideIcon> = { chemistry: FlaskConical, physics: Atom, biology: Dna, anatomy: HeartPulse, math: Sigma }
const labCount = (id: SubjectDef['id']) =>
  id === 'physics' ? physicsLabs.length : id === 'biology' ? labsOf('biology').length + simulations.biology.length : id === 'anatomy' ? labsOf('anatomy').length : 0

interface SubjectCardData {
  id: 'chemistry' | 'physics'
  name: string
  tagline: string
  lead: string
  count: number
  minutes: number
  done: number
  Art: ComponentType<SVGProps<SVGSVGElement>>
}

const TOOLS = {
  title: { uz: 'Laboratoriya vositalari', ru: 'Инструменты лаборатории', en: 'Lab tools' },
  lead: {
    uz: 'Darsdan tashqari ham foydali: elementlar maʼlumotnomasi va har bir asbobning interaktiv qo‘llanmasi.',
    ru: 'Полезно и вне урока: справочник элементов и интерактивное руководство по каждому прибору.',
    en: 'Useful beyond the lessons: an element reference and an interactive guide to every device.',
  },
} satisfies Record<string, LocalizedText>

function SectionHead({ id, title, lead }: { id: string; title: string; lead: string }) {
  return (
    <div className="mb-4 flex items-end gap-4">
      <div className="min-w-0">
        <h2 id={id} className="m-0 text-2xl font-extrabold tracking-tight text-ink">{title}</h2>
        <p className="mb-0 mt-1 text-sm text-ink-soft">{lead}</p>
      </div>
      <div className="mb-2 hidden h-px flex-1 bg-gradient-to-r from-line-strong to-transparent sm:block" aria-hidden="true" />
    </div>
  )
}

function ToolCard({ to, title, lead, cta, art }: { to: string; title: string; lead: string; cta: string; art: ReactNode }) {
  return (
    <Link
      to={to}
      className={cn(
        'group relative flex items-center gap-5 overflow-hidden rounded-card border border-line bg-surface p-5 shadow-card transition-[box-shadow,transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-raised sm:p-6',
        focusRing,
      )}
    >
      <GirihPattern tone="brand" opacity={0.05} size={56} fade="left" />
      <div className="relative min-w-0 flex-1">
        <h3 className="m-0 text-xl font-extrabold text-ink">{title}</h3>
        <p className="mb-0 mt-1.5 line-clamp-3 text-sm leading-relaxed text-ink-soft">{lead}</p>
        <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-brand">
          {cta}
          <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
      <div className="relative hidden shrink-0 sm:block">{art}</div>
    </Link>
  )
}

const CAT: Record<ElementCategory, string> = {
  alkali: '#fb7185', alkaline: '#fb923c', transition: '#facc15', postTransition: '#34d399', metalloid: '#2dd4bf',
  nonmetal: '#38bdf8', halogen: '#818cf8', noble: '#a78bfa', lanthanide: '#a3e635', actinide: '#e879f9', unknown: '#94a3b8',
}

/** Tiny periodic table: one coloured cell per element (main 7 rows). */
function MiniTableArt() {
  const c = 8
  return (
    <svg viewBox={`0 0 ${18 * c} ${7 * c}`} className="w-40" aria-hidden="true" focusable="false">
      {elements.filter(e => e.row <= 7).map(e => (
        <rect key={e.z} x={(e.col - 1) * c + 0.6} y={(e.row - 1) * c + 0.6} width={c - 1.2} height={c - 1.2} rx="1.4" fill={CAT[e.category]} opacity="0.85" />
      ))}
    </svg>
  )
}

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
  // Only open subjects count (`available` follows ENABLED_SUBJECTS in content/chemistry).
  const totalLessons = lessonCount + others.filter(s => s.available).reduce((n, s) => n + labCount(s.id), 0)

  const physics = subjects.find(s => s.id === 'physics')
  const openCards: SubjectCardData[] = []
  if (chemistry?.available) {
    openCards.push({
      id: 'chemistry', name: tr(chemistry.name), tagline: tr(chemistry.tagline), lead: t('subject.chemistry.lead'),
      count: lessonCount, minutes: totalMin, done: doneCount, Art: FlaskTileArt,
    })
  }
  if (physics?.available) {
    openCards.push({
      id: 'physics', name: tr(physics.name), tagline: tr(physics.tagline), lead: t('physics.lead'),
      count: physicsLabs.length,
      minutes: physicsLabs.reduce((n, l) => n + l.durationMin, 0),
      done: physicsLabs.filter(l => progress[physicsProgressId(l.id)]?.done).length,
      Art: AtomTileArt,
    })
  }
  const locked = subjects.filter(s => !s.available)

  return (
    <div className="relative isolate min-h-full overflow-x-clip bg-canvas">
      <PageOrnaments />
      <AppHeader />
      <main className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        {/* ── Hero ── */}
        <section className="relative mt-5 overflow-hidden rounded-[24px] border border-line bg-surface shadow-card sm:mt-8">
          <GirihPattern tone="brand" opacity={0.07} size={72} fade="left" />
          <CornerMotif position="tl" size={110} opacity={0.22} className="hidden sm:block" />
          {/* Slides: chemistry → physics → periodic table (pages/HeroSlider.tsx) */}
          <HeroSlider
            footer={
              <ul className="m-0 mt-6 flex list-none flex-wrap gap-x-5 gap-y-2 p-0 text-sm font-medium text-ink-soft">
                <li className="flex items-center gap-2"><FlaskConical aria-hidden="true" className="size-4 text-accent" />{t('common.lessonsCount', { n: totalLessons })}</li>
                <li className="flex items-center gap-2"><Languages aria-hidden="true" className="size-4 text-accent" />{t('dash.stat.langs')}</li>
                <li className="flex items-center gap-2"><WifiOff aria-hidden="true" className="size-4 text-accent" />{t('dash.stat.offline')}</li>
                {visits && (
                  <li className="flex animate-fade-up items-center gap-2"><Users aria-hidden="true" className="size-4 text-accent" />{t('dash.stat.visits', { n: visits })}</li>
                )}
              </ul>
            }
          />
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

        {/* ── Subjects: open subjects as equal cards, locked ones as a compact row ── */}
        <section className="mt-10" aria-labelledby="dash-subjects">
          <SectionHead id="dash-subjects" title={t('dash.subjects')} lead={t('dash.subjects.lead')} />

          <div className="grid gap-4 md:grid-cols-2">
            {openCards.map(c => (
              <Link
                key={c.id}
                to={`/${c.id}`}
                className={cn(
                  'group relative flex flex-col overflow-hidden rounded-card border border-line bg-surface p-5 shadow-card transition-[box-shadow,transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-raised sm:p-6',
                  focusRing,
                )}
              >
                <GirihPattern tone="gold" opacity={0.07} size={60} fade="radial" />
                <CornerMotif position="br" size={64} opacity={0.18} />
                <div className="relative flex items-start gap-4">
                  <c.Art className="size-20 shrink-0 rounded-xl drop-shadow-[0_6px_12px_rgb(14_42_77/0.12)]" />
                  <div className="min-w-0 flex-1">
                    <h3 className="m-0 text-2xl font-extrabold leading-tight text-ink">{c.name}</h3>
                    <p className="mb-0 mt-0.5 text-sm font-semibold text-brand">{c.tagline}</p>
                    <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                      <Badge tone="neutral" icon={<FlaskConical aria-hidden="true" />}>{t('common.lessonsCount', { n: c.count })}</Badge>
                      {c.minutes > 0 && <Badge tone="neutral" icon={<Clock aria-hidden="true" />}>{t('common.minutes', { n: c.minutes })}</Badge>}
                    </div>
                  </div>
                </div>
                <p className="relative mb-0 mt-4 flex-1 text-sm leading-relaxed text-ink-soft">{c.lead}</p>
                <div className="relative mt-5 flex items-center justify-between gap-4 border-t border-line pt-4">
                  <div className="flex items-center gap-3">
                    <ProgressRing value={c.count ? c.done / c.count : 0} size={42} tone="ok" label={t('common.progress')}>
                      <span className="text-[10px]">{c.done}/{c.count}</span>
                    </ProgressRing>
                    <span className="text-sm font-medium text-ink-soft">{t('dash.completed', { done: c.done, total: c.count })}</span>
                  </div>
                  <span className={buttonClass('primary', 'md', false, 'pointer-events-none')} aria-hidden="true">
                    {t('common.open')}
                    <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {locked.length > 0 && (
            <ul className="m-0 mt-4 grid list-none gap-3 p-0 sm:grid-cols-3">
              {locked.map(s => {
                const Icon = subjectIcon[s.id]
                return (
                  <li key={s.id} aria-disabled="true" className="relative flex items-center gap-3 overflow-hidden rounded-card border border-dashed border-line-strong bg-surface/70 px-4 py-3">
                    <StarMedallion tone="muted" size={40}><Icon aria-hidden="true" className="size-4" /></StarMedallion>
                    <div className="min-w-0 flex-1">
                      <p className="m-0 font-display text-[15px] font-bold text-ink-soft">{tr(s.name)}</p>
                      <p className="m-0 truncate text-xs text-ink-faint">{tr(s.tagline)}</p>
                    </div>
                    <Badge tone="gold" icon={<Lock aria-hidden="true" />}>{t('common.soon')}</Badge>
                  </li>
                )
              })}
            </ul>
          )}
        </section>

        {/* ── Lab tools: periodic table (#/davriy-jadval) and equipment (#/qurilmalar) ── */}
        <section className="mt-10" aria-labelledby="dash-tools">
          <SectionHead id="dash-tools" title={tr(TOOLS.title)} lead={tr(TOOLS.lead)} />
          <div className="grid gap-4 md:grid-cols-2">
            <ToolCard to="/davriy-jadval" title={t('dash.pt')} lead={t('dash.pt.lead')} cta={t('dash.pt.open')} art={<MiniTableArt />} />
            <ToolCard to="/qurilmalar" title={t('dash.devices')} lead={t('dash.devices.lead')} cta={t('dash.devices.all')} art={<FlaskTileArt className="size-24 drop-shadow-[0_6px_12px_rgb(14_42_77/0.12)]" />} />
          </div>
        </section>

        {/* ── Footer ── */}
        <footer className="mt-12 text-center">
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
