/**
 * Grade 11 physics labs: the lab works of the textbook (resonance in an AC circuit, diffraction grating, illuminance)
 * and extra experiments on electromagnetic induction. Stage art for these sims lives in physics/sims.tsx; apparatus
 * lists in index.ts (LAB_PARTS).
 */
import type { PhysicsLab } from './index'
import { F as fx, L, U, hwChoice, hwNum, hwOpen } from './shared'

/** Induction constant: the EMF of one turn at 1 cm/s is IND_K mV (ε = IND_K · N · v). */
export const IND_K = 0.005
/** Turns of the coil in the speed lab ("induction-speed"). */
export const IND_N = 100
/** Magnet speed (cm/s) in the turns lab ("induction-turns"). */
export const IND_V = 20

/** Series R, L, C circuit fed by an audio generator (topic 19): effective voltage (V), resistance (Ω), inductance (H), capacitance (F). */
export const RES_U = 5
export const RES_R = 50
export const RES_L = 0.25
export const RES_C = 4e-6
/** Reactances and impedance (Ω), current (mA) at the frequency f (Hz). */
export function rlc(f: number) {
  const xl = 2 * Math.PI * f * RES_L
  const xc = 1 / (2 * Math.PI * f * RES_C)
  const z = Math.sqrt(RES_R ** 2 + (xl - xc) ** 2)
  return { xl, xc, z, I: (RES_U / z) * 1000 }
}

/** Diffraction grating (topic 26): period d (mm, 100 slits per mm); wavelengths (µm) of the red and violet edges of the spectrum. */
export const GRATING_D = 0.01
export const LAMBDA_RED = 0.76
export const LAMBDA_VIOLET = 0.4
/** Distance b (cm) on the scale from the slit to the first-order line of wavelength λ (µm), the grating a cm from the scale. */
export const gratingB = (a: number, lambda: number) => a * Math.tan(Math.asin((lambda / 1000) / GRATING_D))

/** Illuminance (topic 31): luminous intensity of one lamp (cd), distance from the lamps to the photocell (m). */
export const LUX_I1 = 25
export const LUX_R = 0.5

const HZ = L('Gs', 'Гц', 'Hz')
const MA = L('mA', 'мА', 'mA')
const MKM = L('mkm', 'мкм', 'µm')
const CD = L('kd', 'кд', 'cd')
const LX = L('lk', 'лк', 'lx')

