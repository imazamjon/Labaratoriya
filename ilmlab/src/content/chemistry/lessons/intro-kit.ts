/**
 * Shared building blocks for the introductory lab works (lessons 1–10 of the 7th-grade course) and the
 * practical test. Owner: content. Every lesson here starts with the PPE step (goggles + gloves + lab coat)
 * and ends with the quiz step, so the PPE gate in the engine and the quiz tab work the same everywhere.
 */
import type { BenchItem, FormulaNote, HomeworkTask, LessonStep, LocalizedText, QuizQuestion, StepGoal } from '../../../contracts/types'

export const t = (uz: string, ru: string, en: string): LocalizedText => ({ uz, ru, en })

/** Lab coat, goggles and gloves on the left of the bench (same places as in the other lessons). */
export const PPE_BENCH: BenchItem[] = [
  { id: 'coat', kind: 'labCoat', x: 20, y: 620 },
  { id: 'goggles', kind: 'goggles', x: 150, y: 700 },
  { id: 'gloves', kind: 'gloves', x: 280, y: 670 },
]

export interface StepSpec {
  id: string
  title: LocalizedText
  instruction: LocalizedText
  safety: LocalizedText[]
  hint?: LocalizedText
  observation?: LocalizedText
  goal: StepGoal
}

export const step = (s: StepSpec): LessonStep => ({ ...s })

/** Step 1 of every new lesson: all three PPE items (the engine gate expects exactly these). */
export function ppeStep(extra?: LocalizedText): LessonStep {
  return {
    id: 'ppe',
    title: t('Himoya vositalarini kiying', 'Наденьте средства защиты', 'Put on protective equipment'),
    instruction: t(
      'Laboratoriya xalati, himoya ko‘zoynagi va qo‘lqopni kiying — ularni yon paneldagi SHHV joyiga sudrab olib boring.',
      'Наденьте лабораторный халат, защитные очки и перчатки — перетащите их в ячейку СИЗ на боковой панели.',
      'Put on the lab coat, safety goggles and gloves — drag them onto the PPE slot in the side panel.',
    ),
    safety: [
      t('Albatta uzun sochni yig‘ib bog‘lang va xalat tugmalarini qadang.', 'Обязательно соберите длинные волосы и застегните халат.', 'Always tie back long hair and button up the lab coat.'),
      extra ?? t('Hech qachon laboratoriyada ovqatlanmang va moddalarni tatib ko‘rmang.', 'Никогда не ешьте в лаборатории и не пробуйте вещества на вкус.', 'Never eat in the lab or taste any substance.'),
    ],
    hint: t(
      'Buyumni bosib “Kiyish” tugmasini tanlang yoki uni SHHV joyiga sudrang. Kiyilgan buyum xira ko‘rinadi.',
      'Нажмите на предмет и выберите «Надеть» или перетащите его в ячейку СИЗ. Надетый предмет становится бледным.',
      'Click an item and choose “Put on”, or drag it onto the PPE slot. A worn item looks faded.',
    ),
    observation: t(
      'Siz himoyalandingiz: ko‘zoynak ko‘zni, xalat kiyim va terini, qo‘lqop qo‘lni kimyoviy moddalardan saqlaydi.',
      'Вы защищены: очки берегут глаза, халат — одежду и кожу, перчатки — руки от химических веществ.',
      'You are protected: goggles guard your eyes, the coat your clothes and skin, gloves your hands from chemicals.',
    ),
    goal: { type: 'wear', items: ['goggles', 'gloves', 'labCoat'] },
  }
}

/** Last step of every new lesson. */
export function quizStep(observation: LocalizedText, safety?: LocalizedText): LessonStep {
  return {
    id: 'quiz',
    title: t('Testni topshiring', 'Пройдите тест', 'Take the quiz'),
    instruction: t('“Test” bo‘limini oching va savollarga javob bering.', 'Откройте вкладку «Тест» и ответьте на вопросы.', 'Open the “Quiz” tab and answer the questions.'),
    safety: [safety ?? t('Albatta ish joyini tartibga keltiring va qo‘lingizni sovun bilan yuving.', 'Обязательно уберите рабочее место и вымойте руки с мылом.', 'Always tidy your workplace and wash your hands with soap.')],
    hint: t('Ikkilansangiz, “Nazariya” bo‘limini qayta o‘qing.', 'Если сомневаетесь, перечитайте вкладку «Теория».', 'If unsure, re-read the “Theory” tab.'),
    observation,
    goal: { type: 'quizPassed' },
  }
}

/** Quiz question; options are [uz, ru, en] triples, `correct` is the index. */
export function q(id: string, question: LocalizedText, options: LocalizedText[], correct: number, explanation: LocalizedText): QuizQuestion {
  return { id, question, options, correct, explanation }
}

/** Option whose text is the same in all languages (formulas, numbers). */
export const same = (s: string): LocalizedText => ({ uz: s, ru: s, en: s })

/** Key formula of a lesson (theory tab): the formula itself is the same in every language, `meaning` explains the letters. */
export const fx = (formula: string, meaning: LocalizedText): FormulaNote => ({ formula, meaning })

/** Homework: choose one option (`correct` = index). */
export function hwChoice(id: string, question: LocalizedText, options: LocalizedText[], correct: number, explanation: LocalizedText): HomeworkTask {
  return { id, kind: 'choice', question, options, correct, explanation }
}

/** Homework: a calculation; accepted when |input − answer| ≤ tolerance. `unit` is shown next to the input. */
export function hwNumber(id: string, question: LocalizedText, answer: number, unit: string | null, tolerance: number, explanation: LocalizedText): HomeworkTask {
  return unit ? { id, kind: 'number', question, answer, unit, tolerance, explanation } : { id, kind: 'number', question, answer, tolerance, explanation }
}

/** Homework: a written answer, compared by the student with the model answer `sample`. */
export function hwOpen(id: string, question: LocalizedText, sample: LocalizedText): HomeworkTask {
  return { id, kind: 'open', question, sample }
}

/** Rack (x) + six slot positions; tubes are re-laid out by the engine from the anchor. */
export function rackWithTubes(x: number, tubes: Omit<BenchItem, 'kind' | 'x' | 'y' | 'attachedTo'>[], rackId = 'rack'): BenchItem[] {
  const out: BenchItem[] = [{ id: rackId, kind: 'testTubeRack', x, y: 610 }]
  tubes.forEach((tb, i) => {
    out.push({ ...tb, kind: 'testTube', x: x + 8 + i * 40, y: 505, attachedTo: { id: rackId, anchor: `slot${i + 1}` as 'slot1' } })
  })
  return out
}
