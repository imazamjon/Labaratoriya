import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Atom, Dna, Play, NotebookPen, RotateCcw, CheckCircle2 } from 'lucide-react'
import { subjects } from '../content/chemistry'
import { simulations, type Simulation } from '../content/simulations'
import type { LocalizedText } from '../contracts/types'
import { useT, useTr } from '../i18n'
import SimulationVisual from './SimulationVisual'
import { AppHeader, Badge, Button, ProgressBar, cn, focusRing } from '../ui'

const copy = {
  home: { uz: 'Bosh sahifa', ru: 'Главная', en: 'Home' },
  labs: { uz: 'Virtual laboratoriyalar', ru: 'Виртуальные лаборатории', en: 'Virtual labs' },
  open: { uz: 'Tajribani ochish', ru: 'Открыть опыт', en: 'Open experiment' },
  sample: { uz: 'O‘quv modeli', ru: 'Учебная модель', en: 'Teaching model' },
  record: { uz: 'O‘lchovni yozib olish', ru: 'Записать измерение', en: 'Record measurement' },
  recorded: { uz: 'Yozilgan o‘lchovlar', ru: 'Записанные измерения', en: 'Recorded measurements' },
  graphs: { uz: 'O‘lchovlar grafigi', ru: 'График измерений', en: 'Measurement chart' },
  result: { uz: 'Kuzatuv xulosasi', ru: 'Вывод из наблюдения', en: 'Observation conclusion' },
  empty: { uz: 'Grafik uchun kamida ikkita o‘lchov yozing.', ru: 'Запишите хотя бы два измерения.', en: 'Record at least two measurements to compare.' },
  bench: { uz: 'Laboratoriya stoli', ru: 'Лабораторный стол', en: 'Lab bench' },
  setup: { uz: 'Asbobni sozlang va tajribani ishga tushiring.', ru: 'Настройте прибор и запустите опыт.', en: 'Set up the equipment and run the experiment.' },
  save: { uz: 'Natijani kuzating va jurnalga yozing.', ru: 'Посмотрите результат и внесите его в журнал.', en: 'Observe the reading and add it to the journal.' },
  repeat: { uz: 'Qiymatni o‘zgartiring va ikkinchi o‘lchovni oling.', ru: 'Измените значение и выполните второе измерение.', en: 'Change the setting and take a second measurement.' },
  compare: { uz: 'Jurnaldagi natijalarni solishtiring.', ru: 'Сравните результаты в журнале.', en: 'Compare the results in the journal.' },
  running: { uz: 'Tajriba bajarilmoqda…', ru: 'Опыт выполняется…', en: 'Experiment running…' },
  ready: { uz: 'O‘lchov kutilmoqda', ru: 'Ожидание измерения', en: 'Waiting for a measurement' },
  complete: { uz: 'Ikki o‘lchov yozildi', ru: 'Два измерения записаны', en: 'Two measurements recorded' },
  missing: { uz: 'Tajriba topilmadi', ru: 'Опыт не найден', en: 'Experiment not found' },
} satisfies Record<string, LocalizedText>

const runLabels: Record<string, LocalizedText> = {
  pendulum: { uz: 'Mayatnikni qo‘yib yuborish', ru: 'Отпустить маятник', en: 'Release the pendulum' },
  spring: { uz: 'Prujinaga yuk osish', ru: 'Подвесить груз', en: 'Hang the load' },
  'electric-current': { uz: 'Zanjirni ulash', ru: 'Замкнуть цепь', en: 'Close the circuit' },
  'uniform-motion': { uz: 'Mashinani yurgizish', ru: 'Запустить машину', en: 'Start the car' },
  density: { uz: 'Jismni suvga tushirish', ru: 'Опустить тело в воду', en: 'Lower the object into water' },
  'seedling-growth': { uz: 'Niholni kuzatish', ru: 'Осмотреть проросток', en: 'Inspect the seedling' },
  photosynthesis: { uz: 'Chiroqni yoqish', ru: 'Включить лампу', en: 'Switch on the lamp' },
  transpiration: { uz: 'Suv yo‘qotilishini o‘lchash', ru: 'Измерить потерю воды', en: 'Measure water loss' },
  microscope: { uz: 'Mikroskopda kuzatish', ru: 'Посмотреть в микроскоп', en: 'Look through the microscope' },
  stomata: { uz: 'Kuzatuv maydonini ochish', ru: 'Открыть поле зрения', en: 'Open the field of view' },
}

const colors = {
  physics: { ink: 'text-blue-800', tint: 'bg-blue-50', line: '#2563eb', icon: Atom, slider: 'accent-blue-700' },
  biology: { ink: 'text-green-800', tint: 'bg-green-50', line: '#15803d', icon: Dna, slider: 'accent-green-700' },
}
type Subject = keyof typeof colors

const format = (value: number) => String(Number(value.toFixed(2)))
const visibleLabel = 'block text-sm font-bold text-ink'
const navClass = cn('inline-flex items-center gap-2 rounded-md text-sm font-bold hover:underline', focusRing)

