// Coder agent owns this page: header (back, lesson title, language) + <LabBench/>.
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Volume2, VolumeX } from 'lucide-react'
import { gradeOf, isDemo, lessons } from '../content/chemistry'
import LabBench from '../lab/LabBench'
import { useLab } from '../lab/engine/store'
import { useWideLayout } from '../lab/useWide'
import { tr, useLang, useT } from '../i18n'
import { AppHeader, ButtonLink, EmptyState, IconButton, cn, focusRing } from '../ui'

function SoundToggle() {
  const t = useT()
  const on = useLab(s => s.soundOn)
  return (
    <IconButton size="sm" label={t(on ? 'lab.sound.on' : 'lab.sound.off')} pressed={!on} onClick={() => useLab.getState().setSound(!on)}>
      {on ? <Volume2 aria-hidden="true" /> : <VolumeX aria-hidden="true" />}
    </IconButton>
  )
}

export default function LessonPage() {
  const { lessonId } = useParams()
  const t = useT()
  const { lang } = useLang()
  const lesson = lessons.find(l => l.id === lessonId)
  const wide = useWideLayout()

  if (!lesson) {
    return (
      <div className="flex min-h-dvh flex-col">
        <AppHeader crumbs={[{ label: t('lab.chemistry'), to: '/chemistry' }]} />
        <main className="mx-auto w-full max-w-xl p-8">
          <EmptyState
            title={t('lab.notFound')}
            action={<ButtonLink to="/chemistry" variant="secondary" icon={<ArrowLeft aria-hidden="true" />}>{t('nav.back')}</ButtonLink>}
          />
        </main>
      </div>
    )
  }

  const caption = isDemo(lesson) ? t('demo.n', { n: lesson.order }) : `${t('grade.n', { n: gradeOf(lesson) })} · ${t('lab.lessonN', { n: lesson.order })}`
  const title = `${caption} · ${tr(lesson.title, lang)}`
  const back = isDemo(lesson) ? '/chemistry/tajribalar' : `/chemistry/sinf/${gradeOf(lesson)}`
  return (
    <div className={wide ? 'flex h-dvh flex-col overflow-hidden' : 'flex min-h-dvh flex-col'}>
      <AppHeader
        sticky={false}
        width="max-w-none"
        breadcrumb={(
          <div className="flex min-w-0 items-center gap-2">
            <Link to={back} aria-label={t('nav.back')} className={cn('grid size-8 shrink-0 place-items-center rounded-[8px] text-ink-soft hover:bg-ink/[0.06] hover:text-ink', focusRing)}>
              <ArrowLeft aria-hidden="true" className="size-4" />
            </Link>
            <h1 className="m-0 min-w-0 truncate font-display text-[15px] font-bold text-ink sm:text-base">{title}</h1>
          </div>
        )}
      >
        <SoundToggle />
      </AppHeader>
      <main className="flex min-h-0 flex-1 flex-col">
        <LabBench key={lesson.id} lesson={lesson} />
      </main>
    </div>
  )
}
