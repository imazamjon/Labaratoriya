/**
 * Substances used in the 5 chemistry lessons (owner: content agent).
 * Source of truth for the hover inspector and the engine (molar masses, colours, hazards, indicator colours).
 * Human-readable version: docs/content/substances.md
 *
 * Conventions
 * - molarMass: g/mol (IUPAC atomic weights, rounded to 0.01).
 * - density: g/mL. Liquids/solids at 20–25 °C; GASES at 22 °C and 101.3 kPa (molar volume 24.2 L/mol),
 *   so `mL = mol × molarMass / density` is correct for gases too. Aqueous solutes have no density —
 *   the engine tracks solute mol + water mL (BenchItem.contents { ml, molL }).
 * - color: colour of the substance in the vessel. Colourless solutes use the water colour, so mixing never tints.
 *   Aqueous CuSO₄ colour is for ≈0.1 mol/L. Precipitates (Cu(OH)₂, CuO) are solid colours + opacity.
 * - indicatorColors: colour of the indicator in solution by pH (first band with pH ≤ upToPH).
 *   Indicators are intense dyes — show the band colour fully as soon as ≥ 1 drop is present.
 */
import type { CoreSubstanceId, SubstanceDef } from '../../contracts/types'

/** Colour of water and of every colourless solution. */
export const WATER_COLOR = 'rgba(200,225,240,0.25)'
const NO_COLOR = 'rgba(255,255,255,0)'

/** Molar volume of an ideal gas at 22 °C, 101.3 kPa (mL/mol). */
export const MOLAR_VOLUME_ML = 24220

