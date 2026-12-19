/**
 * Shared pieces of the grade-10 labs: calculation formulas (FormulaNote). The formulas of grade 9 keep their meaning
 * (normal conditions Vm = 22,4 l/mol, as in grade 8–9); density is added for the glycerol lab.
 * Bench layout as in grade 9: PPE at x 20–390, test-tube rack at x 420, reagent bottles from x 700 (bottle y 610, dropper y 600).
 */
import type { FormulaNote } from '../../../contracts/types'
import { t } from '../lessons/intro-kit'

export { F_CONC, F_GAS, F_MASS, F_N_MASS } from '../grade9/kit'

export const F_DENSITY: FormulaNote = {
  formula: 'm = ρ · V',
  meaning: t(
    'm — massa (g), ρ — zichlik (g/ml), V — suyuqlik hajmi (ml). Masalan, zichligi 1,26 g/ml bo‘lgan 50 ml glitserin massasi 63 g.',
    'm — масса (г), ρ — плотность (г/мл), V — объём жидкости (мл). Например, 50 мл глицерина с плотностью 1,26 г/мл имеют массу 63 г.',
    'm — mass (g), ρ — density (g/mL), V — volume of the liquid (mL). For example, 50 mL of glycerol with density 1.26 g/mL has a mass of 63 g.',
  ),
}
