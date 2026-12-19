/**
 * Shared pieces of the grade-11 labs: calculation formulas (FormulaNote) and the electrolysis cell constants.
 * The electrolyzer passes a fixed current of 2 A (CELL_CURRENT_A in the engine); Q = I · t, F = 96 485 C/mol.
 * Gas volumes at normal conditions use Vm = 22,4 l/mol, as in grades 8–10.
 * Bench layout as in grade 9–10: PPE at x 20–390, test-tube rack at x 420, reagent bottles from x 700 (bottle y 610, dropper y 600).
 */
import type { FormulaNote } from '../../../contracts/types'
import { t } from '../lessons/intro-kit'

export { F_GAS, F_MASS, F_N_MASS } from '../grade9/kit'

export const F_CHARGE: FormulaNote = {
  formula: 'Q = I · t',
  meaning: t(
    'Q — zaryad (C, kulon), I — tok kuchi (A), t — vaqt (s). Masalan, 2 A tok 482,5 s davomida 965 C zaryad o‘tkazadi.',
    'Q — заряд (Кл), I — сила тока (А), t — время (с). Например, ток 2 А за 482,5 с переносит заряд 965 Кл.',
    'Q — charge (C, coulombs), I — current (A), t — time (s). For example, a 2 A current carries 965 C in 482.5 s.',
  ),
}

export const F_FARADAY: FormulaNote = {
  formula: 'm = M · Q / (z · F)',
  meaning: t(
    'Faradey qonuni: m — elektrodda ajralgan modda massasi (g), M — molyar massa (g/mol), Q — zaryad (C), z — bitta ionga to‘g‘ri keladigan elektronlar soni, F = 96 485 C/mol (Faradey doimiysi). n(e⁻) = Q / F.',
    'Закон Фарадея: m — масса вещества, выделившегося на электроде (г), M — молярная масса (г/моль), Q — заряд (Кл), z — число электронов на один ион, F = 96 485 Кл/моль (постоянная Фарадея). n(e⁻) = Q / F.',
    'Faraday’s law: m — mass of the substance formed at the electrode (g), M — molar mass (g/mol), Q — charge (C), z — electrons per ion, F = 96 485 C/mol (the Faraday constant). n(e⁻) = Q / F.',
  ),
}

export const F_KC: FormulaNote = {
  formula: 'K = [C]ᶜ · [D]ᵈ / ([A]ᵃ · [B]ᵇ)',
  meaning: t(
    'aA + bB ⇌ cC + dD muvozanati uchun muvozanat konstantasi. [ ] — muvozanatdagi molyar konsentratsiya (mol/l); suv va qattiq moddalar ifodaga kirmaydi.',
    'Константа равновесия для aA + bB ⇌ cC + dD. [ ] — равновесная молярная концентрация (моль/л); вода и твёрдые вещества в выражение не входят.',
    'The equilibrium constant of aA + bB ⇌ cC + dD. [ ] is the molar concentration at equilibrium (mol/L); water and solids are left out of the expression.',
  ),
}