export const substances: Record<CoreSubstanceId, SubstanceDef> = {
  potassiumSulfate: {id:'potassiumSulfate', formula:'K₂SO₄', name:{uz:'Kaliy sulfat',ru:'Сульфат калия',en:'Potassium sulfate'},state:'aqueous', molarMass:174.26,color:'rgba(210,231,244,0.3)',hazards:[],description:{uz:'Issiq suvda yaxshiroq eriydigan tuz.',ru:'Соль лучше растворяется в горячей воде.',en:'A salt that is more soluble in hot water.'}},
  sucrose: { id:'sucrose',formula:'C₁₂H₂₂O₁₁',name:{uz:'Saxaroza',ru:'Сахароза',en:'Sucrose'}, state:'aqueous',molarMass:342.3,color:'rgba(234,201,143,0.35)',hazards:[],description:{uz:'Lavlagi sharbatidagi erigan shakar.',ru:'Растворённый сахар свекольного сока.',en:'Dissolved sugar in beet juice.'} },
  water: {
    id: 'water',
    formula: 'H₂O',
    name: { uz: 'Suv', ru: 'Вода', en: 'Water' },
    state: 'liquid',
    molarMass: 18.02,
    density: 0.998,
    color: WATER_COLOR,
    hazards: [],
    description: {
      uz: 'Rangsiz, hidsiz suyuqlik. Normal bosimda 100 °C da qaynaydi, 0 °C da muzlaydi; ko‘p moddalar uchun erituvchi.',
      ru: 'Бесцветная жидкость без запаха. При нормальном давлении кипит при 100 °C, замерзает при 0 °C; растворитель для многих веществ.',
      en: 'Colourless, odourless liquid. At normal pressure it boils at 100 °C and freezes at 0 °C; it dissolves many substances.',
    },
  },

  h2: {
    id: 'h2',
    formula: 'H₂',
    name: { uz: 'Vodorod', ru: 'Водород', en: 'Hydrogen' },
    state: 'gas',
    molarMass: 2.016,
    density: 0.0000832, // 22 °C
    color: NO_COLOR,
    hazards: ['flammable', 'explosive'],
    description: {
      uz: 'Eng yengil gaz, rangsiz va hidsiz. Havo yoki kislorod bilan aralashmasi yondirilganda portlaydi (qaldiroq gaz).',
      ru: 'Самый лёгкий газ, без цвета и запаха. Смесь с воздухом или кислородом взрывается при поджигании (гремучий газ).',
      en: 'The lightest gas, colourless and odourless. Its mixture with air or oxygen explodes when ignited (oxyhydrogen).',
    },
  },

  o2: {
    id: 'o2',
    formula: 'O₂',
    name: { uz: 'Kislorod', ru: 'Кислород', en: 'Oxygen' },
    state: 'gas',
    molarMass: 32.00,
    density: 0.001321, // 22 °C
    color: NO_COLOR,
    hazards: ['oxidizer'],
    description: {
      uz: 'Rangsiz, hidsiz gaz, havoning taxminan 21 foizini tashkil qiladi. O‘zi yonmaydi, lekin yonishni kuchli quvvatlaydi.',
      ru: 'Бесцветный газ без запаха, около 21 % воздуха. Сам не горит, но сильно поддерживает горение.',
      en: 'Colourless, odourless gas, about 21% of air. It does not burn itself but strongly supports burning.',
    },
  },

  air: {
    id: 'air',
    formula: 'N₂ + O₂',
    name: { uz: 'Havo', ru: 'Воздух', en: 'Air' },
    state: 'gas',
    molarMass: 28.96, // mean
    density: 0.001196, // 22 °C
    color: NO_COLOR,
    hazards: [],
    description: {
      uz: 'Gazlar aralashmasi: taxminan 78 % azot (N₂) va 21 % kislorod (O₂). “Bo‘sh” idishlar aslida havo bilan to‘la.',
      ru: 'Смесь газов: около 78 % азота (N₂) и 21 % кислорода (O₂). «Пустые» сосуды на самом деле заполнены воздухом.',
      en: 'A mixture of gases: about 78% nitrogen (N₂) and 21% oxygen (O₂). “Empty” vessels are actually full of air.',
    },
  },

  steam: {
    id: 'steam',
    formula: 'H₂O',
    name: { uz: 'Suv bug‘i', ru: 'Водяной пар', en: 'Steam (water vapour)' },
    state: 'gas',
    molarMass: 18.02,
    density: 0.000588, // at 100 °C, 101.3 kPa
    color: 'rgba(245,248,250,0.6)', // the visible white mist (condensed droplets)
    hazards: ['hot'],
    description: {
      uz: 'Gaz holatidagi suv. Haqiqiy bug‘ ko‘rinmaydi; oq “bulut” — havoda sovib kondensatsiyalangan mayda tomchilar. Bug‘ qattiq kuydiradi!',
      ru: 'Вода в газообразном состоянии. Настоящий пар невидим; белое «облачко» — мелкие капли, сконденсировавшиеся в воздухе. Пар сильно обжигает!',
      en: 'Water as a gas. True steam is invisible; the white “cloud” is tiny droplets condensed in the air. Steam scalds badly!',
    },
  },

  hcl: {
    id: 'hcl',
    formula: 'HCl',
    name: { uz: 'Xlorid kislota', ru: 'Соляная кислота', en: 'Hydrochloric acid' },
    state: 'aqueous',
    molarMass: 36.46,
    color: WATER_COLOR,
    hazards: ['corrosive', 'irritant'],
    acidBase: { kind: 'acid', n: 1 },
    description: {
      uz: 'Vodorod xloridning suvdagi eritmasi, kuchli kislota. Darsda 0,1 mol/l suyultirilgan eritma ishlatiladi; ko‘z va teriga tegmasin.',
      ru: 'Раствор хлороводорода в воде, сильная кислота. На уроке — разбавленный раствор 0,1 моль/л; избегайте попадания в глаза и на кожу.',
      en: 'Hydrogen chloride dissolved in water; a strong acid. Lessons use a dilute 0.1 mol/L solution; keep it away from eyes and skin.',
    },
  },

  naoh: {
    id: 'naoh',
    formula: 'NaOH',
    name: { uz: 'Natriy gidroksid', ru: 'Гидроксид натрия', en: 'Sodium hydroxide' },
    state: 'aqueous',
    molarMass: 40.00,
    color: WATER_COLOR,
    hazards: ['corrosive'],
    acidBase: { kind: 'base', n: 1 },
    description: {
      uz: 'Kuchli ishqor (o‘yuvchi natriy). Suyultirilgan eritmasi ham ko‘zga juda xavfli — tekkan joyni darhol ko‘p suv bilan yuving.',
      ru: 'Сильная щёлочь (едкий натр). Даже разбавленный раствор очень опасен для глаз — при попадании сразу промойте большим количеством воды.',
      en: 'A strong alkali (caustic soda). Even a dilute solution is very dangerous to the eyes — rinse any splash at once with plenty of water.',
    },
  },

  nacl: {
    id: 'nacl',
    formula: 'NaCl',
    name: { uz: 'Natriy xlorid (osh tuzi)', ru: 'Хлорид натрия (поваренная соль)', en: 'Sodium chloride (table salt)' },
    state: 'aqueous',
    molarMass: 58.44,
    color: WATER_COLOR,
    hazards: [],
    description: {
      uz: 'Osh tuzi. Kislota ishqor bilan neytrallanganda eritmada hosil bo‘ladi; eritmasi rangsiz.',
      ru: 'Поваренная соль. Образуется в растворе при нейтрализации кислоты щёлочью; раствор бесцветный.',
      en: 'Table salt. It forms in solution when an acid neutralises an alkali; the solution is colourless.',
    },
  },

  cuso4: {
    id: 'cuso4',
    formula: 'CuSO₄',
    name: { uz: 'Mis(II) sulfat', ru: 'Сульфат меди(II)', en: 'Copper(II) sulfate' },
    state: 'aqueous',
    molarMass: 159.61,
    color: 'rgba(70,140,220,0.45)', // ≈0.1 mol/L
    hazards: ['toxic', 'irritant'],
    description: {
      uz: 'Ko‘k eritma beradigan tuz (ko‘k rang — Cu²⁺ ionlari rangi). Yutilsa zararli, ko‘z va terini taʼsirlaydi.',
      ru: 'Соль, дающая голубой раствор (цвет ионов Cu²⁺). Вредна при проглатывании, раздражает глаза и кожу.',
      en: 'A salt that gives a blue solution (the colour of Cu²⁺ ions). Harmful if swallowed; irritates eyes and skin.',
    },
  },

  cuoh2: {
    id: 'cuoh2',
    formula: 'Cu(OH)₂',
    name: { uz: 'Mis(II) gidroksid', ru: 'Гидроксид меди(II)', en: 'Copper(II) hydroxide' },
    state: 'solid',
    molarMass: 97.56,
    density: 3.37,
    color: '#7fb6e6',
    opacity: 0.85,
    hazards: ['toxic', 'irritant'],
    description: {
      uz: 'Havorang iviqsimon cho‘kma, suvda erimaydi. Qizdirilganda (≈80 °C dan yuqori) qora CuO va suvga parchalanadi.',
      ru: 'Голубой студенистый осадок, в воде не растворяется. При нагревании (выше ≈80 °C) разлагается на чёрный CuO и воду.',
      en: 'A pale blue, jelly-like precipitate, insoluble in water. Above about 80 °C it decomposes into black CuO and water.',
    },
  },

  cuo: {
    id: 'cuo',
    formula: 'CuO',
    name: { uz: 'Mis(II) oksid', ru: 'Оксид меди(II)', en: 'Copper(II) oxide' },
    state: 'solid',
    molarMass: 79.55,
    density: 6.31,
    color: '#1b1b1b',
    opacity: 0.95,
    hazards: ['toxic'],
    description: {
      uz: 'Qora kukun, suvda erimaydi. Mis(II) gidroksid qizdirilganda hosil bo‘ladi.',
      ru: 'Чёрный порошок, в воде не растворяется. Образуется при нагревании гидроксида меди(II).',
      en: 'A black powder, insoluble in water. It forms when copper(II) hydroxide is heated.',
    },
  },

  na2so4: {
    id: 'na2so4',
    formula: 'Na₂SO₄',
    name: { uz: 'Natriy sulfat', ru: 'Сульфат натрия', en: 'Sodium sulfate' },
    state: 'aqueous',
    molarMass: 142.04,
    color: WATER_COLOR,
    hazards: [],
    description: {
      uz: 'Rangsiz, suvda yaxshi eriydigan tuz. Cho‘kma tushish reaksiyasida eritmada qoladi.',
      ru: 'Бесцветная, хорошо растворимая соль. При реакции осаждения остаётся в растворе.',
      en: 'A colourless, very soluble salt. It stays dissolved during the precipitation reaction.',
    },
  },

  phenolphthalein: {
    id: 'phenolphthalein',
    formula: 'C₂₀H₁₄O₄',
    name: { uz: 'Fenolftalein', ru: 'Фенолфталеин', en: 'Phenolphthalein' },
    state: 'aqueous', // 1 % solution in ethanol (≈0.03 mol/L)
    molarMass: 318.33,
    color: WATER_COLOR,
    hazards: ['toxic', 'flammable'],
    indicatorColors: [
      { upToPH: 8.2, color: WATER_COLOR },                 // colourless
      { upToPH: 10, color: 'rgba(240,90,170,0.55)' },      // pink
      { upToPH: 14, color: 'rgba(205,30,120,0.72)' },      // crimson (малиновый)
    ],
    description: {
      uz: 'Indikator: kislotali va neytral muhitda rangsiz, ishqoriy muhitda (pH > 8,2) pushti-malina rang. Spirtli eritma; yutmang.',
      ru: 'Индикатор: бесцветен в кислой и нейтральной среде, малиновый в щелочной (pH > 8,2). Спиртовой раствор; не глотать.',
      en: 'Indicator: colourless in acidic and neutral solutions, pink to magenta in alkaline ones (pH > 8.2). Alcoholic solution; do not swallow.',
    },
  },

  litmus: {
    id: 'litmus',
    formula: 'HLit',
    name: { uz: 'Lakmus', ru: 'Лакмус', en: 'Litmus' },
    state: 'aqueous',
    molarMass: 212, // natural dye mixture — nominal value for the simulation
    color: 'rgba(120,70,160,0.55)', // violet (neutral) in the bottle
    hazards: [],
    indicatorColors: [
      { upToPH: 4.5, color: 'rgba(214,40,57,0.6)' },       // red
      { upToPH: 8.3, color: 'rgba(120,70,160,0.55)' },     // violet
      { upToPH: 14, color: 'rgba(40,80,200,0.6)' },        // blue
    ],
    description: {
      uz: 'Tabiiy indikator (lishayniklardan olinadi): kislotada qizil, ishqorda ko‘k, neytral muhitda binafsha rang.',
      ru: 'Природный индикатор (получают из лишайников): красный в кислоте, синий в щёлочи, фиолетовый в нейтральной среде.',
      en: 'A natural indicator obtained from lichens: red in acid, blue in alkali, purple in neutral solution.',
    },
  },

  'universal-indicator': {
    id: 'universal-indicator',
    formula: 'HIn',
    name: { uz: 'Universal indikator', ru: 'Универсальный индикатор', en: 'Universal indicator' },
    state: 'aqueous',
    molarMass: 300, // mixture of dyes — nominal value for the simulation
    color: 'rgba(60,160,80,0.55)', // green (neutral) in the bottle
    hazards: ['flammable'],
    indicatorColors: [
      { upToPH: 2.5, color: 'rgba(220,40,40,0.6)' },       // red
      { upToPH: 4.5, color: 'rgba(240,130,30,0.6)' },      // orange
      { upToPH: 6.5, color: 'rgba(235,200,40,0.6)' },      // yellow
      { upToPH: 7.5, color: 'rgba(60,160,80,0.6)' },       // green
      { upToPH: 10.5, color: 'rgba(40,90,200,0.6)' },      // blue
      { upToPH: 14, color: 'rgba(110,50,160,0.65)' },      // violet
    ],
    description: {
      uz: 'Bir nechta indikator aralashmasi: rangi pH ga qarab qizildan (kuchli kislota) yashil (neytral) orqali binafshagacha (kuchli ishqor) o‘zgaradi.',
      ru: 'Смесь нескольких индикаторов: окраска меняется с pH от красной (сильная кислота) через зелёную (нейтральная) до фиолетовой (сильная щёлочь).',
      en: 'A mixture of indicators: its colour changes with pH from red (strong acid) through green (neutral) to violet (strong alkali).',
    },
  },

  methane: {
    id: 'methane',
    formula: 'CH₄',
    name: { uz: 'Metan (tabiiy gaz)', ru: 'Метан (природный газ)', en: 'Methane (natural gas)' },
    state: 'gas',
    molarMass: 16.04,
    density: 0.000662, // 22 °C
    color: NO_COLOR,
    hazards: ['flammable', 'explosive'],
    description: {
      uz: 'Tabiiy gazning asosiy qismi, gaz gorelkada yonadi. O‘zi hidsiz — sizishni sezish uchun gazga maxsus hidli modda qo‘shiladi.',
      ru: 'Основная часть природного газа, горит в газовой горелке. Сам без запаха — для обнаружения утечек в газ добавляют пахучее вещество.',
      en: 'The main part of natural gas, burned in the Bunsen burner. It is odourless — a smelly additive is put in so that leaks can be noticed.',
    },
  },

  // ───── added for the introductory lab works (lessons 1–10) and the practical test ─────
  na2co3: {
    id: 'na2co3',
    formula: 'Na₂CO₃',
    name: { uz: 'Natriy karbonat (soda)', ru: 'Карбонат натрия (сода)', en: 'Sodium carbonate (soda)' },
    state: 'aqueous',
    molarMass: 105.99,
    color: WATER_COLOR,
    hazards: ['irritant'],
    // Weak base (CO₃²⁻ + H₂O ⇌ HCO₃⁻ + OH⁻). The engine pH model only knows strong acids/bases, so n is the
    // effective OH⁻ per mol at ≈0.1–0.5 mol/L: 0.1 M → pH ≈11.6 (real 11.6), 0.5 M → pH ≈12.3 (real ≈12.0).
    acidBase: { kind: 'base', n: 0.04 },
    description: {
      uz: 'Kir yuvish sodasi. Eritmasi rangsiz, kuchsiz ishqoriy (pH ≈11–12). Kislotalar bilan karbonat angidrid gazini ajratadi.',
      ru: 'Кальцинированная сода. Раствор бесцветный, слабощелочной (pH ≈11–12). С кислотами выделяет углекислый газ.',
      en: 'Washing soda. Its solution is colourless and mildly alkaline (pH ≈11–12). With acids it gives off carbon dioxide gas.',
    },
  },

  co2: {
    id: 'co2',
    formula: 'CO₂',
    name: { uz: 'Karbonat angidrid (uglerod(IV) oksid)', ru: 'Углекислый газ (оксид углерода(IV))', en: 'Carbon dioxide' },
    state: 'gas',
    molarMass: 44.01,
    density: 0.001817, // 22 °C: 44.01 / 24 220
    color: NO_COLOR,
    hazards: [],
    description: {
      uz: 'Rangsiz, hidsiz gaz, havodan og‘ir. Yonishni quvvatlamaydi: yonib turgan cho‘p unda o‘chadi.',
      ru: 'Бесцветный газ без запаха, тяжелее воздуха. Не поддерживает горение: горящая лучина в нём гаснет.',
      en: 'A colourless, odourless gas, heavier than air. It does not support burning: a lit splint goes out in it.',
    },
  },

  agno3: {
    id: 'agno3',
    formula: 'AgNO₃',
    name: { uz: 'Kumush nitrat', ru: 'Нитрат серебра', en: 'Silver nitrate' },
    state: 'aqueous',
    molarMass: 169.87,
    color: WATER_COLOR,
    hazards: ['corrosive', 'oxidizer'],
    description: {
      uz: 'Xlorid ionlari (Cl⁻) uchun reaktiv: ular bilan oq cho‘kma beradi. Teriga tegsa, qora dog‘ qoldiradi.',
      ru: 'Реактив на хлорид-ионы (Cl⁻): даёт с ними белый осадок. На коже оставляет тёмные пятна.',
      en: 'The test reagent for chloride ions (Cl⁻): it gives a white precipitate with them. It leaves dark stains on skin.',
    },
  },

  agcl: {
    id: 'agcl',
    formula: 'AgCl',
    name: { uz: 'Kumush xlorid', ru: 'Хлорид серебра', en: 'Silver chloride' },
    state: 'solid',
    molarMass: 143.32,
    density: 5.56,
    color: '#f1f1ec', // white, curdy; darkens slowly in light
    opacity: 0.9,
    hazards: [],
    description: {
      uz: 'Suvda erimaydigan oq, ivib turgan cho‘kma. Yorug‘likda asta-sekin qorayadi.',
      ru: 'Нерастворимый в воде белый творожистый осадок. На свету постепенно темнеет.',
      en: 'A white, curdy precipitate that does not dissolve in water. It slowly darkens in light.',
    },
  },

  nano3: {
    id: 'nano3',
    formula: 'NaNO₃',
    name: { uz: 'Natriy nitrat', ru: 'Нитрат натрия', en: 'Sodium nitrate' },
    state: 'aqueous',
    molarMass: 84.99,
    color: WATER_COLOR,
    hazards: ['oxidizer'],
    description: {
      uz: 'Rangsiz, suvda yaxshi eriydigan tuz. Kumush nitrat va osh tuzi reaksiyasida eritmada qoladi.',
      ru: 'Бесцветная, хорошо растворимая соль. Остаётся в растворе после реакции нитрата серебра с поваренной солью.',
      en: 'A colourless, very soluble salt. It stays in solution after silver nitrate reacts with table salt.',
    },
  },

  sand: {
    id: 'sand',
    formula: 'SiO₂',
    name: { uz: 'Qum', ru: 'Песок', en: 'Sand' },
    state: 'solid',
    molarMass: 60.08,
    density: 2.65,
    color: '#cdb27a',
    opacity: 0.95,
    hazards: [],
    description: {
      uz: 'Asosan kremniy(IV) oksiddan iborat mayda donachalar. Suvda erimaydi va tez cho‘kadi.',
      ru: 'Мелкие зёрна, в основном из оксида кремния(IV). В воде не растворяется и быстро оседает.',
      en: 'Small grains made mostly of silicon dioxide. It does not dissolve in water and settles quickly.',
    },
  },

  'red-cabbage': {
    id: 'red-cabbage',
    formula: 'C₁₅H₁₁O₆⁺', // cyanidin (main anthocyanin chromophore)
    name: { uz: 'Qizil karam sharbati', ru: 'Сок краснокочанной капусты', en: 'Red cabbage juice' },
    state: 'aqueous',
    molarMass: 449, // anthocyanins (cyanidin-3-glucoside ≈449 g/mol) — nominal value for the simulation
    color: 'rgba(112,62,160,0.55)', // violet-purple at pH ≈7
    hazards: [],
    // Anthocyanin colours: red ≤ 3, pink-purple 4–6, violet ≈7, blue 8–9, green 10–12, yellow ≥ 13.
    indicatorColors: [
      { upToPH: 3, color: 'rgba(210,35,75,0.6)' },        // red
      { upToPH: 6, color: 'rgba(170,55,145,0.55)' },      // pink-purple
      { upToPH: 7.5, color: 'rgba(112,62,160,0.55)' },    // violet
      { upToPH: 9.5, color: 'rgba(55,85,190,0.55)' },     // blue
      { upToPH: 12.5, color: 'rgba(40,150,105,0.6)' },    // green
      { upToPH: 14, color: 'rgba(222,200,45,0.65)' },     // yellow
    ],
    description: {
      uz: 'Tabiiy indikator: tarkibidagi antotsianlar kislotada qizil, neytral muhitda binafsha, ishqorda yashil-sariq bo‘ladi.',
      ru: 'Природный индикатор: антоцианы в нём красные в кислоте, фиолетовые в нейтральной среде, зелёно-жёлтые в щёлочи.',
      en: 'A natural indicator: its anthocyanins are red in acid, violet in neutral solution and green to yellow in alkali.',
    },
  },

  cu2oh2co3: {
    id: 'cu2oh2co3',
    formula: 'Cu₂(OH)₂CO₃',
    name: { uz: 'Mis(II) gidroksokarbonat', ru: 'Гидроксокарбонат меди(II)', en: 'Basic copper(II) carbonate' },
    state: 'solid',
    molarMass: 221.12,
    density: 4.0,
    color: '#5fae98', // blue-green (malachite colour)
    opacity: 0.9,
    hazards: ['irritant'],
    description: {
      uz: 'Ko‘kimtir-yashil cho‘kma (tabiatda — malaxit). Mis tuzi eritmasiga soda qo‘shilganda hosil bo‘ladi.',
      ru: 'Голубовато-зелёный осадок (в природе — малахит). Образуется при добавлении соды к раствору соли меди.',
      en: 'A blue-green precipitate (malachite in nature). It forms when soda is added to a copper salt solution.',
    },
  },

  // ───── grade-7 practicals: oxygen, hydrogen, oxides ─────
  h2o2: {
    id: 'h2o2',
    formula: 'H₂O₂',
    name: { uz: 'Vodorod peroksid', ru: 'Пероксид водорода', en: 'Hydrogen peroxide' },
    state: 'aqueous',
    molarMass: 34.01,
    color: WATER_COLOR,
    hazards: ['oxidizer', 'irritant'],
    description: {
      uz: 'Rangsiz eritma (dorixonadagi 3 % li “perekis”). Asta-sekin suv va kislorodga parchalanadi; MnO₂ bu jarayonni keskin tezlashtiradi.',
      ru: 'Бесцветный раствор (аптечная 3 % «перекись»). Медленно разлагается на воду и кислород; MnO₂ резко ускоряет разложение.',
      en: 'A colourless solution (the 3% “peroxide” from the pharmacy). It slowly breaks down into water and oxygen; MnO₂ speeds this up sharply.',
    },
  },
  mno2: {
    id: 'mno2',
    formula: 'MnO₂',
    name: { uz: 'Marganes(IV) oksid', ru: 'Оксид марганца(IV)', en: 'Manganese(IV) oxide' },
    state: 'solid',
    molarMass: 86.94,
    density: 5.03,
    color: '#2b2622',
    opacity: 0.95,
    hazards: ['irritant'],
    description: {
      uz: 'Qora kukun. Vodorod peroksid parchalanishida **katalizator**: reaksiyani tezlashtiradi, lekin o‘zi sarflanmaydi.',
      ru: 'Чёрный порошок. **Катализатор** разложения пероксида водорода: ускоряет реакцию, но сам не расходуется.',
      en: 'A black powder. A **catalyst** for breaking down hydrogen peroxide: it speeds up the reaction but is not used up.',
    },
  },
  zn: {
    id: 'zn',
    formula: 'Zn',
    name: { uz: 'Rux (granula)', ru: 'Цинк (гранулы)', en: 'Zinc (granules)' },
    state: 'solid',
    molarMass: 65.38,
    density: 7.14,
    color: '#a9b0b8',
    opacity: 1,
    hazards: [],
    description: {
      uz: 'Kulrang-kumushrang metall. Kislotalar bilan reaksiyaga kirib, vodorod ajratadi.',
      ru: 'Серебристо-серый металл. Реагирует с кислотами с выделением водорода.',
      en: 'A silvery-grey metal. It reacts with acids and gives off hydrogen.',
    },
  },
  zncl2: {
    id: 'zncl2',
    formula: 'ZnCl₂',
    name: { uz: 'Rux xlorid', ru: 'Хлорид цинка', en: 'Zinc chloride' },
    state: 'aqueous',
    molarMass: 136.3,
    color: WATER_COLOR,
    hazards: ['irritant'],
    description: {
      uz: 'Rangsiz tuz; rux xlorid kislotada eriganda eritmada qoladi.',
      ru: 'Бесцветная соль; остаётся в растворе, когда цинк растворяется в соляной кислоте.',
      en: 'A colourless salt; it stays in solution when zinc dissolves in hydrochloric acid.',
    },
  },
  cu: {
    id: 'cu',
    formula: 'Cu',
    name: { uz: 'Mis (kukun)', ru: 'Медь (порошок)', en: 'Copper (powder)' },
    state: 'solid',
    molarMass: 63.55,
    density: 8.96,
    color: '#c47a45',
    opacity: 1,
    hazards: [],
    description: {
      uz: 'Qizg‘ish metall. Havoda qizdirilganda sirti qorayadi — qora mis(II) oksid hosil bo‘ladi.',
      ru: 'Красноватый металл. При нагревании на воздухе чернеет — образуется чёрный оксид меди(II).',
      en: 'A reddish metal. Heated in air it turns black as black copper(II) oxide forms.',
    },
  },
  cucl2: {
    id: 'cucl2',
    formula: 'CuCl₂',
    name: { uz: 'Mis(II) xlorid', ru: 'Хлорид меди(II)', en: 'Copper(II) chloride' },
    state: 'aqueous',
    molarMass: 134.45,
    color: 'rgba(60,170,150,0.5)', // blue-green at ≈0.1 mol/L
    hazards: ['toxic', 'irritant'],
    description: {
      uz: 'Ko‘k-yashil eritma. Mis(II) oksid xlorid kislotada eriganda hosil bo‘ladi.',
      ru: 'Сине-зелёный раствор. Образуется при растворении оксида меди(II) в соляной кислоте.',
      en: 'A blue-green solution. It forms when copper(II) oxide dissolves in hydrochloric acid.',
    },
  },
}
