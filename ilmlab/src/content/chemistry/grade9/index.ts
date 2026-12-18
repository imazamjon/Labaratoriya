/**
 * Grade-9 chemistry labs. Everything grade-9 lives in this folder:
 * substances (Record over Grade9SubstanceId) in ./substances.ts, reactions in ./reactions.ts, one file per lesson.
 * Ids are declared in src/contracts/grade9.ts.
 * The chemistry index merges these into the shared lists; nothing else needs editing to add a lab.
 */
import type { Lesson } from '../../../contracts/types'
import { halideIons } from './halide-ions'
import { sulfateIon } from './sulfate-ion'
import { ammonia } from './ammonia'
import { carbonates } from './carbonates'
import { metalActivity } from './metal-activity'
import { ironIons } from './iron-ions'
import { waterHardness } from './water-hardness'

export { grade9Substances } from './substances'
export { grade9Reactions } from './reactions'

/** Every lesson here must have grade: 9; order = 1..n inside grade 9. */
export const grade9Lessons: Lesson[] = [halideIons, sulfateIon, ammonia, carbonates, metalActivity, ironIons, waterHardness]