export const grade11Labs: PhysicsLab[] = [
  // ───────────── laboratory works of the textbook ─────────────
  {
    id: 'ac-resonance',
    sim: 'resonance',
    group: 'textbook',
    grade: 11,
    topic: 19,
    order: 1,
    title: L('O‘zgaruvchan tok zanjirida rezonans hodisasini o‘rganish', 'Изучение явления резонанса в цепи переменного тока', 'Studying resonance in an alternating-current circuit'),
    summary: L(
      'G‘altak, kondensator va milliampermetrni tovush generatoriga ketma-ket ulang. Generator chastotasini o‘zgartirib, tok kuchi qaysi chastotada eng katta bo‘lishini — rezonans hodisasini kuzating.',
      'Соедините последовательно катушку, конденсатор и миллиамперметр со звуковым генератором. Меняя частоту генератора, найдите, при какой частоте сила тока наибольшая, — пронаблюдайте резонанс.',
      'Connect a coil, a capacitor and a milliammeter in series with an audio generator. Change the generator frequency and find the frequency at which the current is largest — observe resonance.',
    ),
    task: L(
      'Generator chastotasining kamida 5 qiymatida tok kuchini o‘lchang. Tok eng katta bo‘lgan chastotani toping va uni Tomson formulasi bo‘yicha hisoblangan f₀ bilan taqqoslang.',
      'Измерьте силу тока хотя бы при 5 значениях частоты генератора. Найдите частоту, при которой ток наибольший, и сравните её с f₀ по формуле Томсона.',
      'Measure the current for at least 5 generator frequencies. Find the frequency with the largest current and compare it with f₀ from Thomson’s formula.',
    ),
    goals: [
      L('Induktiv va sig‘im qarshiliklarining chastotaga bog‘liqligini ko‘rish', 'Увидеть, как индуктивное и ёмкостное сопротивления зависят от частоты', 'See how the inductive and capacitive reactances depend on the frequency'),
      L('Rezonans chastotasini tajribada topib, Tomson formulasi bilan taqqoslash', 'Найти резонансную частоту на опыте и сравнить её с формулой Томсона', 'Find the resonance frequency by experiment and compare it with Thomson’s formula'),
    ],
    theory: [
      L(
        'O‘zgaruvchan tok zanjirida g‘altak va kondensator ham tokka qarshilik ko‘rsatadi. G‘altakning **induktiv qarshiligi** X_L = 2π·f·L chastota ortishi bilan ortadi, kondensatorning **sig‘im qarshiligi** X_C = 1 / (2π·f·C) esa kamayadi.',
        'В цепи переменного тока сопротивление току оказывают и катушка, и конденсатор. **Индуктивное сопротивление** катушки X_L = 2π·f·L растёт с частотой, а **ёмкостное сопротивление** конденсатора X_C = 1 / (2π·f·C) уменьшается.',
        'In an AC circuit a coil and a capacitor also oppose the current. The coil’s **inductive reactance** X_L = 2π·f·L grows with the frequency, while the capacitor’s **capacitive reactance** X_C = 1 / (2π·f·C) falls.',
      ),
      L(
        'Ketma-ket ulangan R, L, C zanjirning to‘liq qarshiligi Z = √(R² + (X_L − X_C)²). Ma’lum bir chastotada X_L = X_C bo‘ladi: reaktiv qarshiliklar bir-birini yo‘qotadi, to‘liq qarshilik eng kichik (Z = R), tok kuchi esa eng katta bo‘ladi. Bu hodisa **rezonans** deyiladi.',
        'Полное сопротивление последовательной цепи R, L, C: Z = √(R² + (X_L − X_C)²). При некоторой частоте X_L = X_C: реактивные сопротивления компенсируют друг друга, полное сопротивление наименьшее (Z = R), а сила тока наибольшая. Это явление называется **резонансом**.',
        'The impedance of a series R, L, C circuit is Z = √(R² + (X_L − X_C)²). At one frequency X_L = X_C: the reactances cancel, the impedance is smallest (Z = R) and the current is largest. This is called **resonance**.',
      ),
      L(
        'Rezonans chastotasi **Tomson formulasi** bilan topiladi: f₀ = 1 / (2π·√(L·C)). Rezonansdan radiopriyomnikni kerakli stansiyaga sozlashda va filtrlarda foydalaniladi. Kuch zanjirlarida esa rezonans xavfli: g‘altak va kondensatordagi kuchlanish manba kuchlanishidan ko‘p marta oshib ketishi mumkin.',
        'Резонансная частота находится по **формуле Томсона**: f₀ = 1 / (2π·√(L·C)). Резонанс используют для настройки радиоприёмника на нужную станцию и в фильтрах. В силовых цепях резонанс опасен: напряжение на катушке и конденсаторе может во много раз превысить напряжение источника.',
        'The resonance frequency is given by **Thomson’s formula**: f₀ = 1 / (2π·√(L·C)). Resonance is used to tune a radio to a station and in filters. In power circuits it is dangerous: the voltage across the coil and the capacitor can be many times the source voltage.',
      ),
    ],
    formula: 'f₀ = 1 / (2π·√(L·C))',
    formulas: [
      fx('f₀ = 1 / (2π·√(L·C))', L(
        'Tomson formulasi. Bu tajribada L = 0,25 Gn, C = 4 mkF: L·C = 10⁻⁶ s², √(L·C) = 0,001 s, f₀ = 1 / (2π · 0,001) ≈ 159 Gs.',
        'Формула Томсона. В этом опыте L = 0,25 Гн, C = 4 мкФ: L·C = 10⁻⁶ с², √(L·C) = 0,001 с, f₀ = 1 / (2π · 0,001) ≈ 159 Гц.',
        'Thomson’s formula. In this experiment L = 0.25 H, C = 4 µF: L·C = 10⁻⁶ s², √(L·C) = 0.001 s, f₀ = 1 / (2π · 0.001) ≈ 159 Hz.',
      )),
      fx('X_L = 2π·f·L;  X_C = 1 / (2π·f·C)', L(
        'Induktiv va sig‘im qarshiliklari (Om). f = 160 Gs da X_L ≈ 251 Om, X_C ≈ 249 Om — deyarli teng.',
        'Индуктивное и ёмкостное сопротивления (Ом). При f = 160 Гц X_L ≈ 251 Ом, X_C ≈ 249 Ом — почти равны.',
        'The inductive and capacitive reactances (Ω). At f = 160 Hz X_L ≈ 251 Ω and X_C ≈ 249 Ω — almost equal.',
      )),
      fx('I = U / √(R² + (X_L − X_C)²)', L(
        'Ketma-ket zanjir uchun Om qonuni. Rezonansda X_L = X_C, shuning uchun I_max = U / R = 5 / 50 = 0,1 A = 100 mA.',
        'Закон Ома для последовательной цепи. При резонансе X_L = X_C, поэтому I_max = U / R = 5 / 50 = 0,1 А = 100 мА.',
        'Ohm’s law for the series circuit. At resonance X_L = X_C, so I_max = U / R = 5 / 50 = 0.1 A = 100 mA.',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'Ketma-ket ulangan R, L, C zanjirda rezonans qaysi shartda kuzatiladi?',
        'При каком условии в последовательной цепи R, L, C наблюдается резонанс?',
        'Under what condition does resonance occur in a series R, L, C circuit?',
      ), [
        L('X_L = X_C', 'X_L = X_C', 'X_L = X_C'),
        L('R = 0', 'R = 0', 'R = 0'),
        L('X_L = 2·X_C', 'X_L = 2·X_C', 'X_L = 2·X_C'),
        L('f = 0', 'f = 0', 'f = 0'),
      ], 0, L(
        'Rezonansda induktiv va sig‘im qarshiliklari teng: ular bir-birini yo‘qotadi, Z = R eng kichik, tok esa eng katta bo‘ladi.',
        'При резонансе индуктивное и ёмкостное сопротивления равны: они компенсируют друг друга, Z = R наименьшее, а ток наибольший.',
        'At resonance the inductive and capacitive reactances are equal: they cancel, Z = R is smallest and the current is largest.',
      )),
      hwNum('hw2', L(
        'G‘altakning induktivligi 0,4 Gn, kondensatorning sig‘imi 10 mkF. Zanjirning rezonans chastotasi necha Gs?',
        'Индуктивность катушки 0,4 Гн, ёмкость конденсатора 10 мкФ. Какова резонансная частота цепи (Гц)?',
        'The coil’s inductance is 0.4 H and the capacitor’s capacitance is 10 µF. What is the resonance frequency of the circuit (Hz)?',
      ), 79.6, 'Hz', 0.3, L(
        'f₀ = 1 / (2π·√(L·C)) = 1 / (2π·√(0,4 · 10·10⁻⁶)) = 1 / (2π · 0,002) ≈ 79,6 Gs.',
        'f₀ = 1 / (2π·√(L·C)) = 1 / (2π·√(0,4 · 10·10⁻⁶)) = 1 / (2π · 0,002) ≈ 79,6 Гц.',
        'f₀ = 1 / (2π·√(L·C)) = 1 / (2π·√(0.4 · 10·10⁻⁶)) = 1 / (2π · 0.002) ≈ 79.6 Hz.',
      )),
      hwNum('hw3', L(
        'Ketma-ket RLC zanjirda U = 12 V, R = 40 Om. Rezonans paytida tok kuchi necha A bo‘ladi?',
        'В последовательной цепи RLC U = 12 В, R = 40 Ом. Какова сила тока (А) при резонансе?',
        'In a series RLC circuit U = 12 V and R = 40 Ω. What is the current (A) at resonance?',
      ), 0.3, 'A', 0.005, L(
        'Rezonansda Z = R, shuning uchun I = U / R = 12 / 40 = 0,3 A.',
        'При резонансе Z = R, поэтому I = U / R = 12 / 40 = 0,3 А.',
        'At resonance Z = R, so I = U / R = 12 / 40 = 0.3 A.',
      )),
      hwNum('hw4', L(
        'Induktivligi 0,2 Gn bo‘lgan g‘altakning 50 Gs chastotadagi induktiv qarshiligi necha Om?',
        'Каково индуктивное сопротивление (Ом) катушки индуктивностью 0,2 Гн при частоте 50 Гц?',
        'What is the inductive reactance (Ω) of a 0.2 H coil at 50 Hz?',
      ), 62.8, 'Ω', 0.1, L(
        'X_L = 2π·f·L = 2 · 3,14 · 50 · 0,2 ≈ 62,8 Om.',
        'X_L = 2π·f·L = 2 · 3,14 · 50 · 0,2 ≈ 62,8 Ом.',
        'X_L = 2π·f·L = 2 · 3.14 · 50 · 0.2 ≈ 62.8 Ω.',
      )),
      hwOpen('hw5', L(
        'Radiopriyomnikni kerakli stansiyaga sozlashda nega kondensatorning sig‘imi o‘zgartiriladi?',
        'Почему при настройке радиоприёмника на нужную станцию меняют ёмкость конденсатора?',
        'Why is the capacitance of a capacitor changed when a radio is tuned to a station?',
      ), L(
        'Priyomnikning kirish konturi g‘altak va kondensatordan iborat. Sig‘imni o‘zgartirib, konturning xususiy chastotasi f₀ = 1 / (2π·√(L·C)) kerakli stansiya chastotasiga tenglashtiriladi. Shunda shu stansiya signali uchun rezonans yuz beradi va uning toki eng katta bo‘ladi, boshqa stansiyalarning signallari esa susayadi.',
        'Входной контур приёмника состоит из катушки и конденсатора. Меняя ёмкость, собственную частоту контура f₀ = 1 / (2π·√(L·C)) делают равной частоте нужной станции. Тогда для сигнала этой станции наступает резонанс и её ток наибольший, а сигналы других станций ослабляются.',
        'The input circuit of the radio is a coil and a capacitor. Changing the capacitance makes the circuit’s natural frequency f₀ = 1 / (2π·√(L·C)) equal to the station’s frequency. Then that station’s signal is in resonance and gives the largest current, while the other stations are weakened.',
      )),
    ],
    durationMin: 20,
    level: 'advanced',
    param: { label: L('Generator chastotasi', 'Частота генератора', 'Generator frequency'), symbol: 'f', unit: HZ, min: 80, max: 240, step: 10, initial: 100, digits: 0 },
    columns: [
      { key: 'f', symbol: 'f', unit: HZ, digits: 0 },
      { key: 'XL', symbol: 'X_L', unit: U.Ohm, digits: 0 },
      { key: 'XC', symbol: 'X_C', unit: U.Ohm, digits: 0 },
      { key: 'I', symbol: 'I', unit: MA, digits: 1 },
    ],
    measure: f => {
      const r = rlc(f)
      return { f, XL: r.xl, XC: r.xc, I: r.I }
    },
    conclusion: L(
      'Chastota ortishi bilan tok kuchi avval ortadi, ≈ 160 Gs da eng katta qiymatga (≈ 100 mA = U / R) erishadi, so‘ng yana kamayadi. Shu chastotada X_L ≈ X_C — rezonans. Tajribada topilgan rezonans chastotasi Tomson formulasi bo‘yicha hisoblangan f₀ ≈ 159 Gs ga mos keladi.',
      'С ростом частоты сила тока сначала растёт, при ≈ 160 Гц достигает наибольшего значения (≈ 100 мА = U / R), а затем снова уменьшается. При этой частоте X_L ≈ X_C — резонанс. Найденная на опыте резонансная частота совпадает с f₀ ≈ 159 Гц по формуле Томсона.',
      'As the frequency rises, the current first grows, reaches its largest value (≈ 100 mA = U / R) at ≈ 160 Hz and then falls again. At this frequency X_L ≈ X_C — resonance. The resonance frequency found by experiment matches f₀ ≈ 159 Hz from Thomson’s formula.',
    ),
    minRows: 5,
  },
  {
    id: 'grating-wavelength',
    sim: 'grating',
    group: 'textbook',
    grade: 11,
    topic: 26,
    order: 2,
    title: L('Difraksion panjara yordamida yorug‘lik to‘lqin uzunligini aniqlash', 'Определение длины световой волны с помощью дифракционной решётки', 'Measuring the wavelength of light with a diffraction grating'),
    summary: L(
      'Lampa yoritib turgan tirqishga difraksion panjara orqali qarang: tirqishning ikki yonida kamalak rangli spektrlar ko‘rinadi. Panjaradan shkalagacha va spektr chekkalarigacha masofalarni o‘lchab, qizil va binafsha nurlarning to‘lqin uzunligini toping.',
      'Посмотрите через дифракционную решётку на щель, освещённую лампой: по обе стороны щели видны радужные спектры. Измерьте расстояние от решётки до шкалы и расстояния до краёв спектра и найдите длины волн красного и фиолетового света.',
      'Look through a diffraction grating at a slit lit by a lamp: rainbow spectra appear on both sides of the slit. Measure the distance from the grating to the scale and the distances to the edges of the spectrum and find the wavelengths of red and violet light.',
    ),
    task: L(
      'Panjaraning kamida 3 xil holatida (a masofada) birinchi tartibli spektrning qizil (b₁) va binafsha (b₂) chekkalarigacha masofani o‘lchang va λ = d·b / a formula bilan to‘lqin uzunliklarini hisoblang.',
      'При трёх и более положениях решётки (расстояние a) измерьте расстояния до красного (b₁) и фиолетового (b₂) краёв спектра первого порядка и вычислите длины волн по формуле λ = d·b / a.',
      'For at least 3 positions of the grating (distance a) measure the distances to the red (b₁) and violet (b₂) edges of the first-order spectrum and calculate the wavelengths with λ = d·b / a.',
    ),
    goals: [
      L('Difraksion panjara oq yorug‘likni spektrga ajratishini kuzatish', 'Пронаблюдать, как дифракционная решётка разлагает белый свет в спектр', 'Watch a diffraction grating split white light into a spectrum'),
      L('Qizil va binafsha nurlarning to‘lqin uzunligini o‘lchash', 'Измерить длины волн красного и фиолетового света', 'Measure the wavelengths of red and violet light'),
    ],
    theory: [
      L(
        '**Difraksion panjara** — bir-biridan bir xil masofada joylashgan juda ko‘p parallel tirqishlar to‘plami. Qo‘shni tirqishlar orasidagi masofa d **panjara davri** deyiladi: 1 mm da 100 ta tirqish bo‘lsa, d = 0,01 mm.',
        '**Дифракционная решётка** — это множество параллельных щелей, расположенных на одинаковом расстоянии друг от друга. Расстояние d между соседними щелями называется **периодом решётки**: если на 1 мм приходится 100 щелей, d = 0,01 мм.',
        'A **diffraction grating** is a large number of parallel slits at equal distances from each other. The distance d between neighbouring slits is the **grating period**: with 100 slits per mm, d = 0.01 mm.',
      ),
      L(
        'Tirqishlardan o‘tgan to‘lqinlar qo‘shilib, faqat d·sin φ = k·λ shart bajariladigan yo‘nalishlarda bir-birini kuchaytiradi (k — spektr tartibi). To‘lqin uzunligi qancha katta bo‘lsa, og‘ish burchagi φ shuncha katta, shuning uchun spektrda qizil nurlar binafsha nurlardan uzoqroqda joylashadi.',
        'Волны, прошедшие через щели, складываются и усиливают друг друга только в направлениях, где d·sin φ = k·λ (k — порядок спектра). Чем больше длина волны, тем больше угол отклонения φ, поэтому в спектре красные лучи дальше от центра, чем фиолетовые.',
        'The waves from the slits add up and reinforce each other only in the directions where d·sin φ = k·λ (k is the order of the spectrum). The longer the wavelength, the larger the angle φ, so in the spectrum red lies farther from the centre than violet.',
      ),
      L(
        'Tajribada panjara shkaladan a masofada turadi, spektr chizig‘i esa tirqishdan b masofada ko‘rinadi. Burchaklar kichik bo‘lgani uchun sin φ ≈ tg φ = b / a, demak birinchi tartibli spektr (k = 1) uchun λ = d·b / a.',
        'В опыте решётка стоит на расстоянии a от шкалы, а линия спектра видна на расстоянии b от щели. Углы малы, поэтому sin φ ≈ tg φ = b / a, и для спектра первого порядка (k = 1) λ = d·b / a.',
        'In the experiment the grating is at a distance a from the scale, and a spectral line appears at a distance b from the slit. The angles are small, so sin φ ≈ tan φ = b / a, and for the first-order spectrum (k = 1) λ = d·b / a.',
      ),
    ],
    formula: 'λ = d·b / (k·a)',
    formulas: [
      fx('d·sin φ = k·λ', L(
        'Difraksion panjara formulasi: d — panjara davri, φ — og‘ish burchagi, k — spektr tartibi (0, 1, 2, …), λ — to‘lqin uzunligi.',
        'Формула дифракционной решётки: d — период решётки, φ — угол отклонения, k — порядок спектра (0, 1, 2, …), λ — длина волны.',
        'The grating equation: d is the grating period, φ the angle of deviation, k the order of the spectrum (0, 1, 2, …), λ the wavelength.',
      )),
      fx('λ = d·b / (k·a)', L(
        'Kichik burchaklar uchun (sin φ ≈ b / a). Masalan, d = 0,01 mm, a = 50 sm, b₁ ≈ 3,81 sm: λ = 0,01 · 3,81 / 50 ≈ 0,00076 mm = 0,76 mkm.',
        'Для малых углов (sin φ ≈ b / a). Например, d = 0,01 мм, a = 50 см, b₁ ≈ 3,81 см: λ = 0,01 · 3,81 / 50 ≈ 0,00076 мм = 0,76 мкм.',
        'For small angles (sin φ ≈ b / a). For example, d = 0.01 mm, a = 50 cm, b₁ ≈ 3.81 cm: λ = 0.01 · 3.81 / 50 ≈ 0.00076 mm = 0.76 µm.',
      )),
      fx('d = 1 / N', L(
        'Panjara davri: N — 1 mm dagi tirqishlar soni. N = 100 mm⁻¹ bo‘lsa, d = 0,01 mm = 10 mkm.',
        'Период решётки: N — число щелей на 1 мм. При N = 100 мм⁻¹ d = 0,01 мм = 10 мкм.',
        'The grating period: N is the number of slits per mm. For N = 100 mm⁻¹, d = 0.01 mm = 10 µm.',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'Difraksion panjara bergan spektrda qaysi rangli nurlar markaziy chiziqdan eng uzoqda joylashadi?',
        'Лучи какого цвета в спектре дифракционной решётки дальше всего от центральной линии?',
        'Which colour in a grating spectrum lies farthest from the central line?',
      ), [
        L('Qizil', 'Красные', 'Red'),
        L('Binafsha', 'Фиолетовые', 'Violet'),
        L('Yashil', 'Зелёные', 'Green'),
        L('Hammasi bir joyda', 'Все в одном месте', 'They all lie in one place'),
      ], 0, L(
        'd·sin φ = k·λ: to‘lqin uzunligi eng katta bo‘lgan qizil nurlar eng katta burchakka og‘adi.',
        'd·sin φ = k·λ: красные лучи, у которых длина волны наибольшая, отклоняются на наибольший угол.',
        'd·sin φ = k·λ: red light, with the longest wavelength, is deviated through the largest angle.',
      )),
      hwNum('hw2', L(
        'Davri d = 0,01 mm bo‘lgan panjara shkaladan a = 40 sm masofada turibdi. Birinchi tartibli spektr chizig‘i tirqishdan b = 2,4 sm uzoqlikda ko‘rindi. Yorug‘likning to‘lqin uzunligi necha nm?',
        'Решётка с периодом d = 0,01 мм стоит на расстоянии a = 40 см от шкалы. Линия спектра первого порядка видна на расстоянии b = 2,4 см от щели. Какова длина волны света (нм)?',
        'A grating with d = 0.01 mm stands a = 40 cm from the scale. A first-order line appears b = 2.4 cm from the slit. What is the wavelength of the light (nm)?',
      ), 600, 'nm', 1, L(
        'λ = d·b / a = 0,01 mm · 2,4 / 40 = 0,0006 mm = 600 nm (to‘q sariq nur).',
        'λ = d·b / a = 0,01 мм · 2,4 / 40 = 0,0006 мм = 600 нм (оранжевый свет).',
        'λ = d·b / a = 0.01 mm · 2.4 / 40 = 0.0006 mm = 600 nm (orange light).',
      )),
      hwNum('hw3', L(
        '1 mm da 500 ta tirqishi bo‘lgan difraksion panjaraning davri necha mkm?',
        'Каков период (мкм) дифракционной решётки, у которой на 1 мм 500 щелей?',
        'What is the period (µm) of a grating with 500 slits per mm?',
      ), 2, 'µm', 0.01, L(
        'd = 1 / N = 1 / 500 mm = 0,002 mm = 2 mkm.',
        'd = 1 / N = 1 / 500 мм = 0,002 мм = 2 мкм.',
        'd = 1 / N = 1 / 500 mm = 0.002 mm = 2 µm.',
      )),
      hwNum('hw4', L(
        'Davri 10 mkm bo‘lgan panjaradan 1 m masofadagi ekranda to‘lqin uzunligi 0,5 mkm bo‘lgan yashil nurning birinchi tartibli maksimumi markaziy maksimumdan necha sm uzoqda bo‘ladi?',
        'На экране в 1 м от решётки с периодом 10 мкм на каком расстоянии (см) от центрального максимума будет первый максимум зелёного света с длиной волны 0,5 мкм?',
        'On a screen 1 m from a grating with a period of 10 µm, how far (cm) from the central maximum is the first maximum of green light with a wavelength of 0.5 µm?',
      ), 5, 'cm', 0.05, L(
        'Kichik burchakda b = a·λ / d = 100 sm · 0,5 / 10 = 5 sm.',
        'При малом угле b = a·λ / d = 100 см · 0,5 / 10 = 5 см.',
        'For a small angle b = a·λ / d = 100 cm · 0.5 / 10 = 5 cm.',
      )),
      hwOpen('hw5', L(
        'Nega oq yorug‘lik difraksion panjaradan o‘tganda spektrga ajraladi, markaziy (k = 0) maksimum esa oqligicha qoladi?',
        'Почему белый свет за дифракционной решёткой разлагается в спектр, а центральный максимум (k = 0) остаётся белым?',
        'Why does white light split into a spectrum behind a grating while the central maximum (k = 0) stays white?',
      ), L(
        'Oq yorug‘lik turli to‘lqin uzunlikdagi nurlardan iborat. k ≥ 1 da har bir rang d·sin φ = k·λ bo‘yicha o‘z burchagiga og‘adi — ranglar ajraladi. k = 0 da esa barcha to‘lqin uzunliklari uchun φ = 0: ular bir joyda qo‘shilib, yana oq rang beradi.',
        'Белый свет состоит из лучей разных длин волн. При k ≥ 1 каждый цвет отклоняется на свой угол по d·sin φ = k·λ — цвета разделяются. При k = 0 для всех длин волн φ = 0: они складываются в одном месте и снова дают белый цвет.',
        'White light is made of many wavelengths. For k ≥ 1 each colour is deviated through its own angle by d·sin φ = k·λ, so the colours separate. For k = 0, φ = 0 for every wavelength: they meet in one place and give white again.',
      )),
    ],
    durationMin: 20,
    level: 'advanced',
    param: { label: L('Panjaradan shkalagacha masofa', 'Расстояние от решётки до шкалы', 'Distance from the grating to the scale'), symbol: 'a', unit: U.cm, min: 20, max: 60, step: 10, initial: 30, digits: 0 },
    columns: [
      { key: 'a', symbol: 'a', unit: U.cm, digits: 0 },
      { key: 'b1', symbol: 'b₁', unit: U.cm, digits: 2 },
      { key: 'b2', symbol: 'b₂', unit: U.cm, digits: 2 },
      { key: 'l1', symbol: 'λ₁', unit: MKM, digits: 2 },
      { key: 'l2', symbol: 'λ₂', unit: MKM, digits: 2 },
    ],
    measure: a => {
      const b1 = gratingB(a, LAMBDA_RED), b2 = gratingB(a, LAMBDA_VIOLET)
      // λ = d·b / a in mm, shown in µm
      return { a, b1, b2, l1: ((GRATING_D * b1) / a) * 1000, l2: ((GRATING_D * b2) / a) * 1000 }
    },
    conclusion: L(
      'Panjarani shkaladan uzoqlashtirganda b₁ va b₂ masofalar a ga proporsional ortadi, b / a nisbat esa o‘zgarmaydi. Shuning uchun har bir holatda bir xil natija chiqadi: qizil nurlar uchun λ₁ ≈ 0,76 mkm, binafsha nurlar uchun λ₂ ≈ 0,40 mkm. Ko‘zga ko‘rinadigan yorug‘likning to‘lqin uzunliklari shu oraliqda yotadi.',
      'При удалении решётки от шкалы расстояния b₁ и b₂ растут пропорционально a, а отношение b / a не меняется. Поэтому в каждом положении получается один и тот же результат: для красных лучей λ₁ ≈ 0,76 мкм, для фиолетовых λ₂ ≈ 0,40 мкм. Длины волн видимого света лежат в этом диапазоне.',
      'As the grating moves away from the scale, b₁ and b₂ grow in proportion to a and the ratio b / a stays the same. So every position gives the same result: λ₁ ≈ 0.76 µm for red light and λ₂ ≈ 0.40 µm for violet. The wavelengths of visible light lie in this range.',
    ),
    minRows: 3,
  },
  {
    id: 'illuminance-intensity',
    sim: 'illuminance',
    group: 'textbook',
    grade: 11,
    topic: 31,
    order: 3,
    title: L('Yoritilganlikning yorug‘lik kuchiga bog‘liqligini o‘rganish', 'Изучение зависимости освещённости от силы света', 'How illuminance depends on luminous intensity'),
    summary: L(
      'Lyuksmetr fotoelementini bir xil lampalardan 0,5 m masofaga qo‘ying. Lampalarni birin-ketin yoqib, yorug‘lik kuchi ortganda yoritilganlik qanday o‘zgarishini o‘lchang.',
      'Поставьте фотоэлемент люксметра на расстоянии 0,5 м от одинаковых ламп. Включая лампы одну за другой, измерьте, как меняется освещённость при росте силы света.',
      'Place the light meter’s photocell 0.5 m from identical lamps. Switch the lamps on one by one and measure how the illuminance changes as the luminous intensity grows.',
    ),
    task: L(
      'Yoqilgan lampalar sonining kamida 3 qiymatida yoritilganlikni o‘lchang va E / I nisbatini hisoblang.',
      'Измерьте освещённость хотя бы при 3 значениях числа включённых ламп и вычислите отношение E / I.',
      'Measure the illuminance for at least 3 numbers of lamps switched on and calculate the ratio E / I.',
    ),
    goals: [
      L('Yoritilganlikni lyuksmetr bilan o‘lchashni o‘rganish', 'Научиться измерять освещённость люксметром', 'Learn to measure illuminance with a light meter'),
      L('Yoritilganlik yorug‘lik kuchiga to‘g‘ri proporsional ekanini tekshirish', 'Проверить, что освещённость прямо пропорциональна силе света', 'Check that the illuminance is directly proportional to the luminous intensity'),
    ],
    theory: [
      L(
        '**Yorug‘lik kuchi** I — manbaning ma’lum yo‘nalishda chiqarayotgan yorug‘lik oqimini tavsiflovchi kattalik; uning birligi — **kandela** (kd). Bir xil lampalar birga yoqilsa, ularning yorug‘lik kuchlari qo‘shiladi: n ta lampa uchun I = n·I₁.',
        '**Сила света** I — величина, характеризующая световой поток, излучаемый источником в данном направлении; её единица — **кандела** (кд). Если включить вместе одинаковые лампы, их силы света складываются: для n ламп I = n·I₁.',
        '**Luminous intensity** I describes the light flux a source sends in a given direction; its unit is the **candela** (cd). Identical lamps switched on together add their intensities: for n lamps I = n·I₁.',
      ),
      L(
        '**Yoritilganlik** E — sirtning birlik yuziga tushayotgan yorug‘lik oqimi: E = Φ / S; uning birligi — **lyuks** (lk). Nuqtaviy manbadan r masofada turgan va nurlar tik tushayotgan sirt uchun E = I / r²: yoritilganlik yorug‘lik kuchiga to‘g‘ri, masofa kvadratiga esa teskari proporsional.',
        '**Освещённость** E — световой поток, падающий на единицу площади поверхности: E = Φ / S; её единица — **люкс** (лк). Для поверхности на расстоянии r от точечного источника при перпендикулярном падении лучей E = I / r²: освещённость прямо пропорциональна силе света и обратно пропорциональна квадрату расстояния.',
        '**Illuminance** E is the light flux falling on a unit area: E = Φ / S; its unit is the **lux** (lx). For a surface at a distance r from a point source, with the rays falling straight on it, E = I / r²: the illuminance is proportional to the intensity and inversely proportional to the square of the distance.',
      ),
      L(
        'Yoritilganlik **lyuksmetr** bilan o‘lchanadi: uning fotoelementi yorug‘lik tushganda tok hosil qiladi, asbob shkalasi esa to‘g‘ridan-to‘g‘ri lyukslarda darajalangan. Nurlar sirtga normalga nisbatan α burchak ostida tushsa, yoritilganlik kamayadi: E = I·cos α / r².',
        'Освещённость измеряют **люксметром**: его фотоэлемент даёт ток, когда на него падает свет, а шкала прибора проградуирована прямо в люксах. Если лучи падают под углом α к нормали, освещённость меньше: E = I·cos α / r².',
        'Illuminance is measured with a **light meter**: its photocell gives a current when light falls on it, and the scale is marked directly in lux. If the rays fall at an angle α to the normal, the illuminance is smaller: E = I·cos α / r².',
      ),
    ],
    formula: 'E = I / r²',
    formulas: [
      fx('E = I / r²', L(
        'Nurlar sirtga tik tushganda. Bu tajribada r = 0,5 m: bitta lampa (I = 25 kd) uchun E = 25 / 0,25 = 100 lk, to‘rtta lampa uchun 400 lk.',
        'При перпендикулярном падении лучей. В этом опыте r = 0,5 м: для одной лампы (I = 25 кд) E = 25 / 0,25 = 100 лк, для четырёх ламп 400 лк.',
        'With the rays falling straight on the surface. Here r = 0.5 m: one lamp (I = 25 cd) gives E = 25 / 0.25 = 100 lx, four lamps give 400 lx.',
      )),
      fx('E = I·cos α / r²', L(
        'Nurlar normalga α burchak ostida tushganda. α = 60° da cos α = 0,5 — yoritilganlik ikki marta kamayadi.',
        'При падении лучей под углом α к нормали. При α = 60° cos α = 0,5 — освещённость уменьшается вдвое.',
        'With the rays at an angle α to the normal. At α = 60°, cos α = 0.5 — the illuminance is halved.',
      )),
      fx('E = Φ / S', L(
        'Yoritilganlik ta’rifi: Φ — yorug‘lik oqimi (lyumen, lm), S — sirt yuzi (m²); 1 lk = 1 lm/m².',
        'Определение освещённости: Φ — световой поток (люмен, лм), S — площадь поверхности (м²); 1 лк = 1 лм/м².',
        'The definition of illuminance: Φ is the light flux (lumen, lm), S the area (m²); 1 lx = 1 lm/m².',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'Lampa bilan sirt orasidagi masofa o‘zgarmasa, yorug‘lik kuchi 3 marta ortganda yoritilganlik qanday o‘zgaradi?',
        'Как изменится освещённость, если при неизменном расстоянии до лампы сила света увеличится в 3 раза?',
        'How does the illuminance change if the luminous intensity grows 3 times at the same distance from the lamp?',
      ), [
        L('3 marta ortadi', 'Увеличится в 3 раза', 'It grows 3 times'),
        L('9 marta ortadi', 'Увеличится в 9 раз', 'It grows 9 times'),
        L('O‘zgarmaydi', 'Не изменится', 'It does not change'),
        L('3 marta kamayadi', 'Уменьшится в 3 раза', 'It falls 3 times'),
      ], 0, L(
        'E = I / r²: masofa o‘zgarmasa, yoritilganlik yorug‘lik kuchiga to‘g‘ri proporsional — u ham 3 marta ortadi.',
        'E = I / r²: при неизменном расстоянии освещённость прямо пропорциональна силе света — она тоже увеличится в 3 раза.',
        'E = I / r²: at the same distance the illuminance is proportional to the intensity, so it also grows 3 times.',
      )),
      hwNum('hw2', L(
        'Yorug‘lik kuchi 100 kd bo‘lgan lampa undan 2 m masofadagi sirtni (nurlar tik tushadi) qanday yoritadi? Javobni lk da yozing.',
        'Какую освещённость (лк) создаёт лампа силой света 100 кд на поверхности в 2 м от неё (лучи падают перпендикулярно)?',
        'What illuminance (lx) does a 100 cd lamp give on a surface 2 m away (the rays fall straight on it)?',
      ), 25, 'lx', 0.1, L(
        'E = I / r² = 100 / 2² = 25 lk.',
        'E = I / r² = 100 / 2² = 25 лк.',
        'E = I / r² = 100 / 2² = 25 lx.',
      )),
      hwNum('hw3', L(
        'Stoldan 1,5 m balandlikda osilgan lampa stolni (nurlar tik tushadi) 40 lk yoritadi. Lampaning yorug‘lik kuchi necha kd?',
        'Лампа, висящая на высоте 1,5 м над столом, создаёт на столе освещённость 40 лк (лучи падают перпендикулярно). Какова сила света лампы (кд)?',
        'A lamp hanging 1.5 m above a table gives 40 lx on the table (the rays fall straight down). What is the lamp’s luminous intensity (cd)?',
      ), 90, 'cd', 0.5, L(
        'I = E·r² = 40 · 1,5² = 40 · 2,25 = 90 kd.',
        'I = E·r² = 40 · 1,5² = 40 · 2,25 = 90 кд.',
        'I = E·r² = 40 · 1.5² = 40 · 2.25 = 90 cd.',
      )),
      hwNum('hw4', L(
        'Yorug‘lik kuchi 50 kd bo‘lgan manbadan 1 m masofadagi sirtga nurlar normalga nisbatan 60° burchak ostida tushadi. Yoritilganlik necha lk?',
        'Лучи от источника силой света 50 кд падают на поверхность в 1 м от него под углом 60° к нормали. Какова освещённость (лк)?',
        'Light from a 50 cd source falls on a surface 1 m away at 60° to the normal. What is the illuminance (lx)?',
      ), 25, 'lx', 0.1, L(
        'E = I·cos α / r² = 50 · 0,5 / 1² = 25 lk.',
        'E = I·cos α / r² = 50 · 0,5 / 1² = 25 лк.',
        'E = I·cos α / r² = 50 · 0.5 / 1² = 25 lx.',
      )),
      hwOpen('hw5', L(
        'Nega kitob o‘qiyotganda stol chiroqni kitobga yaqinroq qo‘yish yoki kuchliroq lampa yoqish tavsiya etiladi?',
        'Почему при чтении советуют ставить настольную лампу ближе к книге или включать более сильную лампу?',
        'Why are you advised to move a desk lamp closer to the book or use a stronger lamp when reading?',
      ), L(
        'Yoritilganlik E = I / r²: u yorug‘lik kuchiga to‘g‘ri, masofa kvadratiga teskari proporsional. Lampani ikki marta yaqinlashtirsak, yoritilganlik 4 marta ortadi; kuchliroq lampa ham yoritilganlikni oshiradi. Yoritilganlik yetarli bo‘lsa, ko‘z kamroq charchaydi.',
        'Освещённость E = I / r²: она прямо пропорциональна силе света и обратно пропорциональна квадрату расстояния. Если приблизить лампу вдвое, освещённость вырастет в 4 раза; более сильная лампа тоже увеличивает освещённость. При достаточной освещённости глаза меньше устают.',
        'Illuminance E = I / r²: it is proportional to the intensity and inversely proportional to the square of the distance. Moving the lamp twice as close makes the illuminance 4 times larger; a stronger lamp also raises it. With enough light the eyes get tired less.',
      )),
    ],
    durationMin: 15,
    level: 'basic',
    param: { label: L('Yoqilgan lampalar soni', 'Число включённых ламп', 'Number of lamps switched on'), symbol: 'n', unit: L('ta', 'шт.', 'pcs'), min: 1, max: 4, step: 1, initial: 1, digits: 0 },
    columns: [
      { key: 'n', symbol: 'n', unit: L('ta', 'шт.', 'pcs'), digits: 0 },
      { key: 'I', symbol: 'I', unit: CD, digits: 0 },
      { key: 'E', symbol: 'E', unit: LX, digits: 0 },
      { key: 'k', symbol: 'E / I', unit: L('lk/kd', 'лк/кд', 'lx/cd'), digits: 1 },
    ],
    measure: n => {
      const I = n * LUX_I1
      const E = I / LUX_R ** 2
      return { n, I, E, k: E / I }
    },
    conclusion: L(
      'Masofa o‘zgarmaganda yoritilganlik yorug‘lik kuchiga to‘g‘ri proporsional: lampalar soni (yorug‘lik kuchi) necha marta ortsa, yoritilganlik ham shuncha marta ortadi — 1 ta lampada 100 lk, 4 tasida 400 lk. E / I nisbati o‘zgarmas va 1 / r² = 4 m⁻² ga teng.',
      'При неизменном расстоянии освещённость прямо пропорциональна силе света: во сколько раз растёт число ламп (сила света), во столько же раз растёт и освещённость — от 100 лк при одной лампе до 400 лк при четырёх. Отношение E / I постоянно и равно 1 / r² = 4 м⁻².',
      'At a fixed distance the illuminance is directly proportional to the luminous intensity: as many times as the number of lamps (the intensity) grows, so does the illuminance — from 100 lx with one lamp to 400 lx with four. The ratio E / I is constant and equals 1 / r² = 4 m⁻².',
    ),
    minRows: 3,
  },
  // ───────────── extra labs ─────────────
  {
    id: 'induction-speed',
    sim: 'induction',
    group: 'extra',
    grade: 11,
    order: 1,
    title: L('Elektromagnit induksiya: magnit tezligi', 'Электромагнитная индукция: скорость магнита', 'Electromagnetic induction: the speed of the magnet'),
    summary: L(
      'Magnitni g‘altak ichidan o‘tkazing va galvanometr ko‘rsatkichini kuzating. Magnit qanchalik tez harakatlansa, induksiya EYuK shunchalik katta bo‘ladimi?',
      'Проведите магнит сквозь катушку и наблюдайте за стрелкой гальванометра. Чем быстрее движется магнит, тем больше индукционная ЭДС?',
      'Move the magnet through the coil and watch the galvanometer needle. The faster the magnet moves, the larger the induced EMF?',
    ),
    task: L(
      'Magnit tezligining kamida 3 qiymatida EYuK ni o‘lchang va ε/v nisbatini hisoblang.',
      'Измерьте ЭДС при трёх и более скоростях магнита и вычислите отношение ε/v.',
      'Measure the EMF at three or more magnet speeds and calculate the ratio ε/v.',
    ),
    goals: [
      L('Magnit oqimining o‘zgarishi induksiya EYuK ni hosil qilishini ko‘rish', 'Увидеть, что изменение магнитного потока создаёт ЭДС индукции', 'See that a changing magnetic flux creates an induction EMF'),
      L('Faradey qonunini tekshirish: ε ∝ v', 'Проверить закон Фарадея: ε ∝ v', 'Check Faraday’s law: ε ∝ v'),
    ],
    theory: [
      L(
        '**Elektromagnit induksiya**: magnit oqimi o‘zgarganda g‘altakda induksiya elektr yurituvchi kuchi (EYuK) paydo bo‘ladi. EYuK faqat o‘zgarish paytida mavjud: magnit g‘altakka yaqinlashganda va undan uzoqlashganda EYuK ishoralari qarama-qarshi bo‘ladi.',
        '**Электромагнитная индукция**: при изменении магнитного потока в катушке возникает ЭДС индукции. Она существует только во время изменения: при приближении магнита к катушке и при удалении от неё знаки ЭДС противоположны.',
        '**Electromagnetic induction**: when the magnetic flux changes, an induction EMF appears in the coil. It exists only while the flux changes: as the magnet approaches the coil and as it leaves, the EMF has opposite signs.',
      ),
      L(
        '**Faradey qonuni**: EYuK magnit oqimining o‘zgarish tezligiga proporsional: ε = N·ΔΦ/Δt. Magnit tezroq harakatlansa, oqim tezroq o‘zgaradi va EYuK katta bo‘ladi. Induksion tok o‘zgarishga qarshi yo‘nalgan (Lenz qoidasi).',
        '**Закон Фарадея**: ЭДС пропорциональна скорости изменения магнитного потока: ε = N·ΔΦ/Δt. Чем быстрее движется магнит, тем быстрее меняется поток и тем больше ЭДС. Индукционный ток направлен так, чтобы противодействовать изменению (правило Ленца).',
        '**Faraday’s law**: the EMF is proportional to the rate of change of the magnetic flux: ε = N·ΔΦ/Δt. The faster the magnet moves, the faster the flux changes and the larger the EMF. The induced current opposes the change (Lenz’s rule).',
      ),
    ],
    formula: 'ε = N·ΔΦ/Δt',
    formulas: [
      fx('ε = N·ΔΦ/Δt', L(
        'ε — EYuK (mV), N — o‘ramlar soni, ΔΦ/Δt — magnit oqimining o‘zgarish tezligi. Bu tajribada N = 100, shuning uchun ε = 0,5 · v (mV, v cm/s da).',
        'ε — ЭДС (мВ), N — число витков, ΔΦ/Δt — скорость изменения потока. В этом опыте N = 100, поэтому ε = 0,5 · v (мВ, v в см/с).',
        'ε is the EMF (mV), N the number of turns, ΔΦ/Δt the rate of change of the flux. In this experiment N = 100, so ε = 0.5 · v (mV, v in cm/s).',
      )),
      fx('ε/v = const', L(
        'Bu tajribada: 0,5 mV·s/cm. Masalan, v = 30 cm/s da ε = 0,5 · 30 = 15 mV.',
        'В этом опыте: 0,5 мВ·с/см. Например, при v = 30 см/с ε = 0,5 · 30 = 15 мВ.',
        'In this experiment: 0.5 mV·s/cm. For example, at v = 30 cm/s, ε = 0.5 · 30 = 15 mV.',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'Magnit g‘altakka tezroq kirsa, EYuK qanday o‘zgaradi?',
        'Как изменится ЭДС, если магнит войдёт в катушку быстрее?',
        'How does the EMF change if the magnet enters the coil faster?',
      ), [
        L('Ortadi', 'Увеличивается', 'Increases'),
        L('Kamayadi', 'Уменьшается', 'Decreases'),
        L('O‘zgarmaydi', 'Не меняется', 'Does not change'),
        L('Nolga teng bo‘ladi', 'Становится нулём', 'Becomes zero'),
      ], 0, L(
        'Oqimning o‘zgarish tezligi ortadi, shuning uchun EYuK ham ortadi.',
        'Скорость изменения потока возрастает, поэтому возрастает и ЭДС.',
        'The flux changes faster, so the EMF increases too.',
      )),
      hwNum('hw2', L(
        'Magnit tezligi 20 cm/s bo‘lganda EYuK 10 mV. Tezlik 40 cm/s bo‘lsa, EYuK necha mV bo‘ladi?',
        'При скорости магнита 20 см/с ЭДС равна 10 мВ. Чему будет равна ЭДС (мВ) при 40 см/с?',
        'At a magnet speed of 20 cm/s the EMF is 10 mV. What is the EMF (mV) at 40 cm/s?',
      ), 20, 'mV', 0.5, L(
        'ε ~ v bo‘lgani uchun ε = 10 · 40 / 20 = 20 mV.',
        'Так как ε ~ v, то ε = 10 · 40 / 20 = 20 мВ.',
        'Since ε ~ v, ε = 10 · 40 / 20 = 20 mV.',
      )),
      hwNum('hw3', L(
        'Tajribada magnit tezligi 50 cm/s. EYuK necha mV? (N = 100, ε = 0,5 · v)',
        'В опыте скорость магнита 50 см/с. Чему равна ЭДС (мВ)? (N = 100, ε = 0,5 · v)',
        'In the experiment the magnet speed is 50 cm/s. What is the EMF (mV)? (N = 100, ε = 0.5 · v)',
      ), 25, 'mV', 0.5, L(
        'ε = 0,5 · 50 = 25 mV.',
        'ε = 0,5 · 50 = 25 мВ.',
        'ε = 0.5 · 50 = 25 mV.',
      )),
      hwNum('hw4', L(
        'EYuK 15 mV bo‘lishi uchun magnit tezligi necha cm/s bo‘lishi kerak? (ε = 0,5 · v)',
        'Какой должна быть скорость магнита (см/с), чтобы ЭДС была 15 мВ? (ε = 0,5 · v)',
        'What speed (cm/s) must the magnet have for an EMF of 15 mV? (ε = 0.5 · v)',
      ), 30, 'cm/s', 0.5, L(
        'v = ε / 0,5 = 15 / 0,5 = 30 cm/s.',
        'v = ε / 0,5 = 15 / 0,5 = 30 см/с.',
        'v = ε / 0.5 = 15 / 0.5 = 30 cm/s.',
      )),
      hwOpen('hw5', L(
        'Magnit g‘altak ichida to‘xtab qolsa, EYuK nima bo‘ladi? Nega?',
        'Что будет с ЭДС, если магнит остановится внутри катушки? Почему?',
        'What happens to the EMF if the magnet stops inside the coil? Why?',
      ), L(
        'EYuK nolga teng bo‘ladi: magnit oqimi o‘zgarmasa, ΔΦ/Δt = 0 va induksiya EYuK hosil bo‘lmaydi.',
        'ЭДС станет равна нулю: если поток не меняется, ΔΦ/Δt = 0 и ЭДС индукции не возникает.',
        'The EMF becomes zero: if the flux does not change, ΔΦ/Δt = 0 and no induction EMF appears.',
      )),
    ],
    durationMin: 15,
    level: 'advanced',
    param: { label: L('Magnit tezligi v', 'Скорость магнита v', 'Magnet speed v'), symbol: 'v', unit: L('cm/s', 'см/с', 'cm/s'), min: 10, max: 50, step: 10, initial: 20, digits: 0 },
    columns: [
      { key: 'v', symbol: 'v', unit: L('cm/s', 'см/с', 'cm/s'), digits: 0 },
      { key: 'e', symbol: 'ε', unit: L('mV', 'мВ', 'mV'), digits: 1 },
      { key: 'ratio', symbol: 'ε/v', unit: L('mV·s/cm', 'мВ·с/см', 'mV·s/cm'), digits: 2 },
    ],
    measure: v => {
      const e = IND_K * IND_N * v // mV
      return { v, e, ratio: e / v }
    },
    conclusion: L(
      'Magnit tezligi qanday bo‘lmasin, ε/v ≈ 0,5 mV·s/cm: EYuK magnit tezligiga to‘g‘ri proporsional (Faradey qonuni).',
      'При любой скорости ε/v ≈ 0,5 мВ·с/см: ЭДС прямо пропорциональна скорости магнита (закон Фарадея).',
      'At any speed ε/v ≈ 0.5 mV·s/cm: the EMF is directly proportional to the magnet speed (Faraday’s law).',
    ),
    minRows: 3,
  },
  {
    id: 'induction-turns',
    sim: 'induction-turns',
    group: 'extra',
    grade: 11,
    order: 2,
    title: L('Elektromagnit induksiya: g‘altakdagi o‘ramlar soni', 'Электромагнитная индукция: число витков катушки', 'Electromagnetic induction: the number of coil turns'),
    summary: L(
      'Magnit tezligini o‘zgarmas (20 cm/s) qoldirib, g‘altakdagi o‘ramlar sonini o‘zgartiring. EYuK o‘ramlar soniga qanday bog‘liq?',
      'Скорость магнита оставьте неизменной (20 см/с) и меняйте число витков катушки. Как ЭДС зависит от числа витков?',
      'Keep the magnet speed constant (20 cm/s) and change the number of turns of the coil. How does the EMF depend on the number of turns?',
    ),
    task: L(
      'O‘ramlar sonining kamida 3 qiymatida EYuK ni o‘lchang va ε/N nisbatini hisoblang.',
      'Измерьте ЭДС при трёх и более числах витков и вычислите отношение ε/N.',
      'Measure the EMF at three or more numbers of turns and calculate the ratio ε/N.',
    ),
    goals: [
      L('EYuK ning o‘ramlar soniga bog‘liqligini ko‘rish', 'Увидеть зависимость ЭДС от числа витков', 'See how the EMF depends on the number of turns'),
      L('Har bir o‘ramdagi EYuK qo‘shilishini tekshirish: ε ∝ N', 'Проверить, что ЭДС витков складывается: ε ∝ N', 'Check that the EMFs of the turns add up: ε ∝ N'),
    ],
    theory: [
      L(
        '**Ko‘p o‘ramli g‘altak**: magnit oqimi o‘zgarganda har bir o‘ramda o‘z EYuK i hosil bo‘ladi. O‘ramlar ketma-ket ulangan, shuning uchun ularning EYuK lari qo‘shiladi.',
        '**Катушка с несколькими витками**: при изменении потока в каждом витке возникает своя ЭДС. Витки соединены последовательно, поэтому их ЭДС складываются.',
        '**A coil with many turns**: the changing flux induces an EMF in every turn. The turns are connected in series, so their EMFs add up.',
      ),
      L(
        '**Natija**: ε = N·ε₁, bu yerda ε₁ — bitta o‘ramning EYuK i. Demak, EYuK o‘ramlar soniga to‘g‘ri proporsional. Shu qonuniyat transformator va generatorlarning ishlash asosidir.',
        '**Итог**: ε = N·ε₁, где ε₁ — ЭДС одного витка. Поэтому ЭДС прямо пропорциональна числу витков. На этом основана работа трансформаторов и генераторов.',
        '**Result**: ε = N·ε₁, where ε₁ is the EMF of one turn. So the EMF is directly proportional to the number of turns. This is the working principle of transformers and generators.',
      ),
    ],
    formula: 'ε = N·ε₁',
    formulas: [
      fx('ε = N·ε₁', L(
        'ε₁ — bitta o‘ramdagi EYuK. Bu tajribada magnit tezligi 20 cm/s, shuning uchun ε₁ = 0,005 · 20 = 0,1 mV va ε = 0,1 · N (mV).',
        'ε₁ — ЭДС одного витка. В этом опыте скорость 20 см/с, поэтому ε₁ = 0,005 · 20 = 0,1 мВ и ε = 0,1 · N (мВ).',
        'ε₁ is the EMF of one turn. In this experiment the speed is 20 cm/s, so ε₁ = 0.005 · 20 = 0.1 mV and ε = 0.1 · N (mV).',
      )),
      fx('ε/N = const', L(
        'Bu tajribada: 0,1 mV o‘ramga. Masalan, N = 60 da ε = 0,1 · 60 = 6 mV.',
        'В этом опыте: 0,1 мВ на виток. Например, при N = 60 ε = 0,1 · 60 = 6 мВ.',
        'In this experiment: 0.1 mV per turn. For example, at N = 60, ε = 0.1 · 60 = 6 mV.',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'O‘ramlar soni 2 marta ortsa, EYuK qanday o‘zgaradi (magnit tezligi o‘zgarmas)?',
        'Как изменится ЭДС при увеличении числа витков в 2 раза (скорость магнита та же)?',
        'How does the EMF change if the number of turns doubles (the magnet speed is the same)?',
      ), [
        L('2 marta ortadi', 'В 2 раза больше', 'Doubles'),
        L('2 marta kamayadi', 'В 2 раза меньше', 'Halves'),
        L('O‘zgarmaydi', 'Не меняется', 'Does not change'),
        L('4 marta ortadi', 'В 4 раза больше', 'Quadruples'),
      ], 0, L(
        'ε = N·ε₁: N 2 marta ortsa, ε ham 2 marta ortadi.',
        'ε = N·ε₁: при удвоении N ЭДС тоже удваивается.',
        'ε = N·ε₁: when N doubles, ε doubles too.',
      )),
      hwNum('hw2', L(
        'N = 20 da EYuK 2 mV. N = 80 da EYuK necha mV bo‘ladi?',
        'При N = 20 ЭДС равна 2 мВ. Чему равна ЭДС (мВ) при N = 80?',
        'At N = 20 the EMF is 2 mV. What is the EMF (mV) at N = 80?',
      ), 8, 'mV', 0.5, L(
        'ε ~ N: ε = 2 · 80 / 20 = 8 mV.',
        'ε ~ N: ε = 2 · 80 / 20 = 8 мВ.',
        'ε ~ N: ε = 2 · 80 / 20 = 8 mV.',
      )),
      hwNum('hw3', L(
        'Tajribada N = 60. EYuK necha mV? (v = 20 cm/s, ε = 0,1 · N)',
        'В опыте N = 60. Чему равна ЭДС (мВ)? (v = 20 см/с, ε = 0,1 · N)',
        'In the experiment N = 60. What is the EMF (mV)? (v = 20 cm/s, ε = 0.1 · N)',
      ), 6, 'mV', 0.5, L(
        'ε = 0,1 · 60 = 6 mV.',
        'ε = 0,1 · 60 = 6 мВ.',
        'ε = 0.1 · 60 = 6 mV.',
      )),
      hwNum('hw4', L(
        'EYuK 9 mV bo‘lishi uchun o‘ramlar soni necha bo‘lishi kerak? (ε = 0,1 · N)',
        'Сколько витков нужно, чтобы ЭДС была 9 мВ? (ε = 0,1 · N)',
        'How many turns are needed for an EMF of 9 mV? (ε = 0.1 · N)',
      ), 90, '', 0.5, L(
        'N = ε / 0,1 = 9 / 0,1 = 90.',
        'N = ε / 0,1 = 9 / 0,1 = 90.',
        'N = ε / 0.1 = 9 / 0.1 = 90.',
      )),
      hwOpen('hw5', L(
        'Nega transformator va generatorlarda g‘altak o‘ramlari ko‘p qilinadi?',
        'Зачем в трансформаторах и генераторах делают катушки с большим числом витков?',
        'Why are the coils of transformers and generators made with many turns?',
      ), L(
        'Har bir o‘ramda EYuK hosil bo‘ladi va ular qo‘shiladi, shuning uchun ko‘p o‘ram kuchliroq EYuK beradi.',
        'В каждом витке возникает ЭДС и они складываются, поэтому больше витков дают большую ЭДС.',
        'Every turn produces an EMF and they add up, so more turns give a larger EMF.',
      )),
    ],
    durationMin: 15,
    level: 'advanced',
    param: { label: L('O‘ramlar soni N', 'Число витков N', 'Number of turns N'), symbol: 'N', unit: L('o‘ram', 'витков', 'turns'), min: 20, max: 100, step: 20, initial: 60, digits: 0 },
    columns: [
      { key: 'N', symbol: 'N', unit: L('o‘ram', 'витков', 'turns'), digits: 0 },
      { key: 'e', symbol: 'ε', unit: L('mV', 'мВ', 'mV'), digits: 1 },
      { key: 'ratio', symbol: 'ε/N', unit: L('mV/o‘ram', 'мВ/виток', 'mV/turn'), digits: 2 },
    ],
    measure: N => {
      const e = IND_K * N * IND_V // mV
      return { N, e, ratio: e / N }
    },
    conclusion: L(
      'O‘ramlar soni qanday bo‘lmasin, ε/N ≈ 0,1 mV: EYuK o‘ramlar soniga to‘g‘ri proporsional, chunki har bir o‘ramdagi EYuK qo‘shiladi.',
      'При любом числе витков ε/N ≈ 0,1 мВ: ЭДС прямо пропорциональна числу витков, так как ЭДС каждого витка складываются.',
      'For any number of turns ε/N ≈ 0.1 mV: the EMF is directly proportional to the number of turns, because the EMFs of the turns add up.',
    ),
    minRows: 3,
  },
]
