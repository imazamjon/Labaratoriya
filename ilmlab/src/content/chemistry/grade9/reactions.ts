/**
 * Grade-9 reactions. deltaH_kJ = enthalpy per mole of reaction AS WRITTEN (negative = exothermic), from standard
 * enthalpies of formation of the ions (NBS tables), like ../reactions.ts. Core reactions (agno3-nacl-precipitation,
 * zn-hcl-gas, na2co3-hcl-gas …) are reused, never redefined.
 *
 * Engine notes (lab/engine/physics.ts): `inSolution` reactions run instantly and completely once every reactant is in a
 * liquid; `minTempC` reactions run gradually (share `rate` of the limiting reactant per simulated second) at or above
 * that temperature. Room temperature is 22 °C, so `minTempC: 15` = "slowly, at room temperature" (iron + acid,
 * iron + copper sulfate: real reactions that take minutes, not milliseconds).
 */
import type { ReactionDef } from '../../../contracts/types'
import { t } from '../lessons/intro-kit'

export const grade9Reactions: ReactionDef[] = [
  // ───── lab 1: halide ions ─────
  {
    // Ag⁺ + Br⁻ → AgBr↓: ΔH = −100.37 − 105.58 + 121.55 ≈ −84.4 kJ.
    id: 'g9-agno3-kbr',
    equation: 'AgNO₃ + KBr → AgBr↓ + KNO₃',
    reactants: [{ substance: 'agno3', coef: 1 }, { substance: 'kbr', coef: 1 }],
    products: [{ substance: 'agbr', coef: 1 }, { substance: 'kno3', coef: 1 }],
    conditions: { inSolution: true },
    deltaH_kJ: -84.4,
    effects: ['precipitate'],
    summary: t(
      'Ag⁺ ionlari Br⁻ bilan birikib, och sariq erimaydigan AgBr hosil qiladi (bromidlarga sifat reaksiyasi).',
      'Ионы Ag⁺ связываются с Br⁻ в бледно-жёлтый нерастворимый AgBr (качественная реакция на бромиды).',
      'Ag⁺ ions bind Br⁻ to form pale yellow, insoluble AgBr (the test for bromides).',
    ),
    observation: t(
      'Tomchi tushgan joyda och sariq, ivib turgan cho‘kma paydo bo‘ladi.',
      'В месте падения капли появляется бледно-жёлтый творожистый осадок.',
      'A pale yellow, curdy precipitate appears where the drop falls.',
    ),
    explanation: t(
      'Kumush ionlari bromid ionlari bilan suvda erimaydigan kumush bromid hosil qiladi: Ag⁺ + Br⁻ → AgBr↓. K⁺ va NO₃⁻ ionlari eritmada qoladi.',
      'Ионы серебра с бромид-ионами образуют нерастворимый бромид серебра: Ag⁺ + Br⁻ → AgBr↓. Ионы K⁺ и NO₃⁻ остаются в растворе.',
      'Silver ions and bromide ions form insoluble silver bromide: Ag⁺ + Br⁻ → AgBr↓. The K⁺ and NO₃⁻ ions stay in solution.',
    ),
  },
  {
    // Ag⁺ + I⁻ → AgI↓: ΔH = −61.84 − 105.58 + 55.19 ≈ −112.2 kJ.
    id: 'g9-agno3-ki',
    equation: 'AgNO₃ + KI → AgI↓ + KNO₃',
    reactants: [{ substance: 'agno3', coef: 1 }, { substance: 'ki', coef: 1 }],
    products: [{ substance: 'agi', coef: 1 }, { substance: 'kno3', coef: 1 }],
    conditions: { inSolution: true },
    deltaH_kJ: -112.2,
    effects: ['precipitate'],
    summary: t(
      'Ag⁺ ionlari I⁻ bilan birikib, sariq erimaydigan AgI hosil qiladi (yodidlarga sifat reaksiyasi).',
      'Ионы Ag⁺ связываются с I⁻ в жёлтый нерастворимый AgI (качественная реакция на иодиды).',
      'Ag⁺ ions bind I⁻ to form yellow, insoluble AgI (the test for iodides).',
    ),
    observation: t(
      'Tomchi tushgan joyda sariq, ivib turgan cho‘kma paydo bo‘ladi.',
      'В месте падения капли появляется жёлтый творожистый осадок.',
      'A yellow, curdy precipitate appears where the drop falls.',
    ),
    explanation: t(
      'Kumush ionlari yodid ionlari bilan suvda erimaydigan kumush yodid hosil qiladi: Ag⁺ + I⁻ → AgI↓. Cho‘kma rangi bo‘yicha galogenni aniqlash mumkin: AgCl oq, AgBr och sariq, AgI sariq.',
      'Ионы серебра с иодид-ионами образуют нерастворимый иодид серебра: Ag⁺ + I⁻ → AgI↓. По цвету осадка узнают галоген: AgCl белый, AgBr бледно-жёлтый, AgI жёлтый.',
      'Silver ions and iodide ions form insoluble silver iodide: Ag⁺ + I⁻ → AgI↓. The colour tells the halogen: AgCl white, AgBr pale yellow, AgI yellow.',
    ),
  },

  // ───── lab 2: sulfate ion ─────
  {
    // Ba²⁺ + SO₄²⁻ → BaSO₄↓: ΔH = −1473.2 + 537.64 + 909.27 ≈ −26.3 kJ.
    id: 'g9-bacl2-na2so4',
    equation: 'BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl',
    reactants: [{ substance: 'bacl2', coef: 1 }, { substance: 'na2so4', coef: 1 }],
    products: [{ substance: 'baso4', coef: 1 }, { substance: 'nacl', coef: 2 }],
    conditions: { inSolution: true },
    deltaH_kJ: -26.3,
    effects: ['precipitate'],
    summary: t(
      'Ba²⁺ ionlari SO₄²⁻ bilan birikib, oq erimaydigan BaSO₄ hosil qiladi (sulfatlarga sifat reaksiyasi).',
      'Ионы Ba²⁺ связываются с SO₄²⁻ в белый нерастворимый BaSO₄ (качественная реакция на сульфаты).',
      'Ba²⁺ ions bind SO₄²⁻ to form white, insoluble BaSO₄ (the test for sulfates).',
    ),
    observation: t(
      'Eritmada darhol oq, sutsimon cho‘kma hosil bo‘ladi.',
      'В растворе сразу образуется белый, похожий на молоко осадок.',
      'A white, milky precipitate forms in the solution at once.',
    ),
    explanation: t(
      'Bariy ionlari sulfat ionlari bilan suvda erimaydigan bariy sulfat hosil qiladi: Ba²⁺ + SO₄²⁻ → BaSO₄↓. Na⁺ va Cl⁻ ionlari eritmada qoladi.',
      'Ионы бария с сульфат-ионами образуют нерастворимый сульфат бария: Ba²⁺ + SO₄²⁻ → BaSO₄↓. Ионы Na⁺ и Cl⁻ остаются в растворе.',
      'Barium ions and sulfate ions form insoluble barium sulfate: Ba²⁺ + SO₄²⁻ → BaSO₄↓. The Na⁺ and Cl⁻ ions stay in solution.',
    ),
  },
  {
    // Same net ionic reaction as above; Cu²⁺ and Cl⁻ stay dissolved (blue-green CuCl₂). ΔH ≈ −26.3 kJ.
    id: 'g9-bacl2-cuso4',
    equation: 'BaCl₂ + CuSO₄ → BaSO₄↓ + CuCl₂',
    reactants: [{ substance: 'bacl2', coef: 1 }, { substance: 'cuso4', coef: 1 }],
    products: [{ substance: 'baso4', coef: 1 }, { substance: 'cucl2', coef: 1 }],
    conditions: { inSolution: true },
    deltaH_kJ: -26.3,
    effects: ['precipitate'],
    summary: t(
      'Mis sulfatdagi SO₄²⁻ ionlari ham Ba²⁺ bilan oq BaSO₄ beradi; Cu²⁺ ionlari eritmada qoladi.',
      'Ионы SO₄²⁻ из сульфата меди тоже дают с Ba²⁺ белый BaSO₄; ионы Cu²⁺ остаются в растворе.',
      'The SO₄²⁻ ions of copper sulfate also give white BaSO₄ with Ba²⁺; the Cu²⁺ ions stay in solution.',
    ),
    observation: t(
      'Ko‘k eritmada oq cho‘kma hosil bo‘ladi; eritmaning o‘zi ko‘kligicha qoladi.',
      'В голубом растворе образуется белый осадок; сам раствор остаётся голубым.',
      'A white precipitate forms in the blue solution; the solution itself stays blue.',
    ),
    explanation: t(
      'Reaksiya ionlar o‘rtasida boradi: Ba²⁺ + SO₄²⁻ → BaSO₄↓. Cho‘kma oq, chunki u faqat bariy va sulfat ionlaridan iborat; ko‘k rangni beradigan Cu²⁺ ionlari eritmada qoladi.',
      'Реакция идёт между ионами: Ba²⁺ + SO₄²⁻ → BaSO₄↓. Осадок белый, потому что состоит только из ионов бария и сульфат-ионов; ионы Cu²⁺, дающие голубую окраску, остаются в растворе.',
      'The reaction is between ions: Ba²⁺ + SO₄²⁻ → BaSO₄↓. The precipitate is white because it holds only barium and sulfate ions; the Cu²⁺ ions that give the blue colour stay in solution.',
    ),
  },
  {
    // Ba²⁺ + CO₃²⁻ → BaCO₃↓: ΔH = −1216.3 + 537.64 + 677.14 ≈ −1.5 kJ.
    id: 'g9-bacl2-na2co3',
    equation: 'BaCl₂ + Na₂CO₃ → BaCO₃↓ + 2NaCl',
    reactants: [{ substance: 'bacl2', coef: 1 }, { substance: 'na2co3', coef: 1 }],
    products: [{ substance: 'baco3', coef: 1 }, { substance: 'nacl', coef: 2 }],
    conditions: { inSolution: true },
    deltaH_kJ: -1.5,
    effects: ['precipitate'],
    summary: t(
      'Ba²⁺ ionlari CO₃²⁻ bilan ham oq cho‘kma (BaCO₃) beradi — u BaSO₄ ga juda o‘xshaydi.',
      'Ионы Ba²⁺ дают белый осадок (BaCO₃) и с CO₃²⁻ — он очень похож на BaSO₄.',
      'Ba²⁺ ions also give a white precipitate (BaCO₃) with CO₃²⁻ — it looks just like BaSO₄.',
    ),
    observation: t(
      'Eritmada oq cho‘kma hosil bo‘ladi — tashqi ko‘rinishidan bariy sulfatdan farq qilmaydi.',
      'В растворе образуется белый осадок — на вид не отличается от сульфата бария.',
      'A white precipitate forms — it looks no different from barium sulfate.',
    ),
    explanation: t(
      'Bariy karbonat ham suvda erimaydi: Ba²⁺ + CO₃²⁻ → BaCO₃↓. Shuning uchun faqat oq cho‘kmaga qarab sulfat bor deb bo‘lmaydi — cho‘kmani kislota bilan tekshirish kerak.',
      'Карбонат бария тоже нерастворим в воде: Ba²⁺ + CO₃²⁻ → BaCO₃↓. Поэтому по одному белому осадку нельзя утверждать, что есть сульфат, — осадок надо проверить кислотой.',
      'Barium carbonate is also insoluble in water: Ba²⁺ + CO₃²⁻ → BaCO₃↓. So a white precipitate alone does not prove a sulfate — the precipitate must be tested with acid.',
    ),
  },
  {
    // BaCO₃ + 2H⁺ → Ba²⁺ + H₂O + CO₂↑: ΔH = −537.64 − 285.83 − 393.51 + 1216.3 ≈ −0.7 kJ.
    id: 'g9-baco3-hcl',
    equation: 'BaCO₃ + 2HCl → BaCl₂ + H₂O + CO₂↑',
    reactants: [{ substance: 'baco3', coef: 1 }, { substance: 'hcl', coef: 2 }],
    products: [{ substance: 'bacl2', coef: 1 }, { substance: 'water', coef: 1 }, { substance: 'co2', coef: 1 }],
    conditions: { inSolution: true },
    deltaH_kJ: -0.7,
    effects: ['gas'],
    summary: t(
      'Kislota bariy karbonatni eritadi: CO₂ gazi ajraladi, cho‘kma yo‘qoladi. BaSO₄ esa kislotada erimaydi.',
      'Кислота растворяет карбонат бария: выделяется CO₂, осадок исчезает. BaSO₄ же в кислоте не растворяется.',
      'The acid dissolves barium carbonate: CO₂ is given off and the precipitate disappears. BaSO₄ does not dissolve in acid.',
    ),
    observation: t(
      'Oq cho‘kma gaz pufakchalari chiqarib eriydi, eritma tiniqlashadi.',
      'Белый осадок растворяется с выделением пузырьков газа, раствор становится прозрачным.',
      'The white precipitate dissolves with gas bubbles and the solution clears.',
    ),
    explanation: t(
      'Karbonatlar kislotalar bilan parchalanadi: BaCO₃ + 2H⁺ → Ba²⁺ + H₂O + CO₂↑. Bariy sulfat esa kuchli kislotalarda ham erimaydi — sulfat ionini aniqlashda kislota qo‘shish shu ikki cho‘kmani farqlaydi.',
      'Карбонаты разлагаются кислотами: BaCO₃ + 2H⁺ → Ba²⁺ + H₂O + CO₂↑. А сульфат бария не растворяется даже в сильных кислотах — добавление кислоты отличает эти два осадка.',
      'Carbonates are broken down by acids: BaCO₃ + 2H⁺ → Ba²⁺ + H₂O + CO₂↑. Barium sulfate does not dissolve even in strong acids — adding acid tells the two precipitates apart.',
    ),
  },

  // ───── lab 3: ammonia and ammonium salts ─────
  {
    // NH₄⁺ + OH⁻ → NH₃(g) + H₂O: ΔH = (−46.11 − 285.83) − (−132.51 − 229.99) ≈ +30.6 kJ (endothermic).
    // Ammonia is driven out on warming: the model starts at 40 °C and runs over ≈20–30 s.
    id: 'g9-nh4cl-naoh',
    equation: 'NH₄Cl + NaOH → NaCl + NH₃↑ + H₂O',
    reactants: [{ substance: 'nh4cl', coef: 1 }, { substance: 'naoh', coef: 1 }],
    products: [{ substance: 'nacl', coef: 1 }, { substance: 'nh3', coef: 1 }, { substance: 'water', coef: 1 }],
    conditions: { minTempC: 40, rate: 0.15 },
    deltaH_kJ: 30.6,
    effects: ['gas'],
    summary: t(
      'Qizdirilganda ishqor ammoniy tuzidan ammiak gazini siqib chiqaradi (NH₄⁺ ioniga sifat reaksiyasi).',
      'При нагревании щёлочь вытесняет из соли аммония газ аммиак (качественная реакция на ион NH₄⁺).',
      'On heating, the alkali drives ammonia gas out of the ammonium salt (the test for the NH₄⁺ ion).',
    ),
    observation: t(
      'Isitilgan eritmadan gaz pufakchalari chiqmoqda, probirka ammiak bilan to‘lmoqda — o‘tkir “novshadil spirti” hidi seziladi.',
      'Из нагретого раствора выходят пузырьки газа, пробирка заполняется аммиаком — чувствуется резкий запах нашатырного спирта.',
      'Gas bubbles rise from the warm solution and the tube fills with ammonia — there is a sharp smell of smelling salts.',
    ),
    explanation: t(
      'Ishqorning OH⁻ ionlari ammoniy ionlaridan ammiak hosil qiladi: NH₄⁺ + OH⁻ → NH₃↑ + H₂O. Qizdirganda ammiak eritmada qolmay, gaz holida chiqib ketadi. Har qanday ammoniy tuzi shunday aniqlanadi.',
      'Ионы OH⁻ щёлочи образуют из ионов аммония аммиак: NH₄⁺ + OH⁻ → NH₃↑ + H₂O. При нагревании аммиак не остаётся в растворе и выделяется в виде газа. Так обнаруживают любую соль аммония.',
      'The OH⁻ ions of the alkali turn ammonium ions into ammonia: NH₄⁺ + OH⁻ → NH₃↑ + H₂O. On heating the ammonia does not stay dissolved and escapes as a gas. This is how any ammonium salt is detected.',
    ),
  },
  {
    // NH₃(aq) → NH₃(g): ΔH = −46.11 + 80.29 ≈ +34.2 kJ. Boiling drives the dissolved ammonia out; the pH falls and
    // phenolphthalein loses its colour (rate 0.4: after ≈20 s at ≥ 50 °C less than 0.1 % is left).
    id: 'g9-nh3-release',
    equation: 'NH₃·H₂O → NH₃↑ + H₂O',
    reactants: [{ substance: 'nh4oh', coef: 1 }],
    products: [{ substance: 'nh3', coef: 1 }, { substance: 'water', coef: 1 }],
    conditions: { minTempC: 50, rate: 0.4 },
    deltaH_kJ: 34.2,
    effects: ['gas', 'colorChange'],
    summary: t(
      'Qizdirilganda erigan ammiak eritmadan uchib chiqadi: muhit ishqoriylikni yo‘qotadi, fenolftalein rangsizlanadi.',
      'При нагревании растворённый аммиак улетучивается: раствор перестаёт быть щелочным, фенолфталеин обесцвечивается.',
      'On heating the dissolved ammonia escapes: the solution stops being alkaline and phenolphthalein loses its colour.',
    ),
    observation: t(
      'Qizdirilgan eritmadan pufakchalar chiqmoqda; to‘q pushti rang asta-sekin och tortib, yo‘qolib bormoqda.',
      'Из нагретого раствора выходят пузырьки; малиновая окраска постепенно бледнеет и исчезает.',
      'Bubbles rise from the hot solution; the crimson colour slowly fades and disappears.',
    ),
    explanation: t(
      'Ammiakning suvda eruvchanligi qizdirilganda keskin kamayadi: NH₃·H₂O → NH₃↑ + H₂O. Eritmada OH⁻ ionlari qolmaydi, shuning uchun fenolftalein rangsizlanadi. Ammiakli suvning ishqoriyligi undagi erigan ammiakka bog‘liq ekan.',
      'При нагревании растворимость аммиака резко падает: NH₃·H₂O → NH₃↑ + H₂O. В растворе не остаётся ионов OH⁻, поэтому фенолфталеин обесцвечивается. Значит, щелочность аммиачной воды создаёт растворённый аммиак.',
      'Ammonia becomes far less soluble when heated: NH₃·H₂O → NH₃↑ + H₂O. No OH⁻ ions are left, so phenolphthalein loses its colour. The alkalinity of ammonia water comes from the dissolved ammonia.',
    ),
  },

  // ───── lab 4: carbonates and carbon dioxide ─────
  {
    // CaCO₃ + 2H⁺ → Ca²⁺ + H₂O + CO₂↑: ΔH = −542.83 − 285.83 − 393.51 + 1206.92 ≈ −15.3 kJ.
    // 1 drop of 2 M HCl = 0.1 mmol → 0.05 mmol CO₂ ≈ 1.2 mL of gas; 20 drops ≈ 24 mL — a full test tube.
    id: 'g9-caco3-hcl',
    equation: 'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑',
    reactants: [{ substance: 'caco3', coef: 1 }, { substance: 'hcl', coef: 2 }],
    products: [{ substance: 'cacl2', coef: 1 }, { substance: 'water', coef: 1 }, { substance: 'co2', coef: 1 }],
    conditions: { inSolution: true },
    deltaH_kJ: -15.3,
    effects: ['gas'],
    summary: t(
      'Kislota marmarni (CaCO₃) parchalaydi: eritmada CaCl₂ qoladi, karbonat angidrid gazi ajraladi.',
      'Кислота разлагает мрамор (CaCO₃): в растворе остаётся CaCl₂, выделяется углекислый газ.',
      'The acid breaks down marble (CaCO₃): CaCl₂ stays in solution and carbon dioxide gas is given off.',
    ),
    observation: t(
      'Marmar bo‘lakchalari sirtida ko‘plab rangsiz gaz pufakchalari hosil bo‘lib, eritma “qaynab” ketgandek ko‘piradi.',
      'На кусочках мрамора образуется много пузырьков бесцветного газа, раствор «вскипает».',
      'Lots of colourless gas bubbles form on the marble chips and the solution fizzes.',
    ),
    explanation: t(
      'Karbonatlar kislotalar bilan reaksiyaga kirib, karbonat angidrid ajratadi: CaCO₃ + 2H⁺ → Ca²⁺ + H₂O + CO₂↑. Laboratoriyada CO₂ shu usulda olinadi.',
      'Карбонаты реагируют с кислотами с выделением углекислого газа: CaCO₃ + 2H⁺ → Ca²⁺ + H₂O + CO₂↑. Так получают CO₂ в лаборатории.',
      'Carbonates react with acids and give off carbon dioxide: CaCO₃ + 2H⁺ → Ca²⁺ + H₂O + CO₂↑. This is how CO₂ is made in the lab.',
    ),
  },
  {
    // Ca²⁺ + 2OH⁻ + CO₂ → CaCO₃↓ + H₂O: ΔH = −1206.92 − 285.83 + 1002.81 + 393.51 ≈ −96.4 kJ.
    // (With a large excess of CO₂ real limewater clears again — Ca(HCO₃)₂ forms; not modelled here.)
    id: 'g9-caoh2-co2',
    equation: 'Ca(OH)₂ + CO₂ → CaCO₃↓ + H₂O',
    reactants: [{ substance: 'caoh2', coef: 1 }, { substance: 'co2', coef: 1 }],
    products: [{ substance: 'caco3', coef: 1 }, { substance: 'water', coef: 1 }],
    conditions: { inSolution: true },
    deltaH_kJ: -96.4,
    effects: ['precipitate'],
    summary: t(
      'Karbonat angidrid ohakli suv bilan erimaydigan CaCO₃ hosil qiladi — suv loyqalanadi (CO₂ ga sifat reaksiyasi).',
      'Углекислый газ образует с известковой водой нерастворимый CaCO₃ — вода мутнеет (качественная реакция на CO₂).',
      'Carbon dioxide forms insoluble CaCO₃ with limewater — the water turns milky (the test for CO₂).',
    ),
    observation: t(
      'Tiniq ohakli suv oqarib, sutsimon loyqa bo‘lib qoldi.',
      'Прозрачная известковая вода побелела и стала мутной, как молоко.',
      'The clear limewater turned white and milky.',
    ),
    explanation: t(
      'CO₂ — kislotali oksid, u ishqor bilan tuz va suv hosil qiladi: Ca(OH)₂ + CO₂ → CaCO₃↓ + H₂O. Mayda CaCO₃ zarrachalari suvni loyqalantiradi.',
      'CO₂ — кислотный оксид, со щёлочью он даёт соль и воду: Ca(OH)₂ + CO₂ → CaCO₃↓ + H₂O. Мелкие частицы CaCO₃ делают воду мутной.',
      'CO₂ is an acidic oxide: with an alkali it gives a salt and water: Ca(OH)₂ + CO₂ → CaCO₃↓ + H₂O. Tiny CaCO₃ particles make the water cloudy.',
    ),
  },

  // ───── lab 5: activity series of metals ─────
  {
    // Mg + 2H⁺ → Mg²⁺ + H₂↑: ΔH = −466.85 kJ (Mg²⁺(aq)). Very fast and strongly exothermic: the tube warms up.
    id: 'g9-mg-hcl',
    equation: 'Mg + 2HCl → MgCl₂ + H₂↑',
    reactants: [{ substance: 'mg', coef: 1 }, { substance: 'hcl', coef: 2 }],
    products: [{ substance: 'mgcl2', coef: 1 }, { substance: 'h2', coef: 1 }],
    conditions: { inSolution: true },
    deltaH_kJ: -466.85,
    effects: ['gas', 'heat'],
    summary: t(
      'Magniy kislotadagi vodorodni juda shiddatli siqib chiqaradi; ko‘p issiqlik ajraladi.',
      'Магний очень бурно вытесняет водород из кислоты; выделяется много теплоты.',
      'Magnesium displaces hydrogen from the acid very vigorously; a lot of heat is released.',
    ),
    observation: t(
      'Magniy shiddat bilan ko‘piradi, bo‘lakchalar sakrab, tez kichrayadi; probirka sezilarli isiydi.',
      'Магний бурно вспенивается, кусочки подпрыгивают и быстро уменьшаются; пробирка заметно нагревается.',
      'The magnesium fizzes violently, the pieces jump about and shrink fast; the tube becomes noticeably warm.',
    ),
    explanation: t(
      'Magniy faollik qatorida vodoroddan ancha chapda turadi: Mg + 2H⁺ → Mg²⁺ + H₂↑. Metall qancha faol bo‘lsa, kislota bilan shuncha tez reaksiyaga kirishadi.',
      'Магний стоит в ряду активности далеко левее водорода: Mg + 2H⁺ → Mg²⁺ + H₂↑. Чем активнее металл, тем быстрее он реагирует с кислотой.',
      'Magnesium stands far to the left of hydrogen in the activity series: Mg + 2H⁺ → Mg²⁺ + H₂↑. The more reactive the metal, the faster it reacts with an acid.',
    ),
  },
  {
    // Fe + 2H⁺ → Fe²⁺ + H₂↑: ΔH = −89.1 kJ. Slow at room temperature (rate 0.05/s: a couple of minutes of bubbling).
    id: 'g9-fe-hcl',
    equation: 'Fe + 2HCl → FeCl₂ + H₂↑',
    reactants: [{ substance: 'fe', coef: 1 }, { substance: 'hcl', coef: 2 }],
    products: [{ substance: 'fecl2', coef: 1 }, { substance: 'h2', coef: 1 }],
    conditions: { minTempC: 15, rate: 0.05 },
    deltaH_kJ: -89.1,
    effects: ['gas'],
    summary: t(
      'Temir kislotadagi vodorodni sekin siqib chiqaradi; eritmada och yashil temir(II) xlorid hosil bo‘ladi.',
      'Железо медленно вытесняет водород из кислоты; в растворе образуется бледно-зелёный хлорид железа(II).',
      'Iron slowly displaces hydrogen from the acid; pale green iron(II) chloride forms in solution.',
    ),
    observation: t(
      'Temir qipig‘i sirtida mayda pufakchalar sekin-asta chiqmoqda, eritma och yashil tusga kirmoqda.',
      'На железных опилках медленно появляются мелкие пузырьки, раствор приобретает бледно-зелёный оттенок.',
      'Small bubbles slowly form on the iron filings and the solution takes on a pale green tint.',
    ),
    explanation: t(
      'Temir ham vodoroddan chapda turadi, lekin magniy va ruxdan kam faol: Fe + 2H⁺ → Fe²⁺ + H₂↑. Xlorid kislota bilan temir temir(II) tuzini hosil qiladi.',
      'Железо тоже стоит левее водорода, но менее активно, чем магний и цинк: Fe + 2H⁺ → Fe²⁺ + H₂↑. С соляной кислотой железо образует соль железа(II).',
      'Iron also stands to the left of hydrogen, but it is less reactive than magnesium and zinc: Fe + 2H⁺ → Fe²⁺ + H₂↑. With hydrochloric acid iron forms an iron(II) salt.',
    ),
  },
  {
    // Fe + Cu²⁺ → Fe²⁺ + Cu: ΔH = −89.1 − 64.77 ≈ −153.9 kJ. Gradual at room temperature (rate 0.1/s).
    id: 'g9-fe-cuso4',
    equation: 'Fe + CuSO₄ → FeSO₄ + Cu',
    reactants: [{ substance: 'fe', coef: 1 }, { substance: 'cuso4', coef: 1 }],
    products: [{ substance: 'feso4', coef: 1 }, { substance: 'cu', coef: 1 }],
    conditions: { minTempC: 15, rate: 0.1 },
    deltaH_kJ: -153.9,
    effects: ['colorChange'],
    summary: t(
      'Faolroq temir mis ionlarini metallga qaytaradi: temir qizg‘ish mis bilan qoplanadi, ko‘k rang yashilga o‘tadi.',
      'Более активное железо восстанавливает ионы меди до металла: железо покрывается красной медью, синий цвет сменяется зелёным.',
      'The more reactive iron turns copper ions back into metal: the iron is coated with red copper and the blue turns green.',
    ),
    observation: t(
      'Kulrang temir qipig‘i qizg‘ish mis qatlami bilan qoplanmoqda; eritmaning ko‘k rangi asta-sekin yashilga o‘tmoqda.',
      'Серые железные опилки покрываются красноватым слоем меди; синий цвет раствора постепенно переходит в зелёный.',
      'The grey iron filings are being coated with reddish copper; the blue solution slowly turns green.',
    ),
    explanation: t(
      'Faollik qatorida chapda turgan metall o‘ngdagi metallni uning tuzi eritmasidan siqib chiqaradi: Fe + Cu²⁺ → Fe²⁺ + Cu. Temir elektron beradi (oksidlanadi), mis ionlari elektron oladi (qaytariladi).',
      'Металл, стоящий в ряду активности левее, вытесняет металл, стоящий правее, из раствора его соли: Fe + Cu²⁺ → Fe²⁺ + Cu. Железо отдаёт электроны (окисляется), ионы меди их принимают (восстанавливаются).',
      'A metal further left in the activity series displaces a metal to its right from a solution of its salt: Fe + Cu²⁺ → Fe²⁺ + Cu. Iron gives up electrons (is oxidised) and copper ions take them (are reduced).',
    ),
  },

  // ───── lab 6: iron ions ─────
  {
    // Fe²⁺ + 2OH⁻ → Fe(OH)₂↓: ΔH = −569.0 + 89.1 + 459.98 ≈ −19.9 kJ.
    id: 'g9-feso4-naoh',
    equation: 'FeSO₄ + 2NaOH → Fe(OH)₂↓ + Na₂SO₄',
    reactants: [{ substance: 'feso4', coef: 1 }, { substance: 'naoh', coef: 2 }],
    products: [{ substance: 'feoh2', coef: 1 }, { substance: 'na2so4', coef: 1 }],
    conditions: { inSolution: true },
    deltaH_kJ: -19.9,
    effects: ['precipitate'],
    summary: t(
      'Fe²⁺ ionlari OH⁻ bilan oqish-yashil Fe(OH)₂ cho‘kmasini hosil qiladi (Fe²⁺ ga sifat reaksiyasi).',
      'Ионы Fe²⁺ с OH⁻ образуют белёсо-зелёный осадок Fe(OH)₂ (качественная реакция на Fe²⁺).',
      'Fe²⁺ ions and OH⁻ form a whitish-green precipitate of Fe(OH)₂ (the test for Fe²⁺).',
    ),
    observation: t(
      'Oqish-yashil, iviqsimon cho‘kma hosil bo‘ladi; havo tegib turgan sirtida u asta-sekin qo‘ng‘irlashadi.',
      'Образуется белёсо-зелёный студенистый осадок; на поверхности, где есть воздух, он постепенно буреет.',
      'A whitish-green, jelly-like precipitate forms; at the surface, where air reaches it, it slowly turns brown.',
    ),
    explanation: t(
      'Temir(II) ionlari gidroksid ionlari bilan erimaydigan asos hosil qiladi: Fe²⁺ + 2OH⁻ → Fe(OH)₂↓. Havoda u oksidlanadi: 4Fe(OH)₂ + O₂ + 2H₂O → 4Fe(OH)₃.',
      'Ионы железа(II) с гидроксид-ионами образуют нерастворимое основание: Fe²⁺ + 2OH⁻ → Fe(OH)₂↓. На воздухе оно окисляется: 4Fe(OH)₂ + O₂ + 2H₂O → 4Fe(OH)₃.',
      'Iron(II) ions and hydroxide ions form an insoluble base: Fe²⁺ + 2OH⁻ → Fe(OH)₂↓. In air it is oxidised: 4Fe(OH)₂ + O₂ + 2H₂O → 4Fe(OH)₃.',
    ),
  },
  {
    // Fe³⁺ + 3OH⁻ → Fe(OH)₃↓: ΔH = −823.0 + 48.5 + 689.97 ≈ −84.5 kJ.
    id: 'g9-fecl3-naoh',
    equation: 'FeCl₃ + 3NaOH → Fe(OH)₃↓ + 3NaCl',
    reactants: [{ substance: 'fecl3', coef: 1 }, { substance: 'naoh', coef: 3 }],
    products: [{ substance: 'feoh3', coef: 1 }, { substance: 'nacl', coef: 3 }],
    conditions: { inSolution: true },
    deltaH_kJ: -84.5,
    effects: ['precipitate', 'colorChange'],
    summary: t(
      'Fe³⁺ ionlari OH⁻ bilan qizg‘ish-qo‘ng‘ir Fe(OH)₃ cho‘kmasini hosil qiladi (Fe³⁺ ga sifat reaksiyasi).',
      'Ионы Fe³⁺ с OH⁻ образуют красно-бурый осадок Fe(OH)₃ (качественная реакция на Fe³⁺).',
      'Fe³⁺ ions and OH⁻ form a red-brown precipitate of Fe(OH)₃ (the test for Fe³⁺).',
    ),
    observation: t(
      'Darhol qizg‘ish-qo‘ng‘ir (zang rangidagi) iviqsimon cho‘kma tushadi.',
      'Сразу выпадает красно-бурый (цвета ржавчины) студенистый осадок.',
      'A red-brown (rust-coloured), jelly-like precipitate forms at once.',
    ),
    explanation: t(
      'Temir(III) ionlari gidroksid ionlari bilan erimaydigan temir(III) gidroksid hosil qiladi: Fe³⁺ + 3OH⁻ → Fe(OH)₃↓. Cho‘kma rangi Fe²⁺ va Fe³⁺ ni farqlashga imkon beradi.',
      'Ионы железа(III) с гидроксид-ионами образуют нерастворимый гидроксид железа(III): Fe³⁺ + 3OH⁻ → Fe(OH)₃↓. Цвет осадка позволяет отличить Fe²⁺ от Fe³⁺.',
      'Iron(III) ions and hydroxide ions form insoluble iron(III) hydroxide: Fe³⁺ + 3OH⁻ → Fe(OH)₃↓. The colour of the precipitate tells Fe²⁺ from Fe³⁺.',
    ),
  },
  {
    // Fe³⁺ + 3SCN⁻ ⇌ Fe(SCN)₃ (school notation; the main red species is [FeSCN]²⁺). Small heat effect, ≈ −6 kJ (approximate).
    id: 'g9-fecl3-kscn',
    equation: 'FeCl₃ + 3KSCN → Fe(SCN)₃ + 3KCl',
    reactants: [{ substance: 'fecl3', coef: 1 }, { substance: 'kscn', coef: 3 }],
    products: [{ substance: 'fescn3', coef: 1 }, { substance: 'kcl', coef: 3 }],
    conditions: { inSolution: true },
    deltaH_kJ: -6,
    effects: ['colorChange'],
    summary: t(
      'Fe³⁺ ionlari rodanid ionlari bilan qon-qizil Fe(SCN)₃ hosil qiladi — Fe³⁺ ga eng sezgir sifat reaksiyasi.',
      'Ионы Fe³⁺ с роданид-ионами образуют кроваво-красный Fe(SCN)₃ — самая чувствительная реакция на Fe³⁺.',
      'Fe³⁺ ions and thiocyanate ions form blood-red Fe(SCN)₃ — the most sensitive test for Fe³⁺.',
    ),
    observation: t(
      'Sariq eritma birinchi tomchidanoq qon-qizil rangga kiradi; cho‘kma tushmaydi.',
      'Жёлтый раствор уже от первой капли становится кроваво-красным; осадка нет.',
      'The yellow solution turns blood red from the very first drop; no precipitate forms.',
    ),
    explanation: t(
      'Temir(III) ionlari rodanid ionlari bilan eriydigan, juda kuchli rangli birikma hosil qiladi: Fe³⁺ + 3SCN⁻ → Fe(SCN)₃. Fe²⁺ ionlari bunday rang bermaydi.',
      'Ионы железа(III) образуют с роданид-ионами растворимое, очень интенсивно окрашенное соединение: Fe³⁺ + 3SCN⁻ → Fe(SCN)₃. Ионы Fe²⁺ такой окраски не дают.',
      'Iron(III) ions form a soluble, very intensely coloured compound with thiocyanate ions: Fe³⁺ + 3SCN⁻ → Fe(SCN)₃. Fe²⁺ ions give no such colour.',
    ),
  },

  // ───── lab 7: water hardness ─────
  {
    // Ca²⁺ + 2HCO₃⁻ → CaCO₃↓ + CO₂↑ + H₂O: ΔH = −1206.92 − 393.51 − 285.83 + 542.83 + 2·691.99 ≈ +40.6 kJ.
    // Happens when hard water is boiled (scale); the model starts at 80 °C.
    id: 'g9-cahco32-heat',
    equation: 'Ca(HCO₃)₂ → CaCO₃↓ + CO₂↑ + H₂O',
    reactants: [{ substance: 'cahco32', coef: 1 }],
    products: [{ substance: 'caco3', coef: 1 }, { substance: 'co2', coef: 1 }, { substance: 'water', coef: 1 }],
    conditions: { minTempC: 80, rate: 0.15 },
    deltaH_kJ: 40.6,
    effects: ['precipitate', 'gas'],
    summary: t(
      'Qaynatilganda kalsiy gidrokarbonat parchalanadi: CaCO₃ cho‘kmasi (quyqa) tushadi, CO₂ ajraladi — vaqtinchalik qattiqlik yo‘qoladi.',
      'При кипячении гидрокарбонат кальция разлагается: выпадает осадок CaCO₃ (накипь), выделяется CO₂ — временная жёсткость устраняется.',
      'On boiling, calcium hydrogencarbonate breaks down: CaCO₃ (scale) precipitates and CO₂ escapes — temporary hardness is removed.',
    ),
    observation: t(
      'Qaynayotgan suvda oq loyqa paydo bo‘ladi va mayda pufakchalar chiqadi.',
      'В кипящей воде появляется белая муть и выделяются мелкие пузырьки.',
      'White cloudiness appears in the boiling water and small bubbles are given off.',
    ),
    explanation: t(
      'Qizdirilganda gidrokarbonat ionlari parchalanadi va Ca²⁺ ionlari erimaydigan karbonat holida cho‘kmaga tushadi: Ca(HCO₃)₂ → CaCO₃↓ + CO₂↑ + H₂O. Choynakdagi quyqa ham shunday hosil bo‘ladi.',
      'При нагревании гидрокарбонат-ионы разлагаются, и ионы Ca²⁺ выпадают в виде нерастворимого карбоната: Ca(HCO₃)₂ → CaCO₃↓ + CO₂↑ + H₂O. Так же образуется накипь в чайнике.',
      'On heating the hydrogencarbonate ions break down and the Ca²⁺ ions come out as insoluble carbonate: Ca(HCO₃)₂ → CaCO₃↓ + CO₂↑ + H₂O. This is how scale forms in a kettle.',
    ),
  },
  {
    // Ca²⁺ + CO₃²⁻ → CaCO₃↓: ΔH = −1206.92 + 542.83 + 677.14 ≈ +13.1 kJ.
    id: 'g9-cacl2-na2co3',
    equation: 'CaCl₂ + Na₂CO₃ → CaCO₃↓ + 2NaCl',
    reactants: [{ substance: 'cacl2', coef: 1 }, { substance: 'na2co3', coef: 1 }],
    products: [{ substance: 'caco3', coef: 1 }, { substance: 'nacl', coef: 2 }],
    conditions: { inSolution: true },
    deltaH_kJ: 13.1,
    effects: ['precipitate'],
    summary: t(
      'Soda Ca²⁺ ionlarini erimaydigan CaCO₃ holida cho‘ktiradi — suv yumshaydi (doimiy qattiqlik ham yo‘qoladi).',
      'Сода осаждает ионы Ca²⁺ в виде нерастворимого CaCO₃ — вода умягчается (устраняется и постоянная жёсткость).',
      'Soda precipitates the Ca²⁺ ions as insoluble CaCO₃ — the water is softened (permanent hardness is removed too).',
    ),
    observation: t(
      'Tiniq eritmada oq cho‘kma hosil bo‘ladi.',
      'В прозрачном растворе образуется белый осадок.',
      'A white precipitate forms in the clear solution.',
    ),
    explanation: t(
      'Karbonat ionlari kalsiy ionlarini bog‘laydi: Ca²⁺ + CO₃²⁻ → CaCO₃↓. Suvda qattiqlik beradigan ionlar qolmaydi, eritmada faqat zararsiz NaCl qoladi.',
      'Карбонат-ионы связывают ионы кальция: Ca²⁺ + CO₃²⁻ → CaCO₃↓. В воде не остаётся ионов жёсткости, в растворе только безвредный NaCl.',
      'Carbonate ions bind calcium ions: Ca²⁺ + CO₃²⁻ → CaCO₃↓. No hardness ions remain; only harmless NaCl stays in solution.',
    ),
  },
]
