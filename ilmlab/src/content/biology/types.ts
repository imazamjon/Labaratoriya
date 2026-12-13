/**
 * Biology (grade 7) and human anatomy (grade 8) labs. Same flow as a physics lab:
 * assemble (carry the apparatus / place the model's parts) → experiment (measure) → conclusion → quiz.
 * A "build" lab (model, sorting) has no measurements: placing every part is the experiment.
 */
import type { LocalizedText } from '../../contracts/types'
import type { PhysicsColumn, PhysicsLab, PhysicsPart } from '../physics'

export type BioSubject = 'biology' | 'anatomy'

export type BioSceneId =
  | 'taxonomy' | 'microscope' | 'metamorphosis' | 'reflexArc' | 'worm' | 'starchLeaf' | 'digestion'
  | 'bone' | 'pulse' | 'spirometer' | 'saliva' | 'diet' | 'reaction' | 'vision'

export interface BioQuestion {
  q: LocalizedText
  options: LocalizedText[]
  answer: number
  explain: LocalizedText
}

export interface BioMeasure {
  param: PhysicsLab['param']
  columns: PhysicsColumn[]
  /** Deterministic row for a parameter value (model data, rounded like a school measurement). */
  fn: (p: number) => Record<string, number>
  /** Distinct parameter values to record before the conclusion opens. */
  minRows: number
}

export interface BioLab {
  id: string
  subject: BioSubject
  scene: BioSceneId
  /** Textbook paragraph (grade 7, e.g. "2.3") or lab number (grade 8, e.g. "3"). */
  topic: string
  kind: 'lab' | 'practice'
  order: number
  title: LocalizedText
  summary: LocalizedText
  task: LocalizedText
  goals: LocalizedText[]
  theory: LocalizedText[]
  /** Key idea / formula shown on the card and in the theory tab. */
  key: string
  durationMin: number
  level: 'basic' | 'intermediate' | 'advanced'
  parts: PhysicsPart[]
  measure?: BioMeasure
  /** What the finished model shows (build labs) — shown after assembly. */
  observation?: LocalizedText
  conclusion: LocalizedText
  quiz: BioQuestion[]
}

export function L(uz: string, ru: string, en: string): LocalizedText { return { uz, ru, en } }
export const P = (id: string, icon: PhysicsPart['icon'], name: LocalizedText, slot?: LocalizedText, requires?: string): PhysicsPart =>
  ({ id, icon, name, slot, requires })
export const Q = (q: LocalizedText, options: LocalizedText[], answer: number, explain: LocalizedText): BioQuestion => ({ q, options, answer, explain })
export const C = (key: string, symbol: string, unit: LocalizedText, digits: number): PhysicsColumn => ({ key, symbol, unit, digits })

export const U = {
  none: L('', '', ''),
  idx: L('Holat', 'Условие', 'Condition'),
  pct: L('%', '%', '%'),
  s: L('s', 'с', 's'),
  min: L('daq', 'мин', 'min'),
  h: L('soat', 'ч', 'h'),
  mm: L('mm', 'мм', 'mm'),
  cm: L('sm', 'см', 'cm'),
  m: L('m', 'м', 'm'),
  g: L('g', 'г', 'g'),
  l: L('l', 'л', 'L'),
  C: L('°C', '°C', '°C'),
  deg: L('°', '°', '°'),
  x: L('×', '×', '×'),
  pcs: L('dona', 'шт.', 'pcs'),
  bpm: L('zarba/daq', 'уд/мин', 'bpm'),
  kcal: L('kkal', 'ккал', 'kcal'),
}
