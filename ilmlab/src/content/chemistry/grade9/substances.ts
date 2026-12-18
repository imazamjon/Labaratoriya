/**
 * Grade-9 substances (non-metals and metals: halide, sulfate, ammonium, carbonate and iron-ion tests,
 * metal activity, water hardness). Same conventions as ../substances.ts:
 * - molarMass g/mol (IUPAC, 0.01); solids/liquids density g/mL; gases density at 22 °C (molar volume 24 220 mL/mol);
 * - colourless solutes use exactly WATER_COLOR (otherwise they tint the water); coloured solutes are given at ≈0.1 mol/L;
 * - precipitates are state 'solid' with a colour + opacity (their zoom look is keyed by id in lab/engine/precipitateLook.ts:
 *   agbr, agi, baso4, caco3, feoh2, feoh3 already have a row there);
 * - weak acids/bases: the engine pH model only knows strong ones, so `acidBase.n` is the EFFECTIVE H⁺/OH⁻ per mol
 *   at the concentrations used in the labs (same trick as Na₂CO₃ in the core list).
 */
import type { SubstanceDef } from '../../../contracts/types'
import type { Grade9SubstanceId } from '../../../contracts/grade9'
import { WATER_COLOR } from '../substances'
import { t } from '../lessons/intro-kit'

const NO_COLOR = 'rgba(255,255,255,0)'
/** Iron(II) salts: pale green at ≈0.1 mol/L. */
const FE2_COLOR = 'rgba(150,200,135,0.35)'
/** Iron(III) thiocyanate: deep blood red. */
const FESCN_COLOR = 'rgba(150,12,24,0.88)'

