/**
 * Grade-10 substances (organic chemistry: a carboxylic acid and a polyhydric alcohol). Same conventions as ../substances.ts:
 * - molarMass g/mol (IUPAC, 0.01); liquids density g/mL;
 * - colourless solutes use exactly WATER_COLOR; the copper glycerate complex is deep blue (≈0,05 mol/l);
 * - acetic acid is weak: acidBase.n is the EFFECTIVE H⁺ per mol at 0,5 mol/l ([H⁺] ≈ √(Ka·c) ≈ 3·10⁻³ mol/l, n ≈ 0,006),
 *   the same trick as the weak acids of grade 8.
 */
import type { Grade10SubstanceId } from '../../../contracts/grade10'
import type { SubstanceDef } from '../../../contracts/types'
import { t } from '../lessons/intro-kit'
import { WATER_COLOR } from '../substances'

/** Copper(II) glycerate: deep blue solution. */
const CU_GLYCERATE_COLOR = 'rgba(29,79,184,0.9)'
/** Pure glycerol: a clear, slightly syrupy liquid. */
const GLYCEROL_COLOR = 'rgba(240,244,238,0.9)'

export const grade10Substances: Record<Grade10SubstanceId, SubstanceDef> = {
  ch3cooh: {
    id: 'ch3cooh', formula: 'CH₃COOH', name: t('Sirka kislota', 'Уксусная кислота', 'Acetic acid'),
    state: 'aqueous', molarMass: 60.05, color: WATER_COLOR, hazards: ['irritant'],
    acidBase: { kind: 'acid', n: 0.006 },
    description: t(
      'Karbon kislota; suvdagi eritmasi kuchsiz kislota. Darsda 0,5 mol/l eritma ishlatiladi; teri va ko‘zni og‘ritadi.',
      'Карбоновая кислота; её водный раствор — слабая кислота. На уроке используется раствор 0,5 моль/л; раздражает кожу и глаза.',
      'A carboxylic acid; its aqueous solution is a weak acid. Lessons use a 0.5 mol/L solution; it irritates skin and eyes.',
    ),
  },
  ch3coona: {
    id: 'ch3coona', formula: 'CH₃COONa', name: t('Natriy atsetat', 'Ацетат натрия', 'Sodium acetate'),
    state: 'aqueous', molarMass: 82.03, color: WATER_COLOR, hazards: [],
    description: t(
      'Sirka kislotaning tuzi; suvda yaxshi eriydi va rangsiz eritma beradi. Sirka kislota bilan soda reaksiyasining mahsuloti.',
      'Соль уксусной кислоты; хорошо растворяется в воде и даёт бесцветный раствор. Продукт реакции уксусной кислоты с содой.',
      'The salt of acetic acid; it dissolves well in water to give a colourless solution. The product of acetic acid reacting with soda.',
    ),
  },
  glycerol: {
    id: 'glycerol', formula: 'C₃H₈O₃', name: t('Glitserin', 'Глицерин', 'Glycerol'),
    state: 'liquid', molarMass: 92.09, density: 1.26, color: GLYCEROL_COLOR, hazards: [],
    description: t(
      'Ko‘p atomli spirt: uchta –OH guruhi bor. Rangsiz, quyuq suyuqlik; suvda yaxshi eriydi.',
      'Многоатомный спирт: три группы –OH. Бесцветная вязкая жидкость, хорошо растворимая в воде.',
      'A polyhydric alcohol with three –OH groups. A colourless, viscous liquid that dissolves well in water.',
    ),
  },
  'cu-glycerate': {
    id: 'cu-glycerate', formula: '[Cu(C₃H₇O₃)₂]', name: t('Mis(II) glitserat', 'Глицерат меди(II)', 'Copper(II) glycerate'),
    state: 'aqueous', molarMass: 245.72, color: CU_GLYCERATE_COLOR, hazards: [],
    description: t(
      'Glitserin va mis(II) ionlarining kompleks birikmasi. To‘q ko‘k eritma beradi; ko‘p atomli spirtlarning sifat belgisi.',
      'Комплексное соединение глицерина и ионов меди(II). Даёт тёмно-синий раствор; признак многоатомных спиртов.',
      'A complex of glycerol and copper(II) ions. It gives a deep blue solution, the qualitative sign of polyhydric alcohols.',
    ),
  },
}
