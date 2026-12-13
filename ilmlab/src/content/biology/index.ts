import { anatomyLabs } from './anatomy8'
import { grade7Labs } from './grade7'
import type { BioLab, BioSubject } from './types'

export * from './types'

export const bioLabs: BioLab[] = [...grade7Labs, ...anatomyLabs]

export const labsOf = (subject: BioSubject) => bioLabs.filter(l => l.subject === subject).sort((a, b) => a.order - b.order)

/** Key in the shared progress map (same map as chemistry and physics). */
export const bioProgressId = (subject: BioSubject, labId: string) => `${subject}-${labId}`

/** Steps a lab has: assemble, (experiment), conclusion, quiz. */
export const bioStepCount = (lab: BioLab) => (lab.measure ? 4 : 3)
