/**
 * Physics virtual labs (5 measurement labs). Each lab: one control parameter → a simulation
 * on the stage → the student records measurements into a table → conclusion.
 * Physics is self-contained: content here, page in pages/Physics*.tsx, stage art in physics/sims.tsx.
 */
import type { LocalizedText } from '../../contracts/types'

export type PhysicsSimId = 'pendulum' | 'spring' | 'ohm' | 'archimedes' | 'freefall'

export interface PhysicsColumn {
  key: string
  /** Quantity symbol shown in the table head, e.g. "T". */
  symbol: string
  unit: LocalizedText
  digits: number
}

export interface PhysicsLab {
  id: string
  sim: PhysicsSimId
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
  }
  columns: PhysicsColumn[]
  /** Measured values for a parameter value (deterministic: same input → same row). */
  measure: (p: number) => Record<string, number>
  conclusion: LocalizedText
  /** Distinct parameter values the student must record before finishing. */
  minRows: number
}

const g = 9.8
const L = (uz: string, ru: string, en: string): LocalizedText => ({ uz, ru, en })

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
}

export const SPRING_K = 25 // N/m
export const RESISTOR_R = 4 // Ω
export const ALUMINIUM_RHO = 2700 // kg/m³
export const WATER_RHO = 1000 // kg/m³

export const physicsLabs: PhysicsLab[] = [
  {
    id: 'pendulum',
    sim: 'pendulum',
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
    id: 'ohm',
    sim: 'ohm',
    order: 3,
    title: L('Om qonuni', 'Закон Ома', 'Ohm’s law'),
    summary: L(
      'Manba kuchlanishini o‘zgartirib, rezistordagi tok kuchini ampermetr bilan o‘lchang.',
      'Меняйте напряжение источника и измеряйте силу тока через резистор амперметром.',
      'Change the supply voltage and measure the current through a resistor with an ammeter.',
    ),
    task: L(
      'Kamida 3 xil kuchlanishda tok kuchini o‘lchang va rezistor qarshiligini hisoblang.',
      'Измерьте силу тока хотя бы при 3 напряжениях и вычислите сопротивление резистора.',
      'Measure the current at 3 or more voltages and work out the resistance.',
    ),
    goals: [
      L('Ampermetr va voltmetr ko‘rsatkichini o‘qishni o‘rganish', 'Научиться снимать показания амперметра и вольтметра', 'Learn to read an ammeter and a voltmeter'),
      L('Tok kuchining kuchlanishga bog‘liqligini aniqlash', 'Установить зависимость силы тока от напряжения', 'Find how current depends on voltage'),
    ],
    theory: [
      L(
        '**Ampermetr** zanjirga ketma-ket, **voltmetr** esa o‘lchanayotgan qismga parallel ulanadi.',
        '**Амперметр** включают в цепь последовательно, а **вольтметр** — параллельно участку.',
        'An **ammeter** is connected in series, a **voltmeter** in parallel with the part being measured.',
      ),
      L(
        '**Om qonuni:** zanjir qismidagi tok kuchi kuchlanishga to‘g‘ri, qarshilikka teskari proporsional.',
        '**Закон Ома:** сила тока на участке цепи прямо пропорциональна напряжению и обратно пропорциональна сопротивлению.',
        '**Ohm’s law:** the current in a part of a circuit is proportional to the voltage and inversely proportional to the resistance.',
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
      'Kuchlanish necha marta oshsa, tok kuchi ham shuncha marta oshadi. U/I nisbati o‘zgarmaydi — bu rezistor qarshiligi: R = 4 Om.',
      'Во сколько раз растёт напряжение, во столько же растёт сила тока. Отношение U/I постоянно — это сопротивление: R = 4 Ом.',
      'The current grows in step with the voltage. The ratio U/I stays constant — it is the resistance: R = 4 Ω.',
    ),
    minRows: 3,
  },
  {
    id: 'archimedes',
    sim: 'archimedes',
    order: 4,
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
    order: 5,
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

/** Progress ids are prefixed so they never collide with chemistry lesson ids. */
export const physicsProgressId = (labId: string) => `physics-${labId}`
