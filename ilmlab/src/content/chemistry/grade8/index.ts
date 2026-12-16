/**
 * Grade-8 chemistry labs. Everything grade-8 lives in this folder:
 * substances (Record over Grade8SubstanceId), reactions, lessons. Ids are declared in src/contracts/grade8.ts.
 * The chemistry index merges these into the shared lists; nothing else needs editing to add a lab.
 */
import type { Lesson, ReactionDef, SubstanceDef } from '../../../contracts/types'
import type { Grade8SubstanceId } from '../../../contracts/grade8'

export const grade8Substances: Record<Grade8SubstanceId, SubstanceDef> = {}
export const grade8Reactions: ReactionDef[] = []
/** Every lesson here must have grade: 8; order = 1..n inside grade 8. */
export const grade8Lessons: Lesson[] = []
