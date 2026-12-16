/**
 * Physics virtual labs. Each lab: one control parameter → a simulation on the stage → the student records
 * measurements into a table → conclusion.
 * Two groups: 'grade7' = the four laboratoriya ishi of the 7th-grade textbook (Fizika 7, 2022: topics 12, 18, 51, 57),
 * 'extra' = additional labs (pendulum, spring, buoyancy, free fall).
 * Physics is self-contained: content here, page in pages/Physics*.tsx, stage art in physics/sims.tsx.
 */
import type { FormulaNote, Grade, HomeworkTask, LocalizedText } from '../../contracts/types'

export type PhysicsSimId = 'pendulum' | 'spring' | 'ohm' | 'rheostat' | 'archimedes' | 'freefall' | 'chute' | 'density' | 'mixing' | 'lamp' | 'mirror'
export type PhysicsGroup = 'grade7' | 'extra'

export interface PhysicsColumn {
  key: string
  /** Quantity symbol shown in the table head, e.g. "T". */
  symbol: string
  unit: LocalizedText
  digits: number
}

export type PartIcon =
  | 'stand' | 'ball' | 'stopwatch' | 'battery' | 'meter' | 'resistor' | 'rheostat' | 'key' | 'scale' | 'cylinder'
  | 'water' | 'body' | 'spring' | 'weight' | 'ruler' | 'chute' | 'stopper' | 'platform' | 'beaker' | 'dynamometer'
  | 'thermometer' | 'hotwater' | 'lamp' | 'mirror' | 'laser' | 'protractor'
  // biology / anatomy
  | 'microscope' | 'slide' | 'pipette' | 'testtube' | 'leaf' | 'plant' | 'tree' | 'flower' | 'carrot' | 'bean' | 'apple' | 'wheat'
  | 'worm' | 'bug' | 'fish' | 'bird' | 'snail' | 'rabbit' | 'shell' | 'neuron' | 'brain' | 'hand' | 'heart' | 'pulse'
  | 'lungs' | 'eye' | 'ear' | 'bone' | 'food' | 'milk' | 'egg' | 'meat' | 'nut' | 'scissors' | 'sun' | 'paper' | 'table'
  | 'chair' | 'calculator' | 'drop' | 'flame' | 'layers'

/** One piece of apparatus the student carries from the shelf to the bench. */
export interface PhysicsPart {
  id: string
  name: LocalizedText
  icon: PartIcon
  /** Part that must already be on the bench (e.g. the weight hangs on the spring). */
  requires?: string
  /** What the empty place is called (a model / sorting task names places by role, not by the part). */
  slot?: LocalizedText
}

const P = (id: string, icon: PartIcon, name: LocalizedText, requires?: string): PhysicsPart => ({ id, icon, name, requires })

export const PART_NAMES = {
  stand: L('Shtativ', 'Штатив', 'Stand'),
  stopwatch: L('Sekundomer', 'Секундомер', 'Stopwatch'),
  battery: L('Tok manbai', 'Источник тока', 'Power supply'),
  ammeter: L('Ampermetr', 'Амперметр', 'Ammeter'),
  voltmeter: L('Voltmetr', 'Вольтметр', 'Voltmeter'),
  key: L('Kalit', 'Ключ', 'Switch'),
}

/** Apparatus per simulation (order = shelf order). */
export const LAB_PARTS: Record<PhysicsSimId, PhysicsPart[]> = {
  chute: [
    P('supports', 'stand', L('Tayanchlar', 'Опоры', 'Supports')),
    P('chute', 'chute', L('Qiya nov', 'Наклонный жёлоб', 'Inclined chute'), 'supports'),
    P('ball', 'ball', L('Po‘lat sharcha', 'Стальной шарик', 'Steel ball'), 'chute'),
    P('stopper', 'stopper', L('To‘siq', 'Упор', 'Stopper'), 'chute'),
    P('stopwatch', 'stopwatch', PART_NAMES.stopwatch),
  ],
  density: [
    P('scale', 'scale', L('Elektron tarozi', 'Электронные весы', 'Electronic scale')),
    P('body', 'body', L('Jism', 'Тело', 'Body'), 'scale'),
    P('cylinder', 'cylinder', L('Mensurka', 'Мензурка', 'Measuring cylinder')),
    P('water', 'water', L('Suv (50 ml)', 'Вода (50 мл)', 'Water (50 mL)'), 'cylinder'),
  ],
  ohm: [
    P('battery', 'battery', PART_NAMES.battery),
    P('resistor', 'resistor', L('Rezistor', 'Резистор', 'Resistor')),
    P('ammeter', 'meter', PART_NAMES.ammeter),
    P('voltmeter', 'meter', PART_NAMES.voltmeter),
    P('key', 'key', PART_NAMES.key),
  ],
  rheostat: [
    P('battery', 'battery', PART_NAMES.battery),
    P('rheostat', 'rheostat', L('Reostat', 'Реостат', 'Rheostat')),
    P('ammeter', 'meter', PART_NAMES.ammeter),
    P('voltmeter', 'meter', PART_NAMES.voltmeter),
    P('key', 'key', PART_NAMES.key),
  ],
  mixing: [
    P('calorimeter', 'beaker', L('Kalorimetr', 'Калориметр', 'Calorimeter')),
    P('cold', 'water', L('Sovuq suv (100 g, 20 °C)', 'Холодная вода (100 г, 20 °C)', 'Cold water (100 g, 20 °C)'), 'calorimeter'),
    P('hot', 'hotwater', L('Issiq suv (80 °C)', 'Горячая вода (80 °C)', 'Hot water (80 °C)')),
    P('thermometer', 'thermometer', L('Termometr', 'Термометр', 'Thermometer'), 'calorimeter'),
  ],
  lamp: [
    P('battery', 'battery', PART_NAMES.battery),
    P('rheostat', 'rheostat', L('Reostat', 'Реостат', 'Rheostat')),
    P('lamp', 'lamp', L('Lampochka', 'Лампочка', 'Bulb')),
    P('ammeter', 'meter', PART_NAMES.ammeter),
    P('key', 'key', PART_NAMES.key),
  ],
  mirror: [
    P('protractor', 'protractor', L('Transportir disk', 'Оптический диск', 'Protractor disc')),
    P('mirror', 'mirror', L('Yassi ko‘zgu', 'Плоское зеркало', 'Plane mirror'), 'protractor'),
    P('laser', 'laser', L('Yorug‘lik manbai', 'Источник света', 'Light source'), 'protractor'),
  ],
  pendulum: [
    P('stand', 'stand', PART_NAMES.stand),
    P('bob', 'ball', L('Ipdagi yuk', 'Груз на нити', 'Bob on a string'), 'stand'),
  ],
  spring: [
    P('stand', 'stand', PART_NAMES.stand),
    P('spring', 'spring', L('Prujina', 'Пружина', 'Spring'), 'stand'),
    P('weight', 'weight', L('Yuk', 'Груз', 'Load'), 'spring'),
    P('ruler', 'ruler', L('Chizg‘ich', 'Линейка', 'Ruler')),
  ],
  archimedes: [
    P('stand', 'stand', PART_NAMES.stand),
    P('dynamometer', 'dynamometer', L('Dinamometr', 'Динамометр', 'Spring scale'), 'stand'),
    P('body', 'body', L('Alyuminiy jism', 'Алюминиевое тело', 'Aluminium body'), 'dynamometer'),
    P('beaker', 'beaker', L('Suvli idish', 'Сосуд с водой', 'Beaker of water')),
  ],
  freefall: [
    P('ruler', 'ruler', L('Balandlik shkalasi', 'Шкала высоты', 'Height scale')),
    P('platform', 'platform', L('Tashlash moslamasi', 'Пусковая полка', 'Release shelf')),
    P('ball', 'ball', L('Sharcha', 'Шарик', 'Ball'), 'platform'),
    P('stopwatch', 'stopwatch', PART_NAMES.stopwatch),
  ],
}

