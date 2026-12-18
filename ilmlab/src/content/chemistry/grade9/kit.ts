/**
 * Shared pieces of the grade-9 labs: calculation formulas (FormulaNote) reused by several lessons.
 * Bench layout used everywhere (stage 1600 × 900, bench line y ≈ 760): PPE at x 20–390, test-tube rack at x 420,
 * then reagent bottle + its own dropper pairs every 140 px from x 700 (bottle y 610, dropper y 600),
 * burner / igniter / tongs after the bottles (y 600 / 570 / 520) — the same places as in the grade-7 labs.
 */
import type { FormulaNote } from '../../../contracts/types'
import { t } from '../lessons/intro-kit'

export const F_N_MASS: FormulaNote = {
  formula: 'n = m / M',
  meaning: t(
    'n — modda miqdori (mol), m — modda massasi (g), M — molyar massa (g/mol).',
    'n — количество вещества (моль), m — масса вещества (г), M — молярная масса (г/моль).',
    'n — amount of substance (mol), m — mass of the substance (g), M — molar mass (g/mol).',
  ),
}

export const F_MASS: FormulaNote = {
  formula: 'm = n · M',
  meaning: t(
    'Modda massasi: modda miqdori (mol) molyar massaga (g/mol) ko‘paytiriladi.',
    'Масса вещества: количество вещества (моль), умноженное на молярную массу (г/моль).',
    'Mass of a substance: amount of substance (mol) times molar mass (g/mol).',
  ),
}

export const F_CONC: FormulaNote = {
  formula: 'n = c · V',
  meaning: t(
    'c — molyar konsentratsiya (mol/l), V — eritma hajmi (l), n — erigan modda miqdori (mol). 2 ml = 0,002 l.',
    'c — молярная концентрация (моль/л), V — объём раствора (л), n — количество растворённого вещества (моль). 2 мл = 0,002 л.',
    'c — molar concentration (mol/L), V — volume of solution (L), n — amount of dissolved substance (mol). 2 mL = 0.002 L.',
  ),
}

export const F_GAS: FormulaNote = {
  formula: 'V = n · Vm',
  meaning: t(
    'V — gaz hajmi (l), n — gaz miqdori (mol), Vm = 22,4 l/mol — normal sharoitda (0 °C, 101,3 kPa) istalgan gazning molyar hajmi.',
    'V — объём газа (л), n — количество газа (моль), Vm = 22,4 л/моль — молярный объём любого газа при нормальных условиях (0 °C, 101,3 кПа).',
    'V — volume of gas (L), n — amount of gas (mol), Vm = 22.4 L/mol — the molar volume of any gas at standard conditions (0 °C, 101.3 kPa).',
  ),
}

export const F_OMEGA: FormulaNote = {
  formula: 'ω = m(modda) / m(eritma) · 100 %',
  meaning: t(
    'ω — erigan moddaning massa ulushi (%), m(modda) — erigan modda massasi (g), m(eritma) — eritma massasi (g).',
    'ω — массовая доля растворённого вещества (%), m(вещества) — масса растворённого вещества (г), m(раствора) — масса раствора (г).',
    'ω — mass fraction of the dissolved substance (%), m(substance) — its mass (g), m(solution) — mass of the solution (g).',
  ),
}

export const F_ELEMENT: FormulaNote = {
  formula: 'ω(E) = k · Ar(E) / Mr · 100 %',
  meaning: t(
    'Element massa ulushi: k — formuladagi E atomlari soni, Ar(E) — nisbiy atom massasi, Mr — moddaning nisbiy molekulyar massasi.',
    'Массовая доля элемента: k — число атомов E в формуле, Ar(E) — относительная атомная масса, Mr — относительная молекулярная масса вещества.',
    'Mass fraction of an element: k — number of E atoms in the formula, Ar(E) — relative atomic mass, Mr — relative formula mass of the substance.',
  ),
}
