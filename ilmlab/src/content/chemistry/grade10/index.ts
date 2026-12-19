/**
 * Grade-10 chemistry labs. Everything grade-10 lives in this folder:
 * substances (Record over Grade10SubstanceId) in ./substances.ts, reactions in ./reactions.ts, one file per lesson.
 * Ids are declared in src/contracts/grade10.ts.
 * The chemistry index merges these into the shared lists; nothing else needs editing to add a lab.
 */
import type { Lesson } from '../../../contracts/types'
import { aceticAcid } from './acetic-acid'
import { polyols } from './polyols'

export { grade10Substances } from './substances'
export { grade10Reactions } from './reactions'

/** Every lesson here must have grade: 10; order = 1..n inside grade 10. */
export const grade10Lessons: Lesson[] = [aceticAcid, polyols]
