/**
 * Small builders shared by the physics content files (index.ts, grade8.ts, grade9.ts).
 * Kept apart from index.ts so the grade files never import values from index.ts (no import cycle).
 */
import type { FormulaNote, HomeworkTask, LocalizedText } from '../../contracts/types'

// function declaration (hoisted): content modules call it during module init
export function L(uz: string, ru: string, en: string): LocalizedText { return { uz, ru, en } }

/** Free-fall acceleration used in every physics lab, m/s². */
export const g = 9.8
/** Specific heat of water, J/(kg·°C). */
export const C_WATER = 4200

export const U = {
  none: L('', '', ''),
  m: L('m', 'м', 'm'),
  cm: L('sm', 'см', 'cm'),
  cm3: L('sm³', 'см³', 'cm³'),
  g: L('g', 'г', 'g'),
  kg: L('kg', 'кг', 'kg'),
  s: L('s', 'с', 's'),
  min: L('min', 'мин', 'min'),
  N: L('N', 'Н', 'N'),
  Nm: L('N/m', 'Н/м', 'N/m'),
  V: L('V', 'В', 'V'),
  A: L('A', 'А', 'A'),
  Ohm: L('Om', 'Ом', 'Ω'),
  ms: L('m/s', 'м/с', 'm/s'),
  ms2: L('m/s²', 'м/с²', 'm/s²'),
  C: L('°C', '°C', '°C'),
  J: L('J', 'Дж', 'J'),
  kJ: L('kJ', 'кДж', 'kJ'),
  deg: L('°', '°', '°'),
  kgms: L('kg·m/s', 'кг·м/с', 'kg·m/s'),
  Jkg: L('J/(kg·°C)', 'Дж/(кг·°C)', 'J/(kg·°C)'),
}

/** A formula with what each letter means (theory tab). */
export const F = (formula: string, meaning: LocalizedText): FormulaNote => ({ formula, meaning })

/** Homework: pick one option. */
export const hwChoice = (id: string, question: LocalizedText, options: LocalizedText[], correct: number, explanation: LocalizedText): HomeworkTask =>
  ({ id, kind: 'choice', question, options, correct, explanation })

/** Homework: a number, accepted within ± tolerance; unit is shown next to the input ('' = dimensionless). */
export const hwNum = (id: string, question: LocalizedText, answer: number, unit: string, tolerance: number, explanation: LocalizedText): HomeworkTask =>
  ({ id, kind: 'number', question, answer, tolerance, explanation, ...(unit ? { unit } : {}) })

/** Homework: written answer, self-checked against the model answer. */
export const hwOpen = (id: string, question: LocalizedText, sample: LocalizedText): HomeworkTask => ({ id, kind: 'open', question, sample })
