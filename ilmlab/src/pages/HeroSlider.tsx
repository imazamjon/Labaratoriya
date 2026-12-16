// Dashboard hero: slides for every open section (chemistry, physics, periodic table).
// Each slide has its own picture and a button into the section. Slides advance by themselves; hover / focus pauses them,
// reduced motion turns auto-advance off. Arrows and dots switch by hand.
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import type { LocalizedText } from '../contracts/types'
import { elements } from '../content/elements'
import { useTr } from '../i18n'
import { ButtonLink, IconButton, cn, focusRing } from '../ui'
import { MoleculeArt } from '../assets/MoleculeArt'
import { PhysicsArt } from '../assets/PhysicsArt'
import { ElementCardArt } from '../assets/ElementCardArt'

const AUTO_MS = 9000

const TXT = {
  chemEyebrow: { uz: 'Kimyo laboratoriyasi', ru: 'Химическая лаборатория', en: 'Chemistry lab' },
  chemTitle: { uz: 'Moddalar sirini tajribada oching', ru: 'Раскройте тайны веществ на опыте', en: 'Discover how substances behave' },
  chemLead: {
    uz: 'Reaktivlarni aralashtiring, gorelkani yoqing, rang o‘zgarishi va cho‘kmani kuzating — hammasi xavfsiz virtual laboratoriyada.',
    ru: 'Смешивайте реактивы, зажигайте горелку, наблюдайте смену окраски и осадок — всё в безопасной виртуальной лаборатории.',
    en: 'Mix reagents, light the burner, watch colours change and precipitates form — all in a safe virtual lab.',
  },
  chemCta: { uz: 'Kimyo laboratoriyasiga kirish', ru: 'Войти в химическую лабораторию', en: 'Enter the chemistry lab' },
  physEyebrow: { uz: 'Fizika laboratoriyasi', ru: 'Физическая лаборатория', en: 'Physics lab' },
  physTitle: { uz: 'Tabiat qonunlarini o‘lchab ko‘ring', ru: 'Измерьте законы природы', en: 'Measure the laws of nature' },
  physLead: {
    uz: 'Mayatnik, prujina, Om qonuni, Arximed kuchi: asboblarni yig‘ing, o‘lchang, jadvalga yozing va xulosa chiqaring.',
    ru: 'Маятник, пружина, закон Ома, сила Архимеда: соберите установку, измерьте, заполните таблицу и сделайте вывод.',
    en: 'Pendulum, spring, Ohm’s law, buoyancy: set up the apparatus, measure, fill in the table and draw a conclusion.',
  },
  physCta: { uz: 'Fizika laboratoriyasiga kirish', ru: 'Войти в физическую лабораторию', en: 'Enter the physics lab' },
  ptEyebrow: { uz: 'Davriy jadval', ru: 'Периодическая таблица', en: 'Periodic table' },
  ptTitle: { uz: 'Har bir element — bir bosishda', ru: 'Каждый элемент — в один клик', en: 'Every element, one click away' },
  ptLead: {
    uz: '{n} ta element: atom massasi, elektron konfiguratsiyasi, qobiqlar, guruh va davr — qidiruv va saralash bilan.',
    ru: '{n} элементов: атомная масса, электронная конфигурация, оболочки, группа и период — с поиском и фильтрами.',
    en: '{n} elements: atomic mass, electron configuration, shells, group and period — with search and filters.',
  },
  ptCta: { uz: 'Davriy jadvalni ochish', ru: 'Открыть таблицу', en: 'Open the table' },
  prev: { uz: 'Oldingi slayd', ru: 'Предыдущий слайд', en: 'Previous slide' },
  nextSlide: { uz: 'Keyingi slayd', ru: 'Следующий слайд', en: 'Next slide' },
  slides: { uz: 'Bo‘limlar', ru: 'Разделы', en: 'Sections' },
} satisfies Record<string, LocalizedText>


interface Slide {
  key: string
  eyebrow: LocalizedText
  title: LocalizedText
  lead: string
  cta: { to: string; label: LocalizedText }
  art: ReactNode
}

