/**
 * Grade-11 substances (chromate ⇌ dichromate equilibrium). Same conventions as ../substances.ts:
 * - molarMass g/mol (IUPAC, 0.01);
 * - coloured solutes: colour at ≈0,1 mol/l (the stage scales the tint by concentration);
 * - the electrolysis labs reuse core substances (CuSO₄, Cu, H₂O, H₂, O₂) and H₂SO₄ of grade 8.
 */
import type { Grade11SubstanceId } from '../../../contracts/grade11'
import type { SubstanceDef } from '../../../contracts/types'
import { t } from '../lessons/intro-kit'

/** Sodium chromate solution: lemon yellow. */
const CHROMATE_COLOR = 'rgba(244,206,22,0.85)'
/** Sodium dichromate solution: orange. */
const DICHROMATE_COLOR = 'rgba(236,112,18,0.92)'

export const grade11Substances: Record<Grade11SubstanceId, SubstanceDef> = {
  na2cro4: {
    id: 'na2cro4', formula: 'Na₂CrO₄', name: t('Natriy xromat', 'Хромат натрия', 'Sodium chromate'),
    state: 'aqueous', molarMass: 161.97, color: CHROMATE_COLOR, hazards: ['toxic', 'oxidizer'],
    description: t(
      'Xrom(VI) tuzi; eritmasi sariq rangda, chunki unda CrO₄²⁻ ionlari bor. Zaharli: teriga tekkizmang.',
      'Соль хрома(VI); раствор жёлтый из-за ионов CrO₄²⁻. Ядовит: не допускайте попадания на кожу.',
      'A chromium(VI) salt; its solution is yellow because of the CrO₄²⁻ ions. Toxic: keep it off your skin.',
    ),
  },
  na2cr2o7: {
    id: 'na2cr2o7', formula: 'Na₂Cr₂O₇', name: t('Natriy dixromat', 'Дихромат натрия', 'Sodium dichromate'),
    state: 'aqueous', molarMass: 261.97, color: DICHROMATE_COLOR, hazards: ['toxic', 'oxidizer'],
    description: t(
      'Xrom(VI) tuzi; eritmasi to‘q sariq rangda, chunki unda Cr₂O₇²⁻ ionlari bor. Kislotali muhitda xromatdan hosil bo‘ladi.',
      'Соль хрома(VI); раствор оранжевый из-за ионов Cr₂O₇²⁻. Образуется из хромата в кислой среде.',
      'A chromium(VI) salt; its solution is orange because of the Cr₂O₇²⁻ ions. It forms from chromate in acidic solution.',
    ),
  },
}
