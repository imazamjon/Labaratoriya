/**
 * Grade-8 reactions. deltaH_kJ = enthalpy per mole of reaction AS WRITTEN (negative = exothermic), from standard
 * enthalpies of formation (aqueous ions, NBS tables), like ../reactions.ts and ../grade9/reactions.ts.
 * Core reactions (hcl-naoh-neutralization, cuso4-naoh-precipitation, cuoh2-decomposition, zn-hcl-gas, cuo-hcl …) are
 * reused, never redefined. Grade-8 reaction ids are prefixed 'g8-'.
 *
 * Engine notes (lab/engine/physics.ts): `inSolution` reactions run at once and completely once every reactant is in a
 * vessel with liquid; a reaction needs ALL its reactants in the same vessel, so a solid that is in the bench at the start
 * (zinc in a dry tube) waits for the student's liquid.
 */
import type { ReactionDef } from '../../../contracts/types'
import { t } from '../lessons/intro-kit'

export const grade8Reactions: ReactionDef[] = [
  // ───── lab 1: general properties of acids ─────
  {
    // Zn + 2H⁺ → Zn²⁺ + H₂↑: ΔH = ΔfH°(ZnSO₄, aq) − ΔfH°(H₂SO₄, aq) = −982.8 + 909.3 ≈ −73.5 kJ (approximate).
    // 1 drop of 1 M acid (0.05 mL) = 0.05 mmol H₂SO₄ → 0.05 mmol H₂ ≈ 1.2 mL of gas.
    id: 'g8-zn-h2so4',
    equation: 'Zn + H₂SO₄ → ZnSO₄ + H₂↑',
    reactants: [{ substance: 'zn', coef: 1 }, { substance: 'h2so4', coef: 1 }],
    products: [{ substance: 'znso4', coef: 1 }, { substance: 'h2', coef: 1 }],
    conditions: { inSolution: true },
    deltaH_kJ: -73.5,
    effects: ['gas'],
    summary: t(
      'Sulfat kislotadagi H⁺ ionlari ruxdan elektron oladi: rux eriydi, vodorod gazi pufakchalar bilan ajraladi.',
      'Ионы H⁺ серной кислоты забирают электроны у цинка: цинк растворяется, водород выделяется пузырьками.',
      'H⁺ ions of the sulfuric acid take electrons from the zinc: the zinc dissolves and hydrogen is released as bubbles.',
    ),
    observation: t(
      'Rux donachalari atrofida pufakchalar paydo bo‘ladi va ular yuqoriga ko‘tariladi; rux asta-sekin kamayadi.',
      'Вокруг гранул цинка появляются пузырьки и поднимаются вверх; цинк постепенно уменьшается.',
      'Bubbles form around the zinc granules and rise; the zinc slowly gets smaller.',
    ),
    explanation: t(
      'Kislota metallar bilan reaksiyaga kirishadi, agar metall vodoroddan chapda, ya’ni faollik qatorida yuqoriroqda tursa: Zn + H₂SO₄ → ZnSO₄ + H₂↑. Rux eritmada Zn²⁺ ionlari sifatida qoladi.',
      'Кислота реагирует с металлами, стоящими в ряду активности левее водорода: Zn + H₂SO₄ → ZnSO₄ + H₂↑. Цинк остаётся в растворе в виде ионов Zn²⁺.',
      'An acid reacts with metals that stand to the left of hydrogen in the activity series: Zn + H₂SO₄ → ZnSO₄ + H₂↑. The zinc stays in solution as Zn²⁺ ions.',
    ),
  },
  {
    // CuO + 2H⁺ → Cu²⁺ + H₂O: ΔH = −844.5 − 285.8 + 157.3 + 909.3 ≈ −63.7 kJ.
    id: 'g8-cuo-h2so4',
    equation: 'CuO + H₂SO₄ → CuSO₄ + H₂O',
    reactants: [{ substance: 'cuo', coef: 1 }, { substance: 'h2so4', coef: 1 }],
    products: [{ substance: 'cuso4', coef: 1 }, { substance: 'water', coef: 1 }],
    conditions: { inSolution: true },
    deltaH_kJ: -63.7,
    effects: ['colorChange'],
    summary: t(
      'Asosli oksid kislota bilan reaksiyaga kirishib, tuz va suv hosil qiladi: qora CuO eriydi.',
      'Основный оксид реагирует с кислотой, образуя соль и воду: чёрный CuO растворяется.',
      'A basic oxide reacts with an acid to give a salt and water: the black CuO dissolves.',
    ),
    observation: t(
      'Qora kukun erib yo‘qoladi, eritma havorang bo‘ladi — mis(II) sulfat hosil bo‘ldi.',
      'Чёрный порошок растворяется, раствор становится голубым — образовался сульфат меди(II).',
      'The black powder dissolves and the solution turns blue — copper(II) sulfate has formed.',
    ),
    explanation: t(
      'Mis(II) oksid asosli oksid: u H⁺ ionlari bilan reaksiyaga kirib, Cu²⁺ ionlari va suv hosil qiladi: CuO + H₂SO₄ → CuSO₄ + H₂O. Cu²⁺ ionlari eritmaga havorang rang beradi.',
      'Оксид меди(II) — основный оксид: он реагирует с ионами H⁺, образуя ионы Cu²⁺ и воду: CuO + H₂SO₄ → CuSO₄ + H₂O. Ионы Cu²⁺ окрашивают раствор в голубой цвет.',
      'Copper(II) oxide is a basic oxide: it reacts with H⁺ ions to form Cu²⁺ ions and water: CuO + H₂SO₄ → CuSO₄ + H₂O. The Cu²⁺ ions colour the solution blue.',
    ),
  },
  {
    // CO₃²⁻ + 2H⁺ → H₂O + CO₂↑ with the acid in excess. ΔH = (−1387.1 − 285.8 − 393.5) − (−1157.4 − 909.3) ≈ +0.3 kJ (≈ 0).
    id: 'g8-na2co3-h2so4',
    equation: 'Na₂CO₃ + H₂SO₄ → Na₂SO₄ + H₂O + CO₂↑',
    reactants: [{ substance: 'na2co3', coef: 1 }, { substance: 'h2so4', coef: 1 }],
    products: [{ substance: 'na2so4', coef: 1 }, { substance: 'water', coef: 1 }, { substance: 'co2', coef: 1 }],
    conditions: { inSolution: true },
    deltaH_kJ: 0.3,
    effects: ['gas'],
    summary: t(
      'Kislota karbonatni parchalaydi: karbonat angidrid gazi ajraladi, eritmada natriy sulfat qoladi.',
      'Кислота разлагает карбонат: выделяется углекислый газ, в растворе остаётся сульфат натрия.',
      'The acid breaks down the carbonate: carbon dioxide gas is released and sodium sulfate stays in solution.',
    ),
    observation: t(
      'Soda eritmasida kuchli pufakchalar paydo bo‘ladi — eritma “qaynayotgandek” ko‘pik beradi.',
      'В растворе соды появляются сильные пузырьки — раствор «кипит» пеной.',
      'Strong bubbles appear in the soda solution — it foams as if boiling.',
    ),
    explanation: t(
      'Karbonat ionlari kislotaning H⁺ ionlari bilan birikib, suv va CO₂ ni hosil qiladi: Na₂CO₃ + H₂SO₄ → Na₂SO₄ + H₂O + CO₂↑. Gaz ajralishi kislotaning karbonatlarga xos xossasidir.',
      'Карбонат-ионы соединяются с ионами H⁺ кислоты, образуя воду и CO₂: Na₂CO₃ + H₂SO₄ → Na₂SO₄ + H₂O + CO₂↑. Выделение газа — характерное свойство кислот по отношению к карбонатам.',
      'Carbonate ions combine with the H⁺ ions of the acid to form water and CO₂: Na₂CO₃ + H₂SO₄ → Na₂SO₄ + H₂O + CO₂↑. Giving off gas is a property of acids towards carbonates.',
    ),
  },

  // ───── lab 3: amphoteric zinc hydroxide ─────
  {
    // Zn²⁺ + 2OH⁻ → Zn(OH)₂↓: ΔH = ΔfH°(Zn(OH)₂, s) + 2ΔfH°(NaCl, aq) − ΔfH°(ZnCl₂, aq) − 2ΔfH°(NaOH, aq)
    //   = −641.9 − 814.6 + 488.2 + 940.2 ≈ −28.1 kJ. Each 1 mol/L NaOH drop (0.05 mmol) precipitates a little Zn(OH)₂.
    id: 'g8-zncl2-naoh',
    equation: 'ZnCl₂ + 2NaOH → Zn(OH)₂↓ + 2NaCl',
    reactants: [{ substance: 'zncl2', coef: 1 }, { substance: 'naoh', coef: 2 }],
    products: [{ substance: 'znoh2', coef: 1 }, { substance: 'nacl', coef: 2 }],
    conditions: { inSolution: true },
    deltaH_kJ: -28.1,
    effects: ['precipitate'],
    summary: t(
      'Zn²⁺ ionlari OH⁻ bilan birikib oq, erimaydigan Zn(OH)₂ cho‘kmasini hosil qiladi.',
      'Ионы Zn²⁺ соединяются с OH⁻ и образуют белый нерастворимый осадок Zn(OH)₂.',
      'Zn²⁺ ions bind OH⁻ to form a white, insoluble precipitate of Zn(OH)₂.',
    ),
    observation: t(
      'Tomchi tushgan joyda oq, iviqsimon cho‘kma paydo bo‘ladi.',
      'В месте падения капли появляется белый студенистый осадок.',
      'A white, jelly-like precipitate appears where the drops fall.',
    ),
    explanation: t(
      'Rux gidroksid suvda erimaydi: Zn²⁺ + 2OH⁻ → Zn(OH)₂↓. NaCl esa eritmada qoladi. Ortiqcha ishqor bo‘lsa, cho‘kma yana eriydi (keyingi reaksiya).',
      'Гидроксид цинка нерастворим в воде: Zn²⁺ + 2OH⁻ → Zn(OH)₂↓. NaCl остаётся в растворе. При избытке щёлочи осадок снова растворяется (следующая реакция).',
      'Zinc hydroxide is insoluble in water: Zn²⁺ + 2OH⁻ → Zn(OH)₂↓. NaCl stays in solution. With excess alkali the precipitate dissolves again (the next reaction).',
    ),
  },
  {
    // Zn(OH)₂ + 2OH⁻ → [Zn(OH)₄]²⁻: no reliable tabulated ΔfH° for the zincate ion; a small value is assumed (approximate).
    id: 'g8-znoh2-naoh',
    equation: 'Zn(OH)₂ + 2NaOH → Na₂[Zn(OH)₄]',
    reactants: [{ substance: 'znoh2', coef: 1 }, { substance: 'naoh', coef: 2 }],
    products: [{ substance: 'na2znoh4', coef: 1 }],
    conditions: { inSolution: true },
    deltaH_kJ: -10,
    effects: [],
    summary: t(
      'Ortiqcha ishqorda Zn(OH)₂ kompleks tuz — Na₂[Zn(OH)₄] — hosil qilib eriydi: amfoter gidroksidning kislotali xossasi.',
      'В избытке щёлочи Zn(OH)₂ растворяется, образуя комплексную соль Na₂[Zn(OH)₄]: это кислотные свойства амфотерного гидроксида.',
      'In excess alkali Zn(OH)₂ dissolves to form the complex salt Na₂[Zn(OH)₄]: this is the acidic behaviour of an amphoteric hydroxide.',
    ),
    observation: t(
      'Oq cho‘kma asta-sekin yo‘qoladi; eritma yana tiniq bo‘ladi.',
      'Белый осадок постепенно исчезает; раствор снова становится прозрачным.',
      'The white precipitate gradually disappears; the solution becomes clear again.',
    ),
    explanation: t(
      'Zn(OH)₂ ishqor bilan ham reaksiyaga kirishadi: Zn(OH)₂ + 2NaOH → Na₂[Zn(OH)₄]. Rux [Zn(OH)₄]²⁻ kompleks ioni tarkibiga kiradi va eritmada qoladi.',
      'Zn(OH)₂ реагирует и со щёлочью: Zn(OH)₂ + 2NaOH → Na₂[Zn(OH)₄]. Цинк входит в состав комплексного иона [Zn(OH)₄]²⁻ и остаётся в растворе.',
      'Zn(OH)₂ also reacts with alkali: Zn(OH)₂ + 2NaOH → Na₂[Zn(OH)₄]. Zinc becomes part of the complex ion [Zn(OH)₄]²⁻ and stays in solution.',
    ),
  },
  {
    // Zn(OH)₂ + 2H⁺ → Zn²⁺ + 2H₂O: ΔH = −488.2 − 571.6 + 641.9 + 334.4 ≈ −83.5 kJ (liquid water).
    id: 'g8-znoh2-hcl',
    equation: 'Zn(OH)₂ + 2HCl → ZnCl₂ + 2H₂O',
    reactants: [{ substance: 'znoh2', coef: 1 }, { substance: 'hcl', coef: 2 }],
    products: [{ substance: 'zncl2', coef: 1 }, { substance: 'water', coef: 2 }],
    conditions: { inSolution: true },
    deltaH_kJ: -83.5,
    effects: ['heat'],
    summary: t(
      'Kislota Zn(OH)₂ ni neytrallaydi va eritadi: eritmada rux xlorid qoladi — amfoter gidroksidning asosli xossasi.',
      'Кислота нейтрализует Zn(OH)₂ и растворяет его: в растворе остаётся хлорид цинка — основные свойства амфотерного гидроксида.',
      'The acid neutralises and dissolves Zn(OH)₂: zinc chloride stays in solution — the basic behaviour of an amphoteric hydroxide.',
    ),
    observation: t(
      'Kislota tomchilari tushgach oq cho‘kma erib ketadi; eritma tiniq bo‘ladi.',
      'После капель кислоты белый осадок растворяется; раствор становится прозрачным.',
      'After the acid drops land, the white precipitate dissolves and the solution clears.',
    ),
    explanation: t(
      'Zn(OH)₂ asos kabi kislota bilan tuz va suv hosil qiladi: Zn(OH)₂ + 2HCl → ZnCl₂ + 2H₂O. Shu sababli rux gidroksid ham kislota, ham ishqor bilan reaksiyaga kirishadi — bu amfoterlik.',
      'Zn(OH)₂ как основание реагирует с кислотой, образуя соль и воду: Zn(OH)₂ + 2HCl → ZnCl₂ + 2H₂O. Поэтому гидроксид цинка реагирует и с кислотой, и со щёлочью — это амфотерность.',
      'Zn(OH)₂ as a base reacts with acid to form a salt and water: Zn(OH)₂ + 2HCl → ZnCl₂ + 2H₂O. That is why zinc hydroxide reacts with both acid and alkali — this is amphoterism.',
    ),
  },

  // ───── lab 4: properties of salts ─────
  {
    // Zn + Cu²⁺ → Zn²⁺ + Cu↓: ΔH = ΔfH°(Zn²⁺, aq) − ΔfH°(Cu²⁺, aq) = −153.9 − 64.8 ≈ −218.7 kJ.
    // Zinc is more active than copper, so it displaces copper; in a dry tube the reaction starts only when the solution is added.
    id: 'g8-zn-cuso4',
    equation: 'Zn + CuSO₄ → ZnSO₄ + Cu↓',
    reactants: [{ substance: 'zn', coef: 1 }, { substance: 'cuso4', coef: 1 }],
    products: [{ substance: 'znso4', coef: 1 }, { substance: 'cu', coef: 1 }],
    conditions: { inSolution: true },
    deltaH_kJ: -218.7,
    effects: ['colorChange'],
    summary: t(
      'Faolroq rux mis ionlarini metallga qaytaradi: ruxda qizg‘ish mis qatlami cho‘kadi, eritmaning ko‘k rangi yo‘qoladi.',
      'Более активный цинк восстанавливает ионы меди до металла: на цинке выделяется красноватый слой меди, синяя окраска раствора пропадает.',
      'The more reactive zinc turns copper ions back into metal: a reddish layer of copper deposits on the zinc and the blue colour fades.',
    ),
    observation: t(
      'Ruxning sirtida qizg‘ish mis qoplama paydo bo‘ladi; eritmaning ko‘k rangi asta-sekin och tortadi.',
      'На цинке появляется красноватый слой меди; синий цвет раствора постепенно бледнеет.',
      'A reddish copper coating appears on the zinc; the blue colour of the solution gradually fades.',
    ),
    explanation: t(
      'Rux mis(II) ionlaridan faolroq: Zn + Cu²⁺ → Zn²⁺ + Cu↓. Mis metall holida cho‘kadi, rux esa eritmada Zn²⁺ ionlari sifatida qoladi (ZnSO₄).',
      'Цинк активнее меди: Zn + Cu²⁺ → Zn²⁺ + Cu↓. Медь выделяется в виде металла, а цинк остаётся в растворе в виде ионов Zn²⁺ (ZnSO₄).',
      'Zinc is more reactive than copper: Zn + Cu²⁺ → Zn²⁺ + Cu↓. Copper settles out as metal, and zinc stays in solution as Zn²⁺ ions (ZnSO₄).',
    ),
  },
]
