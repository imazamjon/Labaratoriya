/**
 * Grade 8 physics labs: the textbook works on current sources and the electromagnet, and extra experiments in
 * optics (refraction, lens), electric circuits (series, parallel), heat of the current and thermal phenomena.
 * Stage art for these sims lives in physics/sims.tsx; apparatus lists in index.ts (LAB_PARTS).
 */
import type { PhysicsLab } from './index'
import { C_WATER, F as fx, L, U, g, hwChoice, hwNum, hwOpen } from './shared'

/** Refractive index of the glass block (lab "refraction"). */
export const GLASS_N = 1.5
/** Focal length of the converging lens (lab "lens"), cm. */
export const LENS_F = 10
/** Circuit labs: supply voltage and the fixed resistor R₁ (series and parallel labs), V and Ω. */
export const CIRCUIT_U = 6
export const CIRCUIT_R1 = 4
/** Joule–Lenz lab: heating coil resistance (Ω), time (s), mass of water (kg), start temperature (°C). */
export const JOULE_R = 4
export const JOULE_T = 300
export const JOULE_M = 0.1
export const JOULE_T0 = 20
/** Power lab ("power"): supply voltage and bulb resistance, V and Ω (the lamp circuit of the lamp labs). */
const POWER_U = CIRCUIT_U
const POWER_R = 4
/** Melting lab ("melting-ice"): heat of fusion of ice, J per gram (= kJ/kg), and the burner power, W. */
const MELT_LAMBDA = 330
const MELT_P = 250
/** Vaporization lab ("vaporization"): heat of vaporization of water, J per gram (= kJ/kg). */
const VAPOR_L = 2260
/** Combustion lab ("combustion"): heat of combustion of alcohol, J/kg; mass of the water (kg) and its start temperature (°C). */
export const FUEL_Q = 27e6
export const FUEL_MW = 0.1
export const FUEL_T0 = 20
/** Heat balance lab ("heat-balance"): specific heat of aluminium (J/(kg·°C)); water mass (kg), its start temperature and the start temperature of the body (°C). */
export const BAL_C_AL = 920
export const BAL_MW = 0.1
export const BAL_TW = 20
export const BAL_TJ = 100

/** Current sources (topic 23): identical cells of CELL_E volts feed a lamp of CELL_R ohms, connected in one of five ways. */
export const CELL_E = 1.5
export const CELL_R = 10
export const CELL_MODES = [
  { n: 1, series: true, name: L('1 ta element', '1 элемент', '1 cell') },
  { n: 2, series: true, name: L('2 ta ketma-ket', '2 последовательно', '2 in series') },
  { n: 3, series: true, name: L('3 ta ketma-ket', '3 последовательно', '3 in series') },
  { n: 2, series: false, name: L('2 ta parallel', '2 параллельно', '2 in parallel') },
  { n: 3, series: false, name: L('3 ta parallel', '3 параллельно', '3 in parallel') },
]
/** Bank voltage (V), lamp current (A) and the current through one cell (A) for connection i. */
export function cellBank(i: number) {
  const m = CELL_MODES[Math.round(i)] ?? CELL_MODES[0]
  const U = m.series ? m.n * CELL_E : CELL_E
  const I = U / CELL_R
  return { n: m.n, series: m.series, U, I, I1: m.series ? I : I / m.n }
}

/** Electromagnet (topic 58): the core holds EM_K·I² nails of EM_M grams; battery EM_U volts, coil EM_RC ohms. */
export const EM_K = 4
export const EM_M = 1
export const EM_U = 4.5
export const EM_RC = 2
/** Number of nails the electromagnet holds at the current I (A). */
export const emNails = (I: number) => Math.floor(EM_K * I * I + 1e-9)

const PCS = L('dona', 'шт.', 'pcs')
const MN = L('mN', 'мН', 'mN')

const DEG = Math.PI / 180