export const grade9Substances: Record<Grade9SubstanceId, SubstanceDef> = {
  // ───── halides (lab 1) ─────
  kbr: {
    id: 'kbr', formula: 'KBr', name: t('Kaliy bromid', 'Бромид калия', 'Potassium bromide'),
    state: 'aqueous', molarMass: 119.0, color: WATER_COLOR, hazards: ['irritant'],
    description: t(
      'Rangsiz eritma beradigan tuz; eritmada K⁺ va Br⁻ ionlari bor. Kumush nitrat bilan och sariq cho‘kma hosil qiladi.',
      'Соль, дающая бесцветный раствор с ионами K⁺ и Br⁻. С нитратом серебра образует бледно-жёлтый осадок.',
      'A salt that gives a colourless solution of K⁺ and Br⁻ ions. With silver nitrate it forms a pale yellow precipitate.',
    ),
  },
  ki: {
    id: 'ki', formula: 'KI', name: t('Kaliy yodid', 'Иодид калия', 'Potassium iodide'),
    state: 'aqueous', molarMass: 166.0, color: WATER_COLOR, hazards: [],
    description: t(
      'Rangsiz eritma beradigan tuz; eritmada K⁺ va I⁻ ionlari bor. Kumush nitrat bilan sariq cho‘kma hosil qiladi.',
      'Соль, дающая бесцветный раствор с ионами K⁺ и I⁻. С нитратом серебра образует жёлтый осадок.',
      'A salt that gives a colourless solution of K⁺ and I⁻ ions. With silver nitrate it forms a yellow precipitate.',
    ),
  },
  agbr: {
    id: 'agbr', formula: 'AgBr', name: t('Kumush bromid', 'Бромид серебра', 'Silver bromide'),
    state: 'solid', molarMass: 187.77, density: 6.47, color: '#efe7b0', opacity: 0.9, hazards: [],
    description: t(
      'Och sariq, ivib turgan cho‘kma; suvda va kislotalarda erimaydi. Yorug‘likda qorayadi — fotoplyonkalarda ishlatilgan.',
      'Бледно-жёлтый творожистый осадок; не растворяется в воде и кислотах. На свету темнеет — применялся в фотоплёнке.',
      'A pale yellow, curdy precipitate, insoluble in water and acids. It darkens in light — it was used in photographic film.',
    ),
  },
  agi: {
    id: 'agi', formula: 'AgI', name: t('Kumush yodid', 'Иодид серебра', 'Silver iodide'),
    state: 'solid', molarMass: 234.77, density: 5.68, color: '#eedb6c', opacity: 0.92, hazards: [],
    description: t(
      'Sariq, ivib turgan cho‘kma; kumush galogenidlari ichida eng kam eriydigani. Hatto ammiakda ham erimaydi.',
      'Жёлтый творожистый осадок, наименее растворимый из галогенидов серебра. Не растворяется даже в аммиаке.',
      'A yellow, curdy precipitate, the least soluble of the silver halides. It does not dissolve even in ammonia.',
    ),
  },
  kno3: {
    id: 'kno3', formula: 'KNO₃', name: t('Kaliy nitrat', 'Нитрат калия', 'Potassium nitrate'),
    state: 'aqueous', molarMass: 101.1, color: WATER_COLOR, hazards: ['oxidizer'],
    description: t(
      'Rangsiz, suvda yaxshi eriydigan tuz (kaliyli selitra). Kumush nitrat bilan reaksiyadan keyin eritmada qoladi.',
      'Бесцветная, хорошо растворимая соль (калийная селитра). Остаётся в растворе после реакции с нитратом серебра.',
      'A colourless, very soluble salt (saltpetre). It stays in solution after the reaction with silver nitrate.',
    ),
  },

  // ───── sulfate test (lab 2) ─────
  bacl2: {
    id: 'bacl2', formula: 'BaCl₂', name: t('Bariy xlorid', 'Хлорид бария', 'Barium chloride'),
    state: 'aqueous', molarMass: 208.23, color: WATER_COLOR, hazards: ['toxic'],
    description: t(
      'Sulfat ionlari uchun reaktiv: ular bilan oq cho‘kma beradi. Eruvchan bariy tuzlari zaharli — yutmang, qo‘lqopda ishlang.',
      'Реактив на сульфат-ионы: даёт с ними белый осадок. Растворимые соли бария ядовиты — не глотать, работать в перчатках.',
      'The test reagent for sulfate ions: it gives a white precipitate with them. Soluble barium salts are toxic — never swallow, wear gloves.',
    ),
  },
  baso4: {
    id: 'baso4', formula: 'BaSO₄', name: t('Bariy sulfat', 'Сульфат бария', 'Barium sulfate'),
    state: 'solid', molarMass: 233.38, density: 4.5, color: '#f6f6f4', opacity: 0.92, hazards: [],
    description: t(
      'Oq, mayda kristall cho‘kma. Suvda ham, kislotalarda ham erimaydi; shuning uchun zaharsiz va rentgenda ishlatiladi.',
      'Белый мелкокристаллический осадок. Не растворяется ни в воде, ни в кислотах, поэтому не ядовит и применяется в рентгенологии.',
      'A white, finely crystalline precipitate. It dissolves neither in water nor in acids, so it is not poisonous and is used for X-rays.',
    ),
  },
  baco3: {
    id: 'baco3', formula: 'BaCO₃', name: t('Bariy karbonat', 'Карбонат бария', 'Barium carbonate'),
    state: 'solid', molarMass: 197.34, density: 4.29, color: '#f3f2ec', opacity: 0.9, hazards: ['toxic'],
    description: t(
      'Oq cho‘kma, suvda erimaydi, lekin kislotalarda karbonat angidrid ajratib eriydi. Oshqozon kislotasida eriydi — zaharli.',
      'Белый осадок, в воде не растворяется, но растворяется в кислотах с выделением углекислого газа. В желудочной кислоте растворяется — ядовит.',
      'A white precipitate, insoluble in water but it dissolves in acids, giving off carbon dioxide. It dissolves in stomach acid — poisonous.',
    ),
  },

  // ───── ammonia and ammonium salts (lab 3) ─────
  nh4cl: {
    id: 'nh4cl', formula: 'NH₄Cl', name: t('Ammoniy xlorid (novshadil)', 'Хлорид аммония (нашатырь)', 'Ammonium chloride (sal ammoniac)'),
    state: 'aqueous', molarMass: 53.49, color: WATER_COLOR, hazards: ['irritant'],
    // NH₄⁺ ⇌ NH₃ + H⁺ (Ka 5.6·10⁻¹⁰): 1 M → pH ≈ 4.6 (effective n ≈ 2.4·10⁻⁵); 0.4 M → model pH ≈ 5.0 (real 4.8).
    acidBase: { kind: 'acid', n: 0.000024 },
    description: t(
      'Ammoniy tuzi, eritmasi rangsiz va kuchsiz kislotali. Ishqor bilan qizdirilganda o‘tkir hidli ammiak ajratadi.',
      'Соль аммония, раствор бесцветный и слабокислый. При нагревании со щёлочью выделяет резко пахнущий аммиак.',
      'An ammonium salt; its solution is colourless and weakly acidic. Heated with an alkali it gives off pungent ammonia.',
    ),
  },
  nh3: {
    id: 'nh3', formula: 'NH₃', name: t('Ammiak', 'Аммиак', 'Ammonia'),
    state: 'gas', molarMass: 17.03, density: 0.000703, color: NO_COLOR, hazards: ['toxic', 'corrosive', 'irritant'],
    // As a GAS it has no acidBase: gas in the headspace is not in solution (its solution is `nh4oh`).
    description: t(
      'Rangsiz, o‘tkir hidli gaz, havodan yengil. Suvda juda yaxshi eriydi (1 hajm suvda ≈700 hajm) va ishqoriy eritma hosil qiladi. Hidlashda ehtiyot bo‘ling!',
      'Бесцветный газ с резким запахом, легче воздуха. Очень хорошо растворим в воде (≈700 объёмов в 1 объёме воды), раствор щелочной. Нюхать осторожно!',
      'A colourless gas with a sharp smell, lighter than air. It is extremely soluble in water (≈700 volumes in 1 volume) and the solution is alkaline. Smell it with care!',
    ),
  },
  nh4oh: {
    id: 'nh4oh', formula: 'NH₃·H₂O', name: t('Ammiakli suv (ammiak eritmasi)', 'Аммиачная вода (раствор аммиака)', 'Ammonia water (aqueous ammonia)'),
    state: 'aqueous', molarMass: 35.05, color: WATER_COLOR, hazards: ['corrosive', 'irritant'],
    // Weak base (Kb 1.8·10⁻⁵): NH₃·H₂O ⇌ NH₄⁺ + OH⁻. Effective n at ≈0.5–1 M: 1 M → pH 11.6 (real 11.6), 0.5 M → 11.3 (real 11.5).
    acidBase: { kind: 'base', n: 0.004 },
    description: t(
      'Ammiakning suvdagi eritmasi (dorixonadagi novshadil spirti shuning o‘zi). Kuchsiz asos: fenolftaleinni to‘q pushti rangga bo‘yaydi. Qizdirilganda ammiak uchib ketadi.',
      'Раствор аммиака в воде (аптечный нашатырный спирт). Слабое основание: окрашивает фенолфталеин в малиновый цвет. При нагревании аммиак улетучивается.',
      'Ammonia dissolved in water (the “smelling salts” solution from the pharmacy). A weak base: it turns phenolphthalein crimson. On heating the ammonia escapes.',
    ),
  },

  // ───── carbonates, CO₂, limewater, water hardness (labs 4 and 7) ─────
  caco3: {
    id: 'caco3', formula: 'CaCO₃', name: t('Kalsiy karbonat (marmar, bo‘r)', 'Карбонат кальция (мрамор, мел)', 'Calcium carbonate (marble, chalk)'),
    state: 'solid', molarMass: 100.09, density: 2.71, color: '#f2f0ea', opacity: 0.95, hazards: [],
    description: t(
      'Oq qattiq modda: marmar, bo‘r va ohaktosh shundan iborat. Suvda erimaydi, kislotalarda karbonat angidrid ajratib eriydi.',
      'Белое твёрдое вещество: из него состоят мрамор, мел и известняк. В воде не растворяется, в кислотах растворяется с выделением углекислого газа.',
      'A white solid: marble, chalk and limestone are made of it. It does not dissolve in water but dissolves in acids, giving off carbon dioxide.',
    ),
  },
  caoh2: {
    id: 'caoh2', formula: 'Ca(OH)₂', name: t('Ohakli suv (kalsiy gidroksid eritmasi)', 'Известковая вода (раствор гидроксида кальция)', 'Limewater (calcium hydroxide solution)'),
    state: 'aqueous', molarMass: 74.09, color: WATER_COLOR, hazards: ['irritant'],
    acidBase: { kind: 'base', n: 2 }, // saturated limewater ≈0.02 M → pH ≈12.6
    description: t(
      'So‘ndirilgan ohakning tiniq to‘yingan eritmasi (≈0,02 mol/l), ishqoriy. Karbonat angidrid ta’sirida loyqalanadi — CO₂ ni aniqlash reaktivi.',
      'Прозрачный насыщенный раствор гашёной извести (≈0,02 моль/л), щелочной. Мутнеет от углекислого газа — реактив на CO₂.',
      'A clear saturated solution of slaked lime (≈0.02 mol/L), alkaline. It turns milky with carbon dioxide — the test reagent for CO₂.',
    ),
  },
  cacl2: {
    id: 'cacl2', formula: 'CaCl₂', name: t('Kalsiy xlorid', 'Хлорид кальция', 'Calcium chloride'),
    state: 'aqueous', molarMass: 110.98, color: WATER_COLOR, hazards: ['irritant'],
    description: t(
      'Rangsiz, suvda yaxshi eriydigan tuz. Suvda Ca²⁺ ionlari bo‘lsa, suv qattiq bo‘ladi (doimiy qattiqlik).',
      'Бесцветная, хорошо растворимая соль. Ионы Ca²⁺ в воде делают её жёсткой (постоянная жёсткость).',
      'A colourless, very soluble salt. Ca²⁺ ions in water make it hard (permanent hardness).',
    ),
  },
  cahco32: {
    id: 'cahco32', formula: 'Ca(HCO₃)₂', name: t('Kalsiy gidrokarbonat', 'Гидрокарбонат кальция', 'Calcium hydrogencarbonate'),
    state: 'aqueous', molarMass: 162.11, color: WATER_COLOR, hazards: [],
    // HCO₃⁻ is amphoteric: its solutions are weakly alkaline (pH ≈ 8). Effective n at 0.05 M: OH⁻ ≈ 10⁻⁶ M.
    acidBase: { kind: 'base', n: 0.00002 },
    description: t(
      'Faqat eritmada mavjud bo‘ladigan tuz; tabiiy suvlarning vaqtinchalik qattiqligiga sabab. Qaynatilganda CaCO₃ cho‘kmasi (quyqa) hosil qiladi.',
      'Соль, существующая только в растворе; причина временной жёсткости природной воды. При кипячении выпадает осадок CaCO₃ (накипь).',
      'A salt that exists only in solution; it causes the temporary hardness of natural water. On boiling, CaCO₃ (scale) precipitates.',
    ),
  },

  // ───── metals and their salts (labs 5 and 6) ─────
  mg: {
    id: 'mg', formula: 'Mg', name: t('Magniy (lenta bo‘lakchalari)', 'Магний (кусочки ленты)', 'Magnesium (ribbon pieces)'),
    state: 'solid', molarMass: 24.31, density: 1.74, color: '#c8ccd1', opacity: 1, hazards: ['flammable'],
    description: t(
      'Yengil kumushrang metall, juda faol. Kislotalar bilan shiddatli reaksiyaga kirib, vodorod ajratadi; havoda yorqin alanga bilan yonadi.',
      'Лёгкий серебристый металл, очень активный. Бурно реагирует с кислотами с выделением водорода; на воздухе горит ослепительным пламенем.',
      'A light, silvery and very reactive metal. It reacts vigorously with acids, giving off hydrogen; in air it burns with a dazzling flame.',
    ),
  },
  mgcl2: {
    id: 'mgcl2', formula: 'MgCl₂', name: t('Magniy xlorid', 'Хлорид магния', 'Magnesium chloride'),
    state: 'aqueous', molarMass: 95.21, color: WATER_COLOR, hazards: [],
    description: t(
      'Rangsiz tuz; magniy xlorid kislotada eriganda eritmada qoladi. Dengiz suvida ko‘p uchraydi.',
      'Бесцветная соль; остаётся в растворе, когда магний растворяется в соляной кислоте. Много её в морской воде.',
      'A colourless salt; it stays in solution when magnesium dissolves in hydrochloric acid. Sea water contains a lot of it.',
    ),
  },
  fe: {
    id: 'fe', formula: 'Fe', name: t('Temir (qipiq)', 'Железо (опилки)', 'Iron (filings)'),
    state: 'solid', molarMass: 55.85, density: 7.87, color: '#5f6368', opacity: 1, hazards: [],
    description: t(
      'Kulrang metall, o‘rtacha faol. Kislotalardan vodorodni sekin siqib chiqaradi va mis tuzlari eritmasidan misni ajratib oladi.',
      'Серый металл средней активности. Медленно вытесняет водород из кислот и вытесняет медь из растворов её солей.',
      'A grey metal of medium reactivity. It slowly displaces hydrogen from acids and displaces copper from solutions of its salts.',
    ),
  },
  fecl2: {
    id: 'fecl2', formula: 'FeCl₂', name: t('Temir(II) xlorid', 'Хлорид железа(II)', 'Iron(II) chloride'),
    state: 'aqueous', molarMass: 126.75, color: FE2_COLOR, hazards: ['irritant'],
    acidBase: { kind: 'acid', n: 0.00005 }, // slight hydrolysis of Fe²⁺: 0.1 M → pH ≈ 5.3
    description: t(
      'Och yashil eritma (Fe²⁺ ionlari rangi). Temir xlorid kislotada eriganda hosil bo‘ladi; havoda asta-sekin sarg‘ayadi.',
      'Бледно-зелёный раствор (цвет ионов Fe²⁺). Образуется при растворении железа в соляной кислоте; на воздухе постепенно желтеет.',
      'A pale green solution (the colour of Fe²⁺ ions). It forms when iron dissolves in hydrochloric acid; in air it slowly turns yellow.',
    ),
  },
  feso4: {
    id: 'feso4', formula: 'FeSO₄', name: t('Temir(II) sulfat', 'Сульфат железа(II)', 'Iron(II) sulfate'),
    state: 'aqueous', molarMass: 151.91, color: FE2_COLOR, hazards: ['irritant'],
    acidBase: { kind: 'acid', n: 0.00005 }, // slight hydrolysis of Fe²⁺: 0.1 M → pH ≈ 5.3
    description: t(
      'Och yashil eritma beradigan tuz (temir kuporosi). Eritmada Fe²⁺ ionlari bor; ishqor bilan yashilsimon cho‘kma beradi.',
      'Соль, дающая бледно-зелёный раствор (железный купорос). В растворе ионы Fe²⁺; со щёлочью даёт зеленоватый осадок.',
      'A salt that gives a pale green solution (green vitriol). It contains Fe²⁺ ions; with an alkali it gives a greenish precipitate.',
    ),
  },
  fecl3: {
    id: 'fecl3', formula: 'FeCl₃', name: t('Temir(III) xlorid', 'Хлорид железа(III)', 'Iron(III) chloride'),
    state: 'aqueous', molarMass: 162.2, color: 'rgba(205,140,35,0.55)', hazards: ['corrosive', 'irritant'],
    // hydrolysis Fe³⁺ + H₂O ⇌ FeOH²⁺ + H⁺ (pKa ≈ 2.2): 0.1 M → pH ≈ 1.7
    acidBase: { kind: 'acid', n: 0.2 },
    description: t(
      'Sariq-qo‘ng‘ir eritma (Fe³⁺ ionlari). Gidroliz tufayli eritmasi kislotali. Ishqor bilan qo‘ng‘ir cho‘kma, rodanid bilan qon-qizil rang beradi.',
      'Жёлто-бурый раствор (ионы Fe³⁺). Из-за гидролиза раствор кислый. Со щёлочью даёт бурый осадок, с роданидом — кроваво-красную окраску.',
      'A yellow-brown solution (Fe³⁺ ions), acidic because of hydrolysis. With an alkali it gives a brown precipitate, with thiocyanate a blood-red colour.',
    ),
  },
  feoh2: {
    id: 'feoh2', formula: 'Fe(OH)₂', name: t('Temir(II) gidroksid', 'Гидроксид железа(II)', 'Iron(II) hydroxide'),
    state: 'solid', molarMass: 89.86, density: 3.4, color: '#a9bf95', opacity: 0.85, hazards: [],
    description: t(
      'Oqish-yashil iviqsimon cho‘kma. Havoda kislorod ta’sirida asta-sekin qo‘ng‘ir temir(III) gidroksidga aylanadi.',
      'Белёсо-зелёный студенистый осадок. На воздухе под действием кислорода постепенно буреет, превращаясь в гидроксид железа(III).',
      'A whitish-green, jelly-like precipitate. In air, oxygen slowly turns it into brown iron(III) hydroxide.',
    ),
  },
  feoh3: {
    id: 'feoh3', formula: 'Fe(OH)₃', name: t('Temir(III) gidroksid', 'Гидроксид железа(III)', 'Iron(III) hydroxide'),
    state: 'solid', molarMass: 106.87, density: 3.12, color: '#9a4a1c', opacity: 0.9, hazards: [],
    description: t(
      'Qizg‘ish-qo‘ng‘ir iviqsimon cho‘kma (zang rangi). Suvda erimaydi, kislotalarda eriydi.',
      'Красно-бурый студенистый осадок (цвет ржавчины). В воде не растворяется, в кислотах растворяется.',
      'A red-brown, jelly-like precipitate (the colour of rust). Insoluble in water, soluble in acids.',
    ),
  },
  kscn: {
    id: 'kscn', formula: 'KSCN', name: t('Kaliy rodanid (tiotsianat)', 'Роданид калия (тиоцианат)', 'Potassium thiocyanate'),
    state: 'aqueous', molarMass: 97.18, color: WATER_COLOR, hazards: ['toxic', 'irritant'],
    description: t(
      'Fe³⁺ ionlari uchun juda sezgir reaktiv: ular bilan qon-qizil rang beradi. Kislotalar bilan aralashtirmang — zaharli gaz ajralishi mumkin.',
      'Очень чувствительный реактив на ионы Fe³⁺: даёт с ними кроваво-красную окраску. Не смешивать с кислотами — может выделиться ядовитый газ.',
      'A very sensitive test reagent for Fe³⁺ ions: it gives a blood-red colour with them. Do not mix with acids — a toxic gas may form.',
    ),
  },
  fescn3: {
    id: 'fescn3', formula: 'Fe(SCN)₃', name: t('Temir(III) rodanid', 'Роданид железа(III)', 'Iron(III) thiocyanate'),
    state: 'aqueous', molarMass: 230.08, color: FESCN_COLOR, hazards: ['irritant'],
    // Intensely coloured complex (ε ≈ 5·10³ L·mol⁻¹·cm⁻¹): even 10⁻⁴ M is clearly red. The engine scales a solute's colour by
    // concentration / 0.1 M, which would hide it at test-tube amounts, so it is drawn like an indicator dye: one band
    // (any pH) = full colour as soon as it is present.
    indicatorColors: [{ upToPH: 14, color: FESCN_COLOR }],
    description: t(
      'Qon-qizil rangli eritma. Rangi shunchalik kuchliki, Fe³⁺ ionlarining juda oz miqdori ham sezilarli qizil rang beradi.',
      'Раствор кроваво-красного цвета. Окраска настолько интенсивна, что заметна даже при ничтожных количествах ионов Fe³⁺.',
      'A blood-red solution. The colour is so intense that even tiny amounts of Fe³⁺ ions are clearly visible.',
    ),
  },
  kcl: {
    id: 'kcl', formula: 'KCl', name: t('Kaliy xlorid', 'Хлорид калия', 'Potassium chloride'),
    state: 'aqueous', molarMass: 74.55, color: WATER_COLOR, hazards: [],
    description: t(
      'Rangsiz, suvda yaxshi eriydigan tuz; kaliyli o‘g‘it sifatida ishlatiladi.',
      'Бесцветная, хорошо растворимая соль; применяется как калийное удобрение.',
      'A colourless, very soluble salt; it is used as a potassium fertiliser.',
    ),
  },
}
