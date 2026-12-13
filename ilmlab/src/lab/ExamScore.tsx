/**
 * Score card for graded practicals (`lesson.exam`, e.g. the practical test). Owner: content.
 * Score = 100 × (first-attempt correct answers / questions) − penaltyPerWarning × safety warnings, clamped to 0..100.
 * Safety warnings = every journal entry of kind 'warn' | 'danger' since the lesson was (re)started.
 * A module-level store subscription records the first complete set of quiz answers and every warning, so quiz retries
 * and the 100-entry journal cap do not change the result.
 */
import type { Lesson, LocalizedText } from '../contracts/types'
import { tr, useLang } from '../i18n'
import { useLab } from './engine/store'
import type { JournalEntry, LabState } from './engine/types'
import { entryText } from './text'
import { useSyncExternalStore } from 'react'

interface ExamRecord { firstAnswers: Record<string, number> | null; warnings: JournalEntry[]; lastId: number }
let record: ExamRecord = { firstAnswers: null, warnings: [], lastId: 0 }
const listeners = new Set<() => void>()
const emit = () => listeners.forEach(l => l())

function track(s: LabState, prev: LabState): void {
  if (!s.lesson?.exam) return
  let changed = false
  // (re)start: new lesson or reset() — simulation time is back at 0
  if (s.lesson !== prev.lesson || (s.time === 0 && prev.time > 0) || (s.journal.length === 0 && prev.journal.length > 0)) {
    record = { firstAnswers: null, warnings: [], lastId: 0 }
    changed = true
  }
  if (s.journal !== prev.journal) {
    const fresh = s.journal.filter(e => e.id > record.lastId)
    if (fresh.length) {
      const warns = fresh.filter(e => e.kind === 'warn' || e.kind === 'danger')
      record = { ...record, lastId: Math.max(record.lastId, ...fresh.map(e => e.id)), warnings: warns.length ? [...record.warnings, ...warns] : record.warnings }
      changed = true
    }
  }
  if (!record.firstAnswers && s.quizAnswers !== prev.quizAnswers && s.lesson.quiz.every(q => s.quizAnswers[q.id] !== undefined)) {
    record = { ...record, firstAnswers: { ...s.quizAnswers } }
    changed = true
  }
  if (changed) emit()
}
useLab.subscribe(track)

function useRecord(): ExamRecord {
  return useSyncExternalStore(cb => { listeners.add(cb); return () => { listeners.delete(cb) } }, () => record)
}

const L = (uz: string, ru: string, en: string): LocalizedText => ({ uz, ru, en })
const TXT = {
  title: L('Sinov natijasi', 'Результат зачёта', 'Test result'),
  answers: L('To‘g‘ri aniqlangan', 'Верно определено', 'Correctly identified'),
  safety: L('Xavfsizlik xatolari', 'Нарушения безопасности', 'Safety mistakes'),
  none: L('Xavfsizlik xatolari yo‘q', 'Нарушений безопасности нет', 'No safety mistakes'),
  passed: L('Sinovdan o‘tdingiz', 'Зачёт сдан', 'Passed'),
  failed: L('Sinovdan o‘tmadingiz — qayta urinib ko‘ring', 'Зачёт не сдан — попробуйте ещё раз', 'Not passed — try again'),
  pass: L('O‘tish bali', 'Проходной балл', 'Pass mark'),
}

export function ExamScore({ lesson }: { lesson: Lesson }) {
  const { lang } = useLang()
  const rec = useRecord()
  const live = useLab(s => s.quizAnswers)
  if (!lesson.exam) return null
  const answers = rec.firstAnswers ?? live
  const total = lesson.quiz.length || 1
  const right = lesson.quiz.filter(q => answers[q.id] === q.correct).length
  const perQ = Math.round(100 / total)
  const earned = Math.min(100, right * perQ)
  const penalty = rec.warnings.length * lesson.exam.penaltyPerWarning
  const score = Math.max(0, Math.min(100, earned - penalty))
  const ok = score >= lesson.exam.passScore
  // group warnings by text for the breakdown
  const groups = new Map<string, number>()
  for (const w of rec.warnings) { const k = entryText(w, lang); groups.set(k, (groups.get(k) ?? 0) + 1) }
  return (
    <div className="mb-3 rounded-[10px] border border-line bg-surface p-3 text-[13px] text-ink">
      <p className="m-0 flex items-baseline justify-between gap-2 font-display font-bold">
        <span>{tr(TXT.title, lang)}</span>
        <span className={ok ? 'text-ok' : 'text-danger'} style={{ fontSize: 20 }}>{score} / 100</span>
      </p>
      <ul className="m-0 mt-2 flex list-none flex-col gap-1 p-0">
        <li className="flex justify-between gap-2"><span>{tr(TXT.answers, lang)}: {right} / {lesson.quiz.length}</span><span className="tabular-nums">+{earned}</span></li>
        {rec.warnings.length === 0
          ? <li className="text-ink-soft">{tr(TXT.none, lang)}</li>
          : <>
              <li className="flex justify-between gap-2"><span>{tr(TXT.safety, lang)}: {rec.warnings.length}</span><span className="tabular-nums text-danger">−{penalty}</span></li>
              {[...groups].map(([text, n]) => <li key={text} className="pl-3 text-[12px] text-ink-soft">• {text}{n > 1 ? ` ×${n}` : ''}</li>)}
            </>}
      </ul>
      <p className={'mb-0 mt-2 font-semibold ' + (ok ? 'text-ok' : 'text-danger')}>
        {tr(ok ? TXT.passed : TXT.failed, lang)} · {tr(TXT.pass, lang)}: {lesson.exam.passScore}
      </p>
    </div>
  )
}
