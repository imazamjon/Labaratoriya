/**
 * Grade-11 chemistry labs (electrolysis, chemical equilibrium). Everything grade-11 lives in this folder:
 * substances (Record over Grade11SubstanceId) in ./substances.ts, reactions in ./reactions.ts, one file per lesson.
 * Ids are declared in src/contracts/grade11.ts.
 * The chemistry index merges these into the shared lists; nothing else needs editing to add a lab.
 */
import type { Lesson } from '../../../contracts/types'
import { chromateEquilibrium } from './chromate-equilibrium'
import { cuso4Electrolysis } from './cuso4-electrolysis'
import { waterElectrolysis } from './water-electrolysis'

export { grade11Substances } from './substances'
export { grade11Reactions } from './reactions'

/** Every lesson here must have grade: 11; order = 1..n inside grade 11. */
export const grade11Lessons: Lesson[] = [cuso4Electrolysis, waterElectrolysis, chromateEquilibrium]
