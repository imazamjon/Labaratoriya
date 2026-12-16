/**
 * Grade-9 chemistry labs. Everything grade-9 lives in this folder:
 * substances (Record over Grade9SubstanceId), reactions, lessons. Ids are declared in src/contracts/grade9.ts.
 * The chemistry index merges these into the shared lists; nothing else needs editing to add a lab.
 */
import type { Lesson, ReactionDef, SubstanceDef } from '../../../contracts/types'
import type { Grade9SubstanceId } from '../../../contracts/grade9'

export const grade9Substances: Record<Grade9SubstanceId, SubstanceDef> = {}
export const grade9Reactions: ReactionDef[] = []
/** Every lesson here must have grade: 9; order = 1..n inside grade 9. */
export const grade9Lessons: Lesson[] = []
