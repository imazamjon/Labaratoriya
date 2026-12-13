/**
 * Content agent owns src/content/*. Data follows src/contracts/types.ts exactly.
 * Human-readable TZ for every lesson: docs/content/*.md
 */
import type { Lesson, ReactionDef, SubjectDef, SubstanceDef, SubstanceId } from '../../contracts/types'
import { substances as substanceMap } from './substances'
import { reactions as reactionList } from './reactions'
import { safetyAndTools } from './lessons/safety-and-tools'
import { heatingWater } from './lessons/heating-water'
import { indicators } from './lessons/indicators'
import { precipitation } from './lessons/precipitation'
import { waterSynthesis } from './lessons/water-synthesis'

import { preparationLessons } from './lessons/preparation'
import { introEquipment } from './lessons/intro-01-equipment'
import { spiritLampFlame } from './lessons/intro-02-spirit-lamp'
import { physicalProperties } from './lessons/intro-03-physical-properties'
import { separatingMixtures } from './lessons/intro-04-separating-mixtures'
import { evaporatingSalt } from './lessons/intro-05-evaporating-salt'
import { physicalChemicalChanges } from './lessons/intro-06-physical-chemical'
import { reactionSigns } from './lessons/intro-07-reaction-signs'
import { waterPurity } from './lessons/intro-08-water-purity'
import { indicatorsBasic } from './lessons/intro-09-indicators-basic'
import { neutralisationBasic } from './lessons/intro-10-neutralisation'
import { practicalTest } from './lessons/practical-test'

/** The 10 introductory lab works of the 7th-grade course (order 1–10). */
export const introLessons: Lesson[] = [
  introEquipment, spiritLampFlame, physicalProperties, separatingMixtures, evaporatingSalt,
  physicalChemicalChanges, reactionSigns, waterPurity, indicatorsBasic, neutralisationBasic,
]

export const subjects: SubjectDef[] = [
  { id: 'chemistry', available: true, name: { uz: 'Kimyo', ru: 'Химия', en: 'Chemistry' }, tagline: { uz: 'Moddalar va reaksiyalar', ru: 'Вещества и реакции', en: 'Substances and reactions' } },
  { id: 'physics', available: true, name: { uz: 'Fizika', ru: 'Физика', en: 'Physics' }, tagline: { uz: 'Kuch, energiya, harakat', ru: 'Сила, энергия, движение', en: 'Force, energy, motion' } },
  { id: 'biology', available: false, name: { uz: 'Biologiya', ru: 'Биология', en: 'Biology' }, tagline: { uz: 'Hayot va hujayra', ru: 'Жизнь и клетка', en: 'Life and the cell' } },
  { id: 'math', available: false, name: { uz: 'Matematika', ru: 'Математика', en: 'Mathematics' }, tagline: { uz: 'Son, shakl, mantiq', ru: 'Число, форма, логика', en: 'Number, shape, logic' } },
]

/** Every SubstanceId has a definition (Record, not Partial). */
export const substances: Record<SubstanceId, SubstanceDef> = substanceMap
export const reactions: ReactionDef[] = reactionList
/** Ordered by `order`: intro labs 1–10, then the earlier lessons 11–20, the graded practical test last (21). */
export const lessons: Lesson[] = [
  ...introLessons,
  safetyAndTools, heatingWater, indicators, precipitation, waterSynthesis, ...preparationLessons,
  practicalTest,
].sort((a, b) => a.order - b.order)

export { WATER_COLOR, MOLAR_VOLUME_ML } from './substances'