function Experiment({ lab, subject }: { lab: Simulation; subject: Subject }) {
  const tr = useTr()
  const t = useT()
  const theme = colors[subject]
  const [min, max, step] = lab.range
  const [value, setValue] = useState(min)
  const [run, setRun] = useState<'idle' | 'running' | 'measured'>('idle')
  const [recorded, setRecorded] = useState<number[]>([])
  const timeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(() => () => clearTimeout(timeout.current), [])

  const running = run === 'running'
  const measured = run === 'measured'
  const output = lab.measure(value)
  const complete = recorded.length >= 2
  const canRecord = measured && !recorded.includes(value)
  const ordered = [...recorded].sort((a, b) => a - b)
  const maxOutput = Math.max(1, ...Array.from({ length: Math.round((max - min) / step) + 1 },
    (_, i) => lab.measure(Number((min + i * step).toFixed(8)))))
  const pointX = (input: number) => 28 + (input - min) / (max - min) * 344
  const pointY = (measurement: number) => 174 - measurement / maxOutput * 150
  const instruction = canRecord ? copy.save : complete ? copy.compare : recorded.length ? copy.repeat : copy.setup
  const currentStep = complete ? 3 : recorded.length ? 2 : measured ? 1 : 0
  const runLabel = tr(runLabels[lab.id] ?? copy.setup)

  function runExperiment() {
    if (running) return
    setRun('running')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    timeout.current = setTimeout(() => setRun('measured'), reduceMotion ? 0 : 750)
  }

  function reset() {
    clearTimeout(timeout.current)
    setRun('idle')
    setValue(min)
    setRecorded([])
  }

  return (
    <div className="grid flex-1 items-start lg:grid-cols-[minmax(0,1fr)_minmax(340px,30%)]">
      <section aria-label={tr(copy.bench)} className="relative flex min-h-[390px] flex-col items-center justify-center overflow-hidden bg-bench px-4 pb-8 pt-12 md:min-h-[calc(100dvh-65px)]">
        <div className="absolute inset-x-4 top-4 flex justify-between">
          <Badge tone="neutral">{tr(copy.bench)}</Badge>
          <Button variant="secondary" size="sm" icon={<RotateCcw aria-hidden="true" />} onClick={reset}>{t('lab.reset')}</Button>
        </div>
        <div className="w-full max-w-3xl rounded-[30px] border border-line bg-surface/65 p-3 shadow-raised sm:p-5">
          <button type="button" aria-label={runLabel} title={runLabel} disabled={running} onClick={runExperiment}
            className={cn('block w-full rounded-2xl text-left transition-shadow hover:shadow-raised', focusRing)}>
            <SimulationVisual lab={lab} value={value} result={output} active={run !== 'idle'} running={running} />
          </button>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-2">
            <div className="min-w-0" aria-live="polite">
              <div className="text-xs font-bold text-ink-soft">{tr(lab.output)}</div>
              <output className={cn('block font-display font-extrabold tabular-nums', measured ? 'text-3xl text-ink' : 'text-sm text-ink-soft')}>
                {running ? tr(copy.running) : measured ? format(output) : tr(copy.ready)}
              </output>
            </div>
            <Button icon={<Play aria-hidden="true" />} loading={running} onClick={runExperiment}>{runLabel}</Button>
          </div>
        </div>
      </section>

      <aside className="space-y-5 border-t border-line bg-surface p-4 sm:p-6 lg:border-l lg:border-t-0">
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="m-0 text-lg font-extrabold">{t('lab.steps')}</h2>
            {lab.illustrative && <Badge tone="neutral">{tr(copy.sample)}</Badge>}
          </div>
          <ProgressBar value={currentStep / 3} label={t('lab.steps')} valueText={t('lab.stepOf', { n: Math.min(3, currentStep + 1), total: 3 })} />
          <p className="m-0 text-sm text-ink">{tr(lab.task)}</p>
          <p className={cn('m-0 rounded-xl p-3 text-sm font-bold', theme.tint, theme.ink)} aria-live="polite">{tr(instruction)}</p>
          <label className={visibleLabel} htmlFor="sim-input">{tr(lab.input)}</label>
          <div className="flex items-center gap-4">
            <input id="sim-input" className={cn('min-w-0 flex-1', theme.slider)} type="range" disabled={running}
              min={min} max={max} step={step} value={value} aria-valuetext={format(value)}
              onChange={(event) => { setValue(event.target.valueAsNumber); setRun('idle') }} />
            <output className="min-w-10 text-right font-bold tabular-nums" htmlFor="sim-input">{format(value)}</output>
          </div>
          <Button variant="secondary" icon={<NotebookPen aria-hidden="true" />} disabled={!canRecord}
            onClick={() => setRecorded((previous) => previous.includes(value) ? previous : [...previous, value])}>{tr(copy.record)}</Button>
        </section>
        <section className="min-w-0 border-t border-line pt-4">
          <h2 className="mb-3 mt-0 text-lg font-extrabold">{tr(copy.recorded)}</h2>
          {ordered.length ? (
            <>
              <table className="mb-4 w-full text-left text-sm tabular-nums">
                <thead><tr><th scope="col">{tr(lab.input)}</th><th scope="col">{tr(lab.output)}</th></tr></thead>
                <tbody>{ordered.map((input) => <tr key={input} className="border-t border-line">
                  <td className="py-1">{format(input)}</td><td>{format(lab.measure(input))}</td>
                </tr>)}</tbody>
              </table>
              <svg role="img" aria-label={tr(copy.graphs)} viewBox="0 0 400 194" className={cn('block w-full rounded-xl', theme.tint)}>
                <path d="M28 24v150h344M28 99h344M28 24h344" fill="none" stroke="#91a6b5" strokeWidth="1" />
                {ordered.length > 1 && !lab.illustrative && (
                  <polyline points={ordered.map((input) => `${pointX(input)},${pointY(lab.measure(input))}`).join(' ')}
                    stroke={theme.line} strokeWidth="2.5" fill="none" />)}
                {ordered.map((input) => <circle key={input} cx={pointX(input)} cy={pointY(lab.measure(input))} r="4.5" fill={theme.line} />)}
              </svg>
            </>
          ) : <p className="m-0 text-sm text-ink-soft">{tr(copy.empty)}</p>}
          {complete && (
            <div className={cn('mt-4 rounded-xl p-3', theme.tint)}>
              <Badge tone="ok" icon={<CheckCircle2 aria-hidden="true" />}>{tr(copy.complete)}</Badge>
              <h3 className="mb-0 mt-2 text-sm font-bold">{tr(copy.result)}</h3>
              <p className="mb-0 mt-1 text-sm">{tr(lab.conclusion)}</p>
            </div>
          )}
        </section>
      </aside>
    </div>
  )
}