export interface PhysicsLab {
  id: string
  sim: PhysicsSimId
  group: PhysicsGroup
  /** School grade (subject page → grade → labs). Without it: 'grade7' labs → 7, extras → EXTRA_GRADE. */
  grade?: Grade
  /** Key formulas with what each letter means (theory tab). */
  formulas?: FormulaNote[]
  /** Homework, 3–6 auto-checked tasks (shared HomeworkTask type with chemistry). */
  homework?: HomeworkTask[]
  /** Topic number in the 7th-grade textbook (grade7 labs only). */
  topic?: number
  /** Textbook "amaliy mashg‘ulot" (practical) rather than a "laboratoriya ishi". */
  practice?: boolean
  order: number
  title: LocalizedText
  summary: LocalizedText
  /** One-line task shown above the steps. */
  task: LocalizedText
  goals: LocalizedText[]
  theory: LocalizedText[]
  formula: string
  durationMin: number
  level: 'basic' | 'intermediate' | 'advanced'
  param: {
    label: LocalizedText
    symbol: string
    unit: LocalizedText
    min: number
    max: number
    step: number
    initial: number
    digits: number
    /** Discrete choices (value = index): shown instead of the number. */
    labels?: LocalizedText[]
  }
  columns: PhysicsColumn[]
  /** Measured values for a parameter value (deterministic: same input → same row). */
  measure: (p: number) => Record<string, number>
  conclusion: LocalizedText
  /** Distinct parameter values the student must record before finishing. */
  minRows: number
}

const g = 9.8
// function declaration (hoisted): LAB_PARTS above uses it during module init
function L(uz: string, ru: string, en: string): LocalizedText { return { uz, ru, en } }

const U = {
  m: L('m', 'м', 'm'),
  cm: L('sm', 'см', 'cm'),
  cm3: L('sm³', 'см³', 'cm³'),
  g: L('g', 'г', 'g'),
  s: L('s', 'с', 's'),
  N: L('N', 'Н', 'N'),
  Nm: L('N/m', 'Н/м', 'N/m'),
  V: L('V', 'В', 'V'),
  A: L('A', 'А', 'A'),
  Ohm: L('Om', 'Ом', 'Ω'),
  ms: L('m/s', 'м/с', 'm/s'),
  C: L('°C', '°C', '°C'),
  kJ: L('kJ', 'кДж', 'kJ'),
  deg: L('°', '°', '°'),
}

/** Lab 34: heat exchange when mixing waters. */
export const MIX_COLD_M = 100 // g
export const MIX_COLD_T = 20 // °C
export const MIX_HOT_T = 80 // °C
const WATER_C = 4.2 // J/(g·°C)
export const mixTemp = (mHot: number) => (MIX_COLD_M * MIX_COLD_T + mHot * MIX_HOT_T) / (MIX_COLD_M + mHot)
/** Lab 56: bulb in series with a rheostat. */
export const LAMP_R = 4 // Ω
export const LAMP_U = 6 // V

export const SPRING_K = 25 // N/m
export const RESISTOR_R = 4 // Ω
export const RHEOSTAT_U = 6 // V, fixed supply for the Ohm's-law lab with a rheostat
export const ALUMINIUM_RHO = 2700 // kg/m³
export const WATER_RHO = 1000 // kg/m³
/** Ball rolling down the inclined chute (lab 12), m/s². */
export const BALL_ACCEL = 0.6

/** Bodies for the density lab (18): mass in g, volume in cm³. */
export const DENSITY_BODIES: { name: LocalizedText; shape: 'cube' | 'cylinder' | 'sphere' | 'bar'; mass: number; volume: number; color: string }[] = [
  { name: L('Alyuminiy kub', 'Алюминиевый куб', 'Aluminium cube'), shape: 'cube', volume: 27, mass: 72.9, color: '#a9b6c4' },
  { name: L('Po‘lat silindr', 'Стальной цилиндр', 'Steel cylinder'), shape: 'cylinder', volume: 12.6, mass: 98.3, color: '#6b7c90' },
  { name: L('Mis shar', 'Медный шар', 'Copper sphere'), shape: 'sphere', volume: 14.1, mass: 125.5, color: '#b5562f' },
  { name: L('Shisha brusok', 'Стеклянный брусок', 'Glass bar'), shape: 'bar', volume: 20, mass: 50, color: '#8fc9c4' },
]