export function HeroSlider({ footer }: { footer?: ReactNode }) {
  const tr = useTr()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [dir, setDir] = useState(1)
  const reduce = useRef(typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)

  const slides: Slide[] = [
    {
      key: 'chemistry',
      eyebrow: TXT.chemEyebrow,
      title: TXT.chemTitle,
      lead: tr(TXT.chemLead),
      cta: { to: '/chemistry', label: TXT.chemCta },
      art: <MoleculeArt />,
    },
    {
      key: 'physics',
      eyebrow: TXT.physEyebrow,
      title: TXT.physTitle,
      lead: tr(TXT.physLead),
      cta: { to: '/physics', label: TXT.physCta },
      art: <PhysicsArt />,
    },
    {
      key: 'table',
      eyebrow: TXT.ptEyebrow,
      title: TXT.ptTitle,
      lead: tr(TXT.ptLead).replace('{n}', String(elements.length)),
      cta: { to: '/davriy-jadval', label: TXT.ptCta },
      art: <ElementCardArt className="w-full max-w-[360px]" />,
    },
  ]
  const count = slides.length
  const slide = slides[index]

  useEffect(() => {
    if (paused || reduce.current) return
    const timer = window.setTimeout(() => go(1), AUTO_MS)
    return () => window.clearTimeout(timer)
  }, [index, paused])

  function go(step: number) {
    setDir(step >= 0 ? 1 : -1)
    setIndex(i => (i + step + count) % count)
  }
  function goTo(i: number) {
    setDir(i >= index ? 1 : -1)
    setIndex(i)
  }

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carousel"
      aria-label={tr(TXT.slides)}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="relative grid items-center gap-6 px-5 py-7 sm:px-10 sm:py-8 md:grid-cols-[1.25fr_1fr]">
        <div>
          <AnimatePresence mode="wait" custom={dir} initial={false}>
            <motion.div
              key={slide.key}
              custom={dir}
              initial={{ opacity: 0, x: 24 * dir }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 * dir }}
              transition={{ duration: 0.32, ease: 'easeOut' }}
              aria-roledescription="slide"
              aria-label={`${index + 1} / ${count}: ${tr(slide.eyebrow)}`}
            >
              <p className="m-0 text-xs font-bold uppercase tracking-[0.16em] text-gold">{tr(slide.eyebrow)}</p>
              <h1 className="mb-0 mt-3 max-w-[19ch] text-[34px] font-extrabold leading-[1.08] tracking-[-0.035em] text-ink sm:text-[44px]">
                {tr(slide.title)}
              </h1>
              <p className="mb-0 mt-4 max-w-xl text-[15px] leading-relaxed text-ink-soft sm:text-base">{slide.lead}</p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <ButtonLink to={slide.cta.to} size="lg" iconRight={<ArrowRight aria-hidden="true" />} className="h-auto! min-h-12 py-3 text-left whitespace-normal!">
                  {tr(slide.cta.label)}
                </ButtonLink>
              </div>
            </motion.div>
          </AnimatePresence>
          {footer}

          {/* controls */}
          <div className="mt-6 flex items-center gap-3">
            <IconButton label={tr(TXT.prev)} size="sm" variant="secondary" onClick={() => go(-1)}>
              <ChevronLeft aria-hidden="true" />
            </IconButton>
            <div className="flex items-center gap-2" role="group" aria-label={tr(TXT.slides)}>
              {slides.map((s, i) => (
                <button
                  key={s.key}
                  type="button"
                  aria-current={i === index ? 'true' : undefined}
                  aria-label={`${i + 1}: ${tr(s.eyebrow)}`}
                  title={tr(s.eyebrow)}
                  onClick={() => goTo(i)}
                  className={cn('h-2.5 rounded-full transition-all', i === index ? 'w-8 bg-brand' : 'w-2.5 bg-line-strong hover:bg-brand/50', focusRing)}
                />
              ))}
            </div>
            <IconButton label={tr(TXT.nextSlide)} size="sm" variant="secondary" onClick={() => go(1)}>
              <ChevronRight aria-hidden="true" />
            </IconButton>
          </div>
        </div>

        <div className="relative hidden h-[400px] items-center justify-center md:flex">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={slide.key}
              className="flex w-full justify-center"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
            >
              {slide.art}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
