/**
 * Grade 10 physics labs.
 * Textbook labs (Fizika 10, laboratoriya ishlari; topic = textbook topic): 8 projectile at an angle, 15 efficiency of an
 * inclined plane, 24 g with a simple pendulum, 40 EMF and internal resistance, 45 current–voltage curve of a diode.
 * Extra labs: molecular physics (gas laws).
 * Stage art for these sims lives in physics/sims.tsx; apparatus lists in index.ts (LAB_PARTS).
 */
import type { PhysicsLab } from './index'
import { F as fx, L, U, g, hwChoice, hwNum, hwOpen } from './shared'

/** Boyle lab ("boyle"): gas pressure (kPa) and volume (ml) at the starting state of the gas. */
export const GAS_P0 = 100
export const GAS_V0 = 60
/** Gay-Lussac lab ("gay-lussac"): the gas volume (ml) at the reference temperature GAS_T0 (°C). */
export const GAS_T0 = 20

/** Projectile lab ("projectile-angle", topic 8): launch speed of the ballistic launcher, m/s. */
export const PROJ_V0 = 3
/** Inclined-plane efficiency lab ("incline-efficiency", topic 15): block weight (N), board length (m) and friction
 * coefficient — the same block and board as the 9th-grade friction lab. */
export const EFF_P = 2
export const EFF_L = 1
export const EFF_MU = 0.3
/** Pendulum lab ("pendulum-g", topic 24): full swings timed in one measurement. */
export const PEND_N = 10
/** EMF lab ("emf-internal", topic 40): EMF (V) and internal resistance (Ω) of the source. */
export const EMF_E = 4.5
export const EMF_R = 1.5
/** Diode lab ("diode-vac", topic 45): silicon diode, I = I₀·(e^(U/U₀) − 1) + U / R_leak (mA; U in V, R_leak in kΩ). */
export const DIODE_I0 = 1.04e-5
export const DIODE_U0 = 0.052
export const DIODE_RLEAK = 200
export const diodeCurrent = (u: number) => DIODE_I0 * (Math.exp(u / DIODE_U0) - 1) + u / DIODE_RLEAK

const DEG = Math.PI / 180
const PCT = L('%', '%', '%')
const MA = L('mA', 'мА', 'mA')

/** The launcher's ball at angle α (degrees): flight time t (s), maximum height H (m) and range L (m). */
export function projectile(alphaDeg: number) {
  const a = alphaDeg * DEG
  return { t: (2 * PROJ_V0 * Math.sin(a)) / g, H: (PROJ_V0 ** 2 * Math.sin(a) ** 2) / (2 * g), L: (PROJ_V0 ** 2 * Math.sin(2 * a)) / g }
}

/** Steady pull of the block up the board raised to height h (m): slope sin/cos and the spring-scale force F (N). */
export function inclinePull(h: number) {
  const sin = h / EFF_L
  const cos = Math.sqrt(1 - sin * sin)
  return { sin, cos, F: EFF_P * (sin + EFF_MU * cos) }
}

