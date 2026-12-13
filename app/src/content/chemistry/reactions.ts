/**
 * Reactions used in the lessons (owner: content agent). Human-readable version: docs/content/reactions.md
 * deltaH_kJ = enthalpy per mole of reaction AS WRITTEN (negative = exothermic), from standard enthalpies of formation.
 */
import type { ReactionDef } from '../../contracts/types'

export const reactions: ReactionDef[] = [
  {
    // ΔH for water formed as VAPOUR (−483.6 kJ). With liquid water it would be −571.6 kJ.
    // Product is listed as liquid `water`: the vapour condenses on the cold glass into droplets.
    // 25 mL tube with 2:1 H₂/O₂ (22 °C): 0.69 mmol H₂ → ≈0.012 g (≈0.012 mL) of water.
    id: 'h2-o2-combustion',
    equation: '2H₂ + O₂ → 2H₂O',
    reactants: [{ substance: 'h2', coef: 2 }, { substance: 'o2', coef: 1 }],
    products: [{ substance: 'water', coef: 2 }],
    conditions: { ignition: true },
    deltaH_kJ: -483.6,
    summary: {
      uz: 'H₂ oksidlanadi (O₂ qaytariladi): alanga yoki uchqun aralashmani qizdiradi, reaksiya issiqlik ajratib H₂O hosil qiladi.',
      ru: 'H₂ окисляется (O₂ восстанавливается): пламя или искра нагревает смесь, реакция выделяет тепло и образует H₂O.',
      en: 'H₂ is oxidised (O₂ is reduced): a flame or spark heats the mixture, and the reaction releases heat and forms H₂O.',
    },
    effects: ['pop', 'flash', 'heat', 'condensation'],
    observation: {
      uz: 'Keskin “paq” ovozi eshitiladi va qisqa chaqnash ko‘rinadi; probirkaning ichki devori terlaydi — mayda suv tomchilari paydo bo‘ladi.',
      ru: 'Слышен резкий хлопок, видна короткая вспышка; внутренние стенки пробирки запотевают — появляются мелкие капли воды.',
      en: 'A sharp “pop” is heard and a brief flash is seen; the inside of the tube mists up with tiny droplets of water.',
    },
    explanation: {
      uz: 'Vodorod kislorod bilan juda tez birikadi (portlab yonadi): 2H₂ + O₂ → 2H₂O. Ko‘p issiqlik ajraladi (483,6 kJ), hosil bo‘lgan suv bug‘i sovuq shishada kondensatsiyalanadi.',
      ru: 'Водород очень быстро соединяется с кислородом (сгорает со взрывом): 2H₂ + O₂ → 2H₂O. Выделяется много теплоты (483,6 кДж), образовавшийся водяной пар конденсируется на холодном стекле.',
      en: 'Hydrogen combines with oxygen extremely fast (it burns explosively): 2H₂ + O₂ → 2H₂O. A lot of heat is released (483.6 kJ) and the water vapour formed condenses on the cold glass.',
    },
  },
  {
    // Strong acid + strong base: H⁺ + OH⁻ → H₂O, ΔH ≈ −57.3 kJ per mol of water (textbook value).
    // 2 mL of 0.1 mol/L → 0.2 mmol → 11 J → warms 4 mL by < 1 °C (not noticeable).
    id: 'hcl-naoh-neutralization',
    equation: 'HCl + NaOH → NaCl + H₂O',
    reactants: [{ substance: 'hcl', coef: 1 }, { substance: 'naoh', coef: 1 }],
    products: [{ substance: 'nacl', coef: 1 }, { substance: 'water', coef: 1 }],
    conditions: { inSolution: true },
    deltaH_kJ: -57.3,
    summary: {
      uz: 'Kislota va ishqor neytrallanadi: H⁺ va OH⁻ ionlari suv hosil qiladi (ekzotermik — eritma biroz isiydi).',
      ru: 'Кислота и щёлочь нейтрализуют друг друга: ионы H⁺ и OH⁻ образуют воду (экзотермически, раствор чуть нагревается).',
      en: 'Acid and alkali neutralise each other: H⁺ and OH⁻ ions form water (exothermic, the solution warms slightly).',
    },
    effects: ['heat', 'colorChange'],
    observation: {
      uz: 'Tashqi o‘zgarish deyarli sezilmaydi, eritma biroz iliydi. Fenolftalein bo‘lsa, oxirgi tomchidan keyin pushti rang yo‘qoladi.',
      ru: 'Внешне изменений почти нет, раствор слегка нагревается. Если есть фенолфталеин, малиновая окраска исчезает после последней капли.',
      en: 'Almost nothing visible happens; the solution warms slightly. With phenolphthalein present, the pink colour disappears after the last drop.',
    },
    explanation: {
      uz: 'Kislotaning H⁺ ionlari ishqorning OH⁻ ionlari bilan suv hosil qiladi: H⁺ + OH⁻ → H₂O. Miqdorlar teng bo‘lganda muhit neytral (pH = 7), eritmada osh tuzi qoladi.',
      ru: 'Ионы H⁺ кислоты соединяются с ионами OH⁻ щёлочи, образуя воду: H⁺ + OH⁻ → H₂O. При равных количествах среда нейтральна (pH = 7), в растворе остаётся поваренная соль.',
      en: 'The H⁺ ions of the acid combine with the OH⁻ ions of the alkali to form water: H⁺ + OH⁻ → H₂O. At equal amounts the solution is neutral (pH 7) and table salt stays dissolved.',
    },
  },
  {
    // ΔH ≈ −52 kJ (approximate, from ΔfH°: CuSO₄(aq) −844.5, NaOH(aq) −470.1, Cu(OH)₂(s) −449.8, Na₂SO₄(aq) −1387.1).
    id: 'cuso4-naoh-precipitation',
    equation: 'CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄',
    reactants: [{ substance: 'cuso4', coef: 1 }, { substance: 'naoh', coef: 2 }],
    products: [{ substance: 'cuoh2', coef: 1 }, { substance: 'na2so4', coef: 1 }],
    conditions: { inSolution: true },
    deltaH_kJ: -52,
    summary: {
      uz: 'Cu²⁺ ionlari OH⁻ bilan birikib, erimaydigan Cu(OH)₂ cho‘kmasini hosil qiladi.',
      ru: 'Ионы Cu²⁺ связываются с OH⁻ и образуют нерастворимый осадок Cu(OH)₂.',
      en: 'Cu²⁺ ions bind OH⁻ and form the insoluble precipitate Cu(OH)₂.',
    },
    effects: ['precipitate', 'colorChange'],
    observation: {
      uz: 'Tomchi tushgan joyda darhol havorang iviqsimon cho‘kma hosil bo‘ladi; NaOH yetarli bo‘lsa, eritmaning ko‘k rangi yo‘qoladi.',
      ru: 'В месте падения капли сразу образуется голубой студенистый осадок; при достатке NaOH синяя окраска раствора исчезает.',
      en: 'A pale blue, jelly-like precipitate forms at once where the drops fall; with enough NaOH the blue colour of the solution fades.',
    },
    explanation: {
      uz: 'Cu²⁺ ionlari OH⁻ ionlari bilan suvda erimaydigan mis(II) gidroksid hosil qiladi: Cu²⁺ + 2OH⁻ → Cu(OH)₂↓. Na⁺ va SO₄²⁻ ionlari eritmada qoladi.',
      ru: 'Ионы Cu²⁺ с ионами OH⁻ образуют нерастворимый гидроксид меди(II): Cu²⁺ + 2OH⁻ → Cu(OH)₂↓. Ионы Na⁺ и SO₄²⁻ остаются в растворе.',
      en: 'Cu²⁺ ions combine with OH⁻ ions to form insoluble copper(II) hydroxide: Cu²⁺ + 2OH⁻ → Cu(OH)₂↓. The Na⁺ and SO₄²⁻ ions stay in solution.',
    },
  },
  {
    // ΔH ≈ +50 kJ when the water leaves as vapour (dry solid: −157.3 − 241.8 + 449.8 ≈ +51).
    // If the water stays liquid (suspension) ΔH ≈ +7 kJ. Either way the heat effect in a test tube is negligible.
    // Wikipedia/handbooks: Cu(OH)₂ decomposes from ≈80 °C; in a hot alkaline suspension it blackens near boiling.
    id: 'cuoh2-decomposition',
    equation: 'Cu(OH)₂ → CuO + H₂O',
    reactants: [{ substance: 'cuoh2', coef: 1 }],
    products: [{ substance: 'cuo', coef: 1 }, { substance: 'water', coef: 1 }],
    conditions: { minTempC: 80 },
    deltaH_kJ: 50,
    summary: {
      uz: 'Qizdirish (≈80 °C dan) Cu(OH)₂ ni parchalaydi: cho‘kma qora CuO ga aylanadi, suv ajraladi.',
      ru: 'Нагревание (от ≈80 °C) разлагает Cu(OH)₂: осадок чернеет, превращаясь в CuO, выделяется вода.',
      en: 'Heating (from about 80 °C) breaks down Cu(OH)₂: the precipitate turns black as CuO forms and water is released.',
    },
    effects: ['colorChange', 'precipitate'],
    observation: {
      uz: 'Qizdirilganda havorang cho‘kma asta-sekin qorayadi — qora mis(II) oksid hosil bo‘ladi.',
      ru: 'При нагревании голубой осадок постепенно чернеет — образуется чёрный оксид меди(II).',
      en: 'On heating, the pale blue precipitate gradually turns black — black copper(II) oxide forms.',
    },
    explanation: {
      uz: 'Mis(II) gidroksid beqaror asos: ≈80 °C dan yuqorida suv ajratib parchalanadi: Cu(OH)₂ → CuO + H₂O. Reaksiya issiqlik yutadi (endotermik).',
      ru: 'Гидроксид меди(II) — неустойчивое основание: выше ≈80 °C он разлагается с отщеплением воды: Cu(OH)₂ → CuO + H₂O. Реакция идёт с поглощением теплоты (эндотермическая).',
      en: 'Copper(II) hydroxide is an unstable base: above about 80 °C it splits off water: Cu(OH)₂ → CuO + H₂O. The reaction absorbs heat (endothermic).',
    },
  },
  {
    // CH₄ + 2O₂ → CO₂ + 2H₂O, ΔH = −890 kJ (liquid water; −802 kJ with water vapour).
    // CO₂ is not a SubstanceId, so only water is listed as a product (CO₂ escapes into the air).
    // Used by the Bunsen burner (gas = natural gas ≈ methane); it is not a reaction inside a vessel.
    id: 'methane-combustion',
    equation: 'CH₄ + 2O₂ → CO₂ + 2H₂O',
    reactants: [{ substance: 'methane', coef: 1 }, { substance: 'o2', coef: 2 }],
    products: [{ substance: 'water', coef: 2 }],
    conditions: { ignition: true },
    deltaH_kJ: -890,
    summary: {
      uz: 'Metan kislorod bilan oksidlanadi (O₂ qaytariladi): gorelka alangasi issiqlik beradi, CO₂ va H₂O hosil bo‘ladi.',
      ru: 'Метан окисляется кислородом (O₂ восстанавливается): пламя горелки выделяет тепло, образуются CO₂ и H₂O.',
      en: 'Methane is oxidised by oxygen (O₂ is reduced): the burner flame releases heat and forms CO₂ and H₂O.',
    },
    effects: ['heat', 'condensation'],
    observation: {
      uz: 'Gorelkada barqaror alanga yonadi; sovuq stakan tagi dastlab terlaydi — suv tomchilari paydo bo‘ladi.',
      ru: 'В горелке горит ровное пламя; холодное дно стакана сначала запотевает — появляются капли воды.',
      en: 'A steady flame burns in the burner; at first the cold bottom of a beaker above it mists up with droplets of water.',
    },
    explanation: {
      uz: 'Metan havo kislorodida yonadi: CH₄ + 2O₂ → CO₂ + 2H₂O, bunda 890 kJ issiqlik ajraladi. Havo teshigi ochiq bo‘lsa yonish to‘liq — alanga ko‘k va eng issiq bo‘ladi.',
      ru: 'Метан сгорает в кислороде воздуха: CH₄ + 2O₂ → CO₂ + 2H₂O, выделяется 890 кДж теплоты. При открытом воздушном отверстии горение полное — пламя голубое и самое горячее.',
      en: 'Methane burns in the oxygen of the air: CH₄ + 2O₂ → CO₂ + 2H₂O, releasing 890 kJ. With the air hole open, burning is complete — the flame is blue and hottest.',
    },
  },
  // ───── added for the introductory lab works and the practical test ─────
  {
    // Acid in excess (soda added to acid): CO₃²⁻ + 2H⁺ → H₂O + CO₂↑ at once. (If acid is added slowly to a lot of
    // soda, HCO₃⁻ forms first and fizzing starts later — the lessons always keep the acid in excess.)
    // ΔH from ΔfH° (aq): (2·−407.3 − 285.8 − 393.5) − (−1157.4 + 2·−167.2) ≈ −2 kJ — almost no heat effect.
    id: 'na2co3-hcl-gas',
    equation: 'Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑',
    reactants: [{ substance: 'na2co3', coef: 1 }, { substance: 'hcl', coef: 2 }],
    products: [{ substance: 'nacl', coef: 2 }, { substance: 'water', coef: 1 }, { substance: 'co2', coef: 1 }],
    conditions: { inSolution: true },
    deltaH_kJ: -2,
    summary: {
      uz: 'Kislota soda bilan taʼsirlashadi: karbonat parchalanadi va CO₂ gazi ajraladi (pufakchalar).',
      ru: 'Кислота реагирует с содой: карбонат разлагается, выделяется газ CO₂ (пузырьки).',
      en: 'The acid reacts with soda: the carbonate breaks down and CO₂ gas is released (bubbles).',
    },
    effects: ['gas'],
    observation: {
      uz: 'Eritma “qaynab” ketgandek ko‘piradi — ko‘plab rangsiz gaz pufakchalari ajraladi.',
      ru: 'Раствор вскипает — выделяется много бесцветных пузырьков газа.',
      en: 'The solution fizzes — lots of colourless gas bubbles are given off.',
    },
    explanation: {
      uz: 'Kislota karbonatni parchalaydi: Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑. Pufakchalar — karbonat angidrid gazi. Gaz ajralishi kimyoviy reaksiya belgisidir.',
      ru: 'Кислота разлагает карбонат: Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑. Пузырьки — углекислый газ. Выделение газа — признак химической реакции.',
      en: 'The acid breaks down the carbonate: Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑. The bubbles are carbon dioxide. Giving off a gas is a sign of a chemical reaction.',
    },
  },
  {
    // Ag⁺ + Cl⁻ → AgCl↓. ΔH = ΔfH°(AgCl, s) − ΔfH°(Ag⁺, aq) − ΔfH°(Cl⁻, aq) = −127.0 − 105.6 + 167.2 ≈ −65.4 kJ.
    // Sensitive test: tap water with 20–100 mg/L of Cl⁻ turns slightly cloudy (opalescent).
    id: 'agno3-nacl-precipitation',
    equation: 'AgNO₃ + NaCl → AgCl↓ + NaNO₃',
    reactants: [{ substance: 'agno3', coef: 1 }, { substance: 'nacl', coef: 1 }],
    products: [{ substance: 'agcl', coef: 1 }, { substance: 'nano3', coef: 1 }],
    conditions: { inSolution: true },
    deltaH_kJ: -65.4,
    summary: {
      uz: 'Ag⁺ ionlari Cl⁻ bilan birikib, oq erimaydigan AgCl hosil qiladi (xloridlarga sifat reaksiyasi).',
      ru: 'Ионы Ag⁺ связываются с Cl⁻ в белый нерастворимый AgCl (качественная реакция на хлориды).',
      en: 'Ag⁺ ions bind Cl⁻ to form white, insoluble AgCl (a test for chlorides).',
    },
    effects: ['precipitate'],
    observation: {
      uz: 'Tomchi tushgan joyda oq loyqa (oq ivib turgan cho‘kma) paydo bo‘ladi.',
      ru: 'В месте падения капли появляется белая муть (белый творожистый осадок).',
      en: 'A white cloudiness (a white, curdy precipitate) appears where the drop falls.',
    },
    explanation: {
      uz: 'Kumush ionlari xlorid ionlari bilan suvda erimaydigan kumush xlorid hosil qiladi: Ag⁺ + Cl⁻ → AgCl↓. Bu xloridlarga sifat reaksiyasi.',
      ru: 'Ионы серебра с хлорид-ионами образуют нерастворимый хлорид серебра: Ag⁺ + Cl⁻ → AgCl↓. Это качественная реакция на хлориды.',
      en: 'Silver ions and chloride ions form insoluble silver chloride: Ag⁺ + Cl⁻ → AgCl↓. This is the test for chlorides.',
    },
  },
  {
    // Copper salts + soda give basic copper carbonate (not CuCO₃) and some CO₂.
    // ΔH from ΔfH°: (−1051.4 + 2·−1387.1 − 393.5) − (2·−844.5 + 2·−1157.4 − 285.8) ≈ +70 kJ (approximate; tiny effect).
    id: 'cuso4-na2co3-precipitation',
    equation: '2CuSO₄ + 2Na₂CO₃ + H₂O → Cu₂(OH)₂CO₃↓ + 2Na₂SO₄ + CO₂↑',
    reactants: [{ substance: 'cuso4', coef: 2 }, { substance: 'na2co3', coef: 2 }, { substance: 'water', coef: 1 }],
    products: [{ substance: 'cu2oh2co3', coef: 1 }, { substance: 'na2so4', coef: 2 }, { substance: 'co2', coef: 1 }],
    conditions: { inSolution: true },
    deltaH_kJ: 70,
    summary: {
      uz: 'Mis ionlari soda bilan asosli karbonat cho‘kmasini hosil qiladi; ozroq CO₂ gazi ajraladi.',
      ru: 'Ионы меди с содой образуют осадок основного карбоната; выделяется немного CO₂.',
      en: 'Copper ions and soda form a basic carbonate precipitate; a little CO₂ is released.',
    },
    effects: ['precipitate', 'gas', 'colorChange'],
    observation: {
      uz: 'Ko‘kimtir-yashil cho‘kma tushadi va bir oz gaz pufakchalari ajraladi.',
      ru: 'Выпадает голубовато-зелёный осадок, выделяется немного пузырьков газа.',
      en: 'A blue-green precipitate forms and a few gas bubbles are given off.',
    },
    explanation: {
      uz: 'Mis tuzi soda bilan mis(II) gidroksokarbonat (malaxit tarkibi) hosil qiladi: 2CuSO₄ + 2Na₂CO₃ + H₂O → Cu₂(OH)₂CO₃↓ + 2Na₂SO₄ + CO₂↑.',
      ru: 'Соль меди с содой образует гидроксокарбонат меди(II) (состав малахита): 2CuSO₄ + 2Na₂CO₃ + H₂O → Cu₂(OH)₂CO₃↓ + 2Na₂SO₄ + CO₂↑.',
      en: 'A copper salt and soda form basic copper(II) carbonate (the composition of malachite): 2CuSO₄ + 2Na₂CO₃ + H₂O → Cu₂(OH)₂CO₃↓ + 2Na₂SO₄ + CO₂↑.',
    },
  },
]
