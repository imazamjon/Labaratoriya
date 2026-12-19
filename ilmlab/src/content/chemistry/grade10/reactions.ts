/**
 * Grade-10 reactions (organic chemistry labs). deltaH_kJ = enthalpy per mole of reaction AS WRITTEN (negative = exothermic).
 * Values are estimates from standard enthalpies of formation of the aqueous species (for display only).
 * Core reactions (cuso4-naoh-precipitation) are reused, never redefined.
 */
import type { ReactionDef } from '../../../contracts/types'
import { t } from '../lessons/intro-kit'

export const grade10Reactions: ReactionDef[] = [
  // ───── lab 1: acetic acid and soda ─────
  {
    // 2CH₃COOH + Na₂CO₃ → 2CH₃COONa + H₂O + CO₂↑. Ionic form: CO₃²⁻ + 2CH₃COOH → 2CH₃COO⁻ + H₂O + CO₂↑.
    // ΔH ≈ −3 kJ (almost no heat). Instant in solution: acetic acid is stronger than carbonic acid.
    id: 'g10-acetic-soda-co2',
    equation: '2CH₃COOH + Na₂CO₃ → 2CH₃COONa + H₂O + CO₂↑',
    reactants: [{ substance: 'ch3cooh', coef: 2 }, { substance: 'na2co3', coef: 1 }],
    products: [{ substance: 'ch3coona', coef: 2 }, { substance: 'water', coef: 1 }, { substance: 'co2', coef: 1 }],
    conditions: { inSolution: true },
    deltaH_kJ: -3,
    effects: ['gas'],
    summary: t(
      'Sirka kislota karbonat angidridni sodadan siqib chiqaradi: pufakchalar chiqadi, eritmada natriy atsetat qoladi.',
      'Уксусная кислота вытесняет углекислый газ из соды: выделяются пузырьки, в растворе остаётся ацетат натрия.',
      'Acetic acid displaces carbon dioxide from the soda: bubbles form and sodium acetate stays in solution.',
    ),
    observation: t(
      'Eritmada darhol ko‘p pufakcha chiqdi. Karbonat angidrid pufakcha bo‘lib chiqib ketdi, qolgan eritma rangsiz.',
      'В растворе сразу появилось много пузырьков. Углекислый газ выходит пузырьками, оставшийся раствор бесцветен.',
      'Many bubbles appeared in the solution at once. The carbon dioxide escapes as bubbles, and the remaining solution is colourless.',
    ),
    explanation: t(
      'Sirka kislota karbonat kislotadan kuchliroq, shuning uchun karbonat ionlari H⁺ ni qabul qilib, CO₂ va H₂O ga aylanadi. Natriy atsetat eriydi.',
      'Уксусная кислота сильнее угольной, поэтому карбонат-ионы принимают H⁺ и превращаются в CO₂ и H₂O. Ацетат натрия растворяется.',
      'Acetic acid is stronger than carbonic acid, so the carbonate ions accept H⁺ and turn into CO₂ and H₂O. Sodium acetate dissolves.',
    ),
  },

  // ───── lab 2: glycerol and copper(II) hydroxide ─────
  {
    // 2C₃H₈O₃ + Cu(OH)₂ → [Cu(C₃H₇O₃)₂] + 2H₂O. Solid + liquid: slow at room temperature (minTempC 15, rate 0.1).
    // The heat effect is small and not measured here: shown as 0.
    id: 'g10-glycerol-cuoh2',
    equation: '2C₃H₈O₃ + Cu(OH)₂ → [Cu(C₃H₇O₃)₂] + 2H₂O',
    reactants: [{ substance: 'glycerol', coef: 2 }, { substance: 'cuoh2', coef: 1 }],
    products: [{ substance: 'cu-glycerate', coef: 1 }, { substance: 'water', coef: 2 }],
    conditions: { minTempC: 15, rate: 0.1 },
    deltaH_kJ: 0,
    effects: ['colorChange'],
    summary: t(
      'Mis(II) gidroksid cho‘kmasi glitserinda eriydi va to‘q ko‘k kompleks eritma hosil qiladi.',
      'Осадок гидроксида меди(II) растворяется в глицерине с образованием тёмно-синего комплексного раствора.',
      'The copper(II) hydroxide precipitate dissolves in glycerol to form a deep blue complex solution.',
    ),
    observation: t(
      'Ko‘k cho‘kma asta-sekin yo‘qoldi, eritma to‘q ko‘k tusga kirdi. Bu ko‘p atomli spirtning sifat belgisi.',
      'Голубой осадок постепенно исчез, раствор окрасился в тёмно-синий цвет. Это признак многоатомного спирта.',
      'The blue precipitate gradually disappeared and the solution turned deep blue. This is the sign of a polyhydric alcohol.',
    ),
    explanation: t(
      'Glitserinning qo‘shni –OH guruhlari mis ioni bilan barqaror kompleks hosil qiladi; kompleks suvda eriydi va to‘q ko‘k rang beradi.',
      'Соседние группы –OH глицерина связывают ион меди в устойчивый комплекс; он растворим и придаёт раствору тёмно-синий цвет.',
      'Neighbouring –OH groups of glycerol bind the copper ion into a stable complex; it dissolves and gives the solution a deep blue colour.',
    ),
  },
]
