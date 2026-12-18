/**
 * Grade-8 chemistry labs. Everything grade-8 lives in this folder:
 * substances (Record over Grade8SubstanceId) in ./substances.ts, reactions in ./reactions.ts, one file per lesson.
 * Ids are declared in src/contracts/grade8.ts.
 * The chemistry index merges these into the shared lists; nothing else needs editing to add a lab.
 */
import type { Lesson } from '../../../contracts/types'
import { acids } from './acids'
import { bases } from './bases'
import { amphotericZinc } from './amphoteric-zinc'
import { salts } from './salts'
import { massFraction } from './mass-fraction'
import { ionExchange } from './ion-exchange'

export { grade8Substances } from './substances'
export { grade8Reactions } from './reactions'

/** Every lesson here must have grade: 8; order = 1..n inside grade 8. */
export const grade8Lessons: Lesson[] = [
  acids, bases, amphotericZinc, salts, massFraction, ionExchange,
]
