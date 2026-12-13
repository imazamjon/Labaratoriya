import PreparationBench from './PreparationBench'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { Lesson } from '../contracts/types'
import { tr, useLang } from '../i18n'
import { readProgress, saveProgress } from '../lab/engine/progress'

export default function PreparationGuide({ lesson }: { lesson: Lesson }) {
  const { lang } = useLang()
  const stages = lesson.theory
  const [step, setStep] = useState(() => Math.min(stages.length, readProgress()[lesson.id]?.stepIndex ?? 0))
  const [wrong, setWrong] = useState(false)
  const text = (uz: string, ru: string, en: string) => ({ uz, ru, en })[lang]
  const choose = (index: number) => {
    if (index !== step) { setWrong(true); return }
    const next = step + 1
    setWrong(false)
    setStep(next)
    saveProgress(lesson.id, next, stages.length, next === stages.length)
  }
  return <article className="mx-auto w-full max-w-3xl overflow-auto p-6 sm:p-10">
    <h2 className="text-3xl font-bold">{tr(lesson.title, lang)}</h2>
    <p className="my-4 text-ink-soft">{tr(lesson.summary, lang)}</p>
    <PreparationBench lesson={lesson} step={step} onAction={choose} />
    <ol className="list-decimal space-y-3 pl-6">{stages.slice(0, step).map((s,i)=><li key={i}>{tr(s,lang)}</li>)}</ol>
    {step < stages.length ? <>
      <h3 className="my-4 font-bold">{text('Navbatdagi bosqichni tanlang','Выберите следующий этап','Choose the next stage')} · {step+1}/{stages.length}</h3>

      <p role="status">{wrong && text('Bu bosqich keyinroq bajariladi.','Этот этап выполняется позже.','This stage comes later.')}</p>
    </> : <div className="mt-6"><strong>{text('Dars yakunlandi','Урок завершён','Lesson complete')}</strong><div className="mt-3 flex gap-5"><button onClick={()=>setStep(0)}>{text('Takrorlash','Повторить','Review')}</button><Link to="/chemistry">{text('Darslar','Уроки','Lessons')}</Link></div></div>}
  </article>
}
