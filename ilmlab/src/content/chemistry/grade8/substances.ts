/**
 * Grade-8 substances (acids, bases, amphoteric zinc hydroxide, zincate, salts). Same conventions as ../substances.ts and
 * ../grade9/substances.ts:
 * - molarMass g/mol (IUPAC, 0.01); solids/liquids density g/mL;
 * - colourless solutes use exactly WATER_COLOR (otherwise they tint the water);
 * - precipitates are state 'solid' with a colour + opacity;
 * - strong acid/base: `acidBase.n` = mol of H⁺ / OH⁻ per mol, used by the engine pH model.
 * Ids that grade 9 or the demos own (mg, caco3, koh, kmno4 …) are not defined here; core substances are reused.
 */
import type { SubstanceDef } from '../../../contracts/types'
import type { Grade8SubstanceId } from '../../../contracts/grade8'
import { WATER_COLOR } from '../substances'
import { t } from '../lessons/intro-kit'

export const grade8Substances: Record<Grade8SubstanceId, SubstanceDef> = {
  // ───── acids (lab 1) ─────
  h2so4: {
    id: 'h2so4', formula: 'H₂SO₄', name: t('Sulfat kislota', 'Серная кислота', 'Sulfuric acid'),
    state: 'aqueous', molarMass: 98.08, color: WATER_COLOR, hazards: ['corrosive'],
    // First H⁺ fully released, second only partly (Ka₂ ≈ 0,012): effective 1,1 H⁺ per mol at 0,1–1 mol/L.
    acidBase: { kind: 'acid', n: 1.1 },
    description: t(
      'Kuchli ikki asosli kislota. Eritmasi rangsiz; metallar, oksidlar va karbonatlar bilan reaksiyaga kirishadi. Suyultirganda ko‘p issiqlik ajraladi: kislotani suvga sekin quying, aksincha emas!',
      'Сильная двухосновная кислота. Раствор бесцветный; реагирует с металлами, оксидами и карбонатами. При разбавлении выделяется много теплоты: кислоту вливают в воду, а не наоборот.',
      'A strong dibasic acid. The solution is colourless; it reacts with metals, oxides and carbonates. Dilution releases much heat — always pour the acid into water, never water into the acid.',
    ),
  },
  znso4: {
    id: 'znso4', formula: 'ZnSO₄', name: t('Rux sulfat', 'Сульфат цинка', 'Zinc sulfate'),
    state: 'aqueous', molarMass: 161.44, color: WATER_COLOR, hazards: ['irritant'],
    description: t(
      'Rangsiz tuz; rux sulfat kislotada erigan ruxdan hosil bo‘ladi. Ishqor bilan oq cho‘kma (Zn(OH)₂) beradi.',
      'Бесцветная соль; образуется при растворении цинка в серной кислоте. Со щёлочью даёт белый осадок Zn(OH)₂.',
      'A colourless salt; it forms when zinc dissolves in sulfuric acid. With alkali it gives a white precipitate of Zn(OH)₂.',
    ),
  },

  // ───── amphoteric zinc hydroxide and zincate (lab 3) ─────
  znoh2: {
    id: 'znoh2', formula: 'Zn(OH)₂', name: t('Rux gidroksid', 'Гидроксид цинка', 'Zinc hydroxide'),
    state: 'solid', molarMass: 99.39, density: 3.05, color: '#f3f3ef', opacity: 0.92, hazards: ['irritant'],
    description: t(
      'Oq cho‘kma; suvda erimaydi. Amfoter: kislotada ham, ortiqcha ishqorda ham eriydi.',
      'Белый осадок, нерастворим в воде. Амфотерен: растворяется и в кислоте, и в избытке щёлочи.',
      'A white precipitate, insoluble in water. Amphoteric: it dissolves both in acid and in excess alkali.',
    ),
  },
  na2znoh4: {
    id: 'na2znoh4', formula: 'Na₂[Zn(OH)₄]', name: t('Natriy tetragidroksozinkat', 'Тетрагидроксоцинкат натрия', 'Sodium tetrahydroxozincate'),
    state: 'aqueous', molarMass: 179.39, color: WATER_COLOR, hazards: ['corrosive'],
    description: t(
      'Rux birikmasi: Zn(OH)₂ ortiqcha ishqorda erib hosil bo‘ladi. Eritmasi rangsiz.',
      'Комплексное соединение цинка: образуется при растворении Zn(OH)₂ в избытке щёлочи. Раствор бесцветный.',
      'A zinc complex: it forms when Zn(OH)₂ dissolves in excess alkali. The solution is colourless.',
    ),
  },
}
