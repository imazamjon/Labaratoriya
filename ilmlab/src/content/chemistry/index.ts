/**
 * Content agent owns src/content/*. Data follows src/contracts/types.ts exactly.
 * Human-readable TZ for every lesson: docs/content/*.md
 */
import type { Grade, Lesson, ReactionDef, SubjectDef, SubstanceDef, SubstanceId } from '../../contracts/types'
import { substances as substanceMap } from './substances'
import { reactions as reactionList } from './reactions'
import { grade8Lessons, grade8Reactions, grade8Substances } from './grade8'
import { grade9Lessons, grade9Reactions, grade9Substances } from './grade9'
import { grade10Lessons, grade10Reactions, grade10Substances } from './grade10'
import { grade11Lessons, grade11Reactions, grade11Substances } from './grade11'
import { demoLessons, demoReactions, demoSubstances } from './demos'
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
import { oxygenPreparation } from './lessons/grade7-oxygen'
import { hydrogenPreparation } from './lessons/grade7-hydrogen'
import { oxides } from './lessons/grade7-oxides'

/** The 10 introductory lab works of the 7th-grade course (order 1–10). */
export const introLessons: Lesson[] = [
  introEquipment, spiritLampFlame, physicalProperties, separatingMixtures, evaporatingSalt,
  physicalChemicalChanges, reactionSigns, waterPurity, indicatorsBasic, neutralisationBasic,
]

/**
 * Feature flag: the subjects users can open. Biology and human anatomy are switched off for now — they stay
 * on the dashboard as locked "coming soon" cards and their routes redirect home; their content, pages and
 * strings stay in the repo. To reopen one, add its id here (e.g. 'biology'); its `available` below, the
 * dashboard and the routes in App.tsx all follow this set. (Math has no labs yet, so it stays locked.)
 */
export const ENABLED_SUBJECTS: ReadonlySet<SubjectDef['id']> = new Set<SubjectDef['id']>(['chemistry', 'physics'])
export const isSubjectEnabled = (id: SubjectDef['id']): boolean => ENABLED_SUBJECTS.has(id)

export const subjects: SubjectDef[] = [
  { id: 'chemistry', available: true, name: { uz: 'Kimyo', ru: 'Химия', en: 'Chemistry' }, tagline: { uz: 'Moddalar va reaksiyalar', ru: 'Вещества и реакции', en: 'Substances and reactions' } },
  { id: 'physics', available: true, name: { uz: 'Fizika', ru: 'Физика', en: 'Physics' }, tagline: { uz: 'Kuch, energiya, harakat', ru: 'Сила, энергия, движение', en: 'Force, energy, motion' } },
  { id: 'biology', available: isSubjectEnabled('biology'), name: { uz: 'Biologiya', ru: 'Биология', en: 'Biology' }, tagline: { uz: '7-sinf · Hayot va hujayra', ru: '7 класс · Жизнь и клетка', en: 'Grade 7 · Life and the cell' } },
  { id: 'anatomy', available: isSubjectEnabled('anatomy'), name: { uz: 'Odam anatomiyasi', ru: 'Анатомия человека', en: 'Human anatomy' }, tagline: { uz: '8-sinf · Odam va uning salomatligi', ru: '8 класс · Человек и его здоровье', en: 'Grade 8 · The human body and health' } },
  { id: 'math', available: false, name: { uz: 'Matematika', ru: 'Математика', en: 'Mathematics' }, tagline: { uz: 'Son, shakl, mantiq', ru: 'Число, форма, логика', en: 'Number, shape, logic' } },
]

/** Every SubstanceId has a definition (Record, not Partial). */
export const substances: Record<SubstanceId, SubstanceDef> = { ...substanceMap, ...grade8Substances, ...grade9Substances, ...grade10Substances, ...grade11Substances, ...demoSubstances }
export const reactions: ReactionDef[] = [...reactionList, ...grade8Reactions, ...grade9Reactions, ...grade10Reactions, ...grade11Reactions, ...demoReactions]
/** Ordered by `order`: intro labs 1–10, the earlier lessons 11–20, the grade-7 textbook practicals 21–23
 *  (oxygen, hydrogen, oxides), the graded practical test last (24). */
const grade7Lessons: Lesson[] = [
  ...introLessons,
  safetyAndTools, heatingWater, indicators, precipitation, waterSynthesis, ...preparationLessons,
  oxygenPreparation, hydrogenPreparation, oxides,
  practicalTest,
]

/** All chemistry lessons: grade 7, 8, 9, 10, 11 labs and the demos. Use the helpers below to list one grade. */
export const lessons: Lesson[] = [...grade7Lessons, ...grade8Lessons, ...grade9Lessons, ...grade10Lessons, ...grade11Lessons, ...demoLessons]

export const GRADES: Grade[] = [7, 8, 9, 10, 11]
export const gradeOf = (l: Lesson): Grade => l.grade ?? 7
export const isDemo = (l: Lesson): boolean => l.track === 'demo'
/** Labs of one grade, ordered. */
export const lessonsOfGrade = (g: Grade): Lesson[] =>
  lessons.filter(l => !isDemo(l) && gradeOf(l) === g).sort((a, b) => a.order - b.order)
/** The "Qiziqarli tajribalar" demos, ordered. */
export const demos = (): Lesson[] => lessons.filter(isDemo).sort((a, b) => a.order - b.order)
/** Lessons in the same list as `l` (its grade, or the demos), ordered. */
export const siblingsOf = (l: Lesson): Lesson[] => (isDemo(l) ? demos() : lessonsOfGrade(gradeOf(l)))

export { WATER_COLOR, MOLAR_VOLUME_ML } from './substances'