export const grade10Labs: PhysicsLab[] = [
  // ───────────── textbook labs ─────────────
  {
    id: 'projectile-angle',
    sim: 'projectile',
    group: 'textbook',
    grade: 10,
    topic: 8,
    order: 1,
    title: L('Gorizontga qiya otilgan jism harakatini o‘rganish', 'Изучение движения тела, брошенного под углом к горизонту', 'Studying the motion of a body thrown at an angle to the horizontal'),
    summary: L(
      'Ballistik to‘pponchadan po‘lat sharchani bir xil tezlik bilan turli burchaklarda oting. Uchish uzoqligi, ko‘tarilish balandligi va uchish vaqti otish burchagiga qanday bog‘liqligini o‘rganing.',
      'Стреляйте стальным шариком из баллистического пистолета с одной и той же скоростью под разными углами. Выясните, как дальность полёта, высота подъёма и время полёта зависят от угла бросания.',
      'Fire a steel ball from a ballistic launcher at the same speed but at different angles. Find out how the range, the maximum height and the flight time depend on the launch angle.',
    ),
    task: L(
      'Sharchani kamida 3 xil burchakda otib, uchish uzoqligini o‘lchang. Qaysi burchakda uzoqlik eng katta va qaysi burchaklarda bir xil bo‘lishini aniqlang.',
      'Выстрелите шариком хотя бы под 3 разными углами и измерьте дальность полёта. Определите, при каком угле дальность наибольшая и при каких углах она одинакова.',
      'Fire the ball at at least 3 different angles and measure the range. Find the angle that gives the longest range and the angles that give equal ranges.',
    ),
    goals: [
      L('Qiya otilgan jism harakatini gorizontal va vertikal harakatlarga ajratib tushunish', 'Понять движение тела, брошенного под углом, как сумму горизонтального и вертикального движений', 'Understand projectile motion as a horizontal and a vertical motion together'),
      L('Uchish uzoqligining otish burchagiga bog‘liqligini tajribada aniqlash', 'Установить на опыте зависимость дальности полёта от угла бросания', 'Find by experiment how the range depends on the launch angle'),
    ],
    theory: [
      L(
        '**Gorizontga qiya otilgan jism** (havo qarshiligi hisobga olinmasa) bir vaqtda ikki harakatda qatnashadi: gorizontal yo‘nalishda tekis harakat (vₓ = v₀·cos α), vertikal yo‘nalishda esa g tezlanish bilan tekis o‘zgaruvchan harakat (v_y = v₀·sin α − g·t). Uning trayektoriyasi — parabola.',
        '**Тело, брошенное под углом к горизонту** (без учёта сопротивления воздуха), участвует сразу в двух движениях: по горизонтали — равномерно (vₓ = v₀·cos α), по вертикали — равнопеременно с ускорением g (v_y = v₀·sin α − g·t). Его траектория — парабола.',
        'A **body thrown at an angle to the horizontal** (ignoring air resistance) takes part in two motions at once: uniform motion horizontally (vₓ = v₀·cos α) and uniformly accelerated motion vertically with acceleration g (v_y = v₀·sin α − g·t). Its path is a parabola.',
      ),
      L(
        'Jism eng yuqori nuqtaga uchish vaqtining yarmida ko‘tariladi va xuddi shuncha vaqtda qaytib tushadi. **Uchish uzoqligi** L = v₀²·sin 2α / g: u α = 45° da eng katta, α va 90° − α burchaklarda esa bir xil bo‘ladi (masalan, 30° va 60° da).',
        'Тело поднимается до высшей точки за половину времени полёта и за столько же времени опускается. **Дальность полёта** L = v₀²·sin 2α / g: она наибольшая при α = 45°, а при углах α и 90° − α одинакова (например, при 30° и 60°).',
        'The body reaches the top point in half of the flight time and comes down in the same time. The **range** L = v₀²·sin 2α / g is greatest at α = 45°, and the angles α and 90° − α give the same range (for example, 30° and 60°).',
      ),
    ],
    formula: 'L = v₀²·sin 2α / g',
    formulas: [
      fx('L = v₀²·sin 2α / g', L(
        'v₀ — boshlang‘ich tezlik (m/s), α — otish burchagi, g = 9,8 m/s². Bu tajribada v₀ = 3 m/s: α = 45° da L = 9 · 1 / 9,8 ≈ 0,92 m.',
        'v₀ — начальная скорость (м/с), α — угол бросания, g = 9,8 м/с². В этом опыте v₀ = 3 м/с: при α = 45° L = 9 · 1 / 9,8 ≈ 0,92 м.',
        'v₀ — launch speed (m/s), α — launch angle, g = 9.8 m/s². In this experiment v₀ = 3 m/s: at α = 45° L = 9 · 1 / 9.8 ≈ 0.92 m.',
      )),
      fx('H = v₀²·sin²α / (2g)', L(
        'Eng katta ko‘tarilish balandligi. α = 45° da H = 9 · 0,5 / 19,6 ≈ 0,23 m.',
        'Наибольшая высота подъёма. При α = 45° H = 9 · 0,5 / 19,6 ≈ 0,23 м.',
        'The maximum height. At α = 45° H = 9 · 0.5 / 19.6 ≈ 0.23 m.',
      )),
      fx('t = 2v₀·sin α / g', L(
        'To‘liq uchish vaqti. α = 45° da t = 2 · 3 · 0,707 / 9,8 ≈ 0,43 s.',
        'Полное время полёта. При α = 45° t = 2 · 3 · 0,707 / 9,8 ≈ 0,43 с.',
        'The total flight time. At α = 45° t = 2 · 3 · 0.707 / 9.8 ≈ 0.43 s.',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'Havo qarshiligi hisobga olinmasa, qaysi burchakda otilgan jism eng uzoqqa tushadi?',
        'Под каким углом брошенное тело упадёт дальше всего, если не учитывать сопротивление воздуха?',
        'Ignoring air resistance, at which angle does a thrown body land farthest away?',
      ), [L('30°', '30°', '30°'), L('45°', '45°', '45°'), L('60°', '60°', '60°'), L('90°', '90°', '90°')], 1, L(
        'L = v₀²·sin 2α / g, sin 2α esa 2α = 90° da, ya’ni α = 45° da eng katta (1 ga teng).',
        'L = v₀²·sin 2α / g, а sin 2α наибольший (равен 1) при 2α = 90°, то есть при α = 45°.',
        'L = v₀²·sin 2α / g, and sin 2α is greatest (equal to 1) when 2α = 90°, i.e. at α = 45°.',
      )),
      hwNum('hw2', L(
        'Jism 10 m/s tezlik bilan gorizontga 30° burchak ostida otildi. U qancha masofaga borib tushadi (m)? (g = 9,8 m/s²)',
        'Тело бросили со скоростью 10 м/с под углом 30° к горизонту. На каком расстоянии (м) оно упадёт? (g = 9,8 м/с²)',
        'A body is thrown at 10 m/s at an angle of 30° to the horizontal. How far away (m) does it land? (g = 9.8 m/s²)',
      ), 8.84, 'm', 0.05, L(
        'L = v₀²·sin 2α / g = 100 · sin 60° / 9,8 = 100 · 0,866 / 9,8 ≈ 8,84 m.',
        'L = v₀²·sin 2α / g = 100 · sin 60° / 9,8 = 100 · 0,866 / 9,8 ≈ 8,84 м.',
        'L = v₀²·sin 2α / g = 100 · sin 60° / 9.8 = 100 · 0.866 / 9.8 ≈ 8.84 m.',
      )),
      hwNum('hw3', L(
        'O‘sha jism (v₀ = 10 m/s, α = 30°) qanday eng katta balandlikka ko‘tariladi (m)?',
        'На какую наибольшую высоту (м) поднимется то же тело (v₀ = 10 м/с, α = 30°)?',
        'What maximum height (m) does the same body reach (v₀ = 10 m/s, α = 30°)?',
      ), 1.28, 'm', 0.01, L(
        'H = v₀²·sin²α / (2g) = 100 · 0,25 / 19,6 ≈ 1,28 m.',
        'H = v₀²·sin²α / (2g) = 100 · 0,25 / 19,6 ≈ 1,28 м.',
        'H = v₀²·sin²α / (2g) = 100 · 0.25 / 19.6 ≈ 1.28 m.',
      )),
      hwNum('hw4', L(
        'Jism 10 m/s tezlik bilan 45° burchak ostida otildi. U necha sekund uchadi?',
        'Тело бросили со скоростью 10 м/с под углом 45°. Сколько секунд оно летит?',
        'A body is thrown at 10 m/s at an angle of 45°. How many seconds does it fly?',
      ), 1.44, 's', 0.01, L(
        't = 2v₀·sin α / g = 2 · 10 · 0,707 / 9,8 ≈ 1,44 s.',
        't = 2v₀·sin α / g = 2 · 10 · 0,707 / 9,8 ≈ 1,44 с.',
        't = 2v₀·sin α / g = 2 · 10 · 0.707 / 9.8 ≈ 1.44 s.',
      )),
      hwOpen('hw5', L(
        'Nega bir xil tezlik bilan 30° va 60° burchak ostida otilgan jismlar bir xil masofaga tushadi? Qaysi biri ko‘proq vaqt uchadi?',
        'Почему тела, брошенные с одинаковой скоростью под углами 30° и 60°, падают на одинаковом расстоянии? Какое из них летит дольше?',
        'Why do bodies thrown at the same speed at 30° and at 60° land at the same distance? Which of them flies longer?',
      ), L(
        'L = v₀²·sin 2α / g, sin 60° = sin 120° bo‘lgani uchun uzoqliklar teng. 60° da otilgan jism balandroq ko‘tariladi va ko‘proq vaqt uchadi (t = 2v₀·sin α / g katta), lekin uning gorizontal tezligi v₀·cos α kichikroq.',
        'L = v₀²·sin 2α / g, и так как sin 60° = sin 120°, дальности равны. Тело, брошенное под 60°, поднимается выше и летит дольше (t = 2v₀·sin α / g больше), но его горизонтальная скорость v₀·cos α меньше.',
        'L = v₀²·sin 2α / g, and since sin 60° = sin 120°, the ranges are equal. The body thrown at 60° rises higher and flies longer (t = 2v₀·sin α / g is larger), but its horizontal speed v₀·cos α is smaller.',
      )),
    ],
    durationMin: 15,
    level: 'intermediate',
    param: { label: L('Otish burchagi', 'Угол бросания', 'Launch angle'), symbol: 'α', unit: U.deg, min: 15, max: 75, step: 15, initial: 30, digits: 0 },
    columns: [
      { key: 'a', symbol: 'α', unit: U.deg, digits: 0 },
      { key: 't', symbol: 't', unit: U.s, digits: 2 },
      { key: 'H', symbol: 'H', unit: U.m, digits: 2 },
      { key: 'L', symbol: 'L', unit: U.m, digits: 2 },
    ],
    measure: a => ({ a, ...projectile(a) }),
    conclusion: L(
      'Uchish uzoqligi α = 45° da eng katta (≈ 0,92 m), 30° va 60° da (shuningdek 15° va 75° da) esa bir xil: L = v₀²·sin 2α / g. Burchak ortgan sari ko‘tarilish balandligi va uchish vaqti ortib boradi.',
      'Дальность полёта наибольшая при α = 45° (≈ 0,92 м), а при 30° и 60° (а также при 15° и 75°) одинакова: L = v₀²·sin 2α / g. С ростом угла высота подъёма и время полёта увеличиваются.',
      'The range is greatest at α = 45° (≈ 0.92 m) and equal at 30° and 60° (and at 15° and 75°): L = v₀²·sin 2α / g. As the angle grows, the maximum height and the flight time increase.',
    ),
    minRows: 3,
  },
  {
    id: 'incline-efficiency',
    sim: 'incline-eff',
    group: 'textbook',
    grade: 10,
    topic: 15,
    order: 2,
    title: L('Qiya tekislikda foydali ish koeffitsiyentini aniqlash', 'Определение коэффициента полезного действия наклонной плоскости', 'Finding the efficiency of an inclined plane'),
    summary: L(
      'Brusokni dinamometr yordamida qiya tekislik bo‘ylab bir tekis yuqoriga torting. Foydali ish P·h ni to‘liq ish F·l bilan taqqoslab, qiya tekislikning FIKini toping.',
      'Равномерно тяните брусок динамометром вверх по наклонной плоскости. Сравните полезную работу P·h с полной работой F·l и найдите КПД наклонной плоскости.',
      'Pull a block steadily up an inclined plane with a spring scale. Compare the useful work P·h with the total work F·l and find the efficiency of the inclined plane.',
    ),
    task: L(
      'Qiya tekislik balandligining kamida 3 qiymatida tortish kuchini o‘lchang va η = P·h / (F·l) · 100 % ni hisoblang.',
      'Измерьте силу тяги хотя бы при 3 значениях высоты наклонной плоскости и вычислите η = P·h / (F·l) · 100 %.',
      'Measure the pulling force for at least 3 heights of the inclined plane and calculate η = P·h / (F·l) · 100 %.',
    ),
    goals: [
      L('Foydali va to‘liq ishni o‘lchab, taqqoslash', 'Измерить и сравнить полезную и полную работу', 'Measure and compare the useful and the total work'),
      L('Qiya tekislik FIKining uning qiyaligiga bog‘liqligini aniqlash', 'Установить, как КПД наклонной плоскости зависит от её наклона', 'Find how the efficiency depends on the slope of the plane'),
    ],
    theory: [
      L(
        '**Qiya tekislik** — oddiy mexanizm: yukni tik ko‘tarishdan ko‘ra uni qiya tekislik bo‘ylab tortib chiqarishga kamroq kuch kerak. Ammo yo‘l uzayadi, shuning uchun ishdan yutuq bo‘lmaydi.',
        '**Наклонная плоскость** — простой механизм: втащить груз по наклонной плоскости легче, чем поднять его вертикально. Но путь становится длиннее, поэтому выигрыша в работе нет.',
        'An **inclined plane** is a simple machine: pulling a load up a slope takes less force than lifting it straight up. But the path gets longer, so there is no gain in work.',
      ),
      L(
        '**Foydali ish** — yukni h balandlikka ko‘tarish ishi: A_f = P·h. **To‘liq (sarflangan) ish** — tortish kuchining l yo‘ldagi ishi: A_t = F·l. Ishqalanish tufayli doim A_t > A_f.',
        '**Полезная работа** — работа по подъёму груза на высоту h: A_п = P·h. **Полная (затраченная) работа** — работа силы тяги на пути l: A_з = F·l. Из-за трения всегда A_з > A_п.',
        'The **useful work** is the work of lifting the load to height h: W_u = P·h. The **total (input) work** is the work of the pulling force along the path l: W_t = F·l. Because of friction, W_t > W_u always.',
      ),
      L(
        '**Foydali ish koeffitsiyenti (FIK)**: η = A_f / A_t · 100 %. Brusok bir tekis tortilganda F = P·(sin α + μ·cos α), bunda sin α = h / l. Qiya tekislik qancha tik bo‘lsa, ishqalanishga ketadigan ish ulushi shuncha kam va FIK shuncha katta.',
        '**Коэффициент полезного действия (КПД)**: η = A_п / A_з · 100 %. При равномерном движении бруска F = P·(sin α + μ·cos α), где sin α = h / l. Чем круче наклонная плоскость, тем меньше доля работы, идущая на трение, и тем больше КПД.',
        '**Efficiency**: η = W_u / W_t · 100 %. When the block moves steadily, F = P·(sin α + μ·cos α), where sin α = h / l. The steeper the plane, the smaller the share of work lost to friction and the higher the efficiency.',
      ),
    ],
    formula: 'η = P·h / (F·l) · 100 %',
    formulas: [
      fx('η = P·h / (F·l) · 100 %', L(
        'P — brusokning og‘irligi (N), h — qiya tekislik balandligi (m), F — dinamometr ko‘rsatishi (N), l — qiya tekislik uzunligi (m). Masalan, h = 0,4 m da F ≈ 1,35 N: η = 2 · 0,4 / (1,35 · 1) · 100 % ≈ 59 %.',
        'P — вес бруска (Н), h — высота наклонной плоскости (м), F — показание динамометра (Н), l — длина наклонной плоскости (м). Например, при h = 0,4 м F ≈ 1,35 Н: η = 2 · 0,4 / (1,35 · 1) · 100 % ≈ 59 %.',
        'P — weight of the block (N), h — height of the plane (m), F — spring scale reading (N), l — length of the plane (m). For example, at h = 0.4 m F ≈ 1.35 N: η = 2 · 0.4 / (1.35 · 1) · 100 % ≈ 59 %.',
      )),
      fx('F = P·(sin α + μ·cos α)', L(
        'Bir tekis tortishdagi kuch: P·sin α — og‘irlikning qiya tekislik bo‘ylab tashkil etuvchisi, μ·P·cos α — ishqalanish kuchi. Bu tajribada μ = 0,3.',
        'Сила при равномерном движении: P·sin α — составляющая веса вдоль плоскости, μ·P·cos α — сила трения. В этом опыте μ = 0,3.',
        'The force for steady pulling: P·sin α is the component of the weight along the plane, μ·P·cos α is the friction force. In this experiment μ = 0.3.',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'Nega qiya tekislikning FIKi har doim 100 % dan kichik?',
        'Почему КПД наклонной плоскости всегда меньше 100 %?',
        'Why is the efficiency of an inclined plane always less than 100 %?',
      ), [
        L('Ishning bir qismi ishqalanishni yengishga sarflanadi', 'Часть работы тратится на преодоление трения', 'Part of the work is spent overcoming friction'),
        L('Og‘irlik kuchi ish bajarmaydi', 'Сила тяжести не совершает работы', 'Gravity does no work'),
        L('Qiya tekislik yo‘lni qisqartiradi', 'Наклонная плоскость укорачивает путь', 'The inclined plane shortens the path'),
        L('Dinamometr doim ko‘proq ko‘rsatadi', 'Динамометр всегда показывает больше', 'The spring scale always reads too high'),
      ], 0, L(
        'Tortish kuchi yukni ko‘tarishdan tashqari ishqalanish kuchini ham yengadi, shuning uchun A_t > A_f va η < 100 %.',
        'Сила тяги не только поднимает груз, но и преодолевает силу трения, поэтому A_з > A_п и η < 100 %.',
        'The pulling force not only lifts the load but also overcomes friction, so W_t > W_u and η < 100 %.',
      )),
      hwNum('hw2', L(
        'Og‘irligi 5 N bo‘lgan yuk uzunligi 1 m, balandligi 0,3 m bo‘lgan qiya tekislik bo‘ylab 2,5 N kuch bilan bir tekis tortib chiqarildi. Qiya tekislikning FIKi necha foiz?',
        'Груз весом 5 Н равномерно втащили по наклонной плоскости длиной 1 м и высотой 0,3 м силой 2,5 Н. Каков КПД наклонной плоскости (%)?',
        'A load weighing 5 N is pulled steadily up an inclined plane 1 m long and 0.3 m high with a force of 2.5 N. What is the efficiency (%)?',
      ), 60, '%', 0.5, L(
        'η = P·h / (F·l) · 100 % = 5 · 0,3 / (2,5 · 1) · 100 % = 60 %.',
        'η = P·h / (F·l) · 100 % = 5 · 0,3 / (2,5 · 1) · 100 % = 60 %.',
        'η = P·h / (F·l) · 100 % = 5 · 0.3 / (2.5 · 1) · 100 % = 60 %.',
      )),
      hwNum('hw3', L(
        'Qiya tekislikning FIKi 80 %, uzunligi 2 m, balandligi 0,5 m. Og‘irligi 8 N bo‘lgan yukni bir tekis tortib chiqarish uchun qancha kuch kerak (N)?',
        'КПД наклонной плоскости 80 %, длина 2 м, высота 0,5 м. Какая сила (Н) нужна, чтобы равномерно втащить груз весом 8 Н?',
        'An inclined plane has an efficiency of 80 %, a length of 2 m and a height of 0.5 m. What force (N) is needed to pull a load weighing 8 N steadily up it?',
      ), 2.5, 'N', 0.02, L(
        'F = P·h / (η·l) = 8 · 0,5 / (0,8 · 2) = 2,5 N.',
        'F = P·h / (η·l) = 8 · 0,5 / (0,8 · 2) = 2,5 Н.',
        'F = P·h / (η·l) = 8 · 0.5 / (0.8 · 2) = 2.5 N.',
      )),
      hwNum('hw4', L(
        'Ishqalanish bo‘lmaganda og‘irligi 6 N bo‘lgan yukni uzunligi 1,2 m, balandligi 0,3 m bo‘lgan qiya tekislik bo‘ylab tortish uchun qancha kuch kerak (N)?',
        'Какая сила (Н) нужна, чтобы без трения втащить груз весом 6 Н по наклонной плоскости длиной 1,2 м и высотой 0,3 м?',
        'Without friction, what force (N) is needed to pull a load weighing 6 N up an inclined plane 1.2 m long and 0.3 m high?',
      ), 1.5, 'N', 0.02, L(
        'Ishqalanish bo‘lmasa A_t = A_f: F·l = P·h, F = 6 · 0,3 / 1,2 = 1,5 N — kuchdan 4 marta yutamiz, yo‘ldan esa 4 marta yutqazamiz.',
        'Без трения A_з = A_п: F·l = P·h, F = 6 · 0,3 / 1,2 = 1,5 Н — выигрыш в силе в 4 раза, проигрыш в пути в 4 раза.',
        'Without friction W_t = W_u: F·l = P·h, F = 6 · 0.3 / 1.2 = 1.5 N — a 4-fold gain in force and a 4-fold loss in distance.',
      )),
      hwOpen('hw5', L(
        'Tajribada qiya tekislik tikroq bo‘lganda FIK ortdi. Buni qanday tushuntirasiz?',
        'В опыте при более крутой плоскости КПД увеличился. Как это объяснить?',
        'In the experiment the efficiency grew when the plane was steeper. How do you explain this?',
      ), L(
        'Bir xil uzunlikdagi taxtada balandlik ortganda foydali ish P·h ortadi, ishqalanish kuchi μ·P·cos α esa kamayadi (cos α kichrayadi). Demak, sarflangan ishning ishqalanishga ketadigan ulushi kamayadi va η = sin α / (sin α + μ·cos α) ortadi.',
        'На доске той же длины при увеличении высоты полезная работа P·h растёт, а сила трения μ·P·cos α уменьшается (cos α становится меньше). Значит, доля затраченной работы, идущая на трение, уменьшается, и η = sin α / (sin α + μ·cos α) растёт.',
        'On a board of the same length, raising the height increases the useful work P·h while the friction force μ·P·cos α decreases (cos α gets smaller). So the share of the input work lost to friction decreases and η = sin α / (sin α + μ·cos α) increases.',
      )),
    ],
    durationMin: 15,
    level: 'intermediate',
    param: { label: L('Qiya tekislik balandligi', 'Высота наклонной плоскости', 'Height of the inclined plane'), symbol: 'h', unit: U.m, min: 0.2, max: 0.6, step: 0.1, initial: 0.3, digits: 1 },
    columns: [
      { key: 'h', symbol: 'h', unit: U.m, digits: 1 },
      { key: 'F', symbol: 'F', unit: U.N, digits: 2 },
      { key: 'Au', symbol: 'P·h', unit: U.J, digits: 2 },
      { key: 'At', symbol: 'F·l', unit: U.J, digits: 2 },
      { key: 'eta', symbol: 'η', unit: PCT, digits: 1 },
    ],
    measure: h => {
      const { F } = inclinePull(h)
      return { h, F, Au: EFF_P * h, At: F * EFF_L, eta: ((EFF_P * h) / (F * EFF_L)) * 100 }
    },
    conclusion: L(
      'Qiya tekislik qancha tik bo‘lsa, uning FIKi shuncha katta: h = 0,2 m da η ≈ 40 %, h = 0,6 m da η ≈ 71 %. FIK doim 100 % dan kichik — sarflangan ishning bir qismi ishqalanishni yengishga ketadi.',
      'Чем круче наклонная плоскость, тем больше её КПД: при h = 0,2 м η ≈ 40 %, при h = 0,6 м η ≈ 71 %. КПД всегда меньше 100 % — часть затраченной работы уходит на преодоление трения.',
      'The steeper the inclined plane, the higher its efficiency: η ≈ 40 % at h = 0.2 m and η ≈ 71 % at h = 0.6 m. The efficiency is always below 100 % — part of the input work goes into overcoming friction.',
    ),
    minRows: 3,
  },
  {
    id: 'pendulum-g',
    sim: 'pendulum-g',
    group: 'textbook',
    grade: 10,
    topic: 24,
    order: 3,
    title: L('Matematik mayatnik yordamida erkin tushish tezlanishini aniqlash', 'Определение ускорения свободного падения с помощью математического маятника', 'Finding the free-fall acceleration with a simple pendulum'),
    summary: L(
      'Ipga osilgan sharchani kichik burchakka og‘dirib qo‘yib yuboring va 10 ta to‘liq tebranish vaqtini sekundomer bilan o‘lchang. Tebranish davri va ip uzunligidan erkin tushish tezlanishi g ni hisoblang.',
      'Отклоните шарик на нити на небольшой угол, отпустите и измерьте секундомером время 10 полных колебаний. По периоду колебаний и длине нити вычислите ускорение свободного падения g.',
      'Pull the ball on the string aside by a small angle, release it and time 10 full swings with a stopwatch. Use the period and the string length to calculate the free-fall acceleration g.',
    ),
    task: L(
      'Ipning kamida 3 xil uzunligida 10 ta tebranish vaqti t ni o‘lchang, T = t / N va g = 4π²·l / T² ni hisoblang.',
      'Измерьте время t 10 колебаний хотя бы при 3 длинах нити и вычислите T = t / N и g = 4π²·l / T².',
      'Time 10 swings (t) for at least 3 string lengths and calculate T = t / N and g = 4π²·l / T².',
    ),
    goals: [
      L('Matematik mayatnikning tebranish davrini o‘lchash', 'Измерить период колебаний математического маятника', 'Measure the period of a simple pendulum'),
      L('Erkin tushish tezlanishini tajribada aniqlash', 'Определить на опыте ускорение свободного падения', 'Find the free-fall acceleration by experiment'),
    ],
    theory: [
      L(
        '**Matematik mayatnik** — cho‘zilmaydigan yengil ipga osilgan, o‘lchamlari ip uzunligiga nisbatan juda kichik bo‘lgan og‘ir jism. Kichik og‘ish burchaklarida (10° gacha) uning tebranish davri amplitudaga ham, yuk massasiga ham bog‘liq emas.',
        '**Математический маятник** — тяжёлое тело на лёгкой нерастяжимой нити, размеры которого очень малы по сравнению с длиной нити. При малых углах отклонения (до 10°) его период не зависит ни от амплитуды, ни от массы груза.',
        'A **simple pendulum** is a heavy body on a light string that does not stretch, with the body much smaller than the string length. At small angles (up to 10°) its period depends neither on the amplitude nor on the mass of the bob.',
      ),
      L(
        'Davr formulasi T = 2π√(l / g) dan **g = 4π²·l / T²**. Demak, ip uzunligi l ni o‘lchov lentasi bilan, davr T ni sekundomer bilan o‘lchab, g ni topish mumkin.',
        'Из формулы периода T = 2π√(l / g) следует **g = 4π²·l / T²**. Значит, измерив длину нити l лентой, а период T секундомером, можно найти g.',
        'From the period formula T = 2π√(l / g) we get **g = 4π²·l / T²**. So measuring the string length l with a tape and the period T with a stopwatch gives g.',
      ),
      L(
        'Davrni aniqroq topish uchun bitta emas, N ta tebranish vaqti t o‘lchanadi: T = t / N. Shunda sekundomerni ishga tushirish va to‘xtatishdagi xato N marta kamayadi.',
        'Чтобы точнее найти период, измеряют время t не одного, а N колебаний: T = t / N. Тогда ошибка при запуске и остановке секундомера уменьшается в N раз.',
        'To find the period more precisely, time N swings instead of one: T = t / N. Then the error of starting and stopping the stopwatch becomes N times smaller.',
      ),
    ],
    formula: 'g = 4π²·l / T²',
    formulas: [
      fx('T = 2π√(l / g)', L(
        'T — tebranish davri (s), l — ip uzunligi (osilish nuqtasidan sharcha markazigacha, m). Masalan, l = 1 m da T = 2π√(1 / 9,8) ≈ 2,01 s.',
        'T — период колебаний (с), l — длина нити (от точки подвеса до центра шарика, м). Например, при l = 1 м T = 2π√(1 / 9,8) ≈ 2,01 с.',
        'T — period (s), l — string length (from the pivot to the centre of the ball, m). For example, at l = 1 m T = 2π√(1 / 9.8) ≈ 2.01 s.',
      )),
      fx('g = 4π²·l / T²', L(
        'Davr formulasidan g ni topamiz. Masalan, l = 0,6 m da T ≈ 1,555 s: g = 39,48 · 0,6 / 2,417 ≈ 9,8 m/s².',
        'Из формулы периода находим g. Например, при l = 0,6 м T ≈ 1,555 с: g = 39,48 · 0,6 / 2,417 ≈ 9,8 м/с².',
        'We find g from the period formula. For example, at l = 0.6 m T ≈ 1.555 s: g = 39.48 · 0.6 / 2.417 ≈ 9.8 m/s².',
      )),
      fx('T = t / N', L(
        't — N ta to‘liq tebranish vaqti (s). Bu tajribada N = 10.',
        't — время N полных колебаний (с). В этом опыте N = 10.',
        't — time of N full swings (s). In this experiment N = 10.',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'Kichik og‘ish burchaklarida matematik mayatnikning tebranish davri nimaga bog‘liq emas?',
        'От чего не зависит период математического маятника при малых углах отклонения?',
        'At small angles, what does the period of a simple pendulum not depend on?',
      ), [
        L('Ip uzunligiga', 'От длины нити', 'The string length'),
        L('Erkin tushish tezlanishiga', 'От ускорения свободного падения', 'The free-fall acceleration'),
        L('Yukning massasiga', 'От массы груза', 'The mass of the bob'),
        L('Mayatnik qaysi sayyorada turganiga', 'От того, на какой планете находится маятник', 'Which planet the pendulum is on'),
      ], 2, L(
        'T = 2π√(l / g) — formulada massa yo‘q. Davr faqat ip uzunligi va g ga bog‘liq (g esa sayyoraga bog‘liq).',
        'T = 2π√(l / g) — массы в формуле нет. Период зависит только от длины нити и g (а g зависит от планеты).',
        'T = 2π√(l / g) — there is no mass in the formula. The period depends only on the length and on g (and g depends on the planet).',
      )),
      hwNum('hw2', L(
        'Uzunligi 1 m bo‘lgan mayatnik 10 ta tebranishni 20,05 s da bajardi. Erkin tushish tezlanishi necha m/s²?',
        'Маятник длиной 1 м совершил 10 колебаний за 20,05 с. Чему равно ускорение свободного падения (м/с²)?',
        'A 1 m pendulum makes 10 swings in 20.05 s. What is the free-fall acceleration (m/s²)?',
      ), 9.82, 'm/s²', 0.03, L(
        'T = 20,05 / 10 = 2,005 s; g = 4π²·l / T² = 39,48 · 1 / 4,020 ≈ 9,82 m/s².',
        'T = 20,05 / 10 = 2,005 с; g = 4π²·l / T² = 39,48 · 1 / 4,020 ≈ 9,82 м/с².',
        'T = 20.05 / 10 = 2.005 s; g = 4π²·l / T² = 39.48 · 1 / 4.020 ≈ 9.82 m/s².',
      )),
      hwNum('hw3', L(
        'Uzunligi 0,64 m bo‘lgan matematik mayatnikning tebranish davri necha sekund? (g = 9,8 m/s²)',
        'Каков период (с) математического маятника длиной 0,64 м? (g = 9,8 м/с²)',
        'What is the period (s) of a simple pendulum 0.64 m long? (g = 9.8 m/s²)',
      ), 1.61, 's', 0.01, L(
        'T = 2π√(l / g) = 6,283 · √(0,64 / 9,8) = 6,283 · 0,256 ≈ 1,61 s.',
        'T = 2π√(l / g) = 6,283 · √(0,64 / 9,8) = 6,283 · 0,256 ≈ 1,61 с.',
        'T = 2π√(l / g) = 6.283 · √(0.64 / 9.8) = 6.283 · 0.256 ≈ 1.61 s.',
      )),
      hwNum('hw4', L(
        'Oyda erkin tushish tezlanishi 1,6 m/s². Uzunligi 1 m bo‘lgan mayatnikning u yerdagi tebranish davri necha sekund?',
        'На Луне ускорение свободного падения 1,6 м/с². Каков там период (с) маятника длиной 1 м?',
        'On the Moon the free-fall acceleration is 1.6 m/s². What is the period (s) of a 1 m pendulum there?',
      ), 4.97, 's', 0.02, L(
        'T = 2π√(l / g) = 6,283 · √(1 / 1,6) = 6,283 · 0,791 ≈ 4,97 s — Yerdagidan taxminan 2,5 marta katta.',
        'T = 2π√(l / g) = 6,283 · √(1 / 1,6) = 6,283 · 0,791 ≈ 4,97 с — примерно в 2,5 раза больше, чем на Земле.',
        'T = 2π√(l / g) = 6.283 · √(1 / 1.6) = 6.283 · 0.791 ≈ 4.97 s — about 2.5 times longer than on the Earth.',
      )),
      hwOpen('hw5', L(
        'Nega davrni topish uchun bitta tebranish emas, 10 ta tebranish vaqti o‘lchanadi?',
        'Почему для определения периода измеряют время не одного, а 10 колебаний?',
        'Why do we time 10 swings rather than one to find the period?',
      ), L(
        'Sekundomerni qo‘lda ishga tushirish va to‘xtatishda taxminan 0,2 s xato bo‘ladi. Bitta tebranish (≈ 1,5 s) uchun bu katta xato. 10 ta tebranish vaqtini o‘lchab, uni 10 ga bo‘lsak, xato ham 10 marta kamayadi.',
        'При ручном запуске и остановке секундомера ошибка около 0,2 с. Для одного колебания (≈ 1,5 с) это большая ошибка. Если измерить время 10 колебаний и разделить на 10, ошибка тоже уменьшится в 10 раз.',
        'Starting and stopping a stopwatch by hand gives an error of about 0.2 s. For one swing (≈ 1.5 s) that is a big error. Timing 10 swings and dividing by 10 makes the error 10 times smaller as well.',
      )),
    ],
    durationMin: 15,
    level: 'intermediate',
    param: { label: L('Ip uzunligi', 'Длина нити', 'String length'), symbol: 'l', unit: U.m, min: 0.4, max: 1.2, step: 0.2, initial: 0.6, digits: 1 },
    columns: [
      { key: 'l', symbol: 'l', unit: U.m, digits: 1 },
      { key: 't', symbol: 't (N = 10)', unit: U.s, digits: 2 },
      { key: 'T', symbol: 'T', unit: U.s, digits: 3 },
      { key: 'g', symbol: 'g', unit: U.ms2, digits: 2 },
    ],
    measure: l => {
      const T = 2 * Math.PI * Math.sqrt(l / g)
      return { l, t: PEND_N * T, T, g: (4 * Math.PI ** 2 * l) / (T * T) }
    },
    conclusion: L(
      'Ip uzunligi qanday bo‘lmasin, g = 4π²·l / T² ≈ 9,8 m/s². Uzun mayatnik sekinroq tebranadi: l = 0,4 m da T ≈ 1,27 s, l = 1,2 m da T ≈ 2,20 s.',
      'При любой длине нити g = 4π²·l / T² ≈ 9,8 м/с². Длинный маятник качается медленнее: при l = 0,4 м T ≈ 1,27 с, при l = 1,2 м T ≈ 2,20 с.',
      'For any string length g = 4π²·l / T² ≈ 9.8 m/s². A longer pendulum swings more slowly: T ≈ 1.27 s at l = 0.4 m and T ≈ 2.20 s at l = 1.2 m.',
    ),
    minRows: 3,
  },
  {
    id: 'emf-internal',
    sim: 'emf',
    group: 'textbook',
    grade: 10,
    topic: 40,
    order: 4,
    title: L('Tok manbayining EYuK va ichki qarshiligini aniqlash', 'Определение ЭДС и внутреннего сопротивления источника тока', 'Finding the EMF and the internal resistance of a power source'),
    summary: L(
      'Tok manbaiga reostat, ampermetr va kalitni ketma-ket, voltmetrni esa manba qisqichlariga ulang. Kalit ochiq va yopiq holdagi voltmetr ko‘rsatishlarini taqqoslab, manbaning EYuK va ichki qarshiligini toping.',
      'Подключите к источнику тока последовательно реостат, амперметр и ключ, а вольтметр — к зажимам источника. Сравнив показания вольтметра при разомкнутом и замкнутом ключе, найдите ЭДС и внутреннее сопротивление источника.',
      'Connect a rheostat, an ammeter and a switch in series with the source, and a voltmeter across the source terminals. Compare the voltmeter readings with the switch open and closed to find the EMF and the internal resistance.',
    ),
    task: L(
      'Kalitni ochib, voltmetr bo‘yicha EYuKni o‘lchang. So‘ng kalitni yopib, reostatning kamida 3 xil qarshiligida I va U ni o‘lchang va r = (ε − U) / I ni hisoblang.',
      'Разомкните ключ и измерьте ЭДС по вольтметру. Затем замкните ключ, измерьте I и U хотя бы при 3 сопротивлениях реостата и вычислите r = (ε − U) / I.',
      'Open the switch and read the EMF on the voltmeter. Then close the switch, measure I and U for at least 3 rheostat resistances and calculate r = (ε − U) / I.',
    ),
    goals: [
      L('EYuK va manba qisqichlaridagi kuchlanish farqini tushunish', 'Понять разницу между ЭДС и напряжением на зажимах источника', 'Understand the difference between the EMF and the terminal voltage'),
      L('Tok manbaining ichki qarshiligini tajribada aniqlash', 'Определить на опыте внутреннее сопротивление источника', 'Find the internal resistance of the source by experiment'),
    ],
    theory: [
      L(
        '**Elektr yurituvchi kuch (EYuK)** — manba ichida zaryadni ko‘chirishda begona (elektr bo‘lmagan) kuchlar bajargan ishning shu zaryadga nisbati: ε = A_b / q. EYuK voltlarda o‘lchanadi.',
        '**Электродвижущая сила (ЭДС)** — отношение работы сторонних (неэлектрических) сил по перемещению заряда внутри источника к этому заряду: ε = A_ст / q. ЭДС измеряется в вольтах.',
        'The **electromotive force (EMF)** is the work done by the external (non-electric) forces in moving a charge inside the source, divided by that charge: ε = W_ext / q. EMF is measured in volts.',
      ),
      L(
        'Manbaning o‘zi ham qarshilikka ega — bu **ichki qarshilik r**. To‘liq zanjir uchun Om qonuni: I = ε / (R + r). Manba qisqichlaridagi kuchlanish U = ε − I·r: tok ortgan sari manba ichidagi kuchlanish tushuvi I·r ortadi va U kamayadi.',
        'Сам источник тоже обладает сопротивлением — это **внутреннее сопротивление r**. Закон Ома для полной цепи: I = ε / (R + r). Напряжение на зажимах источника U = ε − I·r: с ростом тока падение напряжения внутри источника I·r растёт, а U уменьшается.',
        'The source itself also has resistance — the **internal resistance r**. Ohm’s law for a complete circuit: I = ε / (R + r). The terminal voltage is U = ε − I·r: as the current grows, the voltage drop inside the source I·r grows and U falls.',
      ),
      L(
        'Kalit ochiq bo‘lsa, zanjirdan tok o‘tmaydi (I = 0) va manba qisqichlariga ulangan voltmetr EYuKni ko‘rsatadi: U = ε. Kalit yopilganda voltmetr ko‘rsatishi kamayadi — ε − U farq ichki qarshilikdagi kuchlanish tushuviga teng.',
        'При разомкнутом ключе ток в цепи не идёт (I = 0), и вольтметр на зажимах источника показывает ЭДС: U = ε. При замыкании ключа показание вольтметра уменьшается — разность ε − U равна падению напряжения на внутреннем сопротивлении.',
        'With the switch open no current flows (I = 0), so the voltmeter across the terminals shows the EMF: U = ε. When the switch is closed the reading drops — the difference ε − U is the voltage drop across the internal resistance.',
      ),
    ],
    formula: 'I = ε / (R + r)',
    formulas: [
      fx('I = ε / (R + r)', L(
        'To‘liq zanjir uchun Om qonuni: ε — EYuK (V), R — tashqi qarshilik (Om), r — ichki qarshilik (Om). Bu tajribada ε = 4,5 V, r = 1,5 Om: R = 3 Om da I = 4,5 / 4,5 = 1 A.',
        'Закон Ома для полной цепи: ε — ЭДС (В), R — внешнее сопротивление (Ом), r — внутреннее сопротивление (Ом). В этом опыте ε = 4,5 В, r = 1,5 Ом: при R = 3 Ом I = 4,5 / 4,5 = 1 А.',
        'Ohm’s law for a complete circuit: ε — EMF (V), R — external resistance (Ω), r — internal resistance (Ω). In this experiment ε = 4.5 V and r = 1.5 Ω: at R = 3 Ω I = 4.5 / 4.5 = 1 A.',
      )),
      fx('U = ε − I·r', L(
        'Manba qisqichlaridagi kuchlanish. Bundan r = (ε − U) / I: masalan, U = 3 V, I = 1 A da r = (4,5 − 3) / 1 = 1,5 Om.',
        'Напряжение на зажимах источника. Отсюда r = (ε − U) / I: например, при U = 3 В и I = 1 А r = (4,5 − 3) / 1 = 1,5 Ом.',
        'The terminal voltage. Hence r = (ε − U) / I: for example, at U = 3 V and I = 1 A r = (4.5 − 3) / 1 = 1.5 Ω.',
      )),
      fx('r = (U₁ − U₂) / (I₂ − I₁)', L(
        'Ikki o‘lchashdan EYuKni bilmasdan ham r ni topish mumkin, chunki ε = U₁ + I₁·r = U₂ + I₂·r.',
        'По двум измерениям r можно найти, даже не зная ЭДС, так как ε = U₁ + I₁·r = U₂ + I₂·r.',
        'Two measurements give r even without knowing the EMF, because ε = U₁ + I₁·r = U₂ + I₂·r.',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'Kalit ochiq bo‘lganda tok manbai qisqichlariga ulangan voltmetr nimani ko‘rsatadi?',
        'Что показывает вольтметр, подключённый к зажимам источника, при разомкнутом ключе?',
        'What does a voltmeter across the source terminals show when the switch is open?',
      ), [
        L('Manbaning EYuKini', 'ЭДС источника', 'The EMF of the source'),
        L('Nolni', 'Ноль', 'Zero'),
        L('Ichki qarshilikdagi kuchlanish tushuvini', 'Падение напряжения на внутреннем сопротивлении', 'The voltage drop across the internal resistance'),
        L('Zanjirdagi tok kuchini', 'Силу тока в цепи', 'The current in the circuit'),
      ], 0, L(
        'Tok o‘tmaganda (I = 0) ichki qarshilikda kuchlanish tushuvi bo‘lmaydi: U = ε − I·r = ε.',
        'Когда ток не идёт (I = 0), падения напряжения на внутреннем сопротивлении нет: U = ε − I·r = ε.',
        'With no current (I = 0) there is no voltage drop inside the source: U = ε − I·r = ε.',
      )),
      hwNum('hw2', L(
        'EYuK 6 V, ichki qarshiligi 1 Om bo‘lgan manbaga qarshiligi 5 Om bo‘lgan rezistor ulandi. Zanjirdagi tok kuchi necha amper?',
        'К источнику с ЭДС 6 В и внутренним сопротивлением 1 Ом подключили резистор сопротивлением 5 Ом. Какова сила тока (А)?',
        'A 5 Ω resistor is connected to a source with an EMF of 6 V and an internal resistance of 1 Ω. What is the current (A)?',
      ), 1, 'A', 0.01, L(
        'I = ε / (R + r) = 6 / (5 + 1) = 1 A.',
        'I = ε / (R + r) = 6 / (5 + 1) = 1 А.',
        'I = ε / (R + r) = 6 / (5 + 1) = 1 A.',
      )),
      hwNum('hw3', L(
        'Tok 0,5 A bo‘lganda manba qisqichlaridagi kuchlanish 4 V, tok 1 A bo‘lganda esa 3,5 V. Manbaning ichki qarshiligi necha Om?',
        'При токе 0,5 А напряжение на зажимах источника 4 В, а при токе 1 А — 3,5 В. Каково внутреннее сопротивление источника (Ом)?',
        'At 0.5 A the terminal voltage is 4 V, and at 1 A it is 3.5 V. What is the internal resistance of the source (Ω)?',
      ), 1, 'Ω', 0.01, L(
        'r = (U₁ − U₂) / (I₂ − I₁) = (4 − 3,5) / (1 − 0,5) = 1 Om; EYuK ε = 4 + 0,5 · 1 = 4,5 V.',
        'r = (U₁ − U₂) / (I₂ − I₁) = (4 − 3,5) / (1 − 0,5) = 1 Ом; ЭДС ε = 4 + 0,5 · 1 = 4,5 В.',
        'r = (U₁ − U₂) / (I₂ − I₁) = (4 − 3.5) / (1 − 0.5) = 1 Ω; the EMF ε = 4 + 0.5 · 1 = 4.5 V.',
      )),
      hwNum('hw4', L(
        'EYuK 4,5 V, ichki qarshiligi 1,5 Om bo‘lgan manba qisqa tutashtirildi (R ≈ 0). Qisqa tutashuv toki necha amper?',
        'Источник с ЭДС 4,5 В и внутренним сопротивлением 1,5 Ом замкнули накоротко (R ≈ 0). Каков ток короткого замыкания (А)?',
        'A source with an EMF of 4.5 V and an internal resistance of 1.5 Ω is short-circuited (R ≈ 0). What is the short-circuit current (A)?',
      ), 3, 'A', 0.02, L(
        'I = ε / r = 4,5 / 1,5 = 3 A — bu shu manbadan olish mumkin bo‘lgan eng katta tok.',
        'I = ε / r = 4,5 / 1,5 = 3 А — это наибольший ток, который можно получить от этого источника.',
        'I = ε / r = 4.5 / 1.5 = 3 A — the largest current this source can give.',
      )),
      hwOpen('hw5', L(
        'Nega tashqi qarshilik kamayganda manba qisqichlaridagi kuchlanish ham kamayadi?',
        'Почему при уменьшении внешнего сопротивления напряжение на зажимах источника тоже уменьшается?',
        'Why does the terminal voltage fall when the external resistance is reduced?',
      ), L(
        'R kamaysa, tok I = ε / (R + r) ortadi. Manba ichidagi kuchlanish tushuvi I·r ham ortadi, shuning uchun qisqichlardagi kuchlanish U = ε − I·r kamayadi.',
        'При уменьшении R ток I = ε / (R + r) растёт. Растёт и падение напряжения внутри источника I·r, поэтому напряжение на зажимах U = ε − I·r уменьшается.',
        'When R decreases, the current I = ε / (R + r) increases. The voltage drop inside the source I·r also increases, so the terminal voltage U = ε − I·r falls.',
      )),
    ],
    durationMin: 20,
    level: 'advanced',
    param: { label: L('Tashqi qarshilik (reostat)', 'Внешнее сопротивление (реостат)', 'External resistance (rheostat)'), symbol: 'R', unit: U.Ohm, min: 1.5, max: 12, step: 1.5, initial: 3, digits: 1 },
    columns: [
      { key: 'R', symbol: 'R', unit: U.Ohm, digits: 1 },
      { key: 'I', symbol: 'I', unit: U.A, digits: 2 },
      { key: 'U', symbol: 'U', unit: U.V, digits: 2 },
      { key: 'r', symbol: 'r', unit: U.Ohm, digits: 2 },
    ],
    measure: R => {
      const I = EMF_E / (R + EMF_R)
      const u = I * R
      return { R, I, U: u, r: (EMF_E - u) / I }
    },
    conclusion: L(
      'Tashqi qarshilik ortsa, tok kamayadi, qisqichlardagi kuchlanish esa EYuKga (4,5 V) yaqinlashadi. Har bir o‘lchashda r = (ε − U) / I ≈ 1,5 Om — manbaning ichki qarshiligi o‘zgarmas.',
      'С ростом внешнего сопротивления ток уменьшается, а напряжение на зажимах приближается к ЭДС (4,5 В). В каждом измерении r = (ε − U) / I ≈ 1,5 Ом — внутреннее сопротивление источника постоянно.',
      'As the external resistance grows, the current falls and the terminal voltage approaches the EMF (4.5 V). Every measurement gives r = (ε − U) / I ≈ 1.5 Ω — the internal resistance of the source is constant.',
    ),
    minRows: 3,
  },
  {
    id: 'diode-vac',
    sim: 'diode',
    group: 'textbook',
    grade: 10,
    topic: 45,
    order: 5,
    title: L('Yarim o‘tkazgichli diodning volt-amper xarakteristikasini o‘rganish', 'Изучение вольт-амперной характеристики полупроводникового диода', 'Studying the current–voltage characteristic of a semiconductor diode'),
    summary: L(
      'Diodga to‘g‘ri va teskari yo‘nalishda turli kuchlanish berib, undan o‘tayotgan tokni milliampermetr bilan o‘lchang. Jadval bo‘yicha tokning kuchlanishga bog‘liqligini — diodning volt-amper xarakteristikasini (VAX) o‘rganing.',
      'Подавайте на диод разные напряжения в прямом и обратном направлениях и измеряйте ток миллиамперметром. По таблице изучите зависимость тока от напряжения — вольт-амперную характеристику (ВАХ) диода.',
      'Apply different voltages to the diode in the forward and reverse directions and measure the current with a milliammeter. Use the table to study how the current depends on the voltage — the diode’s current–voltage characteristic.',
    ),
    task: L(
      'Kuchlanishning kamida 5 qiymatida (to‘g‘ri va teskari ulanishda) tok kuchini o‘lchang va diod tokni qaysi yo‘nalishda yaxshi o‘tkazishini aniqlang.',
      'Измерьте силу тока хотя бы при 5 значениях напряжения (при прямом и обратном включении) и определите, в каком направлении диод хорошо проводит ток.',
      'Measure the current for at least 5 voltages (forward and reverse) and find in which direction the diode conducts well.',
    ),
    goals: [
      L('Diodning to‘g‘ri va teskari ulanishdagi o‘tkazuvchanligini taqqoslash', 'Сравнить проводимость диода при прямом и обратном включении', 'Compare the conduction of the diode in the forward and reverse directions'),
      L('Diodning volt-amper xarakteristikasi chiziqli emasligini ko‘rish', 'Увидеть, что ВАХ диода нелинейна', 'See that the diode’s characteristic is not a straight line'),
    ],
    theory: [
      L(
        '**Yarim o‘tkazgichli diod** — p- va n-tipli yarim o‘tkazgichlar chegarasida hosil bo‘lgan **p–n o‘tish**. Manbaning «+» qutbi p-sohaga ulansa (to‘g‘ri ulanish), o‘tishning to‘siq qatlami torayadi va tok yaxshi o‘tadi.',
        '**Полупроводниковый диод** — это **p–n-переход**, образованный на границе полупроводников p- и n-типа. Если «+» источника подключён к p-области (прямое включение), запирающий слой сужается и ток хорошо проходит.',
        'A **semiconductor diode** is a **p–n junction** formed at the boundary between p-type and n-type semiconductors. When the source’s “+” is connected to the p-region (forward bias), the barrier layer narrows and the current flows easily.',
      ),
      L(
        'Teskari ulanishda (manbaning «+» qutbi n-sohaga) to‘siq qatlam kengayadi va tok juda kichik bo‘ladi (mikroamperlar). Shuning uchun diod tokni faqat bir yo‘nalishda o‘tkazadi va o‘zgaruvchan tokni **to‘g‘rilash** uchun ishlatiladi.',
        'При обратном включении («+» источника к n-области) запирающий слой расширяется, и ток очень мал (микроамперы). Поэтому диод проводит ток только в одном направлении и используется для **выпрямления** переменного тока.',
        'In reverse bias (the source’s “+” to the n-region) the barrier layer widens and the current is tiny (microamperes). So the diode conducts in one direction only and is used to **rectify** alternating current.',
      ),
      L(
        '**Volt-amper xarakteristikasi (VAX)** — tok kuchining kuchlanishga bog‘liqlik grafigi. Diodning VAXi chiziqli emas: kremniy diodda to‘g‘ri tok ≈ 0,5 V dan keyin keskin ortadi. Demak, diod Om qonuniga bo‘ysunmaydi — uning qarshiligi kuchlanishga bog‘liq.',
        '**Вольт-амперная характеристика (ВАХ)** — график зависимости силы тока от напряжения. ВАХ диода нелинейна: у кремниевого диода прямой ток резко растёт после ≈ 0,5 В. Значит, диод не подчиняется закону Ома — его сопротивление зависит от напряжения.',
        'The **current–voltage characteristic** is the graph of current against voltage. A diode’s characteristic is not a straight line: in a silicon diode the forward current rises steeply above ≈ 0.5 V. So a diode does not obey Ohm’s law — its resistance depends on the voltage.',
      ),
    ],
    formula: 'R = U / I',
    formulas: [
      fx('R = U / I', L(
        'Diodning qarshiligi kuchlanishga bog‘liq. To‘g‘ri ulanishda U = 0,8 V, I ≈ 50 mA: R ≈ 16 Om. Teskari ulanishda U = −0,8 V, I ≈ −0,004 mA: R ≈ 200 000 Om.',
        'Сопротивление диода зависит от напряжения. При прямом включении U = 0,8 В, I ≈ 50 мА: R ≈ 16 Ом. При обратном U = −0,8 В, I ≈ −0,004 мА: R ≈ 200 000 Ом.',
        'The resistance of the diode depends on the voltage. Forward: U = 0.8 V, I ≈ 50 mA, R ≈ 16 Ω. Reverse: U = −0.8 V, I ≈ −0.004 mA, R ≈ 200,000 Ω.',
      )),
      fx('I ≈ I₀·(e^(U/U₀) − 1)', L(
        'To‘g‘ri yo‘nalishda tok kuchlanishga eksponensial bog‘liq: kuchlanish har 0,12 V ga ortganda tok taxminan 10 marta ortadi (bu diod uchun U₀ ≈ 0,05 V).',
        'В прямом направлении ток зависит от напряжения экспоненциально: при увеличении напряжения на каждые 0,12 В ток растёт примерно в 10 раз (для этого диода U₀ ≈ 0,05 В).',
        'In the forward direction the current grows exponentially with the voltage: every 0.12 V more makes the current about 10 times larger (for this diode U₀ ≈ 0.05 V).',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'Diod to‘g‘ri ulanganda (manbaning «+» qutbi p-sohaga ulanganda) nima kuzatiladi?',
        'Что наблюдается при прямом включении диода («+» источника подключён к p-области)?',
        'What happens when the diode is forward-biased (the source’s “+” connected to the p-region)?',
      ), [
        L('Tok yaxshi o‘tadi', 'Ток хорошо проходит', 'The current flows easily'),
        L('Tok deyarli o‘tmaydi', 'Ток почти не проходит', 'Almost no current flows'),
        L('Tok kuchlanishga bog‘liq emas', 'Ток не зависит от напряжения', 'The current does not depend on the voltage'),
        L('Diod Om qonuniga bo‘ysunadi', 'Диод подчиняется закону Ома', 'The diode obeys Ohm’s law'),
      ], 0, L(
        'To‘g‘ri ulanishda p–n o‘tishning to‘siq qatlami torayadi, shuning uchun tok yaxshi o‘tadi va kuchlanish ortishi bilan keskin ortadi.',
        'При прямом включении запирающий слой p–n-перехода сужается, поэтому ток хорошо проходит и резко растёт с напряжением.',
        'In forward bias the barrier layer of the p–n junction narrows, so the current flows easily and rises steeply with the voltage.',
      )),
      hwNum('hw2', L(
        'Diodga 0,7 V kuchlanish berilganda undan 7 mA tok o‘tdi. Shu holatda diodning qarshiligi necha Om?',
        'При напряжении 0,7 В через диод идёт ток 7 мА. Каково сопротивление диода (Ом) в этом состоянии?',
        'At 0.7 V a current of 7 mA flows through the diode. What is its resistance (Ω) in this state?',
      ), 100, 'Ω', 0.5, L(
        'R = U / I = 0,7 / 0,007 = 100 Om.',
        'R = U / I = 0,7 / 0,007 = 100 Ом.',
        'R = U / I = 0.7 / 0.007 = 100 Ω.',
      )),
      hwNum('hw3', L(
        'Teskari ulangan diodga 5 V kuchlanish berilganda tok 2 µA bo‘ldi. Diodning teskari qarshiligi necha kOm?',
        'При обратном напряжении 5 В ток через диод 2 мкА. Каково обратное сопротивление диода (кОм)?',
        'With a reverse voltage of 5 V the current is 2 µA. What is the reverse resistance of the diode (kΩ)?',
      ), 2500, 'kΩ', 5, L(
        'R = U / I = 5 / 0,000002 = 2 500 000 Om = 2500 kOm — to‘g‘ri yo‘nalishdagidan minglab marta katta.',
        'R = U / I = 5 / 0,000002 = 2 500 000 Ом = 2500 кОм — в тысячи раз больше, чем в прямом направлении.',
        'R = U / I = 5 / 0.000002 = 2,500,000 Ω = 2500 kΩ — thousands of times more than in the forward direction.',
      )),
      hwNum('hw4', L(
        'To‘g‘ri ulangan diodda 0,6 V kuchlanishda tok 1 mA. Kuchlanish har 0,12 V ga ortganda tok 10 marta ortsa, 0,72 V da tok necha mA bo‘ladi?',
        'У диода в прямом включении при 0,6 В ток 1 мА. Если при увеличении напряжения на каждые 0,12 В ток растёт в 10 раз, каким будет ток (мА) при 0,72 В?',
        'A forward-biased diode carries 1 mA at 0.6 V. If every 0.12 V more makes the current 10 times larger, what is the current (mA) at 0.72 V?',
      ), 10, 'mA', 0.1, L(
        '0,72 − 0,6 = 0,12 V, demak tok 10 marta ortadi: 1 · 10 = 10 mA. Oddiy rezistorda esa tok bor-yo‘g‘i 1,2 marta ortardi.',
        '0,72 − 0,6 = 0,12 В, значит ток растёт в 10 раз: 1 · 10 = 10 мА. В обычном резисторе ток вырос бы всего в 1,2 раза.',
        '0.72 − 0.6 = 0.12 V, so the current grows 10 times: 1 · 10 = 10 mA. In an ordinary resistor it would grow only 1.2 times.',
      )),
      hwOpen('hw5', L(
        'Nega diod o‘zgaruvchan tokni to‘g‘rilash (o‘zgarmas tokka aylantirish) uchun ishlatiladi?',
        'Почему диод используют для выпрямления переменного тока?',
        'Why is a diode used to rectify alternating current?',
      ), L(
        'Diod tokni faqat bir yo‘nalishda yaxshi o‘tkazadi. O‘zgaruvchan tokning bir yarim davrida (to‘g‘ri ulanishda) tok o‘tadi, ikkinchisida (teskari ulanishda) deyarli o‘tmaydi — natijada zanjirda faqat bir yo‘nalishdagi tok qoladi.',
        'Диод хорошо проводит ток только в одном направлении. В один полупериод переменного тока (прямое включение) ток идёт, в другой (обратное включение) почти не идёт — в итоге в цепи остаётся ток одного направления.',
        'A diode conducts well in one direction only. During one half-period of the alternating current (forward bias) the current flows, during the other (reverse bias) almost none does — so only a one-way current remains in the circuit.',
      )),
    ],
    durationMin: 20,
    level: 'advanced',
    param: { label: L('Diodga berilgan kuchlanish', 'Напряжение на диоде', 'Voltage across the diode'), symbol: 'U', unit: U.V, min: -1, max: 0.8, step: 0.1, initial: 0.5, digits: 1 },
    columns: [
      { key: 'U', symbol: 'U', unit: U.V, digits: 1 },
      { key: 'I', symbol: 'I', unit: MA, digits: 3 },
    ],
    measure: u => ({ U: u, I: diodeCurrent(u) }),
    conclusion: L(
      'To‘g‘ri ulanishda tok kuchlanish 0,5 V dan oshgach keskin ortadi (0,8 V da ≈ 50 mA), teskari ulanishda esa juda kichik — bir necha mikroamper. Diod tokni faqat bir yo‘nalishda yaxshi o‘tkazadi; uning VAXi chiziqli emas, ya’ni diod Om qonuniga bo‘ysunmaydi.',
      'При прямом включении ток резко растёт после 0,5 В (при 0,8 В ≈ 50 мА), а при обратном очень мал — несколько микроампер. Диод хорошо проводит ток только в одном направлении; его ВАХ нелинейна, то есть диод не подчиняется закону Ома.',
      'In forward bias the current rises steeply above 0.5 V (≈ 50 mA at 0.8 V), while in reverse bias it is tiny — a few microamperes. The diode conducts well in one direction only; its characteristic is not a straight line, so the diode does not obey Ohm’s law.',
    ),
    minRows: 5,
  },
  // ───────────── extra labs ─────────────
  {
    id: 'boyle',
    sim: 'gas',
    group: 'extra',
    grade: 10,
    order: 1,
    title: L('Boyl–Mariott qonuni: gazning izotermik siqilishi', 'Закон Бойля–Мариотта: изотермическое сжатие газа', 'Boyle–Mariotte law: isothermal compression of a gas'),
    summary: L(
      'Silindrdagi gazni porshen bilan turli hajmgacha siqing va manometr bo‘yicha bosimni o‘lchang. Bosim bilan hajm orasidagi bog‘lanishni toping.',
      'Сожмите газ в цилиндре поршнем до разных объёмов и измерьте давление по манометру. Найдите связь между давлением и объёмом.',
      'Compress the gas in the cylinder with the piston to different volumes and read the pressure on the gauge. Find the relation between pressure and volume.',
    ),
    task: L(
      'Gazning kamida 3 xil hajmida bosimni o‘lchang va pV ko‘paytmasini hisoblang.',
      'Измерьте давление газа хотя бы при 3 объёмах и вычислите произведение pV.',
      'Measure the gas pressure at at least 3 volumes and calculate the product pV.',
    ),
    goals: [
      L('Izotermik jarayonda bosim va hajm orasidagi bog‘lanishni tajribada ko‘rish', 'Увидеть на опыте связь давления и объёма при изотермическом процессе', 'See the link between pressure and volume in an isothermal process'),
      L('Boyl–Mariott qonunini tekshirish: pV = const', 'Проверить закон Бойля–Мариотта: pV = const', 'Check the Boyle–Mariotte law: pV = const'),
    ],
    theory: [
      L(
        '**Izotermik jarayon** — gazning massasi va harorati o‘zgarmas holda bo‘ladigan jarayon. Harorat o‘zgarmasa, molekulalarning o‘rtacha kinetik energiyasi ham o‘zgarmaydi.',
        '**Изотермический процесс** — процесс, при котором масса и температура газа не меняются. Если температура постоянна, средняя кинетическая энергия молекул тоже не меняется.',
        '**Isothermal process** is one in which the mass and the temperature of the gas stay constant. If the temperature is constant, the average kinetic energy of the molecules does not change either.',
      ),
      L(
        '**Boyl–Mariott qonuni**: o‘zgarmas haroratda gazning berilgan massasi uchun bosim hajmga teskari proporsional: p·V = const. Hajm kamaysa, molekulalar devorga tez-tez uradi va bosim ortadi.',
        '**Закон Бойля–Мариотта**: при постоянной температуре для данной массы газа давление обратно пропорционально объёму: p·V = const. При уменьшении объёма молекулы чаще ударяются о стенки, и давление растёт.',
        '**Boyle–Mariotte law**: at constant temperature, for a given mass of gas the pressure is inversely proportional to the volume: p·V = const. When the volume decreases, the molecules hit the wall more often and the pressure rises.',
      ),
    ],
    formula: 'p₁V₁ = p₂V₂',
    formulas: [
      fx('p₁V₁ = p₂V₂', L(
        'p — bosim (kPa), V — hajm (ml). Masalan, 60 ml da bosim 100 kPa bo‘lsa, 30 ml da p = 100 · 60 / 30 = 200 kPa.',
        'p — давление (кПа), V — объём (мл). Например, при 60 мл давление 100 кПа, при 30 мл p = 100 · 60 / 30 = 200 кПа.',
        'p — pressure (kPa), V — volume (mL). For example, if the pressure is 100 kPa at 60 mL, at 30 mL p = 100 · 60 / 30 = 200 kPa.',
      )),
      fx('p·V = const', L(
        'Izotermik jarayonda p·V ko‘paytma o‘zgarmaydi. Bu tajribada: 60 · 100 = 6000 kPa·ml.',
        'В изотермическом процессе произведение p·V не меняется. В этом опыте: 60 · 100 = 6000 кПа·мл.',
        'In an isothermal process the product p·V does not change. In this experiment: 60 · 100 = 6000 kPa·mL.',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'Izotermik jarayonda gaz bosimi hajmga qanday bog‘liq?',
        'Как давление газа зависит от объёма при изотермическом процессе?',
        'How does the gas pressure depend on the volume in an isothermal process?',
      ), [
        L('To‘g‘ri proporsional', 'Прямо пропорционально', 'Directly proportional'),
        L('Teskari proporsional', 'Обратно пропорционально', 'Inversely proportional'),
        L('Bog‘liq emas', 'Не зависит', 'Does not depend'),
        L('Kvadratga proporsional', 'Пропорционально квадрату', 'Proportional to the square'),
      ], 1, L(
        'p·V = const, shuning uchun bosim hajmga teskari proporsional.',
        'p·V = const, поэтому давление обратно пропорционально объёму.',
        'p·V = const, so the pressure is inversely proportional to the volume.',
      )),
      hwNum('hw2', L(
        'Gaz 60 ml hajmda 100 kPa bosimda. Hajmi 30 ml gacha siqilsa, bosim necha kPa bo‘ladi?',
        'Газ при объёме 60 мл имеет давление 100 кПа. Если объём сжали до 30 мл, каким станет давление (кПа)?',
        'A gas has a pressure of 100 kPa at 60 mL. If its volume is compressed to 30 mL, what is the pressure (kPa)?',
      ), 200, 'kPa', 0.5, L(
        'p₂ = p₁V₁ / V₂ = 100 · 60 / 30 = 200 kPa.',
        'p₂ = p₁V₁ / V₂ = 100 · 60 / 30 = 200 кПа.',
        'p₂ = p₁V₁ / V₂ = 100 · 60 / 30 = 200 kPa.',
      )),
      hwNum('hw3', L(
        'Bosim 150 kPa, hajm 40 ml. Izotermik kengayganda bosim 100 kPa gacha kamaydi. Hajm necha ml bo‘ldi?',
        'Давление 150 кПа, объём 40 мл. При изотермическом расширении давление упало до 100 кПа. Каким стал объём (мл)?',
        'The pressure is 150 kPa and the volume 40 mL. During isothermal expansion the pressure falls to 100 kPa. What is the new volume (mL)?',
      ), 60, 'ml', 0.5, L(
        'V₂ = p₁V₁ / p₂ = 150 · 40 / 100 = 60 ml.',
        'V₂ = p₁V₁ / p₂ = 150 · 40 / 100 = 60 мл.',
        'V₂ = p₁V₁ / p₂ = 150 · 40 / 100 = 60 mL.',
      )),
      hwNum('hw4', L(
        'Gaz 20 ml dan 50 ml gacha izotermik kengaydi. Bosimi necha marta kamaydi?',
        'Газ изотермически расширился с 20 мл до 50 мл. Во сколько раз уменьшилось его давление?',
        'A gas expands isothermally from 20 mL to 50 mL. How many times does its pressure fall?',
      ), 2.5, '', 0.05, L(
        'p₁/p₂ = V₂/V₁ = 50 / 20 = 2,5 marta.',
        'p₁/p₂ = V₂/V₁ = 50 / 20 = 2,5 раза.',
        'p₁/p₂ = V₂/V₁ = 50 / 20 = 2.5 times.',
      )),
      hwOpen('hw5', L(
        'Nega izotermik siqishda gaz bosimi ortadi? Molekulyar nuqtayi nazardan tushuntiring.',
        'Почему при изотермическом сжатии давление газа растёт? Объясните с точки зрения молекул.',
        'Why does the gas pressure rise during isothermal compression? Explain from the molecular point of view.',
      ), L(
        'Hajm kamayganda molekulalar devorga vaqt birligida ko‘proq uradi, shuning uchun zarbalar yig‘indisi (bosim) ortadi. Harorat o‘zgarmaydi, ya’ni molekulalarning o‘rtacha tezligi bir xil qoladi.',
        'При уменьшении объёма молекулы за единицу времени чаще ударяются о стенку, поэтому суммарный удар (давление) растёт. Температура не меняется, то есть средняя скорость молекул остаётся прежней.',
        'When the volume decreases, the molecules hit the wall more often per unit time, so the total impact (the pressure) rises. The temperature does not change, so the average speed of the molecules stays the same.',
      )),
    ],
    durationMin: 15,
    level: 'intermediate',
    param: { label: L('Gaz hajmi V', 'Объём газа V', 'Gas volume V'), symbol: 'V', unit: L('ml', 'мл', 'mL'), min: 20, max: 100, step: 20, initial: 60, digits: 0 },
    columns: [
      { key: 'V', symbol: 'V', unit: L('ml', 'мл', 'mL'), digits: 0 },
      { key: 'p', symbol: 'p', unit: L('kPa', 'кПа', 'kPa'), digits: 0 },
      { key: 'pV', symbol: 'pV', unit: L('kPa·ml', 'кПа·мл', 'kPa·mL'), digits: 0 },
    ],
    measure: V => {
      const p = (GAS_P0 * GAS_V0) / V // kPa
      return { V, p, pV: p * V }
    },
    conclusion: L(
      'Gaz hajmi qanday bo‘lmasin, pV ≈ 6000 kPa·ml: izotermik jarayonda bosim hajmga teskari proporsional (Boyl–Mariott qonuni).',
      'При любом объёме pV ≈ 6000 кПа·мл: в изотермическом процессе давление обратно пропорционально объёму (закон Бойля–Мариотта).',
      'For any volume pV ≈ 6000 kPa·mL: in an isothermal process the pressure is inversely proportional to the volume (the Boyle–Mariotte law).',
    ),
    minRows: 3,
  },
  {
    id: 'gay-lussac',
    sim: 'isobar',
    group: 'extra',
    grade: 10,
    order: 2,
    title: L('Gey-Lyussak qonuni: gazning izobarik qizishi', 'Закон Гей-Люссака: изобарное нагревание газа', 'Gay-Lussac law: isobaric heating of a gas'),
    summary: L(
      'Porshen erkin harakatlanadigan silindrda bosim o‘zgarmaydi. Gazni qizdirib, haroratga qarab hajm qanday o‘zgarishini kuzating.',
      'В цилиндре с подвижным поршнем давление не меняется. Нагревая газ, наблюдайте, как меняется объём в зависимости от температуры.',
      'In a cylinder with a free piston the pressure does not change. Heat the gas and watch how the volume changes with the temperature.',
    ),
    task: L(
      'Haroratning kamida 3 qiymatida hajmni o‘lchang va V/T nisbatini hisoblang.',
      'Измерьте объём при трёх и более температурах и вычислите отношение V/T.',
      'Measure the volume at three or more temperatures and calculate the ratio V/T.',
    ),
    goals: [
      L('Izobarik jarayonda hajm va harorat orasidagi bog‘liqlikni tajribada ko‘rish', 'Увидеть на опыте связь объёма и температуры при изобарном процессе', 'See on the experiment how volume depends on temperature in an isobaric process'),
      L('Gey-Lyussak qonunini tekshirish: V/T = const', 'Проверить закон Гей-Люссака: V/T = const', 'Check the Gay-Lussac law: V/T = const'),
    ],
    theory: [
      L(
        '**Izobarik jarayon** — gazning bosimi o‘zgarmas holda bo‘ladigan jarayon. Harorat ortganda molekulalarning tezligi ortadi va ular devorga kuchliroq uradi. Bosim saqlanishi uchun porshen ko‘tarilib, gaz kengayadi.',
        '**Изобарный процесс** — процесс, при котором давление газа не меняется. При росте температуры скорость молекул увеличивается, и они сильнее бьют о стенки. Чтобы давление сохранялось, поршень поднимается и газ расширяется.',
        '**Isobaric process** is one in which the pressure of the gas stays constant. When the temperature rises, the molecules move faster and hit the walls harder. To keep the pressure constant, the piston rises and the gas expands.',
      ),
      L(
        '**Gey-Lyussak qonuni**: o‘zgarmas bosimda gazning berilgan massasi uchun hajm absolyut haroratga to‘g‘ri proporsional: V/T = const. Harorat kelvinda olinadi: T = t + 273.',
        '**Закон Гей-Люссака**: при постоянном давлении для данной массы газа объём прямо пропорционален абсолютной температуре: V/T = const. Температура берётся в кельвинах: T = t + 273.',
        '**Gay-Lussac law**: at constant pressure, for a given mass of gas the volume is directly proportional to the absolute temperature: V/T = const. The temperature is taken in kelvin: T = t + 273.',
      ),
    ],
    formula: 'V₁/T₁ = V₂/T₂',
    formulas: [
      fx('V₁/T₁ = V₂/T₂', L(
        'T — absolyut harorat (K). Masalan, 20 °C (293 K) da 60 ml bo‘lsa, 80 °C (353 K) da V = 60 · 353 / 293 ≈ 72,3 ml.',
        'T — абсолютная температура (К). Например, при 20 °C (293 K) объём 60 мл, при 80 °C (353 K) V = 60 · 353 / 293 ≈ 72,3 мл.',
        'T is the absolute temperature (K). For example, if the volume is 60 mL at 20 °C (293 K), at 80 °C (353 K) V = 60 · 353 / 293 ≈ 72.3 mL.',
      )),
      fx('V/T = const', L(
        'Bu tajribada: 60 / 293 ≈ 0,205 ml/K.',
        'В этом опыте: 60 / 293 ≈ 0,205 мл/К.',
        'In this experiment: 60 / 293 ≈ 0.205 mL/K.',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'Izobarik jarayonda gaz hajmi haroratga qanday bog‘liq?',
        'Как объём газа зависит от температуры при изобарном процессе?',
        'How does the gas volume depend on the temperature in an isobaric process?',
      ), [
        L('To‘g‘ri proporsional', 'Прямо пропорционально', 'Directly proportional'),
        L('Teskari proporsional', 'Обратно пропорционально', 'Inversely proportional'),
        L('Bog‘liq emas', 'Не зависит', 'Does not depend'),
        L('Kvadratga proporsional', 'Пропорционально квадрату', 'Proportional to the square'),
      ], 0, L(
        'V/T = const, shuning uchun hajm absolyut haroratga to‘g‘ri proporsional.',
        'V/T = const, поэтому объём прямо пропорционален абсолютной температуре.',
        'V/T = const, so the volume is directly proportional to the absolute temperature.',
      )),
      hwNum('hw2', L(
        'Gaz 20 °C da 60 ml hajmni egallaydi. Bosim o‘zgarmas bo‘lsa, 80 °C da hajmi necha ml bo‘ladi?',
        'Газ при 20 °C занимает объём 60 мл. Если давление постоянно, каким будет объём (мл) при 80 °C?',
        'A gas occupies 60 mL at 20 °C. If the pressure is constant, what is its volume (mL) at 80 °C?',
      ), 72.3, 'ml', 0.5, L(
        'V₂ = V₁·T₂/T₁ = 60 · 353 / 293 ≈ 72,3 ml.',
        'V₂ = V₁·T₂/T₁ = 60 · 353 / 293 ≈ 72,3 мл.',
        'V₂ = V₁·T₂/T₁ = 60 · 353 / 293 ≈ 72.3 mL.',
      )),
      hwNum('hw3', L(
        'Gaz 300 K da 30 l hajmni egallaydi. Bosim o‘zgarmas, harorat 400 K gacha ko‘tarildi. Hajm necha litr bo‘ladi?',
        'Газ при 300 K занимает 30 л. Давление постоянно, температура поднялась до 400 K. Каким станет объём (л)?',
        'A gas occupies 30 L at 300 K. The pressure is constant and the temperature rises to 400 K. What is the new volume (L)?',
      ), 40, 'l', 0.5, L(
        'V₂ = V₁·T₂/T₁ = 30 · 400 / 300 = 40 l.',
        'V₂ = V₁·T₂/T₁ = 30 · 400 / 300 = 40 л.',
        'V₂ = V₁·T₂/T₁ = 30 · 400 / 300 = 40 L.',
      )),
      hwNum('hw4', L(
        'Gazni 27 °C dan 127 °C gacha qizdirdik (bosim o‘zgarmas). Hajmi necha marta ortdi?',
        'Газ нагрели с 27 °C до 127 °C (давление постоянно). Во сколько раз увеличился объём?',
        'The gas was heated from 27 °C to 127 °C (constant pressure). How many times did its volume increase?',
      ), 1.33, '', 0.02, L(
        'V₂/V₁ = T₂/T₁ = 400 / 300 ≈ 1,33 marta.',
        'V₂/V₁ = T₂/T₁ = 400 / 300 ≈ 1,33 раза.',
        'V₂/V₁ = T₂/T₁ = 400 / 300 ≈ 1.33 times.',
      )),
      hwOpen('hw5', L(
        'Nega izobarik qizdirilganda gaz kengayadi? Molekulyar nuqtayi nazardan tushuntiring.',
        'Почему при изобарном нагревании газ расширяется? Объясните с точки зрения молекул.',
        'Why does the gas expand during isobaric heating? Explain from the molecular point of view.',
      ), L(
        'Harorat ortganda molekulalar tezroq harakatlanadi va devorga kuchliroq uradi. Bosim o‘zgarmasligi uchun porshen ko‘tarilib, hajm ortadi.',
        'При росте температуры молекулы движутся быстрее и сильнее бьют о стенки. Чтобы давление не менялось, поршень поднимается и объём увеличивается.',
        'When the temperature rises, the molecules move faster and hit the walls harder. To keep the pressure the same, the piston rises and the volume increases.',
      )),
    ],
    durationMin: 15,
    level: 'intermediate',
    param: { label: L('Harorat t', 'Температура t', 'Temperature t'), symbol: 't', unit: L('°C', '°C', '°C'), min: 20, max: 100, step: 20, initial: 20, digits: 0 },
    columns: [
      { key: 't', symbol: 't', unit: L('°C', '°C', '°C'), digits: 0 },
      { key: 'V', symbol: 'V', unit: L('ml', 'мл', 'mL'), digits: 1 },
      { key: 'ratio', symbol: 'V/T', unit: L('ml/K', 'мл/К', 'mL/K'), digits: 3 },
    ],
    measure: t => {
      const V = (GAS_V0 * (t + 273)) / (GAS_T0 + 273) // ml, isobaric: V ∝ T
      return { t, V, ratio: V / (t + 273) }
    },
    conclusion: L(
      'Harorat qanday bo‘lmasin, V/T ≈ 0,205 ml/K: izobarik jarayonda hajm absolyut haroratga to‘g‘ri proporsional (Gey-Lyussak qonuni).',
      'При любой температуре V/T ≈ 0,205 мл/К: в изобарном процессе объём прямо пропорционален абсолютной температуре (закон Гей-Люссака).',
      'At any temperature V/T ≈ 0.205 mL/K: in an isobaric process the volume is directly proportional to the absolute temperature (the Gay-Lussac law).',
    ),
    minRows: 3,
  },
]