const grade7Labs: PhysicsLab[] = [
  {
    id: 'average-speed',
    sim: 'chute',
    group: 'grade7',
    topic: 12,
    order: 1,
    title: L('Notekis harakatning o‘rtacha tezligini aniqlash', 'Определение средней скорости неравномерного движения', 'Finding the average speed of non-uniform motion'),
    summary: L(
      'Sharcha qiya novdan dumalab tushadi. Turli masofalar uchun vaqtni o‘lchang va o‘rtacha tezlikni hisoblang.',
      'Шарик скатывается по наклонному жёлобу. Измерьте время для разных расстояний и вычислите среднюю скорость.',
      'A ball rolls down an inclined chute. Time it over different distances and work out the average speed.',
    ),
    task: L(
      'To‘siqni kamida 3 xil masofaga qo‘ying, sharchaning shu masofani o‘tish vaqtini o‘lchang va o‘rtacha tezlikni toping.',
      'Поставьте упор хотя бы на 3 разных расстояниях, измерьте время движения шарика и найдите среднюю скорость.',
      'Place the stopper at 3 or more distances, time the ball and find the average speed.',
    ),
    goals: [
      L('Notekis harakatni tekis harakatdan farqlash', 'Отличать неравномерное движение от равномерного', 'Tell non-uniform motion from uniform motion'),
      L('O‘rtacha tezlikni tajribada aniqlash', 'Определить среднюю скорость на опыте', 'Find the average speed by experiment'),
    ],
    theory: [
      L(
        'Agar jism teng vaqt oraliqlarida turli masofalarni bosib o‘tsa, uning harakati **notekis harakat** deyiladi. Qiya novdan dumalayotgan sharcha shunday harakat qiladi: u tobora tezlashadi.',
        'Если тело за равные промежутки времени проходит разные расстояния, его движение называют **неравномерным**. Так движется шарик в наклонном жёлобе: он всё время разгоняется.',
        'If a body covers different distances in equal time intervals, its motion is **non-uniform**. A ball rolling down a chute moves this way: it keeps speeding up.',
      ),
      L(
        '**O‘rtacha tezlik** — butun bosib o‘tilgan yo‘lning shu yo‘lga ketgan butun vaqtga nisbati. Stroboskop izlariga qarang: har 0,25 s dagi holatlar orasidagi masofa ortib boradi.',
        '**Средняя скорость** — отношение всего пройденного пути ко всему времени движения. Посмотрите на стробоскопические следы: расстояние между положениями через каждые 0,25 с растёт.',
        '**Average speed** is the whole distance divided by the whole time. Look at the stroboscope trail: the gaps between positions every 0.25 s keep growing.',
      ),
    ],
    formula: 'v = s / t',
    durationMin: 15,
    level: 'basic',
    param: { label: L('Masofa (to‘siqgacha)', 'Расстояние (до упора)', 'Distance (to the stopper)'), symbol: 's', unit: U.m, min: 0.2, max: 1.2, step: 0.2, initial: 0.4, digits: 1 },
    columns: [
      { key: 's', symbol: 's', unit: U.m, digits: 1 },
      { key: 't', symbol: 't', unit: U.s, digits: 2 },
      { key: 'v', symbol: 'v', unit: U.ms, digits: 2 },
    ],
    measure: s => {
      const t = Math.sqrt((2 * s) / BALL_ACCEL)
      return { s, t, v: s / t }
    },
    conclusion: L(
      'Masofa ortgan sari o‘rtacha tezlik ham ortadi — demak sharcha notekis (tezlanuvchan) harakat qiladi. Tekis harakatda o‘rtacha tezlik masofaga bog‘liq bo‘lmas edi.',
      'С ростом расстояния средняя скорость тоже растёт — значит, шарик движется неравномерно (ускоренно). При равномерном движении средняя скорость не зависела бы от расстояния.',
      'The longer the distance, the higher the average speed — so the ball moves non-uniformly (it accelerates). In uniform motion the average speed would not depend on the distance.',
    ),
    minRows: 3,
  },
  {
    id: 'density',
    sim: 'density',
    group: 'grade7',
    topic: 18,
    order: 2,
    title: L('Turli shakldagi jismlarning zichligini aniqlash', 'Определение плотности тел различной формы', 'Finding the density of bodies of different shapes'),
    summary: L(
      'Jismning massasini tarozida, hajmini mensurkada o‘lchang va zichligini hisoblab, qaysi moddadan yasalganini aniqlang.',
      'Измерьте массу тела на весах, объём — мензуркой, вычислите плотность и определите вещество.',
      'Weigh the body on a scale, measure its volume with a measuring cylinder, work out the density and identify the material.',
    ),
    task: L(
      'Kamida 3 ta jismning massasi va hajmini o‘lchang, zichligini hisoblang va jadvaldagi moddalar bilan solishtiring.',
      'Измерьте массу и объём хотя бы 3 тел, вычислите плотность и сравните с табличными значениями.',
      'Measure the mass and volume of at least 3 bodies, work out the density and compare with the table of materials.',
    ),
    goals: [
      L('Tarozi va mensurka bilan o‘lchashni o‘rganish', 'Научиться измерять весами и мензуркой', 'Learn to measure with a scale and a measuring cylinder'),
      L('Zichlik orqali moddani aniqlash', 'Определять вещество по плотности', 'Identify a material by its density'),
    ],
    theory: [
      L(
        '**Zichlik** — moddaning birlik hajmidagi massasi. Bir xil hajmdagi mis jism alyuminiy jismdan og‘irroq, chunki misning zichligi kattaroq.',
        '**Плотность** — масса вещества в единице объёма. Медное тело тяжелее алюминиевого того же объёма, потому что плотность меди больше.',
        '**Density** is the mass of a substance per unit volume. A copper body is heavier than an aluminium one of the same size because copper is denser.',
      ),
      L(
        'Noto‘g‘ri shakldagi jism hajmini **mensurka** bilan topish qulay: jism suvga botirilganda suv sathi jism hajmiga teng miqdorda ko‘tariladi (1 ml = 1 sm³). Taqqoslash uchun: alyuminiy 2,7; po‘lat 7,8; mis 8,9; shisha 2,5 g/sm³.',
        'Объём тела неправильной формы удобно найти **мензуркой**: при погружении уровень воды поднимается на объём тела (1 мл = 1 см³). Для сравнения: алюминий 2,7; сталь 7,8; медь 8,9; стекло 2,5 г/см³.',
        'The volume of an irregular body is easy to find with a **measuring cylinder**: the water level rises by the body’s volume (1 mL = 1 cm³). For comparison: aluminium 2.7, steel 7.8, copper 8.9, glass 2.5 g/cm³.',
      ),
    ],
    formula: 'ρ = m / V',
    durationMin: 15,
    level: 'basic',
    param: {
      label: L('Jism', 'Тело', 'Body'), symbol: '', unit: L('', '', ''), min: 0, max: 3, step: 1, initial: 0, digits: 0,
      labels: DENSITY_BODIES.map(b => b.name),
    },
    columns: [
      { key: 'idx', symbol: '', unit: L('Jism', 'Тело', 'Body'), digits: 0 },
      { key: 'm', symbol: 'm', unit: U.g, digits: 1 },
      { key: 'V', symbol: 'V', unit: U.cm3, digits: 1 },
      { key: 'rho', symbol: 'ρ', unit: L('g/sm³', 'г/см³', 'g/cm³'), digits: 1 },
    ],
    measure: i => {
      const b = DENSITY_BODIES[Math.round(i)]
      return { idx: Math.round(i), m: b.mass, V: b.volume, rho: b.mass / b.volume }
    },
    conclusion: L(
      'Zichlik jismning shakliga emas, moddasiga bog‘liq: alyuminiy ≈ 2,7; po‘lat ≈ 7,8; mis ≈ 8,9; shisha ≈ 2,5 g/sm³. Zichlikni bilib, jism qaysi moddadan yasalganini aniqlash mumkin.',
      'Плотность зависит не от формы, а от вещества: алюминий ≈ 2,7; сталь ≈ 7,8; медь ≈ 8,9; стекло ≈ 2,5 г/см³. Зная плотность, можно определить вещество.',
      'Density depends on the material, not the shape: aluminium ≈ 2.7, steel ≈ 7.8, copper ≈ 8.9, glass ≈ 2.5 g/cm³. Knowing the density you can identify the material.',
    ),
    minRows: 3,
  },
  {
    id: 'mixing',
    sim: 'mixing',
    group: 'grade7',
    topic: 34,
    practice: true,
    order: 3,
    title: L(
      'Turli temperaturali suvlar aralashtirilganda issiqlik almashinuvini kuzatish',
      'Наблюдение теплообмена при смешивании воды разной температуры',
      'Heat exchange when mixing water at different temperatures',
    ),
    summary: L(
      'Kalorimetrdagi sovuq suvga issiq suv quying, aralashmaning temperaturasini o‘lchang va issiq suv bergan hamda sovuq suv olgan issiqlikni solishtiring.',
      'Влейте горячую воду в холодную в калориметре, измерьте температуру смеси и сравните теплоту, отданную горячей водой и полученную холодной.',
      'Pour hot water into cold water in a calorimeter, measure the mixture’s temperature and compare the heat given by the hot water with the heat taken by the cold.',
    ),
    task: L(
      'Kamida 3 xil massadagi issiq suv bilan tajriba o‘tkazing va Q₁ (bergan) hamda Q₂ (olgan) ni solishtiring.',
      'Проведите опыт хотя бы с 3 разными массами горячей воды и сравните Q₁ (отданную) и Q₂ (полученную).',
      'Do the experiment with 3 or more masses of hot water and compare Q₁ (given) and Q₂ (taken).',
    ),
    goals: [
      L('Issiqlik muvozanatini kuzatish', 'Наблюдать тепловое равновесие', 'Observe thermal equilibrium'),
      L('Berilgan va olingan issiqlik miqdorlarini hisoblash', 'Вычислять отданное и полученное количество теплоты', 'Work out the heat given and taken'),
    ],
    theory: [
      L(
        'Issiq va sovuq jismlar tegib tursa, issiqlik issiq jismdan sovuq jismga o‘tadi. Ularning temperaturalari tenglashganda **issiqlik muvozanati** qaror topadi.',
        'Когда горячее и холодное тела соприкасаются, теплота переходит от горячего к холодному. Когда температуры выравниваются, наступает **тепловое равновесие**.',
        'When a hot and a cold body touch, heat flows from the hot one to the cold one. When their temperatures become equal, **thermal equilibrium** is reached.',
      ),
      L(
        '**Issiqlik miqdori:** Q = c·m·Δt, bu yerda suv uchun c = 4,2 J/(g·°C). Issiqlik isrof bo‘lmasa, issiq suv bergan issiqlik sovuq suv olgan issiqlikka teng: Q₁ = Q₂ (**issiqlik balansi tenglamasi**).',
        '**Количество теплоты:** Q = c·m·Δt, для воды c = 4,2 Дж/(г·°C). Без потерь теплота, отданная горячей водой, равна полученной холодной: Q₁ = Q₂ (**уравнение теплового баланса**).',
        '**Heat:** Q = c·m·Δt, with c = 4.2 J/(g·°C) for water. With no losses, the heat given by the hot water equals the heat taken by the cold: Q₁ = Q₂ (the **heat balance equation**).',
      ),
      L(
        'Kalorimetrda 100 g sovuq suv (20 °C) bor, issiq suv 80 °C da. Aralashma temperaturasi: t = (m₁t₁ + m₂t₂) / (m₁ + m₂).',
        'В калориметре 100 г холодной воды (20 °C), горячая вода — 80 °C. Температура смеси: t = (m₁t₁ + m₂t₂) / (m₁ + m₂).',
        'The calorimeter holds 100 g of cold water (20 °C); the hot water is at 80 °C. The mixture’s temperature: t = (m₁t₁ + m₂t₂) / (m₁ + m₂).',
      ),
    ],
    formula: 'Q₁ = Q₂',
    durationMin: 15,
    level: 'intermediate',
    param: { label: L('Issiq suv massasi', 'Масса горячей воды', 'Mass of hot water'), symbol: 'm₂', unit: U.g, min: 50, max: 250, step: 50, initial: 100, digits: 0 },
    columns: [
      { key: 'm', symbol: 'm₂', unit: U.g, digits: 0 },
      { key: 't', symbol: 't', unit: U.C, digits: 1 },
      { key: 'Qg', symbol: 'Q₁', unit: U.kJ, digits: 2 },
      { key: 'Qt', symbol: 'Q₂', unit: U.kJ, digits: 2 },
    ],
    measure: m => {
      const t = mixTemp(m)
      return { m, t, Qg: (WATER_C * m * (MIX_HOT_T - t)) / 1000, Qt: (WATER_C * MIX_COLD_M * (t - MIX_COLD_T)) / 1000 }
    },
    conclusion: L(
      'Issiq suv qancha ko‘p bo‘lsa, aralashma shuncha issiq chiqadi. Lekin har doim issiq suv bergan issiqlik sovuq suv olgan issiqlikka teng: Q₁ = Q₂ — bu issiqlik balansi tenglamasi.',
      'Чем больше горячей воды, тем выше температура смеси. Но всегда теплота, отданная горячей водой, равна полученной холодной: Q₁ = Q₂ — это уравнение теплового баланса.',
      'The more hot water, the warmer the mixture. But the heat given by the hot water always equals the heat taken by the cold: Q₁ = Q₂ — the heat balance equation.',
    ),
    minRows: 3,
  },
  {
    // id kept as 'ohm' so progress saved by the earlier Ohm lab carries over
    id: 'ohm',
    sim: 'ohm',
    group: 'grade7',
    topic: 51,
    order: 4,
    title: L('Elektr zanjirida tok kuchi va kuchlanishni o‘lchash', 'Измерение силы тока и напряжения в электрической цепи', 'Measuring current and voltage in a circuit'),
    summary: L(
      'Zanjirga ampermetr va voltmetrni to‘g‘ri ulang, manba kuchlanishini o‘zgartirib, ikkala asbob ko‘rsatkichini o‘qing.',
      'Правильно включите в цепь амперметр и вольтметр, меняйте напряжение источника и снимайте показания обоих приборов.',
      'Connect an ammeter and a voltmeter correctly, change the supply voltage and read both meters.',
    ),
    task: L(
      'Kamida 3 xil kuchlanishda ampermetr va voltmetr ko‘rsatkichlarini yozib oling va U/I nisbatini hisoblang.',
      'Запишите показания амперметра и вольтметра хотя бы при 3 напряжениях и вычислите отношение U/I.',
      'Record the ammeter and voltmeter readings at 3 or more voltages and work out U/I.',
    ),
    goals: [
      L('Ampermetr va voltmetrni zanjirga ulashni o‘rganish', 'Научиться включать амперметр и вольтметр в цепь', 'Learn how to connect an ammeter and a voltmeter'),
      L('Asboblar ko‘rsatkichini to‘g‘ri o‘qish', 'Правильно снимать показания приборов', 'Read the meters correctly'),
    ],
    theory: [
      L(
        '**Tok kuchi** ampermetr bilan o‘lchanadi. Ampermetr zanjirga **ketma-ket** ulanadi — butun tok u orqali o‘tadi.',
        '**Силу тока** измеряют амперметром. Амперметр включают в цепь **последовательно** — через него проходит весь ток.',
        '**Current** is measured with an ammeter. It is connected **in series**, so all the current flows through it.',
      ),
      L(
        '**Kuchlanish** voltmetr bilan o‘lchanadi. Voltmetr o‘lchanayotgan qismga (rezistorga) **parallel** ulanadi. Asbobni ulashda “+” qisqichni manbaning musbat qutbi tomoniga ulang.',
        '**Напряжение** измеряют вольтметром. Вольтметр подключают **параллельно** участку (резистору). Клемму «+» соединяют со стороной положительного полюса источника.',
        '**Voltage** is measured with a voltmeter connected **in parallel** with the part (the resistor). Connect the “+” terminal towards the positive pole of the source.',
      ),
    ],
    formula: 'I = U / R',
    durationMin: 15,
    level: 'intermediate',
    param: { label: L('Kuchlanish', 'Напряжение', 'Voltage'), symbol: 'U', unit: U.V, min: 1.5, max: 12, step: 1.5, initial: 3, digits: 1 },
    columns: [
      { key: 'U', symbol: 'U', unit: U.V, digits: 1 },
      { key: 'I', symbol: 'I', unit: U.A, digits: 2 },
      { key: 'R', symbol: 'U/I', unit: U.Ohm, digits: 1 },
    ],
    measure: u => ({ U: u, I: u / RESISTOR_R, R: RESISTOR_R }),
    conclusion: L(
      'Kuchlanish necha marta oshsa, tok kuchi ham shuncha marta oshadi. U/I nisbati har doim bir xil — bu rezistor qarshiligi: R = 4 Om.',
      'Во сколько раз растёт напряжение, во столько же растёт сила тока. Отношение U/I всегда одинаково — это сопротивление: R = 4 Ом.',
      'The current grows in step with the voltage. The ratio U/I is always the same — it is the resistance: R = 4 Ω.',
    ),
    minRows: 3,
  },
  {
    id: 'lamp-rheostat',
    sim: 'lamp',
    group: 'grade7',
    topic: 56,
    practice: true,
    order: 5,
    title: L('Reostat yordamida tok kuchini rostlash', 'Регулирование силы тока реостатом', 'Adjusting the current with a rheostat'),
    summary: L(
      'Lampochka va reostatni ketma-ket ulang. Reostat surgichini siljitib, tok kuchi va lampaning yorqinligi qanday o‘zgarishini kuzating.',
      'Соедините лампочку и реостат последовательно. Передвигая ползунок, наблюдайте, как меняются сила тока и яркость лампы.',
      'Connect a bulb and a rheostat in series. Move the slider and watch how the current and the bulb’s brightness change.',
    ),
    task: L(
      'Reostatning kamida 3 xil qarshiligida tok kuchini o‘lchang va lampa yorqinligini kuzating.',
      'Измерьте силу тока хотя бы при 3 положениях реостата и наблюдайте яркость лампы.',
      'Measure the current at 3 or more rheostat settings and watch the bulb’s brightness.',
    ),
    goals: [
      L('Reostatni zanjirga to‘g‘ri ulashni o‘rganish', 'Научиться правильно включать реостат в цепь', 'Learn to connect a rheostat correctly'),
      L('Reostat bilan tok kuchini rostlash', 'Регулировать силу тока реостатом', 'Regulate the current with a rheostat'),
    ],
    theory: [
      L(
        '**Reostat** iste’molchi (lampochka) bilan **ketma-ket** ulanadi. Ketma-ket ulanganda zanjirning umumiy qarshiligi qo‘shiladi: R = Rₗ + Rᵣ.',
        '**Реостат** включают **последовательно** с потребителем (лампой). При последовательном соединении сопротивления складываются: R = Rₗ + Rᵣ.',
        'A **rheostat** is connected **in series** with the load (the bulb). In series the resistances add up: R = Rₗ + Rᵣ.',
      ),
      L(
        'Kuchlanish 6 V, lampa qarshiligi 4 Om. Reostat qarshiligini oshirsak, umumiy qarshilik oshadi, tok kamayadi va lampa xiraroq yonadi.',
        'Напряжение 6 В, сопротивление лампы 4 Ом. Увеличивая сопротивление реостата, увеличиваем общее сопротивление — ток уменьшается, лампа горит тусклее.',
        'The supply is 6 V and the bulb is 4 Ω. More rheostat resistance means more total resistance, less current and a dimmer bulb.',
      ),
    ],
    formula: 'I = U / (Rₗ + Rᵣ)',
    durationMin: 15,
    level: 'intermediate',
    param: { label: L('Reostat qarshiligi', 'Сопротивление реостата', 'Rheostat resistance'), symbol: 'Rᵣ', unit: U.Ohm, min: 0, max: 20, step: 4, initial: 8, digits: 0 },
    columns: [
      { key: 'Rr', symbol: 'Rᵣ', unit: U.Ohm, digits: 0 },
      { key: 'R', symbol: 'R', unit: U.Ohm, digits: 0 },
      { key: 'I', symbol: 'I', unit: U.A, digits: 2 },
    ],
    measure: r => ({ Rr: r, R: LAMP_R + r, I: LAMP_U / (LAMP_R + r) }),
    conclusion: L(
      'Reostat qarshiligi oshgan sari zanjirning umumiy qarshiligi oshadi, tok kuchi kamayadi va lampa xiralashadi. Demak, reostat yordamida tok kuchini kerakli qiymatga rostlash mumkin.',
      'Чем больше сопротивление реостата, тем больше общее сопротивление цепи, меньше ток и тусклее лампа. Значит, реостатом можно регулировать силу тока.',
      'The more rheostat resistance, the more total resistance, the less current and the dimmer the bulb — so a rheostat lets you set the current you need.',
    ),
    minRows: 3,
  },
  {
    id: 'ohm-law',
    sim: 'rheostat',
    group: 'grade7',
    topic: 57,
    order: 6,
    title: L('Om qonunini o‘rganish', 'Изучение закона Ома', 'Studying Ohm’s law'),
    summary: L(
      'Kuchlanish o‘zgarmas (6 V) bo‘lganda reostat yordamida qarshilikni o‘zgartiring va tok kuchi qanday o‘zgarishini kuzating.',
      'При постоянном напряжении (6 В) меняйте сопротивление реостатом и наблюдайте, как меняется сила тока.',
      'Keep the voltage fixed (6 V), change the resistance with a rheostat and watch how the current changes.',
    ),
    task: L(
      'Kamida 3 xil qarshilikda tok kuchini o‘lchang va I·R ko‘paytmasini hisoblang.',
      'Измерьте силу тока хотя бы при 3 сопротивлениях и вычислите произведение I·R.',
      'Measure the current at 3 or more resistances and work out the product I·R.',
    ),
    goals: [
      L('Reostat bilan ishlashni o‘rganish', 'Научиться работать с реостатом', 'Learn to use a rheostat'),
      L('Tok kuchining qarshilikka bog‘liqligini aniqlash', 'Установить зависимость силы тока от сопротивления', 'Find how current depends on resistance'),
    ],
    theory: [
      L(
        '**Reostat** — qarshiligi o‘zgartiriladigan rezistor. Surgichni siljitsak, tok o‘tadigan sim uzunligi o‘zgaradi va zanjir qarshiligi ham o‘zgaradi.',
        '**Реостат** — резистор с переменным сопротивлением. Передвигая ползунок, меняют длину провода, по которому идёт ток, а значит и сопротивление цепи.',
        'A **rheostat** is a variable resistor. Moving the slider changes the length of wire the current flows through, and so the resistance.',
      ),
      L(
        '**Om qonuni:** zanjir qismidagi tok kuchi kuchlanishga to‘g‘ri, qarshilikka esa teskari proporsional. Kuchlanish o‘zgarmas bo‘lsa, qarshilik 2 marta oshganda tok 2 marta kamayadi.',
        '**Закон Ома:** сила тока на участке цепи прямо пропорциональна напряжению и обратно пропорциональна сопротивлению. При постоянном напряжении вдвое большее сопротивление даёт вдвое меньший ток.',
        '**Ohm’s law:** current is proportional to voltage and inversely proportional to resistance. At a fixed voltage, doubling the resistance halves the current.',
      ),
    ],
    formula: 'I = U / R',
    durationMin: 15,
    level: 'intermediate',
    param: { label: L('Qarshilik (reostat)', 'Сопротивление (реостат)', 'Resistance (rheostat)'), symbol: 'R', unit: U.Ohm, min: 2, max: 12, step: 2, initial: 4, digits: 0 },
    columns: [
      { key: 'R', symbol: 'R', unit: U.Ohm, digits: 0 },
      { key: 'I', symbol: 'I', unit: U.A, digits: 2 },
      { key: 'IR', symbol: 'I·R', unit: U.V, digits: 1 },
    ],
    measure: r => ({ R: r, I: RHEOSTAT_U / r, IR: RHEOSTAT_U }),
    conclusion: L(
      'Qarshilik necha marta oshsa, tok kuchi shuncha marta kamayadi; I·R ko‘paytmasi esa doim 6 V ga — manba kuchlanishiga teng. 51-ish natijasi bilan birga bu Om qonunini beradi: I = U / R.',
      'Во сколько раз растёт сопротивление, во столько раз уменьшается сила тока; произведение I·R всегда равно 6 В — напряжению источника. Вместе с работой 51 это даёт закон Ома: I = U / R.',
      'As the resistance grows, the current falls by the same factor, and I·R always equals 6 V — the supply voltage. Together with lab 51 this gives Ohm’s law: I = U / R.',
    ),
    minRows: 3,
  },
  {
    id: 'mirror',
    sim: 'mirror',
    group: 'grade7',
    topic: 62,
    practice: true,
    order: 7,
    title: L('Yorug‘likning yassi ko‘zgudan qaytishi', 'Отражение света от плоского зеркала', 'Reflection of light from a plane mirror'),
    summary: L(
      'Ko‘zguga turli burchak ostida yorug‘lik nuri yo‘naltiring va tushish hamda qaytish burchaklarini transportir bilan o‘lchang.',
      'Направляйте луч на зеркало под разными углами и измеряйте транспортиром углы падения и отражения.',
      'Shine a ray at the mirror at different angles and measure the angles of incidence and reflection with a protractor.',
    ),
    task: L(
      'Kamida 3 xil tushish burchagida qaytish burchagini o‘lchang va ularni solishtiring.',
      'Измерьте угол отражения хотя бы при 3 углах падения и сравните их.',
      'Measure the reflection angle for 3 or more angles of incidence and compare them.',
    ),
    goals: [
      L('Yorug‘likning qaytish qonunini tajribada tekshirish', 'Проверить на опыте закон отражения света', 'Check the law of reflection by experiment'),
      L('Burchaklarni normaldan o‘lchashni o‘rganish', 'Научиться отсчитывать углы от перпендикуляра', 'Learn to measure angles from the normal'),
    ],
    theory: [
      L(
        'Nur ko‘zguga tushgan nuqtada ko‘zgu sirtiga **perpendikulyar** (normal) o‘tkaziladi. **Tushish burchagi** α — tushuvchi nur va perpendikulyar orasidagi burchak; **qaytish burchagi** β — qaytgan nur va perpendikulyar orasidagi burchak.',
        'В точке падения к зеркалу проводят **перпендикуляр** (нормаль). **Угол падения** α — между падающим лучом и перпендикуляром; **угол отражения** β — между отражённым лучом и перпендикуляром.',
        'At the point where the ray hits the mirror draw the **normal** (perpendicular). The **angle of incidence** α is between the incoming ray and the normal; the **angle of reflection** β is between the reflected ray and the normal.',
      ),
      L(
        '**Qaytish qonuni:** tushuvchi nur, qaytgan nur va perpendikulyar bir tekislikda yotadi; qaytish burchagi tushish burchagiga teng: β = α.',
        '**Закон отражения:** падающий луч, отражённый луч и перпендикуляр лежат в одной плоскости; угол отражения равен углу падения: β = α.',
        '**Law of reflection:** the incoming ray, the reflected ray and the normal lie in one plane, and the angle of reflection equals the angle of incidence: β = α.',
      ),
    ],
    formula: 'β = α',
    durationMin: 10,
    level: 'basic',
    param: { label: L('Tushish burchagi', 'Угол падения', 'Angle of incidence'), symbol: 'α', unit: U.deg, min: 10, max: 80, step: 10, initial: 30, digits: 0 },
    columns: [
      { key: 'a', symbol: 'α', unit: U.deg, digits: 0 },
      { key: 'b', symbol: 'β', unit: U.deg, digits: 0 },
    ],
    measure: a => ({ a, b: a }),
    conclusion: L(
      'Har bir tajribada qaytish burchagi tushish burchagiga teng chiqdi: β = α. Bu yorug‘likning qaytish qonunidir.',
      'В каждом опыте угол отражения оказался равен углу падения: β = α. Это закон отражения света.',
      'In every trial the angle of reflection equalled the angle of incidence: β = α. This is the law of reflection.',
    ),
    minRows: 3,
  },
]