export default function SimulationPage({ subject }: { subject: Subject }) {
  const { labId } = useParams()
  const tr = useTr()
  const theme = colors[subject]
  const Icon = theme.icon
  const definition = subjects.find((item) => item.id === subject)!
  const labs = simulations[subject]
  const lab = labs.find((item) => item.id === labId)
  const index = lab ? labs.indexOf(lab) : -1
  const next = index >= 0 ? labs[index + 1] : undefined

  if (lab) {
    return (
      <div className="flex min-h-dvh flex-col bg-canvas">
        <AppHeader sticky={false} width="max-w-none" breadcrumb={
          <div className="flex min-w-0 items-center gap-2">
            <Link className={cn(navClass, theme.ink)} to={`/${subject}`} aria-label={tr(definition.name)}>
              <ArrowLeft className="size-4" aria-hidden="true" />
            </Link>
            <h1 className="m-0 truncate font-display text-base font-bold text-ink">{index + 1} · {tr(lab.title)}</h1>
          </div>
        } />
        <main className="flex flex-1 flex-col">
          <Experiment key={lab.id} lab={lab} subject={subject} />
          {next && <Link className={cn(navClass, theme.ink, 'self-end px-5 py-3')} to={`/${subject}/sim/${next.id}`}>
            {tr(next.title)}<ArrowRight className="size-4" aria-hidden="true" />
          </Link>}
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-full bg-canvas">
      <AppHeader />
      <main className="mx-auto max-w-5xl px-4 pb-14 pt-6 sm:px-6">
        <Link className={cn(navClass, theme.ink)} to={labId ? `/${subject}` : '/'}>
          <ArrowLeft className="size-4" aria-hidden="true" />{labId ? tr(definition.name) : tr(copy.home)}
        </Link>
        <div className={cn('mt-4 rounded-2xl border border-line p-5 sm:p-8', theme.tint)}>
          <Icon className={cn('size-8', theme.ink)} aria-hidden="true" />
          <h1 className="mb-0 mt-2 text-3xl font-extrabold text-ink sm:text-4xl">
            {labId ? tr(copy.missing) : tr(definition.name)}
          </h1>
          {!labId && <p className="mb-0 mt-3 text-ink-soft">{tr(copy.labs)} · {labs.length}</p>}
        </div>
        {!labId && (
          <ul className="m-0 mt-5 grid list-none gap-4 p-0 sm:grid-cols-2">
            {labs.map((item, order) => (
              <li key={item.id}>
                <Link to={`/${subject}/sim/${item.id}`} className={cn('block h-full rounded-card border border-line bg-surface p-5 shadow-card hover:shadow-raised', focusRing)}>
                  <span className={cn('text-sm font-bold', theme.ink)}>{order + 1} / {labs.length}</span>
                  <h2 className="mb-0 mt-2 text-xl font-extrabold text-ink">{tr(item.title)}</h2>
                  <p className="my-3 text-sm text-ink-soft">{tr(item.task)}</p>
                  <span className={cn('inline-flex items-center gap-2 text-sm font-bold', theme.ink)}>{tr(copy.open)} <ArrowRight className="size-4" aria-hidden="true" /></span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </main>
    </div>
  )
}