export const grade8Labs: PhysicsLab[] = [
  // ───────────── laboratory and practical works of the textbook ─────────────
  {
    id: 'current-sources',
    sim: 'cells',
    group: 'textbook',
    grade: 8,
    topic: 23,
    practice: true,
    order: 1,
    title: L('Tok manbalarini ulash', 'Соединение источников тока', 'Connecting current sources'),
    summary: L(
      'Bir xil galvanik elementlarni ketma-ket va parallel ulab, lampaga beriladigan kuchlanish va tok kuchini o‘lchang. Qaysi ulanish kuchlanishni oshirishini, qaysisi batareya xizmat muddatini uzaytirishini aniqlang.',
      'Соедините одинаковые гальванические элементы последовательно и параллельно и измерьте напряжение на лампе и силу тока. Выясните, какое соединение повышает напряжение, а какое продлевает работу батареи.',
      'Connect identical cells in series and in parallel and measure the voltage across the lamp and the current. Find out which connection raises the voltage and which makes the battery last longer.',
    ),
    task: L(
      'Kamida 3 xil ulanishda voltmetr va ampermetr ko‘rsatishlarini yozing. Bitta elementdan o‘tadigan tok I₁ ni hisoblang va ketma-ket hamda parallel ulanishlarni taqqoslang.',
      'Запишите показания вольтметра и амперметра для трёх и более соединений. Вычислите ток через один элемент I₁ и сравните последовательное и параллельное соединения.',
      'Record the voltmeter and ammeter readings for at least 3 connections. Calculate the current through one cell I₁ and compare the series and parallel connections.',
    ),
    goals: [
      L('Tok manbalarini ketma-ket va parallel ulashni o‘rganish', 'Научиться соединять источники тока последовательно и параллельно', 'Learn to connect current sources in series and in parallel'),
      L('Ulanish usuli kuchlanish va tok kuchiga qanday ta’sir qilishini aniqlash', 'Выяснить, как способ соединения влияет на напряжение и силу тока', 'Find out how the connection affects the voltage and the current'),
    ],
    theory: [
      L(
        'Galvanik element yoki akkumulyator — **tok manbai**: unda kimyoviy energiya elektr energiyasiga aylanadi. Bitta elementning kuchlanishi kichik (masalan, 1,5 V), shuning uchun ko‘pincha bir nechta element birlashtirilib **batareya** hosil qilinadi.',
        'Гальванический элемент или аккумулятор — **источник тока**: в нём химическая энергия превращается в электрическую. Напряжение одного элемента невелико (например, 1,5 В), поэтому несколько элементов часто соединяют в **батарею**.',
        'A dry cell or an accumulator is a **current source**: it turns chemical energy into electrical energy. One cell gives a small voltage (1.5 V, for example), so several cells are often joined into a **battery**.',
      ),
      L(
        '**Ketma-ket ulashda** bir elementning musbat qutbi keyingisining manfiy qutbiga ulanadi. Batareya kuchlanishi elementlar kuchlanishlari yig‘indisiga teng: U = U₁ + U₂ + … = n·U₁, barcha elementlardan bir xil tok o‘tadi. Cho‘ntak fonari, pult va o‘yinchoqlarda elementlar shunday ulanadi.',
        'При **последовательном соединении** положительный полюс одного элемента соединяют с отрицательным полюсом следующего. Напряжение батареи равно сумме напряжений элементов: U = U₁ + U₂ + … = n·U₁, через все элементы идёт один и тот же ток. Так соединяют элементы в фонарике, пульте и игрушках.',
        'In a **series connection** the positive terminal of one cell is joined to the negative terminal of the next. The battery voltage is the sum of the cell voltages: U = U₁ + U₂ + … = n·U₁, and the same current flows through every cell. Cells are connected this way in torches, remote controls and toys.',
      ),
      L(
        '**Parallel ulashda** barcha musbat qutblar bir nuqtaga, manfiy qutblar esa boshqa nuqtaga ulanadi. Batareya kuchlanishi bitta elementnikiga teng: U = U₁, umumiy tok esa elementlar orasida taqsimlanadi: I = I₁ + I₂ + … . Har bir element kamroq yuklanadi, shuning uchun batareya uzoqroq xizmat qiladi.',
        'При **параллельном соединении** все положительные полюсы соединяют в одной точке, а отрицательные — в другой. Напряжение батареи равно напряжению одного элемента: U = U₁, а общий ток делится между элементами: I = I₁ + I₂ + … . Каждый элемент нагружен меньше, поэтому батарея служит дольше.',
        'In a **parallel connection** all positive terminals are joined at one point and all negative terminals at another. The battery voltage equals that of one cell: U = U₁, while the total current is shared between the cells: I = I₁ + I₂ + … . Each cell carries less load, so the battery lasts longer.',
      ),
    ],
    formula: 'U = n·U₁',
    formulas: [
      fx('U = U₁ + U₂ + … = n·U₁', L(
        'Ketma-ket ulash: uchta 1,5 V li element 4,5 V beradi.',
        'Последовательное соединение: три элемента по 1,5 В дают 4,5 В.',
        'Series connection: three 1.5 V cells give 4.5 V.',
      )),
      fx('U = U₁,  I₁ = I / n', L(
        'Parallel ulash: kuchlanish bitta elementnikiday, har bir elementdan umumiy tokning n dan bir qismi o‘tadi. Uchta element parallel ulansa, I = 0,15 A da I₁ = 0,05 A.',
        'Параллельное соединение: напряжение как у одного элемента, через каждый элемент идёт n-я часть общего тока. Для трёх элементов при I = 0,15 А I₁ = 0,05 А.',
        'Parallel connection: the voltage is that of one cell, and each cell carries 1/n of the total current. For three cells with I = 0.15 A, I₁ = 0.05 A.',
      )),
      fx('I = U / R', L(
        'Om qonuni: lampa qarshiligi R = 10 Om; 4,5 V da I = 0,45 A, 1,5 V da I = 0,15 A.',
        'Закон Ома: сопротивление лампы R = 10 Ом; при 4,5 В I = 0,45 А, при 1,5 В I = 0,15 А.',
        'Ohm’s law: the lamp has R = 10 Ω; at 4.5 V I = 0.45 A, at 1.5 V I = 0.15 A.',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'Qaysi ulanishda batareya kuchlanishi elementlar soni necha marta ortsa, shuncha marta ortadi?',
        'При каком соединении напряжение батареи растёт во столько раз, во сколько растёт число элементов?',
        'In which connection does the battery voltage grow as many times as the number of cells?',
      ), [
        L('Ketma-ket ulashda', 'При последовательном', 'In series'),
        L('Parallel ulashda', 'При параллельном', 'In parallel'),
        L('Ikkalasida ham', 'При обоих', 'In both'),
        L('Hech birida', 'Ни при каком', 'In neither'),
      ], 0, L(
        'Ketma-ket ulashda kuchlanishlar qo‘shiladi: U = n·U₁. Parallel ulashda kuchlanish bitta elementnikiga teng qoladi.',
        'При последовательном соединении напряжения складываются: U = n·U₁. При параллельном напряжение остаётся как у одного элемента.',
        'In series the voltages add up: U = n·U₁. In parallel the voltage stays that of one cell.',
      )),
      hwNum('hw2', L(
        'To‘rtta 1,5 V li element ketma-ket ulanib, qarshiligi 12 Om bo‘lgan lampaga ulangan. Zanjirdagi tok kuchini toping (A).',
        'Четыре элемента по 1,5 В соединены последовательно и подключены к лампе сопротивлением 12 Ом. Найдите силу тока в цепи (А).',
        'Four 1.5 V cells in series feed a 12 Ω lamp. Find the current in the circuit (A).',
      ), 0.5, 'A', 0.005, L(
        'U = 4 · 1,5 = 6 V, I = U / R = 6 / 12 = 0,5 A.',
        'U = 4 · 1,5 = 6 В, I = U / R = 6 / 12 = 0,5 А.',
        'U = 4 · 1.5 = 6 V, I = U / R = 6 / 12 = 0.5 A.',
      )),
      hwNum('hw3', L(
        'Uchta bir xil element parallel ulangan, lampadagi tok 0,6 A. Har bir elementdan qancha tok o‘tadi (A)?',
        'Три одинаковых элемента соединены параллельно, ток в лампе 0,6 А. Какой ток идёт через каждый элемент (А)?',
        'Three identical cells are connected in parallel, and the lamp current is 0.6 A. What current flows through each cell (A)?',
      ), 0.2, 'A', 0.005, L(
        'Umumiy tok elementlar orasida teng taqsimlanadi: I₁ = I / n = 0,6 / 3 = 0,2 A.',
        'Общий ток делится между элементами поровну: I₁ = I / n = 0,6 / 3 = 0,2 А.',
        'The total current is shared equally: I₁ = I / n = 0.6 / 3 = 0.2 A.',
      )),
      hwNum('hw4', L(
        '9 V kuchlanish olish uchun 1,5 V li nechta elementni ketma-ket ulash kerak?',
        'Сколько элементов по 1,5 В нужно соединить последовательно, чтобы получить 9 В?',
        'How many 1.5 V cells must be connected in series to get 9 V?',
      ), 6, '', 0.01, L(
        'n = U / U₁ = 9 / 1,5 = 6 ta element.',
        'n = U / U₁ = 9 / 1,5 = 6 элементов.',
        'n = U / U₁ = 9 / 1.5 = 6 cells.',
      )),
      hwOpen('hw5', L(
        'Nima uchun elementlarni parallel ulash foydali bo‘lishi mumkin, garchi kuchlanish ortmasa ham?',
        'Почему параллельное соединение элементов бывает полезно, хотя напряжение не растёт?',
        'Why can a parallel connection of cells be useful, even though the voltage does not grow?',
      ), L(
        'Parallel ulashda umumiy tok elementlar orasida taqsimlanadi: har bir elementdan I / n tok o‘tadi. Element kamroq yuklanadi va sekinroq zaryadsizlanadi, shuning uchun batareya n marta uzoqroq ishlaydi. Bundan tashqari, bunday batareya kattaroq tok bera oladi.',
        'При параллельном соединении общий ток делится между элементами: через каждый идёт ток I / n. Элемент нагружен меньше и медленнее разряжается, поэтому батарея работает в n раз дольше. Кроме того, такая батарея может дать больший ток.',
        'In parallel the total current is shared: each cell carries I / n. Each cell is loaded less and runs down more slowly, so the battery works n times longer. Such a battery can also deliver a larger current.',
      )),
    ],
    durationMin: 15,
    level: 'basic',
    param: {
      label: L('Ulanish usuli', 'Способ соединения', 'Connection'), symbol: '', unit: L('', '', ''), min: 0, max: CELL_MODES.length - 1, step: 1, initial: 0, digits: 0,
      labels: CELL_MODES.map(m => m.name),
    },
    columns: [
      { key: 'idx', symbol: '', unit: L('Ulanish', 'Соединение', 'Connection'), digits: 0 },
      { key: 'U', symbol: 'U', unit: U.V, digits: 1 },
      { key: 'I', symbol: 'I', unit: U.A, digits: 2 },
      { key: 'I1', symbol: 'I₁', unit: U.A, digits: 3 },
    ],
    measure: i => {
      const k = Math.round(i)
      const { U: u, I, I1 } = cellBank(k)
      return { idx: k, U: u, I, I1 }
    },
    conclusion: L(
      'Ketma-ket ulashda kuchlanish elementlar soniga proporsional ortadi: 1,5 V → 3,0 V → 4,5 V; lampadagi tok ham 0,15 A dan 0,45 A gacha ortadi va lampa yorqinroq yonadi. Parallel ulashda kuchlanish 1,5 V ligicha qoladi va lampadan bitta elementdagidek 0,15 A tok o‘tadi, lekin har bir elementdan faqat I / n (0,075 A yoki 0,05 A) tok o‘tadi — batareya uzoqroq xizmat qiladi.',
      'При последовательном соединении напряжение растёт пропорционально числу элементов: 1,5 В → 3,0 В → 4,5 В; ток в лампе тоже растёт от 0,15 А до 0,45 А, и лампа горит ярче. При параллельном соединении напряжение остаётся 1,5 В и через лампу идёт тот же ток 0,15 А, что и от одного элемента, но через каждый элемент идёт лишь I / n (0,075 А или 0,05 А) — батарея служит дольше.',
      'In series the voltage grows in proportion to the number of cells: 1.5 V → 3.0 V → 4.5 V; the lamp current also rises from 0.15 A to 0.45 A and the lamp glows brighter. In parallel the voltage stays 1.5 V and the lamp carries the same 0.15 A as with one cell, but each cell carries only I / n (0.075 A or 0.05 A) — the battery lasts longer.',
    ),
    minRows: 3,
  },
  {
    id: 'electromagnet',
    sim: 'electromagnet',
    group: 'textbook',
    grade: 8,
    topic: 58,
    order: 2,
    title: L('Eng oddiy elektromagnitni yig‘ish va sinash', 'Сборка простейшего электромагнита и его испытание', 'Assembling and testing a simple electromagnet'),
    summary: L(
      'Temir o‘zakka o‘ralgan g‘altakdan elektromagnit yasang va uni reostat orqali tok manbaiga ulang. Tok kuchini o‘zgartirib, elektromagnit nechta temir mixchani ko‘tara olishini sanang.',
      'Соберите электромагнит из катушки на железном сердечнике и подключите его к источнику тока через реостат. Меняя силу тока, считайте, сколько железных гвоздиков он удерживает.',
      'Make an electromagnet from a coil on an iron core and connect it to a battery through a rheostat. Change the current and count how many iron nails it can hold.',
    ),
    task: L(
      'Reostat yordamida tok kuchini 0,5 A dan 2 A gacha o‘zgartiring va har safar elektromagnit ushlab turgan mixchalar sonini N ni sanang. Mixchalar og‘irligi P = N·m·g (m = 1 g) va N / I² nisbatni hisoblang.',
      'Меняйте силу тока реостатом от 0,5 А до 2 А и каждый раз считайте число удерживаемых гвоздиков N. Вычислите вес гвоздиков P = N·m·g (m = 1 г) и отношение N / I².',
      'Use the rheostat to set the current from 0.5 A to 2 A and count the nails N the electromagnet holds each time. Calculate their weight P = N·m·g (m = 1 g) and the ratio N / I².',
    ),
    goals: [
      L('Oddiy elektromagnitni yig‘ishni o‘rganish', 'Научиться собирать простейший электромагнит', 'Learn to assemble a simple electromagnet'),
      L('Elektromagnitning ko‘tarish kuchi tok kuchiga qanday bog‘liqligini aniqlash', 'Выяснить, как подъёмная сила электромагнита зависит от силы тока', 'Find out how the lifting force of an electromagnet depends on the current'),
    ],
    theory: [
      L(
        'Tokli o‘tkazgich atrofida **magnit maydoni** hosil bo‘ladi. Simni g‘altak qilib o‘rasak, o‘ramlarning maydonlari qo‘shilib, g‘altak polosali magnitga o‘xshab qoladi: uning bir uchi shimoliy (N), ikkinchisi janubiy (S) qutb bo‘ladi.',
        'Вокруг проводника с током возникает **магнитное поле**. Если свернуть провод в катушку, поля витков складываются, и катушка становится похожей на полосовой магнит: один её конец — северный полюс (N), другой — южный (S).',
        'A current-carrying wire is surrounded by a **magnetic field**. When the wire is wound into a coil, the fields of the turns add up and the coil behaves like a bar magnet: one end is a north pole (N), the other a south pole (S).',
      ),
      L(
        'G‘altak ichiga temir o‘zak kiritilsa, temir magnitlanadi va magnit ta’sir ko‘p marta kuchayadi. Ichida temir o‘zagi bo‘lgan g‘altak **elektromagnit** deyiladi. Tok uzilishi bilan yumshoq temir o‘zak magnitsizlanadi — elektromagnitni bir zumda «yoqish» va «o‘chirish» mumkin.',
        'Если внутрь катушки вставить железный сердечник, железо намагничивается и магнитное действие усиливается во много раз. Катушка с железным сердечником внутри называется **электромагнитом**. Когда ток выключают, сердечник из мягкого железа размагничивается — электромагнит можно мгновенно «включать» и «выключать».',
        'If an iron core is put inside the coil, the iron becomes magnetised and the magnetic action grows many times. A coil with an iron core is an **electromagnet**. When the current is switched off, the soft-iron core loses its magnetism — an electromagnet can be switched on and off at once.',
      ),
      L(
        'Elektromagnitning ta’siri **tok kuchi**, **o‘ramlar soni** va o‘zak materialiga bog‘liq. Tok kuchi ortishi bilan ko‘tarish kuchi tez ortadi: u taxminan tok kuchining kvadratiga proporsional — tok 2 marta ortsa, ko‘tariladigan mixchalar soni 4 marta ortadi. Elektromagnitlar elektr qo‘ng‘iroq, rele va ko‘tarish kranlarida ishlatiladi.',
        'Действие электромагнита зависит от **силы тока**, **числа витков** и материала сердечника. С ростом силы тока подъёмная сила быстро растёт: она примерно пропорциональна квадрату силы тока — при увеличении тока в 2 раза число удерживаемых гвоздиков растёт в 4 раза. Электромагниты применяют в электрических звонках, реле и подъёмных кранах.',
        'The action of an electromagnet depends on the **current**, the **number of turns** and the core material. The lifting force grows quickly with the current: it is roughly proportional to the square of the current — doubling the current makes the magnet hold 4 times as many nails. Electromagnets are used in electric bells, relays and lifting cranes.',
      ),
    ],
    formula: 'P = N·m·g',
    formulas: [
      fx('P = N·m·g', L(
        'Elektromagnit ushlab turgan mixchalar og‘irligi: N = 9 ta, m = 1 g bo‘lsa, P = 9 · 0,001 · 9,8 ≈ 0,088 N = 88 mN.',
        'Вес удерживаемых гвоздиков: при N = 9, m = 1 г P = 9 · 0,001 · 9,8 ≈ 0,088 Н = 88 мН.',
        'The weight of the nails held: for N = 9 and m = 1 g, P = 9 · 0.001 · 9.8 ≈ 0.088 N = 88 mN.',
      )),
      fx('N / I² ≈ const', L(
        'Ko‘tariladigan mixchalar soni tok kuchining kvadratiga proporsional: I = 1 A da N = 4, I = 2 A da N = 16.',
        'Число удерживаемых гвоздиков пропорционально квадрату силы тока: при I = 1 А N = 4, при I = 2 А N = 16.',
        'The number of nails held is proportional to the square of the current: N = 4 at I = 1 A and N = 16 at I = 2 A.',
      )),
      fx('I = U / (R_g + R_r)', L(
        'Tok kuchi reostat bilan rostlanadi: U = 4,5 V, g‘altak qarshiligi R_g = 2 Om. I = 1,5 A bo‘lishi uchun reostat qarshiligi R_r = 4,5 / 1,5 − 2 = 1 Om.',
        'Сила тока регулируется реостатом: U = 4,5 В, сопротивление катушки R_g = 2 Ом. Чтобы I = 1,5 А, сопротивление реостата R_r = 4,5 / 1,5 − 2 = 1 Ом.',
        'The current is set with the rheostat: U = 4.5 V, the coil has R_g = 2 Ω. For I = 1.5 A the rheostat needs R_r = 4.5 / 1.5 − 2 = 1 Ω.',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'G‘altak ichidagi temir o‘zak nima uchun kerak?',
        'Для чего нужен железный сердечник внутри катушки?',
        'What is the iron core inside the coil for?',
      ), [
        L('Magnit ta’sirni kuchaytiradi', 'Усиливает магнитное действие', 'It makes the magnetic action stronger'),
        L('Tok kuchini oshiradi', 'Увеличивает силу тока', 'It increases the current'),
        L('G‘altakni sovitadi', 'Охлаждает катушку', 'It cools the coil'),
        L('Simni izolyatsiya qiladi', 'Изолирует провод', 'It insulates the wire'),
      ], 0, L(
        'G‘altak maydonida temir o‘zak magnitlanadi va o‘zi ham magnit maydon hosil qiladi, shuning uchun elektromagnitning ta’siri ko‘p marta kuchayadi.',
        'В поле катушки железный сердечник намагничивается и сам создаёт магнитное поле, поэтому действие электромагнита усиливается во много раз.',
        'In the field of the coil the iron core becomes magnetised and adds its own field, so the electromagnet becomes many times stronger.',
      )),
      hwNum('hw2', L(
        'Elektromagnit 12 ta mixchani ushlab turibdi, har birining massasi 2 g. Mixchalar og‘irligi necha mN?',
        'Электромагнит удерживает 12 гвоздиков массой по 2 г. Каков их вес (мН)?',
        'An electromagnet holds 12 nails of 2 g each. What is their weight (mN)?',
      ), 235.2, 'mN', 0.5, L(
        'P = N·m·g = 12 · 0,002 · 9,8 = 0,2352 N ≈ 235 mN.',
        'P = N·m·g = 12 · 0,002 · 9,8 = 0,2352 Н ≈ 235 мН.',
        'P = N·m·g = 12 · 0.002 · 9.8 = 0.2352 N ≈ 235 mN.',
      )),
      hwNum('hw3', L(
        '1 A tokda elektromagnit 5 ta mixchani ko‘taradi. Ko‘tarish kuchi tok kuchining kvadratiga proporsional bo‘lsa, 2 A tokda u nechta mixchani ko‘taradi?',
        'При токе 1 А электромагнит поднимает 5 гвоздиков. Сколько гвоздиков он поднимет при 2 А, если подъёмная сила пропорциональна квадрату силы тока?',
        'At 1 A an electromagnet lifts 5 nails. How many will it lift at 2 A if the lifting force is proportional to the square of the current?',
      ), 20, '', 0.01, L(
        'Tok 2 marta ortdi, kuch 2² = 4 marta ortadi: N = 5 · 4 = 20 ta mixcha.',
        'Ток вырос в 2 раза, сила — в 2² = 4 раза: N = 5 · 4 = 20 гвоздиков.',
        'The current doubled, so the force grows 2² = 4 times: N = 5 · 4 = 20 nails.',
      )),
      hwNum('hw4', L(
        'Batareya kuchlanishi 6 V, g‘altak qarshiligi 2 Om. Zanjirda 1,5 A tok bo‘lishi uchun reostat qarshiligi necha Om bo‘lishi kerak?',
        'Напряжение батареи 6 В, сопротивление катушки 2 Ом. Каким должно быть сопротивление реостата (Ом), чтобы в цепи шёл ток 1,5 А?',
        'The battery gives 6 V and the coil has 2 Ω. What rheostat resistance (Ω) gives a current of 1.5 A?',
      ), 2, 'Ω', 0.05, L(
        'Zanjirning umumiy qarshiligi R = U / I = 6 / 1,5 = 4 Om, reostatniki R_r = 4 − 2 = 2 Om.',
        'Общее сопротивление цепи R = U / I = 6 / 1,5 = 4 Ом, сопротивление реостата R_r = 4 − 2 = 2 Ом.',
        'The whole circuit needs R = U / I = 6 / 1.5 = 4 Ω, so the rheostat needs R_r = 4 − 2 = 2 Ω.',
      )),
      hwOpen('hw5', L(
        'Nima uchun temir-tersak ortadigan kranlarda doimiy magnit emas, elektromagnit ishlatiladi?',
        'Почему в кранах для погрузки металлолома используют не постоянный магнит, а электромагнит?',
        'Why do scrap-metal cranes use an electromagnet rather than a permanent magnet?',
      ), L(
        'Elektromagnitni tok bilan yoqib-o‘chirish mumkin: tok ulansa, u temir yukni ko‘taradi, tok uzilsa, yukni kerakli joyga tashlaydi. Doimiy magnitdan yukni ajratib olish qiyin. Bundan tashqari, tok kuchini o‘zgartirib, elektromagnitning kuchini rostlash mumkin.',
        'Электромагнит можно включать и выключать током: при включённом токе он поднимает железный груз, а при выключенном — опускает его в нужном месте. Снять груз с постоянного магнита трудно. Кроме того, силу электромагнита можно регулировать силой тока.',
        'An electromagnet can be switched on and off: with the current on it lifts the iron load, and with the current off it drops the load where needed. It is hard to pull a load off a permanent magnet. The strength of an electromagnet can also be adjusted with the current.',
      )),
    ],
    durationMin: 15,
    level: 'basic',
    param: { label: L('Tok kuchi', 'Сила тока', 'Current'), symbol: 'I', unit: U.A, min: 0.5, max: 2, step: 0.5, initial: 1, digits: 1 },
    columns: [
      { key: 'I', symbol: 'I', unit: U.A, digits: 1 },
      { key: 'N', symbol: 'N', unit: PCS, digits: 0 },
      { key: 'P', symbol: 'P', unit: MN, digits: 1 },
      { key: 'k', symbol: 'N / I²', unit: L('dona/A²', 'шт./А²', 'pcs/A²'), digits: 1 },
    ],
    measure: I => {
      const N = emNails(I)
      return { I, N, P: N * (EM_M / 1000) * g * 1000, k: N / (I * I) }
    },
    conclusion: L(
      'Tok kuchi ortishi bilan elektromagnit ko‘proq mixcha ko‘taradi: 0,5 A da 1 ta, 1 A da 4 ta, 1,5 A da 9 ta, 2 A da 16 ta. N / I² nisbat o‘zgarmaydi (4 dona/A²): ko‘tarish kuchi tok kuchining kvadratiga proporsional — tok 2 marta ortsa, kuch 4 marta ortadi. Tok uzilsa, mixchalar tushib ketadi: yumshoq temir o‘zak magnitsizlanadi.',
      'С ростом силы тока электромагнит удерживает больше гвоздиков: при 0,5 А — 1, при 1 А — 4, при 1,5 А — 9, при 2 А — 16. Отношение N / I² не меняется (4 шт./А²): подъёмная сила пропорциональна квадрату силы тока — при увеличении тока в 2 раза сила растёт в 4 раза. При размыкании цепи гвоздики падают: сердечник из мягкого железа размагничивается.',
      'The larger the current, the more nails the electromagnet holds: 1 at 0.5 A, 4 at 1 A, 9 at 1.5 A and 16 at 2 A. The ratio N / I² stays the same (4 pcs/A²): the lifting force is proportional to the square of the current — doubling the current makes the force 4 times larger. When the circuit is broken the nails drop: the soft-iron core loses its magnetism.',
    ),
    minRows: 3,
  },
  // ───────────── extra labs ─────────────
  {
    id: 'refraction',
    sim: 'refraction',
    group: 'extra',
    grade: 8,
    order: 1,
    title: L('Shishada yorug‘likning sinishini o‘rganish', 'Изучение преломления света в стекле', 'Studying the refraction of light in glass'),
    summary: L(
      'Shisha brusok ustida yorug‘lik nurini turli burchak ostida yo‘naltiring va transportir bilan sinish burchagini o‘lchang.',
      'Направьте луч света на стеклянный брусок под разными углами и измерьте по транспортиру угол преломления.',
      'Shine a light ray at a glass block at different angles and measure the refraction angle with a protractor.',
    ),
    task: L(
      'Kamida 3 xil tushish burchagida sinish burchagini o‘lchang va sin α / sin β nisbatini hisoblang.',
      'Измерьте угол преломления хотя бы при 3 углах падения и вычислите отношение sin α / sin β.',
      'Measure the refraction angle for at least 3 angles of incidence and work out sin α / sin β.',
    ),
    goals: [
      L('Yorug‘likning havodan shishaga o‘tishda sinishini kuzatish', 'Наблюдать преломление света при переходе из воздуха в стекло', 'Observe refraction when light passes from air into glass'),
      L('Sinish qonunini tajribada tekshirish', 'Проверить закон преломления на опыте', 'Check the law of refraction by experiment'),
    ],
    theory: [
      L(
        'Yorug‘lik bir muhitdan boshqasiga o‘tganda chegarada **sinadi**: tarqalish yo‘nalishi o‘zgaradi. Havodan zichroq shishaga o‘tganda nur **normalga yaqinlashadi**: sinish burchagi β tushish burchagi α dan kichik bo‘ladi.',
        'При переходе света из одной среды в другую на границе он **преломляется** — меняет направление. При переходе из воздуха в более плотное стекло луч **приближается к нормали**: угол преломления β меньше угла падения α.',
        'When light passes from one medium into another, it is **refracted** at the boundary and changes direction. Going from air into denser glass, the ray **bends towards the normal**: the refraction angle β is smaller than the angle of incidence α.',
      ),
      L(
        '**Snellius qonuni:** sin α / sin β = n, bu yerda n — shishaning sinish ko‘rsatkichi. Shisha uchun n ≈ 1,5. Tushish burchagi ortsa, sinish burchagi ham ortadi, lekin har doim kichikroq bo‘ladi.',
        '**Закон Снеллиуса:** sin α / sin β = n, где n — показатель преломления стекла. Для стекла n ≈ 1,5. С ростом угла падения растёт и угол преломления, но он всегда меньше.',
        '**Snell’s law:** sin α / sin β = n, where n is the refractive index of the glass. For glass n ≈ 1.5. As the angle of incidence grows, the refraction angle grows too, but it is always smaller.',
      ),
    ],
    formula: 'sin α / sin β = n',
    durationMin: 15,
    level: 'intermediate',
    param: { label: L('Tushish burchagi', 'Угол падения', 'Angle of incidence'), symbol: 'α', unit: U.deg, min: 10, max: 70, step: 10, initial: 30, digits: 0 },
    columns: [
      { key: 'a', symbol: 'α', unit: U.deg, digits: 0 },
      { key: 'b', symbol: 'β', unit: U.deg, digits: 1 },
      { key: 'n', symbol: 'n', unit: U.none, digits: 2 },
    ],
    measure: a => {
      const b = Math.asin(Math.sin(a * DEG) / GLASS_N) / DEG
      return { a, b, n: Math.sin(a * DEG) / Math.sin(b * DEG) }
    },
    conclusion: L(
      'Har bir tajribada sin α / sin β nisbati ≈ 1,5 chiqdi — bu shishaning sinish ko‘rsatkichi n. Nur normalga yaqinlashib sindi: β < α.',
      'Во всех опытах отношение sin α / sin β оказалось ≈ 1,5 — это показатель преломления стекла n. Луч преломился к нормали: β < α.',
      'In every trial sin α / sin β came out ≈ 1.5 — the refractive index n of the glass. The ray bent towards the normal: β < α.',
    ),
    minRows: 3,
    formulas: [
      fx('sin α / sin β = n', L(
        'α — tushish burchagi, β — sinish burchagi (ikkalasi ham normal bilan o‘lchanadi), n — sinish ko‘rsatkichi. Shisha uchun n = 1,5: α = 45° bo‘lsa, β ≈ 28,1°.',
        'α — угол падения, β — угол преломления (оба отсчитываются от перпендикуляра), n — показатель преломления. Для стекла n = 1,5: при α = 45° β ≈ 28,1°.',
        'α — angle of incidence, β — angle of refraction (both measured from the normal), n — refractive index. For glass n = 1.5: with α = 45°, β ≈ 28.1°.',
      )),
      fx('n = c / v', L(
        'c — yorug‘likning vakuumdagi tezligi (3 · 10⁸ m/s), v — uning muhitdagi tezligi. Shishada v = 3 · 10⁸ / 1,5 = 2 · 10⁸ m/s.',
        'c — скорость света в вакууме (3 · 10⁸ м/с), v — её скорость в среде. В стекле v = 3 · 10⁸ / 1,5 = 2 · 10⁸ м/с.',
        'c — speed of light in vacuum (3 · 10⁸ m/s), v — its speed in the medium. In glass v = 3 · 10⁸ / 1.5 = 2 · 10⁸ m/s.',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'Yorug‘lik havodan shishaga o‘tganda nur qaysi tomonga og‘adi?',
        'В какую сторону отклоняется луч при переходе из воздуха в стекло?',
        'Which way does a light ray bend when it passes from air into glass?',
      ), [
        L('Normaldan uzoqlashadi', 'Отклоняется от нормали', 'Away from the normal'),
        L('Normalga yaqinlashadi', 'Приближается к нормали', 'Towards the normal'),
        L('Sinmasdan to‘g‘ri davom etadi', 'Идёт прямо, не преломляясь', 'Continues straight without bending'),
        L('Chegaraga parallel ketadi', 'Идёт параллельно границе', 'Runs parallel to the boundary'),
      ], 1,
        L(
          'Shisha havodan zichroq muhit: sinish burchagi β < α, nur normalga yaqinlashadi.',
          'Стекло — более плотная среда, угол преломления β < α: луч приближается к нормали.',
          'Glass is a denser medium, so the refraction angle β < α and the ray moves towards the normal.',
        )),
      hwNum('hw2', L(
        'Yorug‘lik shishaga α = 45° burchak ostida tushdi (n = 1,5). Sinish burchagi β necha grad?',
        'Свет падает на стекло под углом α = 45° (n = 1,5). Чему равен угол преломления β (°)?',
        'Light hits the glass at α = 45° (n = 1.5). What is the refraction angle β (°)?',
      ), 28.13, '°', 0.05, L(
        'sin β = sin 45° / 1,5 = 0,7071 / 1,5 = 0,4714 → β ≈ 28,13°.',
        'sin β = sin 45° / 1,5 = 0,7071 / 1,5 = 0,4714 → β ≈ 28,13°.',
        'sin β = sin 45° / 1.5 = 0.7071 / 1.5 = 0.4714 → β ≈ 28.13°.',
      )),
      hwNum('hw3', L(
        'Sinish burchagi β = 20°, shisha n = 1,5. Tushish burchagi α necha grad?',
        'Угол преломления β = 20°, стекло n = 1,5. Чему равен угол падения α (°)?',
        'The refraction angle is β = 20° and the glass has n = 1.5. What is the angle of incidence α (°)?',
      ), 30.87, '°', 0.05, L(
        'sin α = n · sin β = 1,5 · 0,3420 = 0,5130 → α ≈ 30,87°.',
        'sin α = n · sin β = 1,5 · 0,3420 = 0,5130 → α ≈ 30,87°.',
        'sin α = n · sin β = 1.5 · 0.3420 = 0.5130 → α ≈ 30.87°.',
      )),
      hwNum('hw4', L(
        'Shisha ichida yorug‘lik tezligi necha 10⁸ m/s? (vakuumda c = 3 · 10⁸ m/s, n = 1,5)',
        'Какова скорость света в стекле (·10⁸ м/с)? (в вакууме c = 3 · 10⁸ м/с, n = 1,5)',
        'What is the speed of light in glass (·10⁸ m/s)? (c = 3 · 10⁸ m/s in vacuum, n = 1.5)',
      ), 2, '·10⁸ m/s', 0.01, L(
        'v = c / n = 3 · 10⁸ / 1,5 = 2 · 10⁸ m/s.',
        'v = c / n = 3 · 10⁸ / 1,5 = 2 · 10⁸ м/с.',
        'v = c / n = 3 · 10⁸ / 1.5 = 2 · 10⁸ m/s.',
      )),
      hwOpen('hw5', L(
        'Nega yorug‘lik normal bo‘ylab tushsa, sinmaydi?',
        'Почему свет, падающий по нормали, не преломляется?',
        'Why does light that falls along the normal not bend?',
      ), L(
        'Nur normal bo‘ylab tushsa, α = 0°, sin α = 0 va β ham 0° bo‘ladi: nur yo‘nalishini o‘zgartirmaydi. Sinish faqat nur chegaraga qiya tushganda ro‘y beradi.',
        'Если луч падает по нормали, α = 0°, sin α = 0 и β = 0°: направление луча не меняется. Преломление происходит только при наклонном падении.',
        'If the ray falls along the normal, α = 0°, sin α = 0 and β = 0°: the direction does not change. Refraction happens only when the ray hits the boundary obliquely.',
      )),
    ],
  },
  {
    id: 'lens',
    sim: 'lens',
    group: 'extra',
    grade: 8,
    order: 2,
    title: L('Yig‘uvchi linzaning fokus masofasini aniqlash', 'Определение фокусного расстояния собирающей линзы', 'Finding the focal length of a converging lens'),
    summary: L(
      'Yoritilgan predmetni linza oldiga qo‘ying va ekranni tasvir aniq bo‘lguncha suring. Predmet masofasini o‘zgartirib, fokus masofasini hisoblang.',
      'Поставьте светящийся предмет перед линзой и двигайте экран до резкого изображения. Меняя расстояние до предмета, вычислите фокусное расстояние.',
      'Place a lit object in front of the lens and move the screen until the image is sharp. Change the object distance and work out the focal length.',
    ),
    task: L(
      'Kamida 3 xil predmet masofasida ekranda aniq tasvir toping va F = d · f / (d + f) ni hisoblang.',
      'Найдите резкое изображение на экране хотя бы при 3 расстояниях до предмета и вычислите F = d · f / (d + f).',
      'Find a sharp image on the screen for at least 3 object distances and work out F = d · f / (d + f).',
    ),
    goals: [
      L('Linza orqali tasvir hosil bo‘lishini kuzatish', 'Наблюдать получение изображения с помощью линзы', 'Observe how a lens forms an image'),
      L('Linzaning fokus masofasini tajribada aniqlash', 'Определить фокусное расстояние линзы на опыте', 'Find the lens’s focal length by experiment'),
    ],
    theory: [
      L(
        '**Yig‘uvchi linza** o‘rtasida qalinroq. Unga parallel nurlar bitta nuqtaga — **fokusga** yig‘iladi. **Fokus masofasi F** — linza optik markazidan fokusgacha bo‘lgan masofa.',
        '**Собирающая линза** в середине толще. Параллельные лучи собираются в одной точке — **фокусе**. **Фокусное расстояние F** — расстояние от оптического центра линзы до фокуса.',
        '**A converging lens** is thicker in the middle. Parallel rays gather at one point — the **focus**. The **focal length F** is the distance from the lens’s optical centre to the focus.',
      ),
      L(
        'Predmet linzadan **d** masofada tursa, ekranda **f** masofada aniq tasvir hosil bo‘ladi. Agar d > F bo‘lsa, tasvir haqiqiy va teskari bo‘ladi. Chiziqli kattalashtirish **Γ = f / d**.',
        'Если предмет находится на расстоянии **d**, то чёткое изображение получается на расстоянии **f**. При d > F изображение действительное и перевёрнутое. Линейное увеличение **Γ = f / d**.',
        'If the object is at distance **d**, a sharp image forms at distance **f**. For d > F the image is real and inverted. The linear magnification is **Γ = f / d**.',
      ),
    ],
    formula: '1/F = 1/d + 1/f',
    durationMin: 15,
    level: 'intermediate',
    param: { label: L('Predmetgacha masofa', 'Расстояние до предмета', 'Distance to the object'), symbol: 'd', unit: U.cm, min: 15, max: 40, step: 5, initial: 25, digits: 0 },
    columns: [
      { key: 'd', symbol: 'd', unit: U.cm, digits: 0 },
      { key: 'f', symbol: 'f', unit: U.cm, digits: 1 },
      { key: 'G', symbol: 'Γ', unit: U.none, digits: 2 },
      { key: 'F', symbol: 'F', unit: U.cm, digits: 1 },
    ],
    measure: d => {
      const f = (LENS_F * d) / (d - LENS_F)
      return { d, f, G: f / d, F: (d * f) / (d + f) }
    },
    conclusion: L(
      'Predmet linzaga yaqinlashgani sari tasvir linzadan uzoqlashib, kattalashadi (Γ ortadi). Har bir tajribada F = d · f / (d + f) ≈ 10 sm — bu linzaning fokus masofasi.',
      'По мере приближения предмета к линзе изображение удаляется от неё и увеличивается (Γ растёт). Во всех опытах F = d · f / (d + f) ≈ 10 см — фокусное расстояние линзы.',
      'As the object moves closer to the lens, the image moves away and grows (Γ increases). In every trial F = d · f / (d + f) ≈ 10 cm — the focal length of the lens.',
    ),
    minRows: 3,
    formulas: [
      fx('1/F = 1/d + 1/f', L(
        'F — fokus masofa, d — predmetgacha masofa, f — tasvirgacha masofa (hammasi sm). d = 25 sm, f ≈ 16,7 sm bo‘lsa, F = 10 sm.',
        'F — фокусное расстояние, d — расстояние до предмета, f — расстояние до изображения (всё в см). При d = 25 см и f ≈ 16,7 см F = 10 см.',
        'F — focal length, d — distance to the object, f — distance to the image (all in cm). With d = 25 cm and f ≈ 16.7 cm, F = 10 cm.',
      )),
      fx('Γ = f / d', L(
        'Γ — chiziqli kattalashtirish: tasvir balandligi predmet balandligidan necha marta farq qilishini ko‘rsatadi. d = 25 sm, f ≈ 16,7 sm bo‘lsa, Γ ≈ 0,67 (tasvir kichraygan, teskari).',
        'Γ — линейное увеличение: во сколько раз высота изображения отличается от высоты предмета. При d = 25 см и f ≈ 16,7 см Γ ≈ 0,67 (изображение уменьшено и перевёрнуто).',
        'Γ — linear magnification: how many times the image height differs from the object height. With d = 25 cm and f ≈ 16.7 cm, Γ ≈ 0.67 (the image is smaller and inverted).',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'Yig‘uvchi linza predmetni F dan uzoqroqqa (d > F) qo‘yganda qanday tasvir beradi?',
        'Какое изображение даёт собирающая линза, если предмет стоит дальше фокуса (d > F)?',
        'What image does a converging lens give when the object is beyond the focus (d > F)?',
      ), [
        L('Kattalashgan, to‘g‘ri va xayoliy', 'Увеличенное, прямое и мнимое', 'Enlarged, upright and virtual'),
        L('Haqiqiy va teskari (ekranda olish mumkin)', 'Действительное и перевёрнутое (его можно получить на экране)', 'Real and inverted (it can be caught on a screen)'),
        L('Hech qanday tasvir hosil bo‘lmaydi', 'Изображение не образуется', 'No image forms'),
        L('Predmet bilan bir xil o‘lchamli, o‘zgarmagan', 'Такого же размера, без изменений', 'The same size as the object, unchanged'),
      ], 1,
        L(
          'Predmet F dan uzoqda bo‘lsa, linza ekranda haqiqiy va teskari tasvir beradi. Xayoliy tasvir predmet F dan yaqin bo‘lganda hosil bo‘ladi.',
          'Если предмет дальше F, линза даёт на экране действительное и перевёрнутое изображение. Мнимое получается, когда предмет ближе F.',
          'When the object is beyond F, the lens gives a real, inverted image on a screen. A virtual image appears when the object is closer than F.',
        )),
      hwNum('hw2', L(
        'Fokus masofa F = 10 sm. Predmet linzadan d = 20 sm masofada. Tasvir qayerda hosil bo‘ladi (sm)?',
        'Фокусное расстояние F = 10 см. Предмет находится на расстоянии d = 20 см от линзы. На каком расстоянии получится изображение (см)?',
        'The focal length is F = 10 cm and the object is d = 20 cm from the lens. How far from the lens is the image (cm)?',
      ), 20, 'cm', 0.1, L(
        '1/f = 1/F − 1/d = 1/10 − 1/20 = 1/20 → f = 20 sm.',
        '1/f = 1/F − 1/d = 1/10 − 1/20 = 1/20 → f = 20 см.',
        '1/f = 1/F − 1/d = 1/10 − 1/20 = 1/20 → f = 20 cm.',
      )),
      hwNum('hw3', L(
        'Predmet d = 30 sm, tasvir f = 15 sm. Linzaning fokus masofasi necha sm?',
        'Предмет d = 30 см, изображение f = 15 см. Чему равно фокусное расстояние линзы (см)?',
        'The object is d = 30 cm and the image f = 15 cm away. What is the lens’s focal length (cm)?',
      ), 10, 'cm', 0.05, L(
        'F = d · f / (d + f) = 30 · 15 / 45 = 10 sm.',
        'F = d · f / (d + f) = 30 · 15 / 45 = 10 см.',
        'F = d · f / (d + f) = 30 · 15 / 45 = 10 cm.',
      )),
      hwNum('hw4', L(
        'Predmet balandligi 4 sm, linzadan d = 30 sm masofada, F = 10 sm. Tasvir balandligi necha sm?',
        'Высота предмета 4 см, он стоит на расстоянии d = 30 см от линзы, F = 10 см. Какова высота изображения (см)?',
        'The object is 4 cm tall and stands d = 30 cm from a lens with F = 10 cm. What is the image height (cm)?',
      ), 2, 'cm', 0.05, L(
        'f = 15 sm → Γ = f / d = 15 / 30 = 0,5 → h′ = 0,5 · 4 = 2 sm (tasvir teskari).',
        'f = 15 см → Γ = f / d = 15 / 30 = 0,5 → h′ = 0,5 · 4 = 2 см (изображение перевёрнуто).',
        'f = 15 cm → Γ = f / d = 15 / 30 = 0.5 → h′ = 0.5 · 4 = 2 cm (the image is inverted).',
      )),
      hwOpen('hw5', L(
        'Nega fokus masofani bir necha predmet masofasida o‘lchab, o‘rtacha qiymatini olish foydali?',
        'Почему полезно измерить фокусное расстояние при нескольких расстояниях до предмета и взять среднее?',
        'Why is it useful to measure the focal length at several object distances and take the average?',
      ), L(
        'Har bir o‘lchashda xatolik bo‘ladi. Bir necha o‘lchashdan olingan F qiymatlarining o‘rtachasi aniqroq natija beradi va tajriba ishonchliligini oshiradi.',
        'В каждом измерении есть погрешность. Среднее из нескольких значений F даёт более точный результат и повышает надёжность опыта.',
        'Every measurement carries some error. The average of several F values is more accurate and makes the experiment more reliable.',
      )),
    ],
  },
  {
    id: 'series-resistors',
    sim: 'series',
    group: 'extra',
    grade: 8,
    order: 3,
    title: L('Rezistorlarni ketma-ket ulash', 'Последовательное соединение резисторов', 'Resistors connected in series'),
    summary: L(
      'Zanjirga ikkinchi rezistorni ketma-ket ulang, uning qarshiligini o‘zgartiring va tok hamda kuchlanishni o‘lchang.',
      'Включите второй резистор последовательно, меняйте его сопротивление и измеряйте ток и напряжение.',
      'Connect a second resistor in series, change its resistance and measure the current and the voltage.',
    ),
    task: L(
      'Kamida 3 xil R₂ qiymatida tokni va R₂ dagi kuchlanishni o‘lchang, umumiy qarshilikni hisoblang.',
      'Измерьте ток и напряжение на R₂ хотя бы при 3 значениях R₂ и вычислите общее сопротивление.',
      'Measure the current and the voltage across R₂ for at least 3 values of R₂ and work out the total resistance.',
    ),
    goals: [
      L('Ketma-ket ulangan rezistorlarda tok va kuchlanishni o‘rganish', 'Изучить ток и напряжение в последовательной цепи', 'Study current and voltage in a series circuit'),
      L('Umumiy qarshilikni hisoblash', 'Вычислять общее сопротивление', 'Work out the total resistance'),
    ],
    theory: [
      L(
        '**Ketma-ket ulanish** — rezistorlar bir-birining ketidan, bitta yo‘l bo‘ylab ulanadi. Butun zanjirda tok bir xil: **I = I₁ = I₂**.',
        '**Последовательное соединение** — резисторы включены один за другим в один путь тока. Ток во всей цепи одинаков: **I = I₁ = I₂**.',
        '**Series connection** — resistors are joined one after another on a single path. The current is the same everywhere: **I = I₁ = I₂**.',
      ),
      L(
        'Kuchlanish qismlarga bo‘linadi: **U = U₁ + U₂**. Qarshiliklar qo‘shiladi: **R = R₁ + R₂**. Manba kuchlanishi 6 V, R₁ = 4 Ω.',
        'Напряжение делится между участками: **U = U₁ + U₂**. Сопротивления складываются: **R = R₁ + R₂**. Напряжение источника 6 В, R₁ = 4 Ом.',
        'The voltage is shared between the parts: **U = U₁ + U₂**. The resistances add up: **R = R₁ + R₂**. The source voltage is 6 V, R₁ = 4 Ω.',
      ),
    ],
    formula: 'R = R₁ + R₂',
    durationMin: 15,
    level: 'intermediate',
    param: { label: L('Ikkinchi rezistor R₂', 'Второй резистор R₂', 'Second resistor R₂'), symbol: 'R₂', unit: U.Ohm, min: 2, max: 12, step: 2, initial: 4, digits: 0 },
    columns: [
      { key: 'R2', symbol: 'R₂', unit: U.Ohm, digits: 0 },
      { key: 'R', symbol: 'R', unit: U.Ohm, digits: 0 },
      { key: 'I', symbol: 'I', unit: U.A, digits: 2 },
      { key: 'U2', symbol: 'U₂', unit: U.V, digits: 2 },
    ],
    measure: r2 => {
      const R = CIRCUIT_R1 + r2
      const I = CIRCUIT_U / R
      return { R2: r2, R, I, U2: I * r2 }
    },
    conclusion: L(
      'Ketma-ket zanjirda tok hamma joyda bir xil. R₂ ortgan sari umumiy qarshilik ortadi, tok kamayadi va R₂ dagi kuchlanish ortadi. Kuchlanishlar yig‘indisi U₁ + U₂ = 6 V manbaga teng.',
      'В последовательной цепи ток везде одинаков. С ростом R₂ общее сопротивление растёт, ток уменьшается, а напряжение на R₂ растёт. Сумма напряжений U₁ + U₂ равна напряжению источника 6 В.',
      'In a series circuit the current is the same everywhere. As R₂ grows, the total resistance grows, the current falls and the voltage across R₂ rises. The voltages add up: U₁ + U₂ equals the 6 V source.',
    ),
    minRows: 3,
    formulas: [
      fx('R = R₁ + R₂', L(
        'R — umumiy (ekvivalent) qarshilik, R₁ va R₂ — rezistorlar qarshiliklari. R₁ = 4 Ω va R₂ = 8 Ω bo‘lsa, R = 12 Ω.',
        'R — общее сопротивление участка, R₁ и R₂ — сопротивления резисторов. При R₁ = 4 Ом и R₂ = 8 Ом R = 12 Ом.',
        'R — total (equivalent) resistance, R₁ and R₂ — the resistors. With R₁ = 4 Ω and R₂ = 8 Ω, R = 12 Ω.',
      )),
      fx('U = U₁ + U₂', L(
        'U — manba kuchlanishi (6 V), U₁ va U₂ — rezistorlardagi kuchlanishlar. I = 0,5 A bo‘lganda: U₁ = 2 V, U₂ = 4 V, yig‘indisi 6 V.',
        'U — напряжение источника (6 В), U₁ и U₂ — напряжения на резисторах. При I = 0,5 А: U₁ = 2 В, U₂ = 4 В, сумма 6 В.',
        'U — source voltage (6 V), U₁ and U₂ — the voltages across the resistors. With I = 0.5 A: U₁ = 2 V, U₂ = 4 V, sum 6 V.',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'Ketma-ket ulangan zanjirda tok haqida qaysi gap to‘g‘ri?',
        'Какое утверждение о токе в последовательной цепи верно?',
        'Which statement about the current in a series circuit is correct?',
      ), [
        L('Har bir rezistorda tok har xil bo‘ladi', 'В каждом резисторе ток свой', 'Each resistor carries a different current'),
        L('Tok hamma qismlarda bir xil', 'Ток во всех участках одинаков', 'The current is the same in all parts'),
        L('Tok katta qarshilikda ko‘proq bo‘ladi', 'Больше ток идёт через большее сопротивление', 'More current flows through the larger resistance'),
        L('Tok manbadan keyin yo‘qoladi', 'Ток исчезает после источника', 'The current disappears after the source'),
      ], 1,
        L(
          'Ketma-ket ulanishda zanjir bitta yo‘l: tok bir xil. Kuchlanish esa qarshiliklar nisbatida taqsimlanadi.',
          'При последовательном соединении цепь — один путь: ток одинаков. Напряжение делится пропорционально сопротивлениям.',
          'In a series connection the circuit is a single path, so the current is the same. The voltage is shared in proportion to the resistances.',
        )),
      hwNum('hw2', L(
        'R₁ = 4 Ω va R₂ = 8 Ω ketma-ket ulangan. Umumiy qarshilik necha ohm?',
        'R₁ = 4 Ом и R₂ = 8 Ом соединены последовательно. Чему равно общее сопротивление (Ом)?',
        'R₁ = 4 Ω and R₂ = 8 Ω are connected in series. What is the total resistance (Ω)?',
      ), 12, 'Ω', 0.1, L(
        'R = R₁ + R₂ = 4 + 8 = 12 Ω.',
        'R = R₁ + R₂ = 4 + 8 = 12 Ом.',
        'R = R₁ + R₂ = 4 + 8 = 12 Ω.',
      )),
      hwNum('hw3', L(
        'Manba kuchlanishi 6 V, R₁ = 4 Ω, R₂ = 8 Ω ketma-ket. Zanjirdagi tok necha amper?',
        'Напряжение источника 6 В, R₁ = 4 Ом, R₂ = 8 Ом последовательно. Чему равен ток в цепи (А)?',
        'The source voltage is 6 V, with R₁ = 4 Ω and R₂ = 8 Ω in series. What is the current (A)?',
      ), 0.5, 'A', 0.01, L(
        'I = U / R = 6 / 12 = 0,5 A.',
        'I = U / R = 6 / 12 = 0,5 А.',
        'I = U / R = 6 / 12 = 0.5 A.',
      )),
      hwNum('hw4', L(
        'Shu zanjirda R₂ dagi kuchlanish necha volt?',
        'Каково напряжение на R₂ в этой цепи (В)?',
        'What is the voltage across R₂ in this circuit (V)?',
      ), 4, 'V', 0.05, L(
        'U₂ = I · R₂ = 0,5 · 8 = 4 V. Tekshirish: U₁ = 0,5 · 4 = 2 V, 2 + 4 = 6 V.',
        'U₂ = I · R₂ = 0,5 · 8 = 4 В. Проверка: U₁ = 0,5 · 4 = 2 В, 2 + 4 = 6 В.',
        'U₂ = I · R₂ = 0.5 · 8 = 4 V. Check: U₁ = 0.5 · 4 = 2 V, 2 + 4 = 6 V.',
      )),
      hwOpen('hw5', L(
        'Nega ketma-ket ulangan zanjirda bitta rezistor uzilsa, boshqalari ham ishlamay qoladi?',
        'Почему при последовательном соединении обрыв одного резистора останавливает все остальные?',
        'Why does a break in one resistor stop all the others in a series circuit?',
      ), L(
        'Ketma-ket zanjir bitta yopiq yo‘l. Bir qism uzilsa, tok to‘xtaydi va barcha rezistorlarda, shu jumladan lampochkalarda ham tok bo‘lmaydi.',
        'Последовательная цепь — один замкнутый путь. Если одна часть разрывается, ток прекращается во всех элементах, в том числе в лампочках.',
        'A series circuit is one closed path. If one part breaks, the current stops everywhere, including in every bulb.',
      )),
    ],
  },
  {
    id: 'parallel-resistors',
    sim: 'parallel',
    group: 'extra',
    grade: 8,
    order: 4,
    title: L('Rezistorlarni parallel ulash', 'Параллельное соединение резисторов', 'Resistors connected in parallel'),
    summary: L(
      'Ikkinchi rezistorni birinchisiga parallel ulang, uning qarshiligini o‘zgartiring va tarmoqlardagi toklarni o‘lchang.',
      'Подключите второй резистор параллельно первому, меняйте его сопротивление и измеряйте токи в ветвях.',
      'Connect a second resistor in parallel with the first, change its resistance and measure the currents in the branches.',
    ),
    task: L(
      'Kamida 3 xil R₂ qiymatida umumiy tok va R₂ dagi tokni o‘lchang, tarmoq toklari yig‘indisini tekshiring.',
      'Измерьте общий ток и ток через R₂ хотя бы при 3 значениях R₂ и проверьте, что токи ветвей в сумме дают общий.',
      'Measure the total current and the current through R₂ for at least 3 values of R₂ and check that the branch currents add up to the total.',
    ),
    goals: [
      L('Parallel ulangan rezistorlarda tok taqsimotini o‘rganish', 'Изучить распределение тока в параллельной цепи', 'Study how the current divides in a parallel circuit'),
      L('Umumiy qarshilikni 1/R = 1/R₁ + 1/R₂ bo‘yicha hisoblash', 'Вычислять общее сопротивление по формуле 1/R = 1/R₁ + 1/R₂', 'Work out the total resistance from 1/R = 1/R₁ + 1/R₂'),
    ],
    theory: [
      L(
        '**Parallel ulanish** — rezistorlarning boshlari va oxirlari umumiy tugunlarga ulanadi. Har bir tarmoqqa manba kuchlanishi to‘liq tushadi: **U = U₁ = U₂**.',
        '**Параллельное соединение** — начала и концы резисторов присоединены к общим узлам. На каждую ветвь полностью приходится напряжение источника: **U = U₁ = U₂**.',
        '**Parallel connection** — the ends of the resistors are joined to common nodes. Each branch gets the full source voltage: **U = U₁ = U₂**.',
      ),
      L(
        'Tok tarmoqlarga bo‘linadi: **I = I₁ + I₂**. Umumiy qarshilik kamayadi: **1/R = 1/R₁ + 1/R₂**. R₁ = R₂ = 4 Ω bo‘lsa, R = 2 Ω.',
        'Ток делится между ветвями: **I = I₁ + I₂**. Общее сопротивление уменьшается: **1/R = 1/R₁ + 1/R₂**. При R₁ = R₂ = 4 Ом получаем R = 2 Ом.',
        'The current divides between the branches: **I = I₁ + I₂**. The total resistance drops: **1/R = 1/R₁ + 1/R₂**. For R₁ = R₂ = 4 Ω we get R = 2 Ω.',
      ),
    ],
    formula: '1/R = 1/R₁ + 1/R₂',
    durationMin: 15,
    level: 'intermediate',
    param: { label: L('Ikkinchi rezistor R₂', 'Второй резистор R₂', 'Second resistor R₂'), symbol: 'R₂', unit: U.Ohm, min: 2, max: 12, step: 2, initial: 4, digits: 0 },
    columns: [
      { key: 'R2', symbol: 'R₂', unit: U.Ohm, digits: 0 },
      { key: 'R', symbol: 'R', unit: U.Ohm, digits: 2 },
      { key: 'I2', symbol: 'I₂', unit: U.A, digits: 2 },
      { key: 'I', symbol: 'I', unit: U.A, digits: 2 },
    ],
    measure: r2 => {
      const R = (CIRCUIT_R1 * r2) / (CIRCUIT_R1 + r2)
      const I2 = CIRCUIT_U / r2
      return { R2: r2, R, I2, I: CIRCUIT_U / R }
    },
    conclusion: L(
      'Parallel ulanganda kuchlanish hamma tarmoqda 6 V. Umumiy tok tarmoq toklari yig‘indisiga teng: I = I₁ + I₂. R₂ ortsa, I₂ kamayadi va umumiy qarshilik ortadi.',
      'При параллельном соединении напряжение во всех ветвях 6 В. Общий ток равен сумме токов ветвей: I = I₁ + I₂. С ростом R₂ ток I₂ уменьшается, а общее сопротивление растёт.',
      'In a parallel connection the voltage is 6 V in every branch. The total current equals the sum of the branch currents: I = I₁ + I₂. As R₂ grows, I₂ falls and the total resistance rises.',
    ),
    minRows: 3,
    formulas: [
      fx('1/R = 1/R₁ + 1/R₂', L(
        'R — umumiy qarshilik (parallel ulanishda). R₁ = 4 Ω, R₂ = 4 Ω bo‘lsa: 1/R = 1/4 + 1/4 = 1/2, R = 2 Ω.',
        'R — общее сопротивление при параллельном соединении. При R₁ = 4 Ом и R₂ = 4 Ом: 1/R = 1/4 + 1/4 = 1/2, R = 2 Ом.',
        'R — total resistance for a parallel connection. For R₁ = 4 Ω and R₂ = 4 Ω: 1/R = 1/4 + 1/4 = 1/2, so R = 2 Ω.',
      )),
      fx('I = I₁ + I₂', L(
        'I — umumiy tok, I₁ va I₂ — tarmoq toklari. U = 6 V bo‘lganda: I₁ = 1,5 A, I₂ = 0,5 A (R₂ = 12 Ω), I = 2 A.',
        'I — общий ток, I₁ и I₂ — токи в ветвях. При U = 6 В: I₁ = 1,5 А, I₂ = 0,5 А (R₂ = 12 Ом), I = 2 А.',
        'I — total current, I₁ and I₂ — branch currents. With U = 6 V: I₁ = 1.5 A, I₂ = 0.5 A (R₂ = 12 Ω), I = 2 A.',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'Parallel ulangan zanjirda kuchlanish haqida qaysi gap to‘g‘ri?',
        'Какое утверждение о напряжении в параллельной цепи верно?',
        'Which statement about the voltage in a parallel circuit is correct?',
      ), [
        L('Kuchlanish tarmoqlar orasida bo‘linadi: U = U₁ + U₂', 'Напряжение делится между ветвями: U = U₁ + U₂', 'The voltage is split between the branches: U = U₁ + U₂'),
        L('Faqat bitta tarmoqda kuchlanish bor', 'Напряжение есть только в одной ветви', 'Only one branch has a voltage'),
        L('Har bir tarmoqda manba kuchlanishi to‘liq bo‘ladi: U = U₁ = U₂', 'В каждой ветви полное напряжение источника: U = U₁ = U₂', 'Each branch has the full source voltage: U = U₁ = U₂'),
        L('Tarmoqlarda kuchlanish nolga teng', 'Напряжение в ветвях равно нулю', 'The voltage in the branches is zero'),
      ], 2,
        L(
          'Parallel ulanishda har bir tarmoq ikki tugun orasiga ulangan, shuning uchun kuchlanish hammasida manbanikiga teng.',
          'При параллельном соединении каждая ветвь подключена между двумя общими узлами, поэтому напряжение в каждой равно напряжению источника.',
          'In a parallel connection each branch is connected between the same two nodes, so every branch has the source voltage.',
        )),
      hwNum('hw2', L(
        'R₁ = 4 Ω va R₂ = 4 Ω parallel ulangan. Umumiy qarshilik necha ohm?',
        'R₁ = 4 Ом и R₂ = 4 Ом соединены параллельно. Чему равно общее сопротивление (Ом)?',
        'R₁ = 4 Ω and R₂ = 4 Ω are connected in parallel. What is the total resistance (Ω)?',
      ), 2, 'Ω', 0.01, L(
        '1/R = 1/4 + 1/4 = 1/2 → R = 2 Ω.',
        '1/R = 1/4 + 1/4 = 1/2 → R = 2 Ом.',
        '1/R = 1/4 + 1/4 = 1/2 → R = 2 Ω.',
      )),
      hwNum('hw3', L(
        'U = 6 V, R₁ = 4 Ω, R₂ = 12 Ω parallel. Umumiy tok necha amper?',
        'U = 6 В, R₁ = 4 Ом, R₂ = 12 Ом параллельно. Чему равен общий ток (А)?',
        'U = 6 V, R₁ = 4 Ω and R₂ = 12 Ω in parallel. What is the total current (A)?',
      ), 2, 'A', 0.01, L(
        'I₁ = U / R₁ = 1,5 A; I₂ = U / R₂ = 0,5 A; I = I₁ + I₂ = 2 A.',
        'I₁ = U / R₁ = 1,5 А; I₂ = U / R₂ = 0,5 А; I = I₁ + I₂ = 2 А.',
        'I₁ = U / R₁ = 1.5 A; I₂ = U / R₂ = 0.5 A; I = I₁ + I₂ = 2 A.',
      )),
      hwNum('hw4', L(
        'U = 6 V, R₂ = 6 Ω. R₂ dagi tok necha amper?',
        'U = 6 В, R₂ = 6 Ом. Чему равен ток через R₂ (А)?',
        'U = 6 V, R₂ = 6 Ω. What is the current through R₂ (A)?',
      ), 1, 'A', 0.01, L(
        'I₂ = U / R₂ = 6 / 6 = 1 A.',
        'I₂ = U / R₂ = 6 / 6 = 1 А.',
        'I₂ = U / R₂ = 6 / 6 = 1 A.',
      )),
      hwOpen('hw5', L(
        'Nega parallel ulanganda bitta tarmoq uzilsa, boshqa tarmoqlar ishlashda davom etadi?',
        'Почему при параллельном соединении обрыв одной ветви не выключает остальные?',
        'Why do the other branches keep working when one branch of a parallel circuit breaks?',
      ), L(
        'Har bir tarmoq manbaga alohida ulangan. Bitta tarmoq uzilsa, tok faqat o‘sha yerda to‘xtaydi, boshqa tarmoqlarda manba kuchlanishi o‘zgarmaydi va ular ishlaydi.',
        'Каждая ветвь подключена к источнику отдельно. При обрыве одной ветви ток прекращается только в ней, а в остальных напряжение источника сохраняется и они работают.',
        'Each branch is connected to the source separately. If one branch breaks, the current stops only there; the other branches still have the source voltage and keep working.',
      )),
    ],
  },
  {
    id: 'joule-heating',
    sim: 'joule',
    group: 'extra',
    grade: 8,
    order: 5,
    title: L('Tok ishi: issiqlik ajralishi (Joul–Lens qonuni)', 'Тепло тока: выделение теплоты (закон Джоуля–Ленца)', 'Heat from the current: the Joule–Lenz law'),
    summary: L(
      'Suvli stakandagi isitish spiralini tokka ulang, kuchlanishni o‘zgartiring va 5 minutdan keyin suvning isishini o‘lchang.',
      'Подключите нагревательную спираль в стакане с водой, меняйте напряжение и через 5 минут измеряйте нагрев воды.',
      'Connect the heating coil in a beaker of water, change the voltage and measure how much the water warms after 5 minutes.',
    ),
    task: L(
      'Kamida 3 xil kuchlanishda isish ΔT va issiqlik miqdori Q ni hisoblang, Q ning U ga bog‘liqligini toping.',
      'Измерьте нагрев ΔT и количество теплоты Q хотя бы при 3 напряжениях и найдите зависимость Q от U.',
      'Measure the heating ΔT and the heat Q for at least 3 voltages and find how Q depends on U.',
    ),
    goals: [
      L('Tok o‘tganda ajraladigan issiqlikni o‘rganish', 'Изучить тепло, выделяющееся при прохождении тока', 'Study the heat released when a current flows'),
      L('Joul–Lens qonunini tajribada tekshirish', 'Проверить закон Джоуля–Ленца на опыте', 'Check the Joule–Lenz law by experiment'),
    ],
    theory: [
      L(
        'Tok o‘tadigan o‘tkazgich qiziydi. Ajralgan issiqlik **Q = I² · R · t** formula bilan hisoblanadi (**Joul–Lens qonuni**). R va t o‘zgarmas bo‘lsa, Q tok kuchining kvadratiga proporsional.',
        'Проводник с током нагревается. Выделившееся тепло вычисляют по формуле **Q = I² · R · t** (**закон Джоуля–Ленца**). При постоянных R и t теплота пропорциональна квадрату тока.',
        'A conductor carrying a current heats up. The heat released is **Q = I² · R · t** (the **Joule–Lenz law**). For fixed R and t, Q is proportional to the square of the current.',
      ),
      L(
        'Suv isiydi: **Q = c · m · Δt**, suv uchun c = 4200 J/(kg·°C). Isitish spirali R = 4 Ω, 5 min = 300 s. Kuchlanish 6 V bo‘lsa, Q = 2700 J.',
        'Вода нагревается: **Q = c · m · Δt**, для воды c = 4200 Дж/(кг·°C). Спираль R = 4 Ом, 5 мин = 300 с. При напряжении 6 В Q = 2700 Дж.',
        'The water warms: **Q = c · m · Δt**, with c = 4200 J/(kg·°C) for water. The coil is R = 4 Ω and 5 min = 300 s. At 6 V, Q = 2700 J.',
      ),
    ],
    formula: 'Q = I² · R · t',
    durationMin: 15,
    level: 'intermediate',
    param: { label: L('Kuchlanish', 'Напряжение', 'Voltage'), symbol: 'U', unit: U.V, min: 2, max: 12, step: 2, initial: 6, digits: 0 },
    columns: [
      { key: 'U', symbol: 'U', unit: U.V, digits: 0 },
      { key: 'I', symbol: 'I', unit: U.A, digits: 2 },
      { key: 'Q', symbol: 'Q', unit: U.kJ, digits: 2 },
      { key: 'dT', symbol: 'ΔT', unit: U.C, digits: 1 },
    ],
    measure: u => {
      const I = u / JOULE_R
      const Q = I * I * JOULE_R * JOULE_T
      return { U: u, I, Q: Q / 1000, dT: Q / (C_WATER * JOULE_M) }
    },
    conclusion: L(
      'Kuchlanish 2 marta ortganda tok ham 2 marta ortadi, ajralgan issiqlik esa 4 marta: Q = I²·R·t. Suv harorati ham shunga mos ortadi.',
      'Когда напряжение растёт вдвое, ток тоже растёт вдвое, а выделившееся тепло — в 4 раза: Q = I²·R·t. Температура воды растёт соответственно.',
      'When the voltage doubles, the current doubles too, and the heat released grows 4 times: Q = I²·R·t. The water temperature rises accordingly.',
    ),
    minRows: 3,
    formulas: [
      fx('Q = I² · R · t', L(
        'Q — issiqlik miqdori (J), I — tok kuchi (A), R — qarshilik (Ω), t — vaqt (s). Masalan, I = 2 A, R = 4 Ω, t = 300 s bo‘lsa, Q = 4 800 J.',
        'Q — количество теплоты (Дж), I — сила тока (А), R — сопротивление (Ом), t — время (с). Например, I = 2 А, R = 4 Ом, t = 300 с: Q = 4 800 Дж.',
        'Q — heat (J), I — current (A), R — resistance (Ω), t — time (s). For example, I = 2 A, R = 4 Ω, t = 300 s gives Q = 4 800 J.',
      )),
      fx('Q = c · m · Δt', L(
        'Suvning isishi: c = 4200 J/(kg·°C), m — suv massasi (kg), Δt — temperatura ortishi (°C). 4 800 J bilan 0,1 kg suv Δt = 4800 / (4200 · 0,1) ≈ 11,4 °C isiydi.',
        'Нагрев воды: c = 4200 Дж/(кг·°C), m — масса воды (кг), Δt — рост температуры (°C). Для 4800 Дж и 0,1 кг воды Δt = 4800 / (4200 · 0,1) ≈ 11,4 °C.',
        'Heating the water: c = 4200 J/(kg·°C), m — mass of water (kg), Δt — temperature rise (°C). For 4 800 J and 0.1 kg of water, Δt = 4800 / (4200 · 0.1) ≈ 11.4 °C.',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'Joul–Lens qonuniga ko‘ra, o‘tkazgichda ajraladigan issiqlik nimaga bog‘liq?',
        'От чего зависит теплота, выделяющаяся в проводнике по закону Джоуля–Ленца?',
        'What does the heat released in a conductor depend on, according to the Joule–Lenz law?',
      ), [
        L('Faqat kuchlanishga', 'Только от напряжения', 'Only on the voltage'),
        L('Tok kuchining kvadratiga, qarshilikka va vaqtga', 'От квадрата тока, сопротивления и времени', 'On the square of the current, the resistance and the time'),
        L('Tok kuchiga, qarshilikka teskari proporsional', 'Обратно пропорционально току и сопротивлению', 'Inversely proportional to the current and the resistance'),
        L('Faqat o‘tkazgich uzunligiga', 'Только от длины проводника', 'Only on the length of the conductor'),
      ], 1,
        L(
          'Q = I²·R·t: issiqlik tok kuchining kvadratiga, qarshilikka va vaqtga to‘g‘ri proporsional.',
          'Q = I²·R·t: теплота прямо пропорциональна квадрату тока, сопротивлению и времени.',
          'Q = I²·R·t: the heat is directly proportional to the square of the current, the resistance and the time.',
        )),
      hwNum('hw2', L(
        'Kuchlanish U = 8 V, spiral R = 4 Ω. Tok kuchi necha amper?',
        'Напряжение U = 8 В, спираль R = 4 Ом. Чему равен ток (А)?',
        'The voltage is U = 8 V and the coil is R = 4 Ω. What is the current (A)?',
      ), 2, 'A', 0.01, L(
        'I = U / R = 8 / 4 = 2 A.',
        'I = U / R = 8 / 4 = 2 А.',
        'I = U / R = 8 / 4 = 2 A.',
      )),
      hwNum('hw3', L(
        'Spiral R = 4 Ω, tok 2 A. 5 min (300 s) da ajralgan issiqlik necha kJ?',
        'Спираль R = 4 Ом, ток 2 А. Сколько кДж теплоты выделится за 5 мин (300 с)?',
        'The coil is R = 4 Ω and the current is 2 A. How many kJ of heat are released in 5 min (300 s)?',
      ), 4.8, 'kJ', 0.05, L(
        'Q = I² · R · t = 2² · 4 · 300 = 4 800 J = 4,8 kJ.',
        'Q = I² · R · t = 2² · 4 · 300 = 4 800 Дж = 4,8 кДж.',
        'Q = I² · R · t = 2² · 4 · 300 = 4 800 J = 4.8 kJ.',
      )),
      hwNum('hw4', L(
        '100 g suv 4,8 kJ issiqlik oldi. Suv necha °C ga isiydi? (c = 4200 J/(kg·°C))',
        '100 г воды получили 4,8 кДж теплоты. На сколько °C нагрелась вода? (c = 4200 Дж/(кг·°C))',
        '100 g of water received 4.8 kJ of heat. By how many °C did the water warm? (c = 4200 J/(kg·°C))',
      ), 11.4, '°C', 0.05, L(
        'Δt = Q / (c · m) = 4800 / (4200 · 0,1) ≈ 11,4 °C.',
        'Δt = Q / (c · m) = 4800 / (4200 · 0,1) ≈ 11,4 °C.',
        'Δt = Q / (c · m) = 4800 / (4200 · 0.1) ≈ 11.4 °C.',
      )),
      hwOpen('hw5', L(
        'Kuchlanish 2 marta oshirildi. Ajralgan issiqlik necha marta ortadi? Nega?',
        'Напряжение увеличили в 2 раза. Во сколько раз вырастет выделившаяся теплота? Почему?',
        'The voltage is doubled. How many times does the heat released increase? Why?',
      ), L(
        '4 marta. Tok kuchi I = U / R ham 2 marta ortadi, Q = I²·R·t esa tok kvadratiga bog‘liq, shuning uchun 2² = 4 marta ortadi.',
        'В 4 раза. Ток I = U / R тоже растёт вдвое, а Q = I²·R·t зависит от квадрата тока, поэтому растёт в 2² = 4 раза.',
        '4 times. The current I = U / R also doubles, and since Q = I²·R·t depends on the square of the current, it grows by 2² = 4 times.',
      )),
    ],
  },
  {
    id: 'power',
    sim: 'lamp',
    group: 'extra',
    grade: 8,
    order: 6,
    title: L('Elektr tokining quvvati', 'Мощность электрического тока', 'Power of an electric current'),
    summary: L(
      'Lampochka zanjiriga reostatni ketma-ket ulang, turli qarshiliklarda tok kuchini o‘lchang va lampaning quvvatini hisoblang.',
      'Включите реостат последовательно с лампочкой, измерьте силу тока при разных сопротивлениях и вычислите мощность лампы.',
      'Connect a rheostat in series with the bulb, measure the current at different resistances and calculate the bulb’s power.',
    ),
    task: L(
      'Reostatning kamida 3 xil qarshiligida tok kuchini o‘lchang va lampaning quvvatini P = I²·R formula bilan hisoblang.',
      'Измерьте силу тока хотя бы при 3 сопротивлениях реостата и вычислите мощность лампы по формуле P = I²·R.',
      'Measure the current at 3 or more rheostat resistances and calculate the bulb’s power with P = I²·R.',
    ),
    goals: [
      L('Elektr tokining quvvati tushunchasini o‘rganish', 'Изучить понятие мощности электрического тока', 'Learn the concept of electric power'),
      L('Quvvatni tok kuchi va qarshilik orqali hisoblash', 'Вычислять мощность через силу тока и сопротивление', 'Calculate power from current and resistance'),
    ],
    theory: [
      L(
        '**Quvvat** — tok bajargan ishning vaqtga nisbati: P = A / t. Iste’molchi uchun **P = U · I**. Om qonunidan U = I·R bo‘lgani uchun **P = I²·R** ham to‘g‘ri. Quvvat vattda (W) o‘lchanadi.',
        '**Мощность** — отношение работы тока ко времени: P = A / t. Для потребителя **P = U · I**. Так как U = I·R, справедливо и **P = I²·R**. Мощность измеряется в ваттах (Вт).',
        '**Power** is the work of the current divided by time: P = A / t. For a load, **P = U · I**. Since U = I·R, **P = I²·R** also holds. Power is measured in watts (W).',
      ),
      L(
        'Lampaning qarshiligi 4 Om, manba kuchlanishi 6 V. Reostat qarshiligi oshsa, tok kamayadi va lampa quvvati tok kvadratiga mutanosib ravishda kamayadi — lampa xiraydi.',
        'Сопротивление лампы 4 Ом, напряжение источника 6 В. С ростом сопротивления реостата ток уменьшается, и мощность лампы падает пропорционально квадрату тока — лампа тускнеет.',
        'The bulb is 4 Ω and the supply is 6 V. As the rheostat resistance grows, the current falls and the bulb’s power drops in proportion to the square of the current — the bulb dims.',
      ),
    ],
    formula: 'P = I²·R',
    formulas: [
      fx('P = U · I', L(
        'Quvvat — kuchlanish va tok kuchining ko‘paytmasi. Lampaning kuchlanishi U = I·Rₗ, shuning uchun P = I·(I·Rₗ) = I²·Rₗ.',
        'Мощность — произведение напряжения на силу тока. Напряжение лампы U = I·Rₗ, поэтому P = I·(I·Rₗ) = I²·Rₗ.',
        'Power is the product of voltage and current. The bulb’s voltage is U = I·Rₗ, so P = I·(I·Rₗ) = I²·Rₗ.',
      )),
      fx('P = I²·R', L(
        'Lampa uchun Rₗ = 4 Ω. Tok 0,5 A bo‘lsa, P = 0,5² · 4 = 1 W.',
        'Для лампы Rₗ = 4 Ом. При токе 0,5 А P = 0,5² · 4 = 1 Вт.',
        'For the bulb Rₗ = 4 Ω. At a current of 0.5 A, P = 0.5² · 4 = 1 W.',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'Elektr tokining quvvati qaysi birlikda o‘lchanadi?',
        'В каких единицах измеряется мощность электрического тока?',
        'What unit is electric power measured in?',
      ), [
        L('Om (Ω)', 'Ом (Ω)', 'Ohm (Ω)'),
        L('Volt (V)', 'Вольт (В)', 'Volt (V)'),
        L('Vatt (W)', 'Ватт (Вт)', 'Watt (W)'),
        L('Amper (A)', 'Ампер (А)', 'Ampere (A)'),
      ], 2, L(
        'Quvvat birligi — vatt (W). 1 W = 1 J/s.',
        'Единица мощности — ватт (Вт). 1 Вт = 1 Дж/с.',
        'The unit of power is the watt (W). 1 W = 1 J/s.',
      )),
      hwNum('hw2', L(
        'Lampaning qarshiligi 4 Ω, zanjirdagi tok kuchi 1,5 A. Lampaning quvvati necha vatt?',
        'Сопротивление лампы 4 Ом, сила тока в цепи 1,5 А. Какова мощность лампы (Вт)?',
        'The bulb is 4 Ω and the current is 1.5 A. What is the bulb’s power (W)?',
      ), 9, 'W', 0.01, L(
        'P = I²·R = 1,5² · 4 = 2,25 · 4 = 9 W.',
        'P = I²·R = 1,5² · 4 = 2,25 · 4 = 9 Вт.',
        'P = I²·R = 1.5² · 4 = 2.25 · 4 = 9 W.',
      )),
      hwNum('hw3', L(
        'Reostat 8 Ω, manba kuchlanishi 6 V, lampa 4 Ω. Lampaning quvvati necha vatt?',
        'Реостат 8 Ом, напряжение источника 6 В, лампа 4 Ом. Какова мощность лампы (Вт)?',
        'The rheostat is 8 Ω, the supply is 6 V and the bulb is 4 Ω. What is the bulb’s power (W)?',
      ), 1, 'W', 0.01, L(
        'R = 4 + 8 = 12 Ω; I = 6 / 12 = 0,5 A; P = 0,5² · 4 = 1 W.',
        'R = 4 + 8 = 12 Ом; I = 6 / 12 = 0,5 А; P = 0,5² · 4 = 1 Вт.',
        'R = 4 + 8 = 12 Ω; I = 6 / 12 = 0.5 A; P = 0.5² · 4 = 1 W.',
      )),
      hwNum('hw4', L(
        'Reostat 20 Ω, manba kuchlanishi 6 V, lampa 4 Ω. Lampaning quvvati necha vatt?',
        'Реостат 20 Ом, напряжение источника 6 В, лампа 4 Ом. Какова мощность лампы (Вт)?',
        'The rheostat is 20 Ω, the supply is 6 V and the bulb is 4 Ω. What is the bulb’s power (W)?',
      ), 0.25, 'W', 0.01, L(
        'R = 4 + 20 = 24 Ω; I = 6 / 24 = 0,25 A; P = 0,25² · 4 = 0,25 W.',
        'R = 4 + 20 = 24 Ом; I = 6 / 24 = 0,25 А; P = 0,25² · 4 = 0,25 Вт.',
        'R = 4 + 20 = 24 Ω; I = 6 / 24 = 0.25 A; P = 0.25² · 4 = 0.25 W.',
      )),
      hwOpen('hw5', L(
        'Nega reostat qarshiligi oshganda lampaning quvvati kamayadi? Formula orqali tushuntiring.',
        'Почему при увеличении сопротивления реостата мощность лампы уменьшается? Объясните по формуле.',
        'Why does the bulb’s power fall when the rheostat resistance is increased? Explain using the formula.',
      ), L(
        'P = I²·Rₗ. Rₗ o‘zgarmaydi, lekin reostat qarshiligi oshganda umumiy qarshilik ortadi va tok kamayadi. Quvvat tok kvadratiga bog‘liq, shuning uchun u tezroq kamayadi.',
        'P = I²·Rₗ. Rₗ не меняется, но с ростом сопротивления реостата общее сопротивление растёт и ток уменьшается. Мощность зависит от квадрата тока, поэтому она падает быстрее.',
        'P = I²·Rₗ. Rₗ stays the same, but as the rheostat resistance grows, the total resistance rises and the current falls. Power depends on the square of the current, so it drops faster.',
      )),
    ],
    durationMin: 15,
    level: 'intermediate',
    param: { label: L('Reostat qarshiligi', 'Сопротивление реостата', 'Rheostat resistance'), symbol: 'Rᵣ', unit: U.Ohm, min: 0, max: 20, step: 4, initial: 8, digits: 0 },
    columns: [
      { key: 'Rr', symbol: 'Rᵣ', unit: U.Ohm, digits: 0 },
      { key: 'I', symbol: 'I', unit: U.A, digits: 2 },
      { key: 'P', symbol: 'P', unit: L('W', 'Вт', 'W'), digits: 2 },
    ],
    measure: r => {
      const I = POWER_U / (POWER_R + r)
      return { Rr: r, I, P: I * I * POWER_R }
    },
    conclusion: L(
      'Reostat qarshiligi oshgan sari tok kamayadi, lampa quvvati esa tok kvadratiga mutanosib ravishda kamayadi. Quvvat P = I²·R formula bilan hisoblanadi.',
      'С ростом сопротивления реостата ток уменьшается, а мощность лампы падает пропорционально квадрату тока. Мощность вычисляется по формуле P = I²·R.',
      'As the rheostat resistance grows, the current falls and the bulb’s power drops in proportion to the square of the current. Power is calculated with P = I²·R.',
    ),
    minRows: 3,
  },
  {
    id: 'melting-ice',
    sim: 'melt',
    group: 'extra',
    grade: 8,
    order: 7,
    title: L('Muzning erishi: suyuqlanish issiqligi', 'Плавление льда: удельная теплота плавления', 'Melting ice: heat of fusion'),
    summary: L(
      'Muz bo‘lagini shisha stakanga solib gorelkada isiting. Muz massasi turlicha bo‘lganda erish vaqtini o‘lchab, suyuqlanish issiqligini toping.',
      'Положите кусок льда в стакан и нагревайте его горелкой. Измеряя время плавления при разных массах льда, найдите удельную теплоту плавления.',
      'Put an ice cube in a glass beaker and heat it with the burner. Measuring the melting time for different ice masses, find the heat of fusion.',
    ),
    task: L(
      'Muz massasining kamida 3 xil qiymatida erish vaqtini o‘lchang va λ = Q / m ni hisoblang.',
      'Измерьте время плавления льда хотя бы при 3 значениях массы и вычислите λ = Q / m.',
      'Measure the melting time for at least 3 ice masses and calculate λ = Q / m.',
    ),
    goals: [
      L('Muzning 0 °C da erishini tajribada ko‘rish', 'Увидеть на опыте, что лёд плавится при 0 °C', 'See on the experiment that ice melts at 0 °C'),
      L('Suyuqlanish issiqligini Q = λ·m formula orqali topish', 'Находить теплоту плавления по формуле Q = λ·m', 'Find the heat of fusion from Q = λ·m'),
    ],
    theory: [
      L(
        '**Suyuqlanish** — qattiq jismning suyuqlikka aylanishi. Kristall muz erish paytida 0 °C da o‘zgarmay turadi: alanga bergan issiqlik kristall panjarani buzishga sarflanadi.',
        '**Плавление** — переход твёрдого тела в жидкость. Кристаллический лёд при плавлении остаётся при 0 °C: подводимая теплота идёт на разрушение кристаллической решётки.',
        '**Melting** is the change of a solid into a liquid. Crystalline ice stays at 0 °C while it melts: the heat supplied goes into breaking the crystal lattice.',
      ),
      L(
        '**Suyuqlanish issiqligi** λ — erish haroratidagi 1 kg kristall jismni suyuqlikka aylantirish uchun kerak bo‘ladigan issiqlik. Muz uchun λ = 330 kJ/kg (3,3 · 10⁵ J/kg).',
        '**Удельная теплота плавления** λ — количество теплоты, необходимое, чтобы расплавить 1 кг кристаллического вещества при температуре плавления. Для льда λ = 330 кДж/кг (3,3 · 10⁵ Дж/кг).',
        'The **heat of fusion** λ is the heat needed to melt 1 kg of a crystalline substance at its melting point. For ice λ = 330 kJ/kg (3.3 · 10⁵ J/kg).',
      ),
    ],
    formula: 'Q = λ·m',
    formulas: [
      fx('Q = λ·m', L(
        'Q — erish uchun kerakli issiqlik (J), λ — suyuqlanish issiqligi (J/kg), m — massa (kg). 2 kg muz uchun Q = 330 · 2 = 660 kJ.',
        'Q — необходимая теплота (Дж), λ — теплота плавления (Дж/кг), m — масса (кг). Для 2 кг льда Q = 330 · 2 = 660 кДж.',
        'Q — heat needed (J), λ — heat of fusion (J/kg), m — mass (kg). For 2 kg of ice, Q = 330 · 2 = 660 kJ.',
      )),
      fx('t = Q / P', L(
        't — erish vaqti (s), P — gorelka quvvati (W). Gorelka 250 W bersa, 66 kJ issiqlik 264 s da yetkaziladi.',
        't — время плавления (с), P — мощность горелки (Вт). При мощности горелки 250 Вт 66 кДж теплоты передаётся за 264 с.',
        't — melting time (s), P — burner power (W). With a 250 W burner, 66 kJ of heat is delivered in 264 s.',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'Muzni eritish uchun kerakli issiqlik qaysi formula bilan hisoblanadi?',
        'По какой формуле вычисляется теплота, нужная для плавления льда?',
        'Which formula gives the heat needed to melt ice?',
      ), [
        L('Q = c·m·Δt', 'Q = c·m·Δt', 'Q = c·m·Δt'),
        L('Q = λ·m', 'Q = λ·m', 'Q = λ·m'),
        L('Q = m·v', 'Q = m·v', 'Q = m·v'),
        L('Q = F·s', 'Q = F·s', 'Q = F·s'),
      ], 1, L(
        'Erish uchun Q = λ·m, bu yerda λ — suyuqlanish issiqligi (muz uchun 330 kJ/kg). Q = c·m·Δt harorat o‘zgarganda ishlatiladi.',
        'Для плавления Q = λ·m, где λ — теплота плавления (для льда 330 кДж/кг). Формула Q = c·m·Δt используется при изменении температуры.',
        'For melting Q = λ·m, where λ is the heat of fusion (330 kJ/kg for ice). Q = c·m·Δt is used when the temperature changes.',
      )),
      hwNum('hw2', L(
        'Muz massasi 2 kg. Uni 0 °C da suvga aylantirish uchun necha kJ issiqlik kerak? (λ = 330 kJ/kg)',
        'Масса льда 2 кг. Сколько кДж теплоты нужно, чтобы превратить его в воду при 0 °C? (λ = 330 кДж/кг)',
        'The ice mass is 2 kg. How many kJ of heat are needed to turn it into water at 0 °C? (λ = 330 kJ/kg)',
      ), 660, 'kJ', 0.5, L(
        'Q = λ·m = 330 · 2 = 660 kJ.',
        'Q = λ·m = 330 · 2 = 660 кДж.',
        'Q = λ·m = 330 · 2 = 660 kJ.',
      )),
      hwNum('hw3', L(
        'Muzni eritish uchun 99 kJ issiqlik kerak bo‘ldi. Muzning massasi necha kg? (λ = 330 kJ/kg)',
        'На плавление льда ушло 99 кДж теплоты. Какова масса льда (кг)? (λ = 330 кДж/кг)',
        'Melting the ice took 99 kJ of heat. What is the mass of the ice (kg)? (λ = 330 kJ/kg)',
      ), 0.3, 'kg', 0.01, L(
        'm = Q / λ = 99 / 330 = 0,3 kg.',
        'm = Q / λ = 99 / 330 = 0,3 кг.',
        'm = Q / λ = 99 / 330 = 0.3 kg.',
      )),
      hwNum('hw4', L(
        'Gorelka 250 W quvvat beradi. 0,2 kg muzni eritish uchun necha sekund kerak? (λ = 330 kJ/kg)',
        'Горелка даёт мощность 250 Вт. Сколько секунд нужно, чтобы расплавить 0,2 кг льда? (λ = 330 кДж/кг)',
        'The burner gives 250 W. How many seconds are needed to melt 0.2 kg of ice? (λ = 330 kJ/kg)',
      ), 264, 's', 1, L(
        'Q = 330 · 0,2 = 66 kJ = 66 000 J; t = Q / P = 66 000 / 250 = 264 s.',
        'Q = 330 · 0,2 = 66 кДж = 66 000 Дж; t = Q / P = 66 000 / 250 = 264 с.',
        'Q = 330 · 0.2 = 66 kJ = 66 000 J; t = Q / P = 66 000 / 250 = 264 s.',
      )),
      hwOpen('hw5', L(
        'Nega muz erish paytida harorati 0 °C da o‘zgarmay turadi?',
        'Почему во время плавления температура льда остаётся равной 0 °C?',
        'Why does the temperature of the ice stay at 0 °C while it melts?',
      ), L(
        'Alanga bergan issiqlik muz molekulalarini kristall panjaradan ajratishga (eritishga) sarflanadi. Harorat esa ko‘tarilmaydi, chunki energiya molekulalar tezligini emas, balki holatini o‘zgartiradi.',
        'Подводимая теплота тратится на разрушение кристаллической решётки льда (плавление). Температура не растёт, потому что энергия меняет состояние вещества, а не скорость молекул.',
        'The heat supplied is spent on breaking the crystal lattice of the ice (melting). The temperature does not rise, because the energy changes the state of the substance rather than the speed of its molecules.',
      )),
    ],
    durationMin: 15,
    level: 'intermediate',
    param: { label: L('Muz massasi', 'Масса льда', 'Ice mass'), symbol: 'm', unit: U.g, min: 20, max: 100, step: 20, initial: 40, digits: 0 },
    columns: [
      { key: 'm', symbol: 'm', unit: U.g, digits: 0 },
      { key: 't', symbol: 't', unit: U.s, digits: 0 },
      { key: 'Q', symbol: 'Q', unit: U.kJ, digits: 1 },
      { key: 'lam', symbol: 'λ', unit: L('kJ/kg', 'кДж/кг', 'kJ/kg'), digits: 0 },
    ],
    measure: m => {
      const Q = MELT_LAMBDA * m // J: 330 J per gram of ice
      return { m, t: Q / MELT_P, Q: Q / 1000, lam: Q / m }
    },
    conclusion: L(
      'Muz massasi qancha katta bo‘lsa, erish vaqti shuncha uzun. Q / m nisbat hamma o‘lchashlarda bir xil: suyuqlanish issiqligi λ ≈ 330 kJ/kg.',
      'Чем больше масса льда, тем дольше он плавится. Отношение Q / m одинаково во всех опытах: теплота плавления λ ≈ 330 кДж/кг.',
      'The larger the ice mass, the longer it takes to melt. The ratio Q / m is the same in all measurements: the heat of fusion λ ≈ 330 kJ/kg.',
    ),
    minRows: 3,
  },
  {
    id: 'specific-heat',
    sim: 'joule',
    group: 'extra',
    grade: 8,
    order: 8,
    title: L('Suvning solishtirma issiqlik sig‘imi', 'Удельная теплоёмкость воды', 'Specific heat capacity of water'),
    summary: L(
      'Isitish spiralidagi tok turli kuchlanishlarda suvni isitadi. Ajralgan issiqlik va suv harorati o‘zgarishini o‘lchab, solishtirma issiqlik sig‘imini hisoblang.',
      'Ток через нагревательную спираль при разных напряжениях нагревает воду. Измерив выделившуюся теплоту и изменение температуры воды, вычислите удельную теплоёмкость.',
      'The current through the heating coil warms the water at different voltages. Measuring the heat released and the change in water temperature, calculate the specific heat capacity.',
    ),
    task: L(
      'Kamida 3 xil kuchlanishda Q va ΔT ni o‘lchang va c = Q / (m·ΔT) formula bilan hisoblang.',
      'Измерьте Q и ΔT хотя бы при 3 напряжениях и вычислите c = Q / (m·ΔT).',
      'Measure Q and ΔT at 3 or more voltages and calculate c = Q / (m·ΔT).',
    ),
    goals: [
      L('Solishtirma issiqlik sig‘imi tushunchasini o‘rganish', 'Изучить понятие удельной теплоёмкости', 'Learn the concept of specific heat capacity'),
      L('Suv uchun c ni tajribada topish', 'Найти c для воды на опыте', 'Find c for water by experiment'),
    ],
    theory: [
      L(
        '**Solishtirma issiqlik sig‘imi** c — 1 kg moddani 1 °C ga isitish uchun kerak bo‘ladigan issiqlik. Suv uchun c = 4200 J/(kg·°C).',
        '**Удельная теплоёмкость** c — количество теплоты, необходимое, чтобы нагреть 1 кг вещества на 1 °C. Для воды c = 4200 Дж/(кг·°C).',
        'The **specific heat capacity** c is the heat needed to warm 1 kg of a substance by 1 °C. For water c = 4200 J/(kg·°C).',
      ),
      L(
        'Spiralda ajralgan issiqlik Q = I²·R·t suvga o‘tadi va uning haroratini oshiradi. Kuchlanish oshganda Q ham, ΔT ham oshadi, lekin ularning nisbati Q / ΔT = c·m o‘zgarmaydi.',
        'Теплота, выделяющаяся в спирали, Q = I²·R·t, идёт на нагрев воды. С ростом напряжения растут и Q, и ΔT, но их отношение Q / ΔT = c·m не меняется.',
        'The heat released in the coil, Q = I²·R·t, goes into heating the water. As the voltage grows, both Q and ΔT grow, but their ratio Q / ΔT = c·m stays the same.',
      ),
    ],
    formula: 'c = Q / (m·ΔT)',
    formulas: [
      fx('c = Q / (m·ΔT)', L(
        'c — solishtirma issiqlik sig‘imi (J/(kg·°C)), Q — issiqlik (J), m — massa (kg), ΔT — harorat o‘zgarishi (°C). Masalan, Q = 4200 J, m = 0,1 kg, ΔT = 10 °C bo‘lsa, c = 4200 / (0,1 · 10) = 4200 J/(kg·°C).',
        'c — удельная теплоёмкость (Дж/(кг·°C)), Q — теплота (Дж), m — масса (кг), ΔT — изменение температуры (°C). Например, при Q = 4200 Дж, m = 0,1 кг, ΔT = 10 °C получаем c = 4200 / (0,1 · 10) = 4200 Дж/(кг·°C).',
        'c — specific heat capacity (J/(kg·°C)), Q — heat (J), m — mass (kg), ΔT — temperature change (°C). For example, with Q = 4200 J, m = 0.1 kg and ΔT = 10 °C, c = 4200 / (0.1 · 10) = 4200 J/(kg·°C).',
      )),
      fx('Q = I²·R·t', L(
        'Q — spiralda ajralgan issiqlik (J), I — tok kuchi (A), R — spiral qarshiligi (Ω), t — vaqt (s). Joule–Lens qonuni.',
        'Q — теплота, выделившаяся в спирали (Дж), I — сила тока (А), R — сопротивление спирали (Ом), t — время (с). Закон Джоуля–Ленца.',
        'Q — heat released in the coil (J), I — current (A), R — coil resistance (Ω), t — time (s). The Joule–Lenz law.',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'Solishtirma issiqlik sig‘imi qaysi formula bilan topiladi?',
        'По какой формуле находится удельная теплоёмкость?',
        'Which formula gives the specific heat capacity?',
      ), [
        L('c = Q / (m·ΔT)', 'c = Q / (m·ΔT)', 'c = Q / (m·ΔT)'),
        L('c = m / (Q·ΔT)', 'c = m / (Q·ΔT)', 'c = m / (Q·ΔT)'),
        L('c = Q·m·ΔT', 'c = Q·m·ΔT', 'c = Q·m·ΔT'),
        L('c = ΔT / (Q·m)', 'c = ΔT / (Q·m)', 'c = ΔT / (Q·m)'),
      ], 0, L(
        'c = Q / (m·ΔT): 1 kg moddani 1 °C ga isitish uchun kerak bo‘lgan issiqlik.',
        'c = Q / (m·ΔT): теплота, нужная, чтобы нагреть 1 кг вещества на 1 °C.',
        'c = Q / (m·ΔT): the heat needed to warm 1 kg of the substance by 1 °C.',
      )),
      hwNum('hw2', L(
        '100 g suvni 10 °C ga isitish uchun 4200 J issiqlik kerak. Suvning solishtirma issiqlik sig‘imi (J/(kg·°C))?',
        'Чтобы нагреть 100 г воды на 10 °C, нужно 4200 Дж теплоты. Удельная теплоёмкость воды (Дж/(кг·°C))?',
        'To warm 100 g of water by 10 °C, 4200 J of heat is needed. What is the specific heat capacity of water (J/(kg·°C))?',
      ), 4200, 'J/(kg·°C)', 10, L(
        'c = Q / (m·ΔT) = 4200 / (0,1 · 10) = 4200 J/(kg·°C).',
        'c = Q / (m·ΔT) = 4200 / (0,1 · 10) = 4200 Дж/(кг·°C).',
        'c = Q / (m·ΔT) = 4200 / (0.1 · 10) = 4200 J/(kg·°C).',
      )),
      hwNum('hw3', L(
        'Massasi 2 kg mis jism 10 °C ga isitildi, bunda 7,6 kJ issiqlik sarflandi. Misning solishtirma issiqlik sig‘imi (J/(kg·°C))?',
        'Медное тело массой 2 кг нагрели на 10 °C, затратив 7,6 кДж теплоты. Удельная теплоёмкость меди (Дж/(кг·°C))?',
        'A copper body of mass 2 kg was warmed by 10 °C using 7.6 kJ of heat. What is the specific heat capacity of copper (J/(kg·°C))?',
      ), 380, 'J/(kg·°C)', 1, L(
        'c = 7600 / (2 · 10) = 380 J/(kg·°C).',
        'c = 7600 / (2 · 10) = 380 Дж/(кг·°C).',
        'c = 7600 / (2 · 10) = 380 J/(kg·°C).',
      )),
      hwNum('hw4', L(
        '0,2 kg suvga 16,8 kJ issiqlik berildi. Suv necha °C ga isiydi? (c = 4200 J/(kg·°C))',
        'Воде массой 0,2 кг передали 16,8 кДж теплоты. На сколько °C нагреется вода? (c = 4200 Дж/(кг·°C))',
        'The water of mass 0.2 kg received 16.8 kJ of heat. By how many °C does it warm up? (c = 4200 J/(kg·°C))',
      ), 20, '°C', 0.1, L(
        'ΔT = Q / (c·m) = 16800 / (4200 · 0,2) = 20 °C.',
        'ΔT = Q / (c·m) = 16800 / (4200 · 0,2) = 20 °C.',
        'ΔT = Q / (c·m) = 16800 / (4200 · 0.2) = 20 °C.',
      )),
      hwOpen('hw5', L(
        'Nega c ni hisoblashda isitish kuchi o‘zgarsa ham natija bir xil chiqadi?',
        'Почему при изменении мощности нагрева результат для c получается одинаковым?',
        'Why does the result for c stay the same when the heating power changes?',
      ), L(
        'Q ham, ΔT ham tok kvadratiga proporsional o‘zgaradi. Ularning nisbati Q / ΔT = c·m o‘zgarmas, shuning uchun c ham o‘zgarmaydi.',
        'Q и ΔT оба пропорциональны квадрату тока. Их отношение Q / ΔT = c·m постоянно, поэтому c не меняется.',
        'Both Q and ΔT are proportional to the square of the current. Their ratio Q / ΔT = c·m is constant, so c does not change.',
      )),
    ],
    durationMin: 15,
    level: 'intermediate',
    param: { label: L('Kuchlanish', 'Напряжение', 'Voltage'), symbol: 'U', unit: U.V, min: 2, max: 12, step: 2, initial: 6, digits: 0 },
    columns: [
      { key: 'U', symbol: 'U', unit: U.V, digits: 0 },
      { key: 'Q', symbol: 'Q', unit: U.kJ, digits: 2 },
      { key: 'dT', symbol: 'ΔT', unit: U.C, digits: 2 },
      { key: 'c', symbol: 'c', unit: L('J/(kg·°C)', 'Дж/(кг·°C)', 'J/(kg·°C)'), digits: 0 },
    ],
    measure: u => {
      const I = u / JOULE_R
      const Q = I * I * JOULE_R * JOULE_T // J
      const dT = Q / (C_WATER * JOULE_M)
      return { U: u, Q: Q / 1000, dT, c: Q / (JOULE_M * dT) }
    },
    conclusion: L(
      'Turli kuchlanishlarda ham c ≈ 4200 J/(kg·°C) chiqdi: suvning solishtirma issiqlik sig‘imi isitish kuchiga bog‘liq emas.',
      'При всех напряжениях получилось c ≈ 4200 Дж/(кг·°C): удельная теплоёмкость воды не зависит от мощности нагрева.',
      'At all voltages c ≈ 4200 J/(kg·°C) came out: the specific heat capacity of water does not depend on the heating power.',
    ),
    minRows: 3,
  },
  {
    id: 'vaporization',
    sim: 'vapor',
    group: 'extra',
    grade: 8,
    order: 9,
    title: L('Suvning bug‘lanish issiqligi', 'Удельная теплота парообразования воды', 'Heat of vaporization of water'),
    summary: L(
      'Qaynayotgan suvni gorelkada turli massalarda bug‘latib, bug‘lanish vaqtini o‘lchang va solishtirma bug‘lanish issiqligini toping.',
      'Выпаривая кипящую воду разной массы на горелке, измерьте время парообразования и найдите удельную теплоту парообразования.',
      'Evaporate boiling water of different masses on the burner, measure the evaporation time and find the specific heat of vaporization.',
    ),
    task: L(
      'Suvning kamida 3 xil massasini bug‘latish vaqtini o‘lchang va L = Q / m ni hisoblang.',
      'Измерьте время выпаривания воды хотя бы для 3 разных масс и вычислите L = Q / m.',
      'Measure the evaporation time for at least 3 water masses and calculate L = Q / m.',
    ),
    goals: [
      L('Bug‘lanish 100 °C da sodir bo‘lishini tajribada ko‘rish', 'Увидеть на опыте, что кипение и парообразование идут при 100 °C', 'See on the experiment that boiling and evaporation happen at 100 °C'),
      L('Bug‘lanish issiqligini Q = L·m formula orqali topish', 'Находить теплоту парообразования по формуле Q = L·m', 'Find the heat of vaporization from Q = L·m'),
    ],
    theory: [
      L(
        '**Bug‘lanish** — suyuqlikning bug‘ga aylanishi. Qaynash paytida suv butun hajmida, 100 °C da (normal bosimda) bug‘ga aylanadi: alanga bergan issiqlik molekulalarni suyuqlikdan ajratishga sarflanadi, harorat o‘zgarmaydi.',
        '**Парообразование** — переход жидкости в пар. При кипении (при нормальном давлении, 100 °C) вода превращается в пар по всему объёму: подводимая теплота идёт на отрыв молекул от жидкости, температура не меняется.',
        '**Vaporization** is the change of a liquid into vapour. When water boils (at normal pressure, 100 °C) it turns into vapour throughout its volume: the heat supplied goes into separating the molecules from the liquid, and the temperature stays the same.',
      ),
      L(
        '**Solishtirma bug‘lanish issiqligi** L — 1 kg suyuqlikni o‘sha haroratda bug‘ga aylantirish uchun kerak bo‘ladigan issiqlik. Suv uchun L = 2260 kJ/kg (2,26 · 10⁶ J/kg).',
        '**Удельная теплота парообразования** L — количество теплоты, необходимое, чтобы превратить 1 кг жидкости в пар при той же температуре. Для воды L = 2260 кДж/кг (2,26 · 10⁶ Дж/кг).',
        'The **specific heat of vaporization** L is the heat needed to turn 1 kg of a liquid into vapour at the same temperature. For water L = 2260 kJ/kg (2.26 · 10⁶ J/kg).',
      ),
    ],
    formula: 'Q = L·m',
    formulas: [
      fx('Q = L·m', L(
        'Q — bug‘lanish uchun kerakli issiqlik (J), L — bug‘lanish issiqligi (J/kg), m — massa (kg). 1 kg suv uchun Q = 2260 kJ.',
        'Q — необходимая теплота (Дж), L — теплота парообразования (Дж/кг), m — масса (кг). Для 1 кг воды Q = 2260 кДж.',
        'Q — heat needed (J), L — heat of vaporization (J/kg), m — mass (kg). For 1 kg of water Q = 2260 kJ.',
      )),
      fx('t = Q / P', L(
        't — bug‘lanish vaqti (s), P — gorelka quvvati (W). Gorelka 250 W bersa, 100 g suv 904 s da bug‘lanadi.',
        't — время выпаривания (с), P — мощность горелки (Вт). При 250 Вт 100 г воды выкипят за 904 с.',
        't — evaporation time (s), P — burner power (W). With a 250 W burner, 100 g of water evaporates in 904 s.',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'Suvni 100 °C da bug‘latish uchun issiqlik qaysi formula bilan hisoblanadi?',
        'По какой формуле вычисляется теплота, нужная для выпаривания воды при 100 °C?',
        'Which formula gives the heat needed to evaporate water at 100 °C?',
      ), [
        L('Q = c·m·Δt', 'Q = c·m·Δt', 'Q = c·m·Δt'),
        L('Q = L·m', 'Q = L·m', 'Q = L·m'),
        L('Q = λ·m', 'Q = λ·m', 'Q = λ·m'),
        L('Q = m·g·h', 'Q = m·g·h', 'Q = m·g·h'),
      ], 1, L(
        'Bug‘lanish uchun Q = L·m, bu yerda L — bug‘lanish issiqligi. Q = c·m·Δt harorat o‘zgarganda, Q = λ·m esa erishda ishlatiladi.',
        'Для парообразования Q = L·m, где L — теплота парообразования. Q = c·m·Δt используется при изменении температуры, Q = λ·m — при плавлении.',
        'For vaporization Q = L·m, where L is the heat of vaporization. Q = c·m·Δt is used when the temperature changes, and Q = λ·m for melting.',
      )),
      hwNum('hw2', L(
        '1 kg suvni 100 °C da bug‘latish uchun necha MJ issiqlik kerak? (L = 2260 kJ/kg)',
        'Сколько МДж теплоты нужно, чтобы выпарить 1 кг воды при 100 °C? (L = 2260 кДж/кг)',
        'How many MJ of heat are needed to evaporate 1 kg of water at 100 °C? (L = 2260 kJ/kg)',
      ), 2.26, 'MJ', 0.01, L(
        'Q = L·m = 2260 · 1 = 2260 kJ = 2,26 MJ.',
        'Q = L·m = 2260 · 1 = 2260 кДж = 2,26 МДж.',
        'Q = L·m = 2260 · 1 = 2260 kJ = 2.26 MJ.',
      )),
      hwNum('hw3', L(
        'Gorelka 250 W quvvat beradi. 100 g suv 100 °C da necha sekundda bug‘lanadi? (L = 2260 kJ/kg)',
        'Горелка даёт мощность 250 Вт. За сколько секунд выкипят 100 г воды при 100 °C? (L = 2260 кДж/кг)',
        'The burner gives 250 W. How many seconds will 100 g of water at 100 °C take to evaporate? (L = 2260 kJ/kg)',
      ), 904, 's', 1, L(
        'Q = 2260 · 0,1 = 226 kJ = 226 000 J; t = Q / P = 226 000 / 250 = 904 s.',
        'Q = 2260 · 0,1 = 226 кДж = 226 000 Дж; t = Q / P = 226 000 / 250 = 904 с.',
        'Q = 2260 · 0.1 = 226 kJ = 226 000 J; t = Q / P = 226 000 / 250 = 904 s.',
      )),
      hwNum('hw4', L(
        'Suvni bug‘latish uchun 678 kJ issiqlik sarflandi. Bug‘langan suvning massasi necha kg? (L = 2260 kJ/kg)',
        'На выпаривание воды ушло 678 кДж теплоты. Какова масса выпаренной воды (кг)? (L = 2260 кДж/кг)',
        'Evaporating the water took 678 kJ of heat. What is the mass of the evaporated water (kg)? (L = 2260 kJ/kg)',
      ), 0.3, 'kg', 0.01, L(
        'm = Q / L = 678 / 2260 = 0,3 kg.',
        'm = Q / L = 678 / 2260 = 0,3 кг.',
        'm = Q / L = 678 / 2260 = 0.3 kg.',
      )),
      hwOpen('hw5', L(
        'Nega qaynayotgan suv bug‘lanayotganda harorati 100 °C da o‘zgarmaydi?',
        'Почему температура кипящей воды во время парообразования остаётся равной 100 °C?',
        'Why does the temperature of boiling water stay at 100 °C while it evaporates?',
      ), L(
        'Alanga bergan issiqlik suvni bug‘ga aylantirishga sarflanadi: molekulalar suyuqlikdan ajralib chiqadi. Harorat o‘zgarmaydi, chunki energiya molekulalarning tezligini emas, holatini o‘zgartiradi.',
        'Подводимая теплота тратится на превращение воды в пар: молекулы отрываются от жидкости. Температура не меняется, потому что энергия меняет состояние вещества, а не скорость молекул.',
        'The heat supplied is spent on turning the water into vapour: the molecules break away from the liquid. The temperature does not change, because the energy changes the state of the substance rather than the speed of its molecules.',
      )),
    ],
    durationMin: 15,
    level: 'intermediate',
    param: { label: L('Suv massasi', 'Масса воды', 'Water mass'), symbol: 'm', unit: U.g, min: 20, max: 100, step: 20, initial: 40, digits: 0 },
    columns: [
      { key: 'm', symbol: 'm', unit: U.g, digits: 0 },
      { key: 't', symbol: 't', unit: U.s, digits: 0 },
      { key: 'Q', symbol: 'Q', unit: U.kJ, digits: 1 },
      { key: 'L', symbol: 'L', unit: L('kJ/kg', 'кДж/кг', 'kJ/kg'), digits: 0 },
    ],
    measure: m => {
      const Q = VAPOR_L * m // J: 2260 J per gram of water
      return { m, t: Q / MELT_P, Q: Q / 1000, L: Q / m }
    },
    conclusion: L(
      'Suv massasi qancha katta bo‘lsa, bug‘lanish vaqti shuncha uzun. Q / m nisbat hamma o‘lchashlarda bir xil: bug‘lanish issiqligi L ≈ 2260 kJ/kg.',
      'Чем больше масса воды, тем дольше она выкипает. Отношение Q / m одинаково во всех опытах: теплота парообразования L ≈ 2260 кДж/кг.',
      'The larger the water mass, the longer it takes to evaporate. The ratio Q / m is the same in all measurements: the heat of vaporization L ≈ 2260 kJ/kg.',
    ),
    minRows: 3,
  },
  {
    id: 'combustion',
    sim: 'fuel',
    group: 'extra',
    grade: 8,
    order: 10,
    title: L('Spirtning solishtirma yonish issiqligi', 'Удельная теплота сгорания спирта', 'Specific heat of combustion of alcohol'),
    summary: L(
      'Spirt lampani suv stakani ostida yoqing. Yonilg‘i massasi turlicha bo‘lganda suv haroratining ortishini o‘lchab, spirtning yonish issiqligini hisoblang.',
      'Зажгите спиртовку под стаканом с водой. Измеряя рост температуры воды при разной массе сгоревшего спирта, вычислите теплоту сгорания спирта.',
      'Light the spirit lamp under a beaker of water. Measuring the rise of the water temperature for different masses of burnt alcohol, calculate the heat of combustion of alcohol.',
    ),
    task: L(
      'Yonilg‘ining kamida 3 xil massasida suv haroratining ortishini o‘lchang va q = Q / m formula bilan yonish issiqligini hisoblang.',
      'Измерьте рост температуры воды хотя бы при 3 массах сгоревшего топлива и вычислите теплоту сгорания q = Q / m.',
      'Measure the rise of the water temperature for at least 3 masses of burnt fuel and calculate the heat of combustion q = Q / m.',
    ),
    goals: [
      L('Yonish paytida ajraladigan issiqlik suvga o‘tishini tajribada ko‘rish', 'Увидеть на опыте, что выделившееся при горении тепло передаётся воде', 'See on the experiment that the heat released in burning passes to the water'),
      L('Solishtirma yonish issiqligini q = Q / m formula orqali topish', 'Находить удельную теплоту сгорания по формуле q = Q / m', 'Find the specific heat of combustion from q = Q / m'),
    ],
    theory: [
      L(
        '**Yonish issiqligi** — yonilg‘ining 1 kg massasi to‘liq yonganda ajraladigan issiqlik. Spirt uchun q = 27 MJ/kg (27 · 10⁶ J/kg).',
        '**Теплота сгорания** — количество теплоты, которое выделяется при полном сгорании 1 кг топлива. Для спирта q = 27 МДж/кг (27 · 10⁶ Дж/кг).',
        '**Heat of combustion** is the heat released when 1 kg of fuel burns completely. For alcohol q = 27 MJ/kg (27 · 10⁶ J/kg).',
      ),
      L(
        'Ajralgan issiqlik suvga o‘tadi va uni isitadi. Masalan, 1 g spirt yonganda 100 g suv ≈ 64 °C ga isiydi (ideal holat: issiqlik yo‘qotilishi hisobga olinmagan).',
        'Выделившаяся теплота передаётся воде и нагревает её. Например, при сгорании 1 г спирта 100 г воды нагреются примерно на 64 °C (идеальный случай: потери теплоты не учитываются).',
        'The heat released goes into the water and warms it. For example, when 1 g of alcohol burns, 100 g of water warms by about 64 °C (ideal case: heat losses are not counted).',
      ),
    ],
    formula: 'q = Q / m',
    formulas: [
      fx('q = Q / m', L(
        'q — solishtirma yonish issiqligi (J/kg), Q — ajralgan issiqlik (J), m — yonilg‘i massasi (kg). 1 g spirt uchun Q = 27 kJ.',
        'q — удельная теплота сгорания (Дж/кг), Q — выделившаяся теплота (Дж), m — масса топлива (кг). Для 1 г спирта Q = 27 кДж.',
        'q — specific heat of combustion (J/kg), Q — heat released (J), m — fuel mass (kg). For 1 g of alcohol, Q = 27 kJ.',
      )),
      fx('Q = c·m·Δt', L(
        'Suvga o‘tgan issiqlik: c = 4200 J/(kg·°C), m — suv massasi (kg), Δt — harorat o‘zgarishi (°C). 100 g suv 64 °C ga isisa, Q = 4200 · 0,1 · 64 ≈ 27 kJ.',
        'Теплота, переданная воде: c = 4200 Дж/(кг·°C), m — масса воды (кг), Δt — изменение температуры (°C). Если 100 г воды нагрелись на 64 °C, Q = 4200 · 0,1 · 64 ≈ 27 кДж.',
        'Heat passed to the water: c = 4200 J/(kg·°C), m — water mass (kg), Δt — temperature change (°C). If 100 g of water warms by 64 °C, Q = 4200 · 0.1 · 64 ≈ 27 kJ.',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'Yonish issiqligi qaysi formula bilan hisoblanadi?',
        'По какой формуле вычисляется теплота сгорания?',
        'Which formula gives the heat of combustion?',
      ), [
        L('q = Q / m', 'q = Q / m', 'q = Q / m'),
        L('q = m / Q', 'q = m / Q', 'q = m / Q'),
        L('q = Q·m', 'q = Q·m', 'q = Q·m'),
        L('q = c·m·Δt', 'q = c·m·Δt', 'q = c·m·Δt'),
      ], 0, L(
        'q = Q / m: 1 kg yonilg‘i to‘liq yonganda ajraladigan issiqlik. q = c·m·Δt — suvga o‘tgan issiqlik, u yonish issiqligi emas.',
        'q = Q / m: теплота, выделяющаяся при полном сгорании 1 кг топлива. q = c·m·Δt — теплота, переданная воде, а не теплота сгорания.',
        'q = Q / m: the heat released when 1 kg of fuel burns completely. q = c·m·Δt is the heat passed to the water, not the heat of combustion.',
      )),
      hwNum('hw2', L(
        '2 kg spirt to‘liq yonganda necha MJ issiqlik ajraladi? (q = 27 MJ/kg)',
        'Сколько МДж теплоты выделится при полном сгорании 2 кг спирта? (q = 27 МДж/кг)',
        'How many MJ of heat are released when 2 kg of alcohol burns completely? (q = 27 MJ/kg)',
      ), 54, 'MJ', 0.1, L(
        'Q = q·m = 27 · 2 = 54 MJ.',
        'Q = q·m = 27 · 2 = 54 МДж.',
        'Q = q·m = 27 · 2 = 54 MJ.',
      )),
      hwNum('hw3', L(
        '10 g spirt to‘liq yonganda necha kJ issiqlik ajraladi? (q = 27 MJ/kg)',
        'Сколько кДж теплоты выделится при полном сгорании 10 г спирта? (q = 27 МДж/кг)',
        'How many kJ of heat are released when 10 g of alcohol burns completely? (q = 27 MJ/kg)',
      ), 270, 'kJ', 1, L(
        'Q = q·m = 27 · 10⁶ · 0,01 = 270 000 J = 270 kJ.',
        'Q = q·m = 27 · 10⁶ · 0,01 = 270 000 Дж = 270 кДж.',
        'Q = q·m = 27 · 10⁶ · 0.01 = 270 000 J = 270 kJ.',
      )),
      hwNum('hw4', L(
        '200 g suv 27 kJ issiqlik oldi. Suv necha °C ga isiydi? (c = 4200 J/(kg·°C))',
        'Воде массой 200 г передали 27 кДж теплоты. На сколько °C нагреется вода? (c = 4200 Дж/(кг·°C))',
        'The water of mass 200 g received 27 kJ of heat. By how many °C does it warm up? (c = 4200 J/(kg·°C))',
      ), 32.1, '°C', 0.1, L(
        'Δt = Q / (c·m) = 27 000 / (4200 · 0,2) ≈ 32,1 °C.',
        'Δt = Q / (c·m) = 27 000 / (4200 · 0,2) ≈ 32,1 °C.',
        'Δt = Q / (c·m) = 27 000 / (4200 · 0.2) ≈ 32.1 °C.',
      )),
      hwOpen('hw5', L(
        'Nega haqiqiy tajribada topilgan yonish issiqligi jadvaldagidan kichik chiqadi?',
        'Почему в реальном опыте найденная теплота сгорания получается меньше табличной?',
        'Why does a real experiment give a heat of combustion smaller than the table value?',
      ), L(
        'Alanganing bir qismi idish va havoga tarqalib ketadi, shuning uchun suvga faqat bir qismi o‘tadi. Modelda yo‘qotish hisobga olinmagan, shuning uchun natija 27 MJ/kg ga teng chiqadi.',
        'Часть пламени тепла уходит в стакан и в воздух, поэтому воде передаётся только часть теплоты. В модели потери не учитываются, поэтому результат равен 27 МДж/кг.',
        'Part of the flame’s heat is lost to the beaker and the air, so only part of it goes into the water. The model does not count these losses, so the result is 27 MJ/kg.',
      )),
    ],
    durationMin: 15,
    level: 'intermediate',
    param: { label: L('Yonilg‘i massasi Δm', 'Масса сгоревшего топлива Δm', 'Mass of burnt fuel Δm'), symbol: 'Δm', unit: U.g, min: 0.2, max: 1, step: 0.2, initial: 0.4, digits: 1 },
    columns: [
      { key: 'dm', symbol: 'Δm', unit: U.g, digits: 1 },
      { key: 'dT', symbol: 'ΔT', unit: U.C, digits: 1 },
      { key: 'Q', symbol: 'Q', unit: U.kJ, digits: 1 },
      { key: 'q', symbol: 'q', unit: L('MJ/kg', 'МДж/кг', 'MJ/kg'), digits: 1 },
    ],
    measure: m => {
      const dT = (FUEL_Q * (m / 1000)) / (C_WATER * FUEL_MW) // rise of the water temperature, °C
      const Qw = C_WATER * FUEL_MW * dT // J, heat taken by the water
      return { dm: m, dT, Q: Qw / 1000, q: Qw / (m / 1000) / 1e6 }
    },
    conclusion: L(
      'Yonilg‘i massasi ortgani sari suv harorati shuncha ko‘p ortadi, lekin Q / m nisbat hamma o‘lchashlarda bir xil: spirtning yonish issiqligi q ≈ 27 MJ/kg.',
      'С ростом массы топлива температура воды растёт, но отношение Q / m одинаково во всех опытах: теплота сгорания спирта q ≈ 27 МДж/кг.',
      'As the fuel mass grows, the water temperature rises more, but the ratio Q / m is the same in all measurements: the heat of combustion of alcohol q ≈ 27 MJ/kg.',
    ),
    minRows: 3,
  },
  {
    id: 'heat-balance',
    sim: 'balance',
    group: 'extra',
    grade: 8,
    order: 11,
    title: L('Issiqlik balansi: alyuminiy jism va sovuq suv', 'Тепловой баланс: алюминиевое тело и холодная вода', 'Heat balance: aluminium body and cold water'),
    summary: L(
      'Qaynoq suvda 100 °C gacha isitilgan alyuminiy jismni kalorimetrdagi sovuq suvga tushiring. Aralashma haroratini o‘lchab, issiqlik balansi tenglamasidan alyuminiyning solishtirma issiqlik sig‘imini toping.',
      'Опустите алюминиевое тело, нагретое в кипящей воде до 100 °C, в холодную воду калориметра. Измерив температуру смеси, найдите удельную теплоёмкость алюминия из уравнения теплового баланса.',
      'Drop an aluminium body heated to 100 °C in boiling water into the cold water of the calorimeter. Measuring the temperature of the mixture, find the specific heat capacity of aluminium from the heat balance equation.',
    ),
    task: L(
      'Alyuminiy jismning kamida 3 xil massasida aralashma haroratini o‘lchang va Q₁ = Q₂ tenglamasidan c ni hisoblang.',
      'Измерьте температуру смеси хотя бы при 3 массах алюминиевого тела и вычислите c из уравнения Q₁ = Q₂.',
      'Measure the temperature of the mixture for at least 3 masses of the aluminium body and calculate c from Q₁ = Q₂.',
    ),
    goals: [
      L('Issiqlik balansi tenglamasini tajribada tekshirish', 'Проверить уравнение теплового баланса на опыте', 'Check the heat balance equation by experiment'),
      L('Noma’lum jismning solishtirma issiqlik sig‘imini topish', 'Найти удельную теплоёмкость неизвестного тела', 'Find the specific heat capacity of an unknown body'),
    ],
    theory: [
      L(
        '**Issiqlik balansi** — yopiq sistemada issiqlik issiq jismdan sovuq jismga o‘tadi. Harorat tenglashguncha issiq jism bergan issiqlik sovuq jism olgan issiqlikka teng: Q₁ = Q₂ (issiqlik yo‘qotilishi hisobga olinmasa).',
        '**Тепловой баланс** — в замкнутой системе теплота переходит от горячего тела к холодному. До выравнивания температур теплота, отданная горячим телом, равна теплоте, полученной холодным: Q₁ = Q₂ (если потери не учитываются).',
        '**Heat balance**: in a closed system heat passes from the hot body to the cold one. Until the temperatures equalise, the heat given up by the hot body equals the heat taken by the cold one: Q₁ = Q₂ (if losses are neglected).',
      ),
      L(
        'Jism suvga tushgach, ikkalasining harorati t gacha tenglashadi. Alyuminiy (100 °C) sovuydi, suv (20 °C) isidi: c_al · m · (100 − t) = c_suv · m_suv · (t − 20).',
        'Когда тело опущено в воду, их температуры выравниваются до t. Алюминий (100 °C) остывает, вода (20 °C) нагревается: c_al · m · (100 − t) = c_вода · m_вода · (t − 20).',
        'When the body is in the water, both temperatures equalise at t. The aluminium (100 °C) cools and the water (20 °C) warms: c_al · m · (100 − t) = c_water · m_water · (t − 20).',
      ),
    ],
    formula: 'Q₁ = Q₂',
    formulas: [
      fx('Q₁ = Q₂', L(
        'Q₁ — issiq jism sovuganda bergan issiqlik, Q₂ — sovuq suv isiganda olgan issiqlik. Ularning tengligi issiqlik balansi tenglamasi.',
        'Q₁ — теплота, отданная горячим телом при остывании, Q₂ — теплота, полученная водой при нагревании. Их равенство — уравнение теплового баланса.',
        'Q₁ — heat given up by the hot body while it cools, Q₂ — heat taken by the water while it warms. Their equality is the heat balance equation.',
      )),
      fx('c = c_suv·m_suv·(t − 20) / (m·(100 − t))', L(
        'c — jismning solishtirma issiqlik sig‘imi (J/(kg·°C)). Masalan, m_suv = 0,1 kg, m = 0,05 kg, t = 28 °C bo‘lsa, c = 4200 · 0,1 · 8 / (0,05 · 72) ≈ 930 J/(kg·°C).',
        'c — удельная теплоёмкость тела (Дж/(кг·°C)). Например, при m_вода = 0,1 кг, m = 0,05 кг, t = 28 °C получаем c = 4200 · 0,1 · 8 / (0,05 · 72) ≈ 930 Дж/(кг·°C).',
        'c — specific heat capacity of the body (J/(kg·°C)). For example, with m_water = 0.1 kg, m = 0.05 kg and t = 28 °C, c = 4200 · 0.1 · 8 / (0.05 · 72) ≈ 930 J/(kg·°C).',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'Issiqlik balansi tenglamasi qaysi?',
        'Какое уравнение описывает тепловой баланс?',
        'Which equation is the heat balance equation?',
      ), [
        L('Q₁ = Q₂', 'Q₁ = Q₂', 'Q₁ = Q₂'),
        L('Q₁ = 2·Q₂', 'Q₁ = 2·Q₂', 'Q₁ = 2·Q₂'),
        L('Q₁ · Q₂ = 1', 'Q₁ · Q₂ = 1', 'Q₁ · Q₂ = 1'),
        L('Q₁ = 0', 'Q₁ = 0', 'Q₁ = 0'),
      ], 0, L(
        'Yo‘qotish bo‘lmasa, issiq jism bergan issiqlik sovuq jism olgan issiqlikka teng: Q₁ = Q₂.',
        'Без потерь теплота, отданная горячим телом, равна теплоте, полученной холодным: Q₁ = Q₂.',
        'Without losses the heat given up by the hot body equals the heat taken by the cold one: Q₁ = Q₂.',
      )),
      hwNum('hw2', L(
        '0,1 kg suv 20 °C da. 0,2 kg metall jism 100 °C dan suvga tushirildi, aralashma harorati 25 °C bo‘ldi. Jismning solishtirma issiqlik sig‘imi (J/(kg·°C))?',
        'В 0,1 кг воды при 20 °C опустили 0,2 кг металлического тела, нагретого до 100 °C. Температура смеси стала 25 °C. Удельная теплоёмкость тела (Дж/(кг·°C))?',
        'A 0.2 kg metal body at 100 °C is dropped into 0.1 kg of water at 20 °C. The mixture reaches 25 °C. What is the specific heat capacity of the body (J/(kg·°C))?',
      ), 140, 'J/(kg·°C)', 2, L(
        'Q₂ = 4200 · 0,1 · 5 = 2100 J; Q₁ = c · 0,2 · 75; c = 2100 / 15 = 140 J/(kg·°C).',
        'Q₂ = 4200 · 0,1 · 5 = 2100 Дж; Q₁ = c · 0,2 · 75; c = 2100 / 15 = 140 Дж/(кг·°C).',
        'Q₂ = 4200 · 0.1 · 5 = 2100 J; Q₁ = c · 0.2 · 75; c = 2100 / 15 = 140 J/(kg·°C).',
      )),
      hwNum('hw3', L(
        'Issiq (80 °C) va sovuq (20 °C) suvdan 0,5 kg dan aralashtirildi. Aralashma harorati necha °C?',
        'Смешали по 0,5 кг горячей (80 °C) и холодной (20 °C) воды. Какова температура смеси (°C)?',
        'Equal masses of 0.5 kg hot water (80 °C) and cold water (20 °C) are mixed. What is the temperature of the mixture (°C)?',
      ), 50, '°C', 0.1, L(
        't = (0,5 · 80 + 0,5 · 20) / (0,5 + 0,5) = 50 °C.',
        't = (0,5 · 80 + 0,5 · 20) / (0,5 + 0,5) = 50 °C.',
        't = (0.5 · 80 + 0.5 · 20) / (0.5 + 0.5) = 50 °C.',
      )),
      hwNum('hw4', L(
        'Sovuq suv 10 °C dan 30 °C gacha isidi. Issiq suv 80 °C dan 60 °C gacha soviganda shuncha issiqlik berdi. Sovuq suv massasi 0,2 kg bo‘lsa, issiq suv massasi necha kg?',
        'Холодная вода нагрелась с 10 °C до 30 °C. Горячая вода остыла с 80 °C до 60 °C, отдав столько же теплоты. Масса холодной воды 0,2 кг. Какова масса горячей воды (кг)?',
        'Cold water warmed from 10 °C to 30 °C. Hot water cooled from 80 °C to 60 °C, giving the same amount of heat. The cold water is 0.2 kg. What is the mass of the hot water (kg)?',
      ), 0.2, 'kg', 0.01, L(
        'Q = 4200 · 0,2 · 20 = 16 800 J; m = Q / (4200 · 20) = 0,2 kg.',
        'Q = 4200 · 0,2 · 20 = 16 800 Дж; m = Q / (4200 · 20) = 0,2 кг.',
        'Q = 4200 · 0.2 · 20 = 16 800 J; m = Q / (4200 · 20) = 0.2 kg.',
      )),
      hwOpen('hw5', L(
        'Nega aralashma haroratini o‘lchashda issiqlik yo‘qotishlarini hisobga olish kerak?',
        'Почему при измерении температуры смеси нужно учитывать потери теплоты?',
        'Why must heat losses be taken into account when measuring the temperature of the mixture?',
      ), L(
        'Idish va havoga issiqlik tarqaladi, shuning uchun issiq jism bergan issiqlikning bir qismi sovuq suvga o‘tmaydi. Shu sababli haqiqiy natija modeldagidan biroz farq qiladi; modelda yo‘qotish nol deb olingan.',
        'Теплота уходит в стакан и в воздух, поэтому часть теплоты горячего тела не переходит к холодной воде. Поэтому реальный результат немного отличается от модельного, где потери приняты равными нулю.',
        'Heat escapes to the vessel and the air, so part of the heat given up by the hot body does not reach the cold water. The real result therefore differs a little from the model, where losses are taken as zero.',
      )),
    ],
    durationMin: 15,
    level: 'intermediate',
    param: { label: L('Alyuminiy jism massasi', 'Масса алюминиевого тела', 'Aluminium body mass'), symbol: 'm', unit: U.g, min: 20, max: 100, step: 20, initial: 40, digits: 0 },
    columns: [
      { key: 'm', symbol: 'm', unit: U.g, digits: 0 },
      { key: 't', symbol: 't', unit: U.C, digits: 1 },
      { key: 'c', symbol: 'c', unit: L('J/(kg·°C)', 'Дж/(кг·°C)', 'J/(kg·°C)'), digits: 0 },
    ],
    measure: m => {
      const mKg = m / 1000
      const t = (C_WATER * BAL_MW * BAL_TW + BAL_C_AL * mKg * BAL_TJ) / (C_WATER * BAL_MW + BAL_C_AL * mKg) // final temperature, °C
      const c = (C_WATER * BAL_MW * (t - BAL_TW)) / (mKg * (BAL_TJ - t)) // from Q1 = Q2
      return { m, t, c }
    },
    conclusion: L(
      'Alyuminiy massasi qanday bo‘lmasin, hisoblangan c ≈ 920 J/(kg·°C) chiqdi: issiqlik balansi tenglamasi (Q₁ = Q₂) to‘g‘ri ishlaydi.',
      'При любой массе алюминия получилось c ≈ 920 Дж/(кг·°C): уравнение теплового баланса Q₁ = Q₂ выполняется.',
      'For any aluminium mass the calculated c ≈ 920 J/(kg·°C) came out: the heat balance equation Q₁ = Q₂ holds.',
    ),
    minRows: 3,
  },
]