const extraLabs: PhysicsLab[] = [
  {
    id: 'pendulum',
    sim: 'pendulum',
    group: 'extra',
    order: 1,
    title: L('Mayatnik davri', 'Период маятника', 'Pendulum period'),
    summary: L(
      'Ip uzunligini o‘zgartiring va mayatnikning bir to‘liq tebranish vaqtini o‘lchang.',
      'Меняйте длину нити и измеряйте время одного полного колебания маятника.',
      'Change the string length and measure the time of one full swing.',
    ),
    task: L(
      'Kamida 3 xil uzunlikda davrni o‘lchang va ular orasidagi bog‘lanishni toping.',
      'Измерьте период хотя бы при 3 разных длинах и найдите зависимость.',
      'Measure the period for at least 3 different lengths and find the relation.',
    ),
    goals: [
      L('Tebranish davri tushunchasini o‘rganish', 'Понять, что такое период колебаний', 'Learn what an oscillation period is'),
      L('Davrning ip uzunligiga bog‘liqligini aniqlash', 'Установить зависимость периода от длины нити', 'Find how the period depends on the length'),
    ],
    theory: [
      L(
        '**Matematik mayatnik** — uzun, yengil ipga osilgan kichik og‘ir jism. Bir to‘liq tebranish uchun ketgan vaqt **davr (T)** deyiladi.',
        '**Математический маятник** — небольшое тяжёлое тело на длинной лёгкой нити. Время одного полного колебания называется **периодом (T)**.',
        'A **simple pendulum** is a small heavy bob on a long light string. The time of one full swing is the **period (T)**.',
      ),
      L(
        'Kichik og‘ishlarda davr faqat ip uzunligi va erkin tushish tezlanishiga bog‘liq. Yuk massasi davrga taʼsir qilmaydi.',
        'При малых отклонениях период зависит только от длины нити и ускорения свободного падения. Масса груза на период не влияет.',
        'For small swings the period depends only on the length and on g. The mass of the bob does not matter.',
      ),
    ],
    formula: 'T = 2π√(l / g)',
    durationMin: 12,
    level: 'basic',
    param: { label: L('Ip uzunligi', 'Длина нити', 'String length'), symbol: 'l', unit: U.m, min: 0.2, max: 1.4, step: 0.1, initial: 0.4, digits: 1 },
    columns: [
      { key: 'l', symbol: 'l', unit: U.m, digits: 1 },
      { key: 't10', symbol: 't₁₀', unit: U.s, digits: 2 },
      { key: 'T', symbol: 'T', unit: U.s, digits: 2 },
    ],
    measure: l => {
      const T = 2 * Math.PI * Math.sqrt(l / g)
      return { l, t10: 10 * T, T }
    },
    conclusion: L(
      'Ip uzunligi oshsa, davr ham oshadi. Uzunlik 4 marta oshsa, davr 2 marta oshadi: T uzunlikning kvadrat ildiziga proporsional.',
      'С ростом длины нити период растёт. Если длина увеличивается в 4 раза, период растёт в 2 раза: T пропорционален корню из длины.',
      'A longer string gives a longer period. Four times the length gives twice the period: T is proportional to the square root of the length.',
    ),
    minRows: 3,
  },
  {
    id: 'spring',
    sim: 'spring',
    group: 'extra',
    order: 2,
    title: L('Prujinaning cho‘zilishi (Guk qonuni)', 'Растяжение пружины (закон Гука)', 'Stretching a spring (Hooke’s law)'),
    summary: L(
      'Prujinaga turli yuklar osib, uning cho‘zilishi kuchga qanday bog‘liqligini tekshiring.',
      'Подвешивайте к пружине разные грузы и проверьте, как удлинение зависит от силы.',
      'Hang different loads on a spring and check how the stretch depends on the force.',
    ),
    task: L(
      'Kamida 3 xil yuk bilan cho‘zilishni o‘lchang va prujinaning bikrligini hisoblang.',
      'Измерьте удлинение хотя бы с 3 разными грузами и вычислите жёсткость пружины.',
      'Measure the stretch with at least 3 loads and work out the spring stiffness.',
    ),
    goals: [
      L('Elastiklik kuchi bilan tanishish', 'Познакомиться с силой упругости', 'Get to know the elastic force'),
      L('Prujina bikrligini tajribada topish', 'Найти жёсткость пружины на опыте', 'Find the spring stiffness by experiment'),
    ],
    theory: [
      L(
        'Prujinaga osilgan yukning og‘irlik kuchi **F = mg** prujinani cho‘zadi. Cho‘zilgan prujinada unga teng **elastiklik kuchi** paydo bo‘ladi.',
        'Сила тяжести груза **F = mg** растягивает пружину. В растянутой пружине возникает равная ей **сила упругости**.',
        'The weight of the load **F = mg** stretches the spring. The stretched spring pulls back with an equal **elastic force**.',
      ),
      L(
        '**Guk qonuni:** kichik deformatsiyalarda cho‘zilish kuchga to‘g‘ri proporsional. Proporsionallik koeffitsienti **k** — prujinaning bikrligi.',
        '**Закон Гука:** при малых деформациях удлинение прямо пропорционально силе. Коэффициент **k** — жёсткость пружины.',
        '**Hooke’s law:** for small deformations the stretch is proportional to the force. The constant **k** is the spring stiffness.',
      ),
    ],
    formula: 'F = k · x',
    durationMin: 12,
    level: 'basic',
    param: { label: L('Yuk massasi', 'Масса груза', 'Load mass'), symbol: 'm', unit: U.g, min: 50, max: 300, step: 50, initial: 100, digits: 0 },
    columns: [
      { key: 'm', symbol: 'm', unit: U.g, digits: 0 },
      { key: 'F', symbol: 'F', unit: U.N, digits: 2 },
      { key: 'x', symbol: 'x', unit: U.cm, digits: 1 },
      { key: 'k', symbol: 'k', unit: U.Nm, digits: 0 },
    ],
    measure: m => {
      const F = (m / 1000) * g
      const x = (F / SPRING_K) * 100
      return { m, F, x, k: F / (x / 100) }
    },
    conclusion: L(
      'Yuk 2 marta oshsa, cho‘zilish ham 2 marta oshadi. F/x nisbati o‘zgarmaydi — bu prujinaning bikrligi: k ≈ 25 N/m.',
      'Груз вдвое больше — удлинение вдвое больше. Отношение F/x не меняется — это жёсткость пружины: k ≈ 25 Н/м.',
      'Doubling the load doubles the stretch. The ratio F/x stays the same — it is the spring stiffness: k ≈ 25 N/m.',
    ),
    minRows: 3,
  },
  {
    id: 'archimedes',
    sim: 'archimedes',
    group: 'extra',
    order: 3,
    title: L('Arximed kuchi', 'Сила Архимеда', 'Buoyant force'),
    summary: L(
      'Alyuminiy jismni dinamometrga osib, havoda va suvda tortib ko‘ring. Farq — itaruvchi kuch.',
      'Взвесьте алюминиевое тело на динамометре в воздухе и в воде. Разница — выталкивающая сила.',
      'Weigh an aluminium body on a spring scale in air and in water. The difference is the buoyant force.',
    ),
    task: L(
      'Kamida 3 xil hajmli jism uchun Arximed kuchini toping va uning hajmga bog‘liqligini aniqlang.',
      'Найдите силу Архимеда хотя бы для 3 тел разного объёма и установите её зависимость от объёма.',
      'Find the buoyant force for at least 3 volumes and see how it depends on volume.',
    ),
    goals: [
      L('Dinamometr bilan ishlashni o‘rganish', 'Научиться работать с динамометром', 'Learn to use a spring scale'),
      L('Arximed kuchining jism hajmiga bog‘liqligini aniqlash', 'Установить зависимость силы Архимеда от объёма тела', 'Find how the buoyant force depends on volume'),
    ],
    theory: [
      L(
        'Suyuqlikka botirilgan jismga yuqoriga yo‘nalgan **itaruvchi (Arximed) kuchi** taʼsir qiladi. Shuning uchun suvda jism yengilroq tuyuladi.',
        'На тело в жидкости действует направленная вверх **выталкивающая (архимедова) сила**. Поэтому в воде тело кажется легче.',
        'A body in a liquid feels an upward **buoyant force**. That is why things seem lighter in water.',
      ),
      L(
        'Arximed kuchi jism siqib chiqargan suyuqlikning og‘irligiga teng: u suyuqlik zichligi va jism hajmiga bog‘liq.',
        'Сила Архимеда равна весу вытесненной жидкости: она зависит от плотности жидкости и объёма тела.',
        'The buoyant force equals the weight of the liquid pushed aside: it depends on the liquid density and the body volume.',
      ),
    ],
    formula: 'Fₐ = ρ · g · V',
    durationMin: 15,
    level: 'intermediate',
    param: { label: L('Jism hajmi', 'Объём тела', 'Body volume'), symbol: 'V', unit: U.cm3, min: 50, max: 250, step: 50, initial: 100, digits: 0 },
    columns: [
      { key: 'V', symbol: 'V', unit: U.cm3, digits: 0 },
      { key: 'Pair', symbol: 'P₁', unit: U.N, digits: 2 },
      { key: 'Pwater', symbol: 'P₂', unit: U.N, digits: 2 },
      { key: 'Fa', symbol: 'Fₐ', unit: U.N, digits: 2 },
    ],
    measure: v => {
      const vol = v * 1e-6
      const Pair = ALUMINIUM_RHO * g * vol
      const Fa = WATER_RHO * g * vol
      return { V: v, Pair, Pwater: Pair - Fa, Fa }
    },
    conclusion: L(
      'Jism hajmi necha marta oshsa, Arximed kuchi ham shuncha marta oshadi. 100 sm³ hajmli jismga suvda taxminan 0,98 N itaruvchi kuch taʼsir qiladi.',
      'Во сколько раз растёт объём тела, во столько же растёт сила Архимеда. На тело объёмом 100 см³ в воде действует около 0,98 Н.',
      'The buoyant force grows in proportion to the volume. A 100 cm³ body in water feels about 0.98 N.',
    ),
    minRows: 3,
  },
  {
    id: 'freefall',
    sim: 'freefall',
    group: 'extra',
    order: 4,
    title: L('Erkin tushish', 'Свободное падение', 'Free fall'),
    summary: L(
      'Sharchani turli balandlikdan tashlang va tushish vaqti hamda yerga urilish tezligini o‘lchang.',
      'Бросайте шарик с разной высоты и измеряйте время падения и скорость у земли.',
      'Drop a ball from different heights and measure the fall time and landing speed.',
    ),
    task: L(
      'Kamida 3 xil balandlikda tushish vaqtini o‘lchang va erkin tushish tezlanishini tekshiring.',
      'Измерьте время падения хотя бы с 3 высот и проверьте ускорение свободного падения.',
      'Measure the fall time from at least 3 heights and check the free-fall acceleration.',
    ),
    goals: [
      L('Tekis tezlanuvchan harakatni kuzatish', 'Наблюдать равноускоренное движение', 'Observe uniformly accelerated motion'),
      L('Erkin tushish tezlanishini tajribada tekshirish', 'Проверить ускорение свободного падения на опыте', 'Check the free-fall acceleration by experiment'),
    ],
    theory: [
      L(
        'Havo qarshiligi bo‘lmaganda barcha jismlar bir xil **g ≈ 9,8 m/s²** tezlanish bilan tushadi. Tezlik har soniyada 9,8 m/s ga oshadi.',
        'Без сопротивления воздуха все тела падают с одинаковым ускорением **g ≈ 9,8 м/с²**. Скорость растёт на 9,8 м/с каждую секунду.',
        'Without air resistance every body falls with the same acceleration **g ≈ 9.8 m/s²**. The speed grows by 9.8 m/s every second.',
      ),
      L(
        'Tinch holatdan tushayotgan jism bosib o‘tgan yo‘l vaqt kvadratiga proporsional.',
        'Путь тела, падающего из состояния покоя, пропорционален квадрату времени.',
        'The distance fallen from rest is proportional to the square of the time.',
      ),
    ],
    formula: 'h = g · t² / 2',
    durationMin: 12,
    level: 'intermediate',
    param: { label: L('Balandlik', 'Высота', 'Height'), symbol: 'h', unit: U.m, min: 0.5, max: 5, step: 0.5, initial: 1, digits: 1 },
    columns: [
      { key: 'h', symbol: 'h', unit: U.m, digits: 1 },
      { key: 't', symbol: 't', unit: U.s, digits: 2 },
      { key: 'v', symbol: 'v', unit: U.ms, digits: 1 },
      { key: 'g', symbol: '2h/t²', unit: L('m/s²', 'м/с²', 'm/s²'), digits: 1 },
    ],
    measure: h => {
      const t = Math.sqrt((2 * h) / g)
      return { h, t, v: g * t, g: (2 * h) / (t * t) }
    },
    conclusion: L(
      'Balandlik 4 marta oshsa, tushish vaqti 2 marta oshadi. 2h/t² nisbati har doim ≈ 9,8 m/s² — bu erkin tushish tezlanishi.',
      'Высота в 4 раза больше — время падения в 2 раза больше. Отношение 2h/t² всегда ≈ 9,8 м/с² — это ускорение свободного падения.',
      'Four times the height gives twice the fall time. The ratio 2h/t² is always ≈ 9.8 m/s² — the free-fall acceleration.',
    ),
    minRows: 3,
  },
]

export const physicsLabs: PhysicsLab[] = [...grade7Labs, ...extraLabs]

/** Grade of the older extra labs (free fall and the pendulum are 9th-grade mechanics). */
const EXTRA_GRADE: Record<string, Grade> = { pendulum: 9, freefall: 9, spring: 7, archimedes: 7 }
export const physicsGradeOf = (lab: PhysicsLab): Grade => lab.grade ?? (lab.group === 'grade7' ? 7 : EXTRA_GRADE[lab.id] ?? 7)
export const physicsLabsOfGrade = (g: Grade): PhysicsLab[] =>
  physicsLabs.filter(l => physicsGradeOf(l) === g).sort((a, b) => (a.group === b.group ? a.order - b.order : a.group === 'grade7' ? -1 : 1))

/** Progress ids are prefixed so they never collide with chemistry lesson ids. */
export const physicsProgressId = (labId: string) => `physics-${labId}`
