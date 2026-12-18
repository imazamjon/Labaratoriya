/**
 * "Qiziqarli tajribalar" — short show-experiments (track: 'demo'), mostly with potassium permanganate.
 * Substances, reactions and lessons of the demos; ids in src/contracts/demos.ts.
 */
import type { Lesson, ReactionDef, SubstanceDef } from '../../../contracts/types'
import type { DemoSubstanceId } from '../../../contracts/demos'
import { dissolveReactions, permanganateDiffusion } from './permanganate-diffusion'
import { peroxideReactions, permanganatePeroxide } from './permanganate-peroxide'
import { chameleonReactions, chemicalChameleon } from './chemical-chameleon'
import { redCabbage } from './red-cabbage'

const t = (uz: string, ru: string, en: string) => ({ uz, ru, en })

export const demoSubstances: Record<DemoSubstanceId, SubstanceDef> = {
  kmno4: {
    id: 'kmno4', formula: 'KMnO₄', name: t('Kaliy permanganat (margansovka)', 'Перманганат калия (марганцовка)', 'Potassium permanganate'),
    state: 'aqueous', molarMass: 158.03, color: 'rgba(122,24,128,0.9)', hazards: ['oxidizer', 'irritant'],
    description: t(
      'To‘q binafsha kristallar; suvda eriganda binafsha-pushti eritma beradi. Kuchli oksidlovchi: o‘zi qaytarilib rangini yo‘qotadi.',
      'Тёмно-фиолетовые кристаллы; в воде даёт малиново-фиолетовый раствор. Сильный окислитель: восстанавливаясь, теряет окраску.',
      'Dark purple crystals; in water it gives a purple-pink solution. A strong oxidiser: when reduced it loses its colour.',
    ),
  },
  'kmno4-crystal': {
    id: 'kmno4-crystal', formula: 'KMnO₄ (kr.)', name: t('Margansovka kristali', 'Кристалл марганцовки', 'Permanganate crystal'),
    state: 'solid', molarMass: 158.03, density: 2.7, color: 'rgba(58,10,64,1)', opacity: 1, hazards: ['oxidizer', 'irritant'],
    description: t(
      'Qora-binafsha yaltiroq kristall. Suvga tushsa, sekin erib, atrofini binafsha rangga bo‘yaydi (diffuziya).',
      'Чёрно-фиолетовый блестящий кристалл. В воде медленно растворяется и окрашивает всё вокруг в фиолетовый (диффузия).',
      'A shiny black-purple crystal. In water it slowly dissolves and colours everything around it purple (diffusion).',
    ),
  },
  k2mno4: {
    id: 'k2mno4', formula: 'K₂MnO₄', name: t('Kaliy manganat', 'Манганат калия', 'Potassium manganate'),
    state: 'aqueous', molarMass: 197.13, color: 'rgba(40,140,70,0.85)', hazards: ['oxidizer'],
    description: t('Ishqoriy muhitda hosil bo‘ladigan yashil eritma.', 'Зелёный раствор, образуется в щелочной среде.', 'A green solution formed in alkaline conditions.'),
  },
  koh: {
    id: 'koh', formula: 'KOH', name: t('Kaliy gidroksid', 'Гидроксид калия', 'Potassium hydroxide'),
    state: 'aqueous', molarMass: 56.11, color: 'rgba(200,225,240,0.25)', hazards: ['corrosive'], acidBase: { kind: 'base', n: 1 },
    description: t('Kuchli ishqor, rangsiz eritma.', 'Сильная щёлочь, бесцветный раствор.', 'A strong alkali, colourless solution.'),
  },
}
export const demoReactions: ReactionDef[] = [...dissolveReactions, ...peroxideReactions, ...chameleonReactions]
/** Every lesson here must have track: 'demo'; order = 1..n inside the demos. */
export const demoLessons: Lesson[] = [permanganateDiffusion, permanganatePeroxide, chemicalChameleon, redCabbage]
