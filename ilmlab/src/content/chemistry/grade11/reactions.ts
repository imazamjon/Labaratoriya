/**
 * Grade-11 reactions (electrolysis and chemical equilibrium). deltaH_kJ = enthalpy per mole of reaction AS WRITTEN
 * (negative = exothermic), estimated from standard enthalpies of formation of the aqueous species (display only).
 * - electrolysis reactions run only in a switched-on electrolyzer: the charge 2 A × t sets the extent
 *   (electrons = mol of electrons per mole of reaction as written; lower priority runs first);
 * - the equilibrium reaction moves both ways towards Q = K (K over the dissolved species, mol/l).
 * Core reactions (hcl-naoh-neutralization) are reused, never redefined.
 */
import type { ReactionDef } from '../../../contracts/types'
import { t } from '../lessons/intro-kit'

export const grade11Reactions: ReactionDef[] = [
  // ───── lab 1: electrolysis of copper(II) sulfate solution ─────
  {
    // Cathode (−): Cu²⁺ + 2e⁻ → Cu. Anode (+, graphite): 2H₂O − 4e⁻ → O₂↑ + 4H⁺. 4 mol e⁻ per mole as written.
    // ΔH = 2(−909,3) − 2(−844,5) − 2(−285,8) ≈ +442 kJ: the energy comes from the electric current.
    id: 'g11-cuso4-electrolysis',
    equation: '2CuSO₄ + 2H₂O → 2Cu + O₂↑ + 2H₂SO₄',
    reactants: [{ substance: 'cuso4', coef: 2 }, { substance: 'water', coef: 2 }],
    products: [{ substance: 'cu', coef: 2 }, { substance: 'o2', coef: 1 }, { substance: 'h2so4', coef: 2 }],
    conditions: { electrolysis: { electrons: 4, priority: 1 } },
    deltaH_kJ: 442,
    effects: ['gas', 'colorChange'],
    summary: t(
      'Tok o‘tganda katodda mis ajraladi, anodda kislorod chiqadi, eritmada sulfat kislota to‘planadi.',
      'При прохождении тока на катоде выделяется медь, на аноде — кислород, в растворе накапливается серная кислота.',
      'As the current flows, copper deposits on the cathode, oxygen is given off at the anode and sulfuric acid builds up in the solution.',
    ),
    observation: t(
      'Chap elektrod (katod) qizg‘ish mis qatlami bilan qoplana boshladi, o‘ng elektrodda (anod) pufakchalar chiqmoqda. Eritmaning ko‘k rangi asta-sekin xiralashadi.',
      'Левый электрод (катод) покрывается красноватым слоем меди, на правом (анод) выделяются пузырьки. Синий цвет раствора постепенно бледнеет.',
      'The left electrode (cathode) is getting a reddish coat of copper, and bubbles rise at the right electrode (anode). The blue colour of the solution slowly fades.',
    ),
    explanation: t(
      'Katodda Cu²⁺ ionlari elektron qabul qilib mis atomlariga aylanadi: Cu²⁺ + 2e⁻ → Cu. Anodda suv oksidlanadi: 2H₂O − 4e⁻ → O₂ + 4H⁺. Cu²⁺ kamaygani uchun ko‘k rang xiralashadi.',
      'На катоде ионы Cu²⁺ принимают электроны и превращаются в атомы меди: Cu²⁺ + 2e⁻ → Cu. На аноде окисляется вода: 2H₂O − 4e⁻ → O₂ + 4H⁺. Ионов Cu²⁺ становится меньше, и синий цвет бледнеет.',
      'At the cathode Cu²⁺ ions accept electrons and become copper atoms: Cu²⁺ + 2e⁻ → Cu. At the anode water is oxidised: 2H₂O − 4e⁻ → O₂ + 4H⁺. As Cu²⁺ is used up, the blue colour fades.',
    ),
  },

  // ───── lab 2: electrolysis of water (sulfuric acid as the electrolyte) ─────
  {
    // Cathode: 4H⁺ + 4e⁻ → 2H₂↑; anode: 2H₂O − 4e⁻ → O₂↑ + 4H⁺. H₂SO₄ only carries the current (requires), it is not used up.
    // ΔH = −2(−285,8) = +571,6 kJ. Priority 2: in a CuSO₄ cell copper is reduced first.
    id: 'g11-water-electrolysis',
    equation: '2H₂O → 2H₂↑ + O₂↑',
    reactants: [{ substance: 'water', coef: 2 }],
    products: [{ substance: 'h2', coef: 2 }, { substance: 'o2', coef: 1 }],
    conditions: { electrolysis: { electrons: 4, priority: 2, requires: 'h2so4' } },
    deltaH_kJ: 571.6,
    effects: ['gas'],
    summary: t(
      'Tok suvni vodorod va kislorodga parchalaydi: katodda H₂, anodda O₂ chiqadi, hajmlari 2 : 1.',
      'Ток разлагает воду на водород и кислород: на катоде выделяется H₂, на аноде O₂, объёмы 2 : 1.',
      'The current splits water into hydrogen and oxygen: H₂ at the cathode, O₂ at the anode, in a 2 : 1 volume ratio.',
    ),
    observation: t(
      'Ikkala elektrodda pufakchalar chiqmoqda: chap elektrodda (katod) ular o‘ngdagidan ikki baravar ko‘p.',
      'На обоих электродах выделяются пузырьки: на левом (катод) их вдвое больше, чем на правом.',
      'Bubbles rise at both electrodes: at the left one (cathode) there are twice as many as at the right one.',
    ),
    explanation: t(
      'Katodda H⁺ ionlari elektron olib vodorodga aylanadi, anodda suv oksidlanib kislorod beradi. Sulfat kislota faqat tok o‘tkazadi va sarflanmaydi.',
      'На катоде ионы H⁺ принимают электроны и превращаются в водород, на аноде вода окисляется до кислорода. Серная кислота только проводит ток и не расходуется.',
      'At the cathode H⁺ ions gain electrons and become hydrogen; at the anode water is oxidised to oxygen. Sulfuric acid only carries the current and is not used up.',
    ),
  },

  // ───── lab 3: chromate ⇌ dichromate ─────
  {
    // Ionic form: 2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O. K = 10⁴ over the dissolved species (Na₂CrO₄, HCl, Na₂Cr₂O₇, NaCl):
    // tuned so that 0,4 mmol of chromate turns almost fully orange with an excess of HCl, fully yellow again
    // once NaOH has neutralised the acid (HCl + NaOH → NaCl + H₂O, core reaction), and ≈80 % orange after more acid
    // (the NaCl formed meanwhile pulls the quotient up). ΔH ≈ −14 kJ (display only).
    id: 'g11-chromate-dichromate',
    equation: '2Na₂CrO₄ + 2HCl ⇌ Na₂Cr₂O₇ + 2NaCl + H₂O',
    reactants: [{ substance: 'na2cro4', coef: 2 }, { substance: 'hcl', coef: 2 }],
    products: [{ substance: 'na2cr2o7', coef: 1 }, { substance: 'nacl', coef: 2 }, { substance: 'water', coef: 1 }],
    conditions: { inSolution: true, equilibrium: { K: 1e4, rate: 0.8 } },
    deltaH_kJ: -14,
    effects: ['colorChange'],
    summary: t(
      'Kislota qo‘shilganda muvozanat dixromat tomonga siljiydi (to‘q sariq), ishqor qo‘shilganda xromat tomonga qaytadi (sariq).',
      'При добавлении кислоты равновесие смещается к дихромату (оранжевый), при добавлении щёлочи возвращается к хромату (жёлтый).',
      'Adding acid shifts the equilibrium towards dichromate (orange); adding alkali shifts it back to chromate (yellow).',
    ),
    observation: t(
      'Eritmaning rangi o‘zgardi: muvozanat siljidi. Kislotali muhitda eritma to‘q sariq, ishqoriy muhitda sariq bo‘ladi.',
      'Цвет раствора изменился: равновесие сместилось. В кислой среде раствор оранжевый, в щелочной — жёлтый.',
      'The colour of the solution changed: the equilibrium shifted. In acid the solution is orange, in alkali it is yellow.',
    ),
    explanation: t(
      'Le Shatelye prinsipi: H⁺ qo‘shilsa, sistema uni sarflaydigan tomonga — Cr₂O₇²⁻ tomonga siljiydi. OH⁻ ionlari H⁺ ni bog‘lab oladi, shuning uchun muvozanat CrO₄²⁻ tomonga qaytadi.',
      'Принцип Ле Шателье: при добавлении H⁺ система смещается в сторону его расходования — к Cr₂O₇²⁻. Ионы OH⁻ связывают H⁺, поэтому равновесие возвращается к CrO₄²⁻.',
      'Le Chatelier’s principle: when H⁺ is added, the system shifts the way that uses it up — towards Cr₂O₇²⁻. OH⁻ ions bind H⁺, so the equilibrium returns to CrO₄²⁻.',
    ),
  },
  {
    // Ionic form: Cr₂O₇²⁻ + 2OH⁻ → 2CrO₄²⁻ + H₂O — in alkali dichromate turns into chromate at once and completely.
    // Without it the way back would only run through the equilibrium (H⁺ released, then neutralised), slowing near the end.
    // ΔH = 2(−881,2) + (−285,8) − (−1490,3) − 2(−230,0) ≈ −98 kJ.
    id: 'g11-dichromate-naoh',
    equation: 'Na₂Cr₂O₇ + 2NaOH → 2Na₂CrO₄ + H₂O',
    reactants: [{ substance: 'na2cr2o7', coef: 1 }, { substance: 'naoh', coef: 2 }],
    products: [{ substance: 'na2cro4', coef: 2 }, { substance: 'water', coef: 1 }],
    conditions: { inSolution: true },
    deltaH_kJ: -98,
    effects: ['colorChange'],
    summary: t(
      'Ishqoriy muhitda dixromat xromatga aylanadi: to‘q sariq eritma sariq bo‘ladi.',
      'В щелочной среде дихромат превращается в хромат: оранжевый раствор становится жёлтым.',
      'In alkaline solution dichromate turns into chromate: the orange solution becomes yellow.',
    ),
    observation: t(
      'Eritma yana sariq rangga kirdi: ishqor dixromatni xromatga aylantirdi.',
      'Раствор снова стал жёлтым: щёлочь превратила дихромат в хромат.',
      'The solution turned yellow again: the alkali turned the dichromate into chromate.',
    ),
    explanation: t(
      'OH⁻ ionlari H⁺ ni bog‘laydi va muvozanat butunlay chapga siljiydi: Cr₂O₇²⁻ + 2OH⁻ → 2CrO₄²⁻ + H₂O.',
      'Ионы OH⁻ связывают H⁺, и равновесие полностью смещается влево: Cr₂O₇²⁻ + 2OH⁻ → 2CrO₄²⁻ + H₂O.',
      'OH⁻ ions bind H⁺, and the equilibrium shifts fully to the left: Cr₂O₇²⁻ + 2OH⁻ → 2CrO₄²⁻ + H₂O.',
    ),
  },
]
