/**
 * Grade 9 physics labs: mechanics (friction on an incline, Newton's second law, momentum, spring pendulum).
 * Stage art for these sims lives in physics/sims.tsx; apparatus lists in index.ts (LAB_PARTS).
 */
import type { PhysicsLab } from './index'
import { F as fx, L, U, g, hwChoice, hwNum, hwOpen } from './shared'

/** Friction coefficient of the block on the incline (lab "incline-friction"). */
export const INCLINE_MU = 0.3
/** Length of the incline the block slides along, m. */
export const INCLINE_L = 1
/** Constant pulling force of the cart (lab "newton-second"), N; the cart runs CART_S = 1 m. */
export const CART_F = 1
export const CART_S = 1
/** Acceleration of the ball on the ramp (lab "uniform-acceleration"); the same as BALL_ACCEL of the chute sim, m/s². */
const RAMP_A = 0.6
/** Collision lab: the moving cart (mass m₁, speed v₁) hits the cart at rest. */
export const COLLISION_M1 = 0.4
export const COLLISION_V1 = 1
/** Spring stiffness of the spring pendulum (N/m): the same spring as the Hooke lab. */
export const OSC_K = 25

const DEG = Math.PI / 180

export const grade9Labs: PhysicsLab[] = [
  {
    id: 'incline-friction',
    sim: 'incline',
    group: 'extra',
    grade: 9,
    order: 5,
    title: L('Qiya tekislikda ishqalanish koeffitsientini aniqlash', 'Определение коэффициента трения на наклонной плоскости', 'Finding the friction coefficient on an inclined plane'),
    summary: L(
      'Brusokni qiya tekislikning tepasiga qo‘ying va turli burchaklarda sirpanish vaqtini o‘lchang. Vaqtdan tezlanish, undan ishqalanish koeffitsientini toping.',
      'Поставьте брусок на вершину наклонной плоскости и измерьте время скольжения при разных углах. По времени найдите ускорение, а затем коэффициент трения.',
      'Place a block at the top of an inclined plane and time its slide at different angles. Use the time to find the acceleration, then the friction coefficient.',
    ),
    task: L(
      'Kamida 3 xil burchakda brusokning 1 m sirpanish vaqtini o‘lchang va μ = (g·sin α − a) / (g·cos α) ni hisoblang.',
      'Измерьте время скольжения бруска на 1 м хотя бы при 3 углах и вычислите μ = (g·sin α − a) / (g·cos α).',
      'Time the block’s slide over 1 m at 3 or more angles and work out μ = (g·sin α − a) / (g·cos α).',
    ),
    goals: [
      L('Qiya tekislikda sirpanish harakatini o‘rganish', 'Изучить движение при скольжении по наклонной плоскости', 'Study sliding motion on an inclined plane'),
      L('Ishqalanish koeffitsientini tajribada aniqlash', 'Определить коэффициент трения на опыте', 'Find the friction coefficient by experiment'),
    ],
    theory: [
      L(
        'Qiyalikda brusokka og‘irlik kuchining qiyalik bo‘ylab tashkil etuvchisi **mg·sin α** ta’sir qiladi — u brusokni pastga tortadi. **Ishqalanish kuchi** esa harakatga qarshi yo‘naladi: F = μ·N = μ·mg·cos α.',
        'На брусок на наклонной плоскости действует составляющая силы тяжести **mg·sin α**, которая тянет его вниз. **Сила трения** направлена против движения: F = μ·N = μ·mg·cos α.',
        'On a slope the block feels the component of gravity **mg·sin α** along the plane, pulling it down. The **friction force** opposes the motion: F = μ·N = μ·mg·cos α.',
      ),
      L(
        'Ikkinchi qonunga ko‘ra **a = g·(sin α − μ·cos α)**. Brusok sirpanadi, agar tg α > μ. Ishqalanish koeffitsienti **μ** — o‘lchamsiz kattalik, sirt materialiga bog‘liq; bu tajribada μ = 0,30.',
        'По второму закону Ньютона **a = g·(sin α − μ·cos α)**. Брусок скользит, если tg α > μ. Коэффициент трения **μ** — безразмерная величина, зависящая от материала поверхностей; в этом опыте μ = 0,30.',
        'By Newton’s second law **a = g·(sin α − μ·cos α)**. The block slides if tan α > μ. The friction coefficient **μ** is dimensionless and depends on the surfaces; in this lab μ = 0.30.',
      ),
    ],
    formula: 'a = g · (sin α − μ · cos α)',
    durationMin: 20,
    level: 'advanced',
    param: { label: L('Qiyalik burchagi', 'Угол наклона', 'Incline angle'), symbol: 'α', unit: U.deg, min: 20, max: 40, step: 5, initial: 30, digits: 0 },
    columns: [
      { key: 'al', symbol: 'α', unit: U.deg, digits: 0 },
      { key: 't', symbol: 't', unit: U.s, digits: 2 },
      { key: 'a', symbol: 'a', unit: U.ms2, digits: 2 },
      { key: 'mu', symbol: 'μ', unit: U.none, digits: 2 },
    ],
    measure: al => {
      const th = al * DEG
      const a = g * (Math.sin(th) - INCLINE_MU * Math.cos(th))
      const t = Math.sqrt((2 * INCLINE_L) / a)
      const mu = (g * Math.sin(th) - a) / (g * Math.cos(th))
      return { al, t, a, mu }
    },
    conclusion: L(
      'Qiyalik burchagi ortgan sari sirpanish tezlanishi ortadi. Har bir tajribada hisoblangan μ ≈ 0,30 chiqdi — bu sirtlar juftining ishqalanish koeffitsienti. Ishqalanish kuchi F = μ·m·g·cos α.',
      'С ростом угла наклона ускорение скольжения растёт. Во всех опытах μ ≈ 0,30 — это коэффициент трения для данной пары поверхностей. Сила трения F = μ·m·g·cos α.',
      'As the incline angle grows, the sliding acceleration grows. In every trial μ ≈ 0.30 — the friction coefficient of this pair of surfaces. The friction force is F = μ·m·g·cos α.',
    ),
    minRows: 3,
    formulas: [
      fx('a = g · (sin α − μ · cos α)', L(
        'a — tezlanish (m/s²), g ≈ 9,8 m/s², α — qiyalik burchagi, μ — ishqalanish koeffitsienti. α = 30° va μ = 0,3 bo‘lsa, a ≈ 2,35 m/s².',
        'a — ускорение (м/с²), g ≈ 9,8 м/с², α — угол наклона, μ — коэффициент трения. При α = 30° и μ = 0,3 a ≈ 2,35 м/с².',
        'a — acceleration (m/s²), g ≈ 9.8 m/s², α — incline angle, μ — friction coefficient. For α = 30° and μ = 0.3, a ≈ 2.35 m/s².',
      )),
      fx('F = μ · m · g · cos α', L(
        'F — ishqalanish kuchi (N), m — brusok massasi (kg), m·g·cos α — normal bosim kuchi. m = 2 kg, α = 30°, μ = 0,3 bo‘lsa, F ≈ 5,09 N.',
        'F — сила трения (Н), m — масса бруска (кг), m·g·cos α — сила нормального давления. При m = 2 кг, α = 30°, μ = 0,3 F ≈ 5,09 Н.',
        'F — friction force (N), m — mass of the block (kg), m·g·cos α — normal force. For m = 2 kg, α = 30°, μ = 0.3, F ≈ 5.09 N.',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'Qiya tekislikda pastga sirpanayotgan brusokka ishqalanish kuchi qayerga yo‘naladi?',
        'Куда направлена сила трения для бруска, скользящего вниз по наклонной плоскости?',
        'Which way does the friction force act on a block sliding down an inclined plane?',
      ), [
        L('Harakat yo‘nalishi bo‘yicha, pastga', 'По направлению движения, вниз', 'In the direction of motion, down the slope'),
        L('Harakatga qarshi, qiyalik bo‘ylab yuqoriga', 'Против движения, вверх вдоль наклонной плоскости', 'Against the motion, up along the slope'),
        L('Tekislikka perpendikulyar, uni bosadi', 'Перпендикулярно плоскости, прижимая её', 'Perpendicular to the plane, pressing into it'),
        L('Har doim og‘irlik kuchi bo‘yicha, pastga', 'Всегда по силе тяжести, вниз', 'Always in the direction of gravity, down'),
      ], 1,
        L(
          'Ishqalanish kuchi jismning harakatiga qarshi yo‘naladi: pastga sirpanayotgan brusok uchun u qiyalik bo‘ylab yuqoriga.',
          'Сила трения направлена против движения: для бруска, скользящего вниз, — вверх вдоль наклонной плоскости.',
          'Friction opposes the motion: for a block sliding down, it points up along the slope.',
        )),
      hwNum('hw2', L(
        'α = 30°, μ = 0,3. Brusokning sirpanish tezlanishi necha m/s²? (g = 9,8 m/s²)',
        'α = 30°, μ = 0,3. Чему равно ускорение бруска при скольжении (м/с²)? (g = 9,8 м/с²)',
        'α = 30°, μ = 0.3. What is the block’s sliding acceleration (m/s²)? (g = 9.8 m/s²)',
      ), 2.35, 'm/s²', 0.01, L(
        'a = g·(sin 30° − μ·cos 30°) = 9,8 · (0,5 − 0,3 · 0,866) = 9,8 · 0,2402 ≈ 2,35 m/s².',
        'a = g·(sin 30° − μ·cos 30°) = 9,8 · (0,5 − 0,3 · 0,866) = 9,8 · 0,2402 ≈ 2,35 м/с².',
        'a = g·(sin 30° − μ·cos 30°) = 9.8 · (0.5 − 0.3 · 0.866) = 9.8 · 0.2402 ≈ 2.35 m/s².',
      )),
      hwNum('hw3', L(
        'Brusok 1 m masofani 2 s da sirpanib o‘tdi, α = 30°. Ishqalanish koeffitsienti μ ni toping. (g = 9,8 m/s²)',
        'Брусок прошёл 1 м за 2 с при α = 30°. Найдите коэффициент трения μ. (g = 9,8 м/с²)',
        'The block slid 1 m in 2 s at α = 30°. Find the friction coefficient μ. (g = 9.8 m/s²)',
      ), 0.52, '', 0.01, L(
        'a = 2s / t² = 2 · 1 / 4 = 0,5 m/s²; μ = (g·sin α − a) / (g·cos α) = (4,9 − 0,5) / 8,487 ≈ 0,52.',
        'a = 2s / t² = 2 · 1 / 4 = 0,5 м/с²; μ = (g·sin α − a) / (g·cos α) = (4,9 − 0,5) / 8,487 ≈ 0,52.',
        'a = 2s / t² = 2 · 1 / 4 = 0.5 m/s²; μ = (g·sin α − a) / (g·cos α) = (4.9 − 0.5) / 8.487 ≈ 0.52.',
      )),
      hwNum('hw4', L(
        'Massasi 2 kg brusok α = 30° qiyalikda, μ = 0,3. Ishqalanish kuchi necha N? (g = 9,8 m/s²)',
        'Брусок массой 2 кг на склоне 30°, μ = 0,3. Чему равна сила трения (Н)? (g = 9,8 м/с²)',
        'A 2 kg block is on a 30° slope with μ = 0.3. What is the friction force (N)? (g = 9.8 m/s²)',
      ), 5.09, 'N', 0.02, L(
        'F = μ·m·g·cos α = 0,3 · 2 · 9,8 · 0,866 ≈ 5,09 N.',
        'F = μ·m·g·cos α = 0,3 · 2 · 9,8 · 0,866 ≈ 5,09 Н.',
        'F = μ·m·g·cos α = 0.3 · 2 · 9.8 · 0.866 ≈ 5.09 N.',
      )),
      hwOpen('hw5', L(
        'Nega qiyalik burchagi kichik bo‘lganda brusok sirpanmay turadi?',
        'Почему при малом угле наклона брусок не скользит?',
        'Why does the block stay at rest when the incline angle is small?',
      ), L(
        'Og‘irlikning qiyalik bo‘ylab tashkil etuvchisi mg·sin α ishqalanish kuchidan kichik bo‘lsa, ya’ni tg α ≤ μ bo‘lsa, brusok tinch turadi. Burchak ortib, tg α μ dan katta bo‘lgach, sirpanish boshlanadi.',
        'Если составляющая силы тяжести вдоль плоскости mg·sin α не превышает максимальной силы трения (tg α ≤ μ), брусок остаётся в покое. Когда tg α становится больше μ, начинается скольжение.',
        'If the component of gravity along the plane, mg·sin α, does not exceed the maximum friction force (tan α ≤ μ), the block stays at rest. Once tan α exceeds μ, it starts to slide.',
      )),
    ],
  },
  {
    id: 'newton-second',
    sim: 'cart',
    group: 'extra',
    grade: 9,
    order: 6,
    title: L('Nyutonning ikkinchi qonuni: a = F / m', 'Второй закон Ньютона: a = F / m', 'Newton’s second law: a = F / m'),
    summary: L(
      'Aravachani o‘zgarmas F kuch bilan torting va turli massalarda uning tezlanishini o‘lchang. Massa ortganda tezlanish qanday o‘zgarishini kuzating.',
      'Тяните тележку с постоянной силой F и измеряйте её ускорение при разных массах. Смотрите, как меняется ускорение с ростом массы.',
      'Pull the cart with a constant force F and measure its acceleration at different masses. Watch how the acceleration changes as the mass grows.',
    ),
    task: L(
      'Dinamometr ko‘rsatkichini 1,0 N da ushlab turing, kamida 3 xil massada 1 m yo‘lni o‘tish vaqtini o‘lchang va a = F / m ni hisoblang.',
      'Держите показание динамометра 1,0 Н, измерьте время прохождения 1 м хотя бы при 3 массах и вычислите a = F / m.',
      'Hold the spring scale at 1.0 N, time the 1 m run for at least 3 masses and work out a = F / m.',
    ),
    goals: [
      L('Kuch, massa va tezlanish orasidagi bog‘lanishni tajribada ko‘rish', 'Увидеть на опыте связь силы, массы и ускорения', 'See the link between force, mass and acceleration in an experiment'),
      L('Nyutonning ikkinchi qonunini tekshirish', 'Проверить второй закон Ньютона', 'Check Newton’s second law'),
    ],
    theory: [
      L(
        'Jismga kuch ta’sir etsa, u **tezlanish** oladi. Tezlanish kuchga to‘g‘ri proporsional va massaga teskari proporsional: **a = F / m** (Nyutonning ikkinchi qonuni). Bir xil kuchda massa 2 marta ortsa, tezlanish 2 marta kamayadi.',
        'Если на тело действует сила, оно получает **ускорение**. Ускорение прямо пропорционально силе и обратно пропорционально массе: **a = F / m** (второй закон Ньютона). При той же силе вдвое большая масса даёт вдвое меньшее ускорение.',
        'When a force acts on a body it gains an **acceleration**. The acceleration is directly proportional to the force and inversely proportional to the mass: **a = F / m** (Newton’s second law). With the same force, doubling the mass halves the acceleration.',
      ),
      L(
        'Tezlanish bilan bosib o‘tilgan yo‘l **s = a·t² / 2** orqali bog‘liq: tezlanish qancha katta bo‘lsa, aravacha 1 m ni shuncha tez bosib o‘tadi. Ishqalanish kichik deb hisoblanadi.',
        'Пройденный путь связан с ускорением формулой **s = a·t² / 2**: чем больше ускорение, тем быстрее тележка проходит 1 м. Трение считаем малым.',
        'The distance is linked to the acceleration by **s = a·t² / 2**: the larger the acceleration, the faster the cart covers 1 m. Friction is assumed to be small.',
      ),
    ],
    formula: 'a = F / m',
    durationMin: 15,
    level: 'intermediate',
    param: { label: L('Aravacha massasi', 'Масса тележки', 'Cart mass'), symbol: 'm', unit: U.kg, min: 0.2, max: 1, step: 0.2, initial: 0.4, digits: 1 },
    columns: [
      { key: 'm', symbol: 'm', unit: U.kg, digits: 1 },
      { key: 'a', symbol: 'a', unit: U.ms2, digits: 2 },
      { key: 't', symbol: 't', unit: U.s, digits: 2 },
      { key: 'Fa', symbol: 'F = a·m', unit: U.N, digits: 2 },
    ],
    measure: m => {
      const a = CART_F / m
      const t = Math.sqrt((2 * CART_S) / a)
      return { m, a, t, Fa: a * m }
    },
    conclusion: L(
      'Massa ortgani sari tezlanish kamaydi: a ~ 1/m. Har bir tajribada a·m ≈ 1,00 N — bu o‘zgarmas kuch, ya’ni a = F / m.',
      'С ростом массы ускорение уменьшается: a ~ 1/m. Во всех опытах a·m ≈ 1,00 Н — это постоянная сила, то есть a = F / m.',
      'As the mass grows, the acceleration falls: a ~ 1/m. In every trial a·m ≈ 1.00 N — the constant force, so a = F / m.',
    ),
    minRows: 3,
    formulas: [
      fx('a = F / m', L(
        'a — tezlanish (m/s²), F — kuch (N), m — massa (kg). F = 1 N va m = 0,4 kg bo‘lsa, a = 2,5 m/s².',
        'a — ускорение (м/с²), F — сила (Н), m — масса (кг). При F = 1 Н и m = 0,4 кг a = 2,5 м/с².',
        'a — acceleration (m/s²), F — force (N), m — mass (kg). For F = 1 N and m = 0.4 kg, a = 2.5 m/s².',
      )),
      fx('s = a · t² / 2', L(
        's — yo‘l (m), t — vaqt (s). a = 2,5 m/s² bo‘lsa, 1 m ni t = √(2s / a) ≈ 0,89 s da bosib o‘tadi.',
        's — путь (м), t — время (с). При a = 2,5 м/с² путь 1 м проходится за t = √(2s / a) ≈ 0,89 с.',
        's — distance (m), t — time (s). For a = 2.5 m/s² the 1 m takes t = √(2s / a) ≈ 0.89 s.',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'Jismga o‘zgarmas kuch ta’sir etganda, uning tezlanishi massaga qanday bog‘liq?',
        'Как зависит ускорение тела от массы при постоянной силе?',
        'How does a body’s acceleration depend on its mass under a constant force?',
      ), [
        L('To‘g‘ri proporsional', 'Прямо пропорционально', 'Directly proportional'),
        L('Teskari proporsional', 'Обратно пропорционально', 'Inversely proportional'),
        L('Massaga bog‘liq emas', 'Не зависит от массы', 'Does not depend on the mass'),
        L('Massaning kvadratiga proporsional', 'Пропорционально квадрату массы', 'Proportional to the square of the mass'),
      ], 1,
        L(
          'a = F / m: kuch o‘zgarmas bo‘lsa, massa ortgani sari tezlanish kamayadi — teskari proporsional.',
          'a = F / m: при постоянной силе с ростом массы ускорение уменьшается — обратно пропорционально.',
          'a = F / m: with a constant force, the acceleration falls as the mass grows — inversely proportional.',
        )),
      hwNum('hw2', L(
        'F = 2 N kuch ta’sirida m = 0,5 kg aravacha harakatlanmoqda. Tezlanish necha m/s²?',
        'Тележка массой m = 0,5 кг движется под действием силы F = 2 Н. Чему равно ускорение (м/с²)?',
        'A 0.5 kg cart is pulled by a force F = 2 N. What is its acceleration (m/s²)?',
      ), 4, 'm/s²', 0.01, L(
        'a = F / m = 2 / 0,5 = 4 m/s².',
        'a = F / m = 2 / 0,5 = 4 м/с².',
        'a = F / m = 2 / 0.5 = 4 m/s².',
      )),
      hwNum('hw3', L(
        'Jismning tezlanishi 0,25 m/s², unga 1 N kuch ta’sir etadi. Jism massasi necha kg?',
        'Тело получает ускорение 0,25 м/с² под действием силы 1 Н. Какова его масса (кг)?',
        'A body accelerates at 0.25 m/s² under a force of 1 N. What is its mass (kg)?',
      ), 4, 'kg', 0.01, L(
        'm = F / a = 1 / 0,25 = 4 kg.',
        'm = F / a = 1 / 0,25 = 4 кг.',
        'm = F / a = 1 / 0.25 = 4 kg.',
      )),
      hwNum('hw4', L(
        'Massasi 2 kg aravacha tinch turgan holatdan F = 3 N kuch ta’sirida 1,5 s harakatlandi. Uning tezligi necha m/s?',
        'Тележка массой 2 кг начала двигаться из состояния покоя под действием силы 3 Н. Какова её скорость через 1,5 с (м/с)?',
        'A 2 kg cart starts from rest under a 3 N force. What is its speed after 1.5 s (m/s)?',
      ), 2.25, 'm/s', 0.01, L(
        'a = F / m = 3 / 2 = 1,5 m/s²; v = a·t = 1,5 · 1,5 = 2,25 m/s.',
        'a = F / m = 3 / 2 = 1,5 м/с²; v = a·t = 1,5 · 1,5 = 2,25 м/с.',
        'a = F / m = 3 / 2 = 1.5 m/s²; v = a·t = 1.5 · 1.5 = 2.25 m/s.',
      )),
      hwOpen('hw5', L(
        'Ishqalanish hisobga olinsa, a = F / m formula qanday o‘zgaradi? Nega?',
        'Как изменится формула a = F / m, если учесть трение? Почему?',
        'How does a = F / m change if friction is taken into account? Why?',
      ), L(
        'Ishqalanish kuchi F_ish tortish kuchi F dan ayriladi: a = (F − F_ish) / m, chunki tezlanishni jismga ta’sir etuvchi natijaviy kuch belgilaydi.',
        'Сила трения F_тр вычитается из силы тяги: a = (F − F_тр) / m, потому что ускорение определяется равнодействующей силой.',
        'The friction force F_f is subtracted from the pulling force: a = (F − F_f) / m, because acceleration is set by the net force.',
      )),
    ],
  },
  {
    id: 'collision-momentum',
    sim: 'collision',
    group: 'extra',
    grade: 9,
    order: 7,
    title: L('Jismlar to‘qnashuvida impulsning saqlanishi', 'Сохранение импульса при столкновении тел', 'Conservation of momentum in a collision'),
    summary: L(
      'Harakatlanayotgan aravachani tinch turgan aravachaga urdiring. Urilgandan keyin ikkalasi birga harakatlanadi; tezlikni o‘lchab, impulsni hisoblang.',
      'Толкните движущуюся тележку в покоящуюся. После удара они едут вместе; измерьте скорость и вычислите импульс.',
      'Push a moving cart into a cart at rest. After the impact they move together; measure the speed and work out the momentum.',
    ),
    task: L(
      'Tinch aravachaning massasini 3 xil qiymatga o‘zgartirib, zarbadan keyingi tezlikni hisoblang va impulslarni solishtiring.',
      'Меняя массу покоящейся тележки (3 значения), вычислите скорость после удара и сравните импульсы.',
      'Change the mass of the cart at rest (3 or more values), work out the speed after the impact and compare the momenta.',
    ),
    goals: [
      L('Impuls tushunchasini o‘rganish', 'Изучить понятие импульса', 'Learn the concept of momentum'),
      L('To‘qnashuvda impulsning saqlanishini tajribada tekshirish', 'Проверить на опыте сохранение импульса при столкновении', 'Check the conservation of momentum in a collision by experiment'),
    ],
    theory: [
      L(
        '**Impuls** p = m·v — jism massasi bilan tezligi ko‘paytmasi (kg·m/s). Yopiq sistemada jismlar o‘zaro ta’sirlashganda umumiy impuls o‘zgarmaydi: **p₁ + p₂ = const**. Bu impulsning saqlanish qonuni.',
        '**Импульс** p = m·v — произведение массы тела на его скорость (кг·м/с). В замкнутой системе при взаимодействии тел суммарный импульс не меняется: **p₁ + p₂ = const**. Это закон сохранения импульса.',
        '**Momentum** p = m·v is the product of a body’s mass and velocity (kg·m/s). In a closed system the total momentum does not change when the bodies interact: **p₁ + p₂ = const**. This is the law of conservation of momentum.',
      ),
      L(
        'Aravachalar yopishib qolsa (noelastik zarba): **m₁v₁ = (m₁ + m₂)·v**. Tinch turgan aravacha tezligi nolga teng, shuning uchun birgalikdagi tezlik kichikroq bo‘ladi.',
        'Если тележки сцепляются (неупругий удар): **m₁v₁ = (m₁ + m₂)·v**. Покоящаяся тележка имеет нулевую скорость, поэтому общая скорость меньше.',
        'If the carts stick together (a perfectly inelastic impact): **m₁v₁ = (m₁ + m₂)·v**. The resting cart has zero speed, so the joint speed is lower.',
      ),
    ],
    formula: 'm₁v₁ = (m₁ + m₂) · v',
    durationMin: 20,
    level: 'advanced',
    param: { label: L('Tinch aravacha massasi m₂', 'Масса покоящейся тележки m₂', 'Mass of the cart at rest m₂'), symbol: 'm₂', unit: U.kg, min: 0.1, max: 0.6, step: 0.1, initial: 0.2, digits: 1 },
    columns: [
      { key: 'm2', symbol: 'm₂', unit: U.kg, digits: 1 },
      { key: 'v', symbol: 'v', unit: U.ms, digits: 2 },
      { key: 'p0', symbol: 'p₁', unit: U.kgms, digits: 2 },
      { key: 'p', symbol: 'p', unit: U.kgms, digits: 2 },
    ],
    measure: m2 => {
      const v = (COLLISION_M1 * COLLISION_V1) / (COLLISION_M1 + m2)
      return { m2, v, p0: COLLISION_M1 * COLLISION_V1, p: (COLLISION_M1 + m2) * v }
    },
    conclusion: L(
      'Tinch aravacha massasi ortgani sari birgalikdagi tezlik kamaydi, lekin impuls o‘zgarmadi: p₁ = p ≈ 0,40 kg·m/s. Bu impulsning saqlanish qonuni.',
      'С ростом массы покоящейся тележки общая скорость уменьшилась, но импульс не изменился: p₁ = p ≈ 0,40 кг·м/с. Это закон сохранения импульса.',
      'As the mass of the cart at rest grows, the joint speed falls, but the momentum does not change: p₁ = p ≈ 0.40 kg·m/s. This is the law of conservation of momentum.',
    ),
    minRows: 3,
    formulas: [
      fx('p = m · v', L(
        'p — impuls (kg·m/s), m — massa (kg), v — tezlik (m/s). m = 1,5 kg va v = 4 m/s bo‘lsa, p = 6 kg·m/s.',
        'p — импульс (кг·м/с), m — масса (кг), v — скорость (м/с). При m = 1,5 кг и v = 4 м/с p = 6 кг·м/с.',
        'p — momentum (kg·m/s), m — mass (kg), v — velocity (m/s). For m = 1.5 kg and v = 4 m/s, p = 6 kg·m/s.',
      )),
      fx('m₁v₁ = (m₁ + m₂) · v', L(
        'Yopishadigan aravachalar uchun. m₁ = 0,4 kg, v₁ = 1 m/s, m₂ = 0,2 kg bo‘lsa, v = 0,4 / 0,6 ≈ 0,67 m/s.',
        'Для сцепившихся тележек. При m₁ = 0,4 кг, v₁ = 1 м/с, m₂ = 0,2 кг v = 0,4 / 0,6 ≈ 0,67 м/с.',
        'For carts that stick together. For m₁ = 0.4 kg, v₁ = 1 m/s, m₂ = 0.2 kg, v = 0.4 / 0.6 ≈ 0.67 m/s.',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'Yopishadigan (noelastik) zarbadan keyin birgalikdagi tezlik qanday hisoblanadi?',
        'Как вычислить общую скорость после неупругого удара?',
        'How is the joint speed after a perfectly inelastic impact calculated?',
      ), [
        L('v = m₁v₁ · (m₁ + m₂)', 'v = m₁v₁ · (m₁ + m₂)', 'v = m₁v₁ · (m₁ + m₂)'),
        L('v = m₁v₁ / (m₁ + m₂)', 'v = m₁v₁ / (m₁ + m₂)', 'v = m₁v₁ / (m₁ + m₂)'),
        L('v = v₁ + m₂', 'v = v₁ + m₂', 'v = v₁ + m₂'),
        L('v = m₁ / (m₁ + m₂)', 'v = m₁ / (m₁ + m₂)', 'v = m₁ / (m₁ + m₂)'),
      ], 1,
        L(
          'Impuls saqlanadi: m₁v₁ = (m₁ + m₂)·v, bundan v = m₁v₁ / (m₁ + m₂).',
          'Импульс сохраняется: m₁v₁ = (m₁ + m₂)·v, откуда v = m₁v₁ / (m₁ + m₂).',
          'Momentum is conserved: m₁v₁ = (m₁ + m₂)·v, so v = m₁v₁ / (m₁ + m₂).',
        )),
      hwNum('hw2', L(
        'm₁ = 0,4 kg, v₁ = 1 m/s; tinch turgan m₂ = 0,2 kg. Birgalikdagi tezlik necha m/s?',
        'm₁ = 0,4 кг, v₁ = 1 м/с; покоящаяся m₂ = 0,2 кг. Чему равна общая скорость (м/с)?',
        'm₁ = 0.4 kg, v₁ = 1 m/s; the resting m₂ = 0.2 kg. What is the joint speed (m/s)?',
      ), 0.67, 'm/s', 0.01, L(
        'v = m₁v₁ / (m₁ + m₂) = 0,4 / 0,6 ≈ 0,67 m/s.',
        'v = m₁v₁ / (m₁ + m₂) = 0,4 / 0,6 ≈ 0,67 м/с.',
        'v = m₁v₁ / (m₁ + m₂) = 0.4 / 0.6 ≈ 0.67 m/s.',
      )),
      hwNum('hw3', L(
        'Massasi 1,5 kg, tezligi 4 m/s bo‘lgan jismning impulsi necha kg·m/s?',
        'Каков импульс тела массой 1,5 кг, движущегося со скоростью 4 м/с (кг·м/с)?',
        'What is the momentum of a 1.5 kg body moving at 4 m/s (kg·m/s)?',
      ), 6, 'kg·m/s', 0.01, L(
        'p = m·v = 1,5 · 4 = 6 kg·m/s.',
        'p = m·v = 1,5 · 4 = 6 кг·м/с.',
        'p = m·v = 1.5 · 4 = 6 kg·m/s.',
      )),
      hwNum('hw4', L(
        '20 t massali vagon 2 m/s tezlikda yurib, tinch turgan 30 t massali vagonga yopishdi. Birgalikdagi tezlik necha m/s?',
        'Вагон массой 20 т, движущийся со скоростью 2 м/с, сцепился с покоящимся вагоном массой 30 т. Чему равна общая скорость (м/с)?',
        'A 20 t wagon moving at 2 m/s couples with a stationary 30 t wagon. What is the joint speed (m/s)?',
      ), 0.8, 'm/s', 0.01, L(
        'v = m₁v₁ / (m₁ + m₂) = 20 · 2 / 50 = 0,8 m/s.',
        'v = m₁v₁ / (m₁ + m₂) = 20 · 2 / 50 = 0,8 м/с.',
        'v = m₁v₁ / (m₁ + m₂) = 20 · 2 / 50 = 0.8 m/s.',
      )),
      hwOpen('hw5', L(
        'Zarba paytida ichki kuchlar impulsni o‘zgartiradimi? Nega?',
        'Меняют ли внутренние силы суммарный импульс при ударе? Почему?',
        'Do internal forces change the total momentum during an impact? Why?',
      ), L(
        'Yo‘q. Aravachalarning o‘zaro ta’siri ichki kuchlar: ular bir-biriga teng va qarama-qarshi impulslar beradi, shuning uchun sistemaning umumiy impulsi o‘zgarmaydi.',
        'Нет. Взаимодействие тележек — внутренние силы: они равны по модулю и противоположны по направлению, поэтому суммарный импульс системы не меняется.',
        'No. The interaction between the carts consists of internal forces: they are equal and opposite, so the total momentum of the system does not change.',
      )),
    ],
  },
  {
    id: 'spring-pendulum',
    sim: 'springosc',
    group: 'extra',
    grade: 9,
    order: 8,
    title: L('Prujinali mayatnik davri', 'Период пружинного маятника', 'Period of a spring pendulum'),
    summary: L(
      'Prujinaga turli massali yuklar osib, tebranish davrini o‘lchang. Davrning massaga qanday bog‘liqligini toping.',
      'Подвешивайте к пружине грузы разной массы и измеряйте период колебаний. Найдите, как период зависит от массы.',
      'Hang loads of different masses on a spring, measure the swing period and find how it depends on the mass.',
    ),
    task: L(
      'Kamida 3 xil massada davrni o‘lchang (10 ta tebranish vaqtini o‘lchab) va T²/m nisbatini solishtiring.',
      'Измерьте период хотя бы при 3 массах (время 10 колебаний) и сравните отношения T²/m.',
      'Find the period for at least 3 masses (time 10 swings) and compare the ratios T²/m.',
    ),
    goals: [
      L('Prujinali mayatnikning tebranish davrini o‘rganish', 'Изучить период колебаний пружинного маятника', 'Study the swing period of a spring pendulum'),
      L('Davrning massa va bikrlikka bog‘liqligini tekshirish', 'Проверить зависимость периода от массы и жёсткости', 'Check how the period depends on the mass and the stiffness'),
    ],
    theory: [
      L(
        'Prujinaga osilgan yuk tebranganda davr faqat **massa m** va **bikrlik k** ga bog‘liq: **T = 2π√(m / k)**. Kichik tebranishlarda amplituda davrga ta’sir qilmaydi.',
        'Груз на пружине при колебаниях имеет период, который зависит только от **массы m** и **жёсткости k**: **T = 2π√(m / k)**. При малых колебаниях амплитуда на период не влияет.',
        'A load on a spring oscillates with a period that depends only on the **mass m** and the **stiffness k**: **T = 2π√(m / k)**. For small swings the amplitude does not affect the period.',
      ),
      L(
        'Massa 4 marta ortsa, davr 2 marta ortadi. k = 25 N/m bo‘lgan prujina uchun T²/m = 4π²/k ≈ 1,58 s²/kg — bu doimiy nisbat.',
        'Если масса растёт в 4 раза, период растёт в 2 раза. Для пружины с k = 25 Н/м T²/m = 4π²/k ≈ 1,58 с²/кг — постоянное отношение.',
        'If the mass grows 4 times, the period doubles. For a spring with k = 25 N/m, T²/m = 4π²/k ≈ 1.58 s²/kg — a constant ratio.',
      ),
    ],
    formula: 'T = 2π√(m / k)',
    durationMin: 20,
    level: 'advanced',
    param: { label: L('Yuk massasi', 'Масса груза', 'Load mass'), symbol: 'm', unit: U.g, min: 50, max: 300, step: 50, initial: 100, digits: 0 },
    columns: [
      { key: 'm', symbol: 'm', unit: U.g, digits: 0 },
      { key: 'T', symbol: 'T', unit: U.s, digits: 2 },
      { key: 't10', symbol: 't₁₀', unit: U.s, digits: 2 },
      { key: 'K', symbol: 'T²/m', unit: L('s²/kg', 'с²/кг', 's²/kg'), digits: 2 },
    ],
    measure: m => {
      const kg = m / 1000
      const T = 2 * Math.PI * Math.sqrt(kg / OSC_K)
      return { m, T, t10: 10 * T, K: (T * T) / kg }
    },
    conclusion: L(
      'Yuk massasi ortgani sari davr ham ortadi: T ~ √m. T²/m nisbati har bir tajribada ≈ 1,58 s²/kg chiqdi — bu 4π²/k, undan prujina bikrligi k = 25 N/m.',
      'С ростом массы груза период растёт: T ~ √m. Отношение T²/m во всех опытах ≈ 1,58 с²/кг — это 4π²/k, откуда жёсткость пружины k = 25 Н/м.',
      'As the load mass grows, the period grows: T ~ √m. The ratio T²/m came out ≈ 1.58 s²/kg in every trial — that is 4π²/k, giving the spring stiffness k = 25 N/m.',
    ),
    minRows: 3,
    formulas: [
      fx('T = 2π√(m / k)', L(
        'T — davr (s), m — yuk massasi (kg), k — prujina bikrligi (N/m). m = 0,1 kg va k = 25 N/m bo‘lsa, T ≈ 0,40 s.',
        'T — период (с), m — масса груза (кг), k — жёсткость пружины (Н/м). При m = 0,1 кг и k = 25 Н/м T ≈ 0,40 с.',
        'T — period (s), m — load mass (kg), k — spring stiffness (N/m). For m = 0.1 kg and k = 25 N/m, T ≈ 0.40 s.',
      )),
      fx('k = 4π²m / T²', L(
        'Davrni o‘lchab, prujina bikrligini topish mumkin. T = 0,6 s va m = 0,2 kg bo‘lsa, k ≈ 22 N/m.',
        'Измерив период, можно найти жёсткость пружины. При T = 0,6 с и m = 0,2 кг k ≈ 22 Н/м.',
        'By measuring the period one can find the spring stiffness. For T = 0.6 s and m = 0.2 kg, k ≈ 22 N/m.',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'Prujinali mayatnikning tebranish davri nimalarga bog‘liq?',
        'От чего зависит период колебаний пружинного маятника?',
        'What does the period of a spring pendulum depend on?',
      ), [
        L('Faqat tebranish amplitudasiga', 'Только от амплитуды колебаний', 'Only on the swing amplitude'),
        L('Yuk massasiga va prujina bikrligiga', 'От массы груза и жёсткости пружины', 'On the load mass and the spring stiffness'),
        L('Faqat erkin tushish tezlanishiga', 'Только от ускорения свободного падения', 'Only on the free-fall acceleration'),
        L('Prujina rangiga va yuk shakliga', 'От цвета пружины и формы груза', 'On the colour of the spring and the shape of the load'),
      ], 1,
        L(
          'T = 2π√(m/k): davr massa va bikrlikka bog‘liq. Kichik tebranishlarda amplituda va g davrga ta’sir qilmaydi.',
          'T = 2π√(m/k): период зависит от массы и жёсткости. При малых колебаниях амплитуда и g на период не влияют.',
          'T = 2π√(m/k): the period depends on the mass and the stiffness. For small swings the amplitude and g do not affect it.',
        )),
      hwNum('hw2', L(
        'Yuk m = 0,1 kg, prujina bikrligi k = 25 N/m. Davr necha sekund?',
        'Груз m = 0,1 кг, жёсткость пружины k = 25 Н/м. Чему равен период (с)?',
        'The load is m = 0.1 kg and the spring stiffness k = 25 N/m. What is the period (s)?',
      ), 0.4, 's', 0.01, L(
        'T = 2π√(0,1 / 25) = 2π · 0,0632 ≈ 0,40 s.',
        'T = 2π√(0,1 / 25) = 2π · 0,0632 ≈ 0,40 с.',
        'T = 2π√(0.1 / 25) = 2π · 0.0632 ≈ 0.40 s.',
      )),
      hwNum('hw3', L(
        'Mayatnik 20 ta tebranishni 12 s da bajardi. Uning davri necha sekund?',
        'Маятник совершил 20 колебаний за 12 с. Чему равен его период (с)?',
        'A pendulum made 20 swings in 12 s. What is its period (s)?',
      ), 0.6, 's', 0.01, L(
        'T = t / N = 12 / 20 = 0,6 s.',
        'T = t / N = 12 / 20 = 0,6 с.',
        'T = t / N = 12 / 20 = 0.6 s.',
      )),
      hwNum('hw4', L(
        'Prujina bikrligi k = 40 N/m, yuk m = 0,4 kg. Davr necha sekund?',
        'Жёсткость пружины k = 40 Н/м, груз m = 0,4 кг. Чему равен период (с)?',
        'The spring stiffness is k = 40 N/m and the load is m = 0.4 kg. What is the period (s)?',
      ), 0.63, 's', 0.01, L(
        'T = 2π√(0,4 / 40) = 2π · 0,1 ≈ 0,63 s.',
        'T = 2π√(0,4 / 40) = 2π · 0,1 ≈ 0,63 с.',
        'T = 2π√(0.4 / 40) = 2π · 0.1 ≈ 0.63 s.',
      )),
      hwOpen('hw5', L(
        'Nega tebranish amplitudasi davrga ta’sir qilmaydi?',
        'Почему амплитуда колебаний не влияет на период?',
        'Why does the swing amplitude not affect the period?',
      ), L(
        'Prujinaning qaytaruvchi kuchi cho‘zilishga proporsional (F = −kx), shuning uchun tezlanish amplitudaga proporsional va davr amplitudaga bog‘liq emas. Bu faqat kichik tebranishlarda to‘g‘ri.',
        'Возвращающая сила пружины пропорциональна удлинению (F = −kx), поэтому ускорение пропорционально смещению, и период от амплитуды не зависит. Это верно для малых колебаний.',
        'The spring’s restoring force is proportional to the stretch (F = −kx), so the acceleration is proportional to the displacement and the period does not depend on the amplitude. This holds for small swings.',
      )),
    ],
  },
  {
    id: 'uniform-acceleration',
    sim: 'chute',
    group: 'extra',
    grade: 9,
    order: 9,
    title: L('Tekis tezlanuvchan harakatda tezlanish', 'Ускорение при равноускоренном движении', 'Acceleration in uniformly accelerated motion'),
    summary: L(
      'Sharcha qiya novdan dumalab tushadi. Turli masofalarda uning harakat vaqtini o‘lchab, tezlanishni hisoblang.',
      'Шарик скатывается по наклонному желобу. Измерьте время движения на разных расстояниях и вычислите ускорение.',
      'A ball rolls down an inclined trough. Measure its travel time over different distances and calculate the acceleration.',
    ),
    task: L(
      'Sharcha kamida 3 xil masofani bosib o‘tgan vaqtini o‘lchang va tezlanishni a = 2s / t² formula bilan hisoblang.',
      'Измерьте время движения шарика на хотя бы 3 разных расстояниях и вычислите ускорение по формуле a = 2s / t².',
      'Measure the travel time of the ball over at least 3 different distances and calculate the acceleration with a = 2s / t².',
    ),
    goals: [
      L('Tekis tezlanuvchan harakat qonuniyatini tajribada tekshirish', 'Проверить закономерность равноускоренного движения на опыте', 'Check the law of uniformly accelerated motion by experiment'),
      L('Tezlanishni yo‘l va vaqt orqali topish', 'Находить ускорение по пути и времени', 'Find the acceleration from distance and time'),
    ],
    theory: [
      L(
        '**Tekis tezlanuvchan harakat** — tezlik teng vaqt oraliqlarida bir xil miqdorga o‘zgaradi: a = const. Tinch holatdan boshlangan jism uchun yo‘l **s = a·t² / 2**.',
        '**Равноускоренное движение** — скорость за равные промежутки времени меняется на одну и ту же величину: a = const. Для тела, начавшего движение из состояния покоя, путь **s = a·t² / 2**.',
        '**Uniformly accelerated motion**: the speed changes by the same amount in equal time intervals, a = const. For a body starting from rest, the distance is **s = a·t² / 2**.',
      ),
      L(
        'Undan tezlanish **a = 2s / t²** orqali topiladi. Tajribada turli masofalarda hisoblangan tezlanish bir xil chiqadi: tezlanish yo‘lga bog‘liq emas.',
        'Отсюда ускорение **a = 2s / t²**. В опыте ускорение, вычисленное на разных расстояниях, получается одинаковым: оно не зависит от пути.',
        'From this the acceleration is **a = 2s / t²**. In the experiment the acceleration calculated at different distances comes out the same: it does not depend on the distance.',
      ),
    ],
    formula: 'a = 2s / t²',
    formulas: [
      fx('s = a·t² / 2', L(
        's — yo‘l (m), a — tezlanish (m/s²), t — vaqt (s). Tinch holatdan boshlangan jism uchun.',
        's — путь (м), a — ускорение (м/с²), t — время (с). Для тела, начавшего движение из покоя.',
        's — distance (m), a — acceleration (m/s²), t — time (s). For a body starting from rest.',
      )),
      fx('v = a·t', L(
        'v — tezlik (m/s). Tezlanish 0,6 m/s² bo‘lsa, 2 s dan keyin v = 1,2 m/s.',
        'v — скорость (м/с). При ускорении 0,6 м/с² через 2 с v = 1,2 м/с.',
        'v — speed (m/s). With a = 0.6 m/s², after 2 s, v = 1.2 m/s.',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'Tinch holatdan boshlangan jism uchun yo‘l va vaqt orasida qanday bog‘lanish bor?',
        'Какая связь между путём и временем для тела, начавшего движение из покоя?',
        'What is the relation between distance and time for a body starting from rest?',
      ), [
        L('s ~ t (to‘g‘ri proporsional)', 's ~ t (прямо пропорционально)', 's ~ t (directly proportional)'),
        L('s ~ t² (vaqt kvadratiga proporsional)', 's ~ t² (пропорционально квадрату времени)', 's ~ t² (proportional to the square of time)'),
        L('s ~ 1/t (teskari proporsional)', 's ~ 1/t (обратно пропорционально)', 's ~ 1/t (inversely proportional)'),
        L('s o‘zgarmas', 's постоянен', 's is constant'),
      ], 1, L(
        's = a·t²/2, shuning uchun yo‘l vaqt kvadratiga proporsional.',
        's = a·t²/2, поэтому путь пропорционален квадрату времени.',
        's = a·t²/2, so the distance is proportional to the square of time.',
      )),
      hwNum('hw2', L(
        'Sharcha tinch holatdan 1,2 m masofani 2 s da bosib o‘tdi. Tezlanishini toping (m/s²).',
        'Шарик из покоя прошёл 1,2 м за 2 с. Найдите ускорение (м/с²).',
        'The ball started from rest and covered 1.2 m in 2 s. Find its acceleration (m/s²).',
      ), 0.6, 'm/s²', 0.01, L(
        'a = 2s / t² = 2 · 1,2 / 2² = 2,4 / 4 = 0,6 m/s².',
        'a = 2s / t² = 2 · 1,2 / 2² = 2,4 / 4 = 0,6 м/с².',
        'a = 2s / t² = 2 · 1.2 / 2² = 2.4 / 4 = 0.6 m/s².',
      )),
      hwNum('hw3', L(
        'Tezlanish 0,6 m/s² bo‘lsa, 3 s dan keyin tezlik necha m/s?',
        'При ускорении 0,6 м/с² какая скорость будет через 3 с (м/с)?',
        'With an acceleration of 0.6 m/s², what is the speed after 3 s (m/s)?',
      ), 1.8, 'm/s', 0.01, L(
        'v = a·t = 0,6 · 3 = 1,8 m/s.',
        'v = a·t = 0,6 · 3 = 1,8 м/с.',
        'v = a·t = 0.6 · 3 = 1.8 m/s.',
      )),
      hwNum('hw4', L(
        'Tezlanish 0,6 m/s² bo‘lsa, sharcha tinch holatdan 1,5 m yo‘lni necha sekundda bosib o‘tadi?',
        'При ускорении 0,6 м/с² за сколько секунд шарик из покоя пройдёт 1,5 м?',
        'With an acceleration of 0.6 m/s², how many seconds does the ball starting from rest take to cover 1.5 m?',
      ), 2.24, 's', 0.02, L(
        't = √(2s / a) = √(2 · 1,5 / 0,6) = √5 ≈ 2,24 s.',
        't = √(2s / a) = √(2 · 1,5 / 0,6) = √5 ≈ 2,24 с.',
        't = √(2s / a) = √(2 · 1.5 / 0.6) = √5 ≈ 2.24 s.',
      )),
      hwOpen('hw5', L(
        'Nega turli masofalarda hisoblangan tezlanish bir xil chiqadi?',
        'Почему ускорение, вычисленное на разных расстояниях, получается одинаковым?',
        'Why does the acceleration come out the same for different distances?',
      ), L(
        'Sharcha tekis tezlanuvchan harakat qiladi: a = const. Shuning uchun masofa qanday bo‘lishidan qat’i nazar a = 2s / t² bir xil qiymat beradi.',
        'Шарик движется равноускоренно: a = const. Поэтому при любом расстоянии формула a = 2s / t² даёт одно и то же значение.',
        'The ball moves with uniform acceleration: a = const. So for any distance, a = 2s / t² gives the same value.',
      )),
    ],
    durationMin: 15,
    level: 'intermediate',
    param: { label: L('Masofa (to‘siqgacha)', 'Расстояние (до упора)', 'Distance (to the stopper)'), symbol: 's', unit: U.m, min: 0.2, max: 1.2, step: 0.2, initial: 0.4, digits: 1 },
    columns: [
      { key: 's', symbol: 's', unit: U.m, digits: 1 },
      { key: 't', symbol: 't', unit: U.s, digits: 2 },
      { key: 'a', symbol: 'a', unit: L('m/s²', 'м/с²', 'm/s²'), digits: 2 },
    ],
    measure: s => {
      const t = Math.sqrt((2 * s) / RAMP_A)
      return { s, t, a: (2 * s) / (t * t) }
    },
    conclusion: L(
      'Turli masofalarda hisoblangan tezlanish bir xil chiqdi: sharcha tekis tezlanuvchan harakat qiladi, yo‘l va vaqt orasida s = a·t²/2 bog‘lanish bor.',
      'На разных расстояниях ускорение получилось одинаковым: шарик движется равноускоренно, между путём и временем есть связь s = a·t²/2.',
      'The acceleration came out the same at all distances: the ball moves with uniform acceleration, and distance and time are related by s = a·t²/2.',
    ),
    minRows: 3,
  },
  {
    id: 'energy-conservation',
    sim: 'freefall',
    group: 'extra',
    grade: 9,
    order: 9,
    title: L('Mexanik energiyaning saqlanishi: erkin tushish', 'Сохранение механической энергии: свободное падение', 'Conservation of mechanical energy: free fall'),
    summary: L(
      'Sharchani turli balandliklardan tashlang. Erga yetgandagi tezligini o‘lchab, potensial energiya kinetik energiyaga qanday aylanishini tekshiring.',
      'Бросайте шарик с разных высот. Измеряя его скорость у земли, проверьте, как потенциальная энергия переходит в кинетическую.',
      'Drop a ball from different heights. Measuring its speed at the ground, check how potential energy turns into kinetic energy.',
    ),
    task: L(
      'Sharchani kamida 3 xil balandlikdan tushiring, erga yetish vaqtini o‘lchang va Ep/m = g·h hamda Ek/m = v²/2 ni solishtiring.',
      'Уроните шарик хотя бы с 3 разных высот, измерьте время падения и сравните Ep/m = g·h и Ek/m = v²/2.',
      'Drop the ball from at least 3 different heights, measure the fall time and compare Ep/m = g·h with Ek/m = v²/2.',
    ),
    goals: [
      L('Mexanik energiya saqlanish qonunini tajribada tekshirish', 'Проверить закон сохранения механической энергии на опыте', 'Check the law of conservation of mechanical energy by experiment'),
      L('Potensial va kinetik energiyani hisoblash', 'Вычислять потенциальную и кинетическую энергию', 'Calculate potential and kinetic energy'),
    ],
    theory: [
      L(
        '**Potensial energiya** Ep = m·g·h — jism balandlikda turganda ega bo‘lgan energiya. **Kinetik energiya** Ek = m·v²/2 — harakatdagi jismning energiyasi.',
        '**Потенциальная энергия** Ep = m·g·h — энергия тела, поднятого на высоту. **Кинетическая энергия** Ek = m·v²/2 — энергия движущегося тела.',
        '**Potential energy** Ep = m·g·h is the energy of a body raised to a height. **Kinetic energy** Ek = m·v²/2 is the energy of a moving body.',
      ),
      L(
        'Havo qarshiligi hisobga olinmasa, tushish davomida Ep kamayadi, Ek shuncha ortadi: Ep + Ek = const. Massa qisqaradi: g·h = v²/2, ya’ni v = √(2gh).',
        'Без учёта сопротивления воздуха при падении Ep убывает, а Ek растёт на столько же: Ep + Ek = const. Масса сокращается: g·h = v²/2, то есть v = √(2gh).',
        'Without air resistance, Ep falls during the fall while Ek grows by the same amount: Ep + Ek = const. The mass cancels: g·h = v²/2, so v = √(2gh).',
      ),
    ],
    formula: 'm·g·h = m·v²/2',
    formulas: [
      fx('Ep = m·g·h', L(
        'm — massa (kg), g ≈ 9,8 m/s², h — balandlik (m). Masalan, 1 kg jism 2 m balandlikda: Ep = 1 · 9,8 · 2 = 19,6 J.',
        'm — масса (кг), g ≈ 9,8 м/с², h — высота (м). Например, тело 1 кг на высоте 2 м: Ep = 1 · 9,8 · 2 = 19,6 Дж.',
        'm — mass (kg), g ≈ 9.8 m/s², h — height (m). For example, a 1 kg body at 2 m: Ep = 1 · 9.8 · 2 = 19.6 J.',
      )),
      fx('Ek = m·v²/2', L(
        'v — tezlik (m/s). Erga yetganda tezlik v = √(2gh); 2 m balandlik uchun v ≈ 6,3 m/s, Ek = 19,6 J.',
        'v — скорость (м/с). У земли v = √(2gh); для высоты 2 м v ≈ 6,3 м/с, Ek = 19,6 Дж.',
        'v — speed (m/s). At the ground v = √(2gh); for a height of 2 m, v ≈ 6.3 m/s and Ek = 19.6 J.',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'Erkin tushayotgan jismning potensial energiyasi tushish davomida qayerga aylanadi?',
        'Во что превращается потенциальная энергия падающего тела во время падения?',
        'What does the potential energy of a falling body turn into during the fall?',
      ), [
        L('Kinetik energiyaga', 'В кинетическую энергию', 'Into kinetic energy'),
        L('Faqat issiqlikka', 'Только в тепло', 'Only into heat'),
        L('Yo‘qoladi', 'Исчезает', 'It disappears'),
        L('Elektr energiyaga', 'В электрическую энергию', 'Into electrical energy'),
      ], 0, L(
        'Potensial energiya kamayadi, kinetik energiya shuncha ortadi: m·g·h = m·v²/2.',
        'Потенциальная энергия убывает, кинетическая растёт на такую же величину: m·g·h = m·v²/2.',
        'The potential energy falls and the kinetic energy grows by the same amount: m·g·h = m·v²/2.',
      )),
      hwNum('hw2', L(
        'Jism 5 m balandlikdan erkin tushdi. Erga yetgandagi tezligi necha m/s? (g = 9,8 m/s²)',
        'Тело упало с высоты 5 м без начальной скорости. Какова его скорость у земли (м/с)? (g = 9,8 м/с²)',
        'A body falls freely from 5 m. What is its speed at the ground (m/s)? (g = 9.8 m/s²)',
      ), 9.9, 'm/s', 0.05, L(
        'v = √(2gh) = √(2 · 9,8 · 5) ≈ 9,9 m/s.',
        'v = √(2gh) = √(2 · 9,8 · 5) ≈ 9,9 м/с.',
        'v = √(2gh) = √(2 · 9.8 · 5) ≈ 9.9 m/s.',
      )),
      hwNum('hw3', L(
        '2 m balandlikdan tushgan jismning erga yetgandagi kinetik energiyasi 1 kg massa uchun necha J/kg? (g = 9,8 m/s²)',
        'Какова кинетическая энергия у земли на 1 кг массы тела, упавшего с высоты 2 м (Дж/кг)? (g = 9,8 м/с²)',
        'What is the kinetic energy per 1 kg of mass of a body that fell from 2 m (J/kg)? (g = 9.8 m/s²)',
      ), 19.6, 'J/kg', 0.1, L(
        'Ek/m = m·g·h / m = g·h = 9,8 · 2 = 19,6 J/kg.',
        'Ek/m = m·g·h / m = g·h = 9,8 · 2 = 19,6 Дж/кг.',
        'Ek/m = m·g·h / m = g·h = 9.8 · 2 = 19.6 J/kg.',
      )),
      hwNum('hw4', L(
        'Jism erga 6 m/s tezlik bilan yetdi. U qanday balandlikdan tushgan? (g = 9,8 m/s²)',
        'Тело упало на землю со скоростью 6 м/с. С какой высоты оно падало (м)? (g = 9,8 м/с²)',
        'A body reaches the ground at 6 m/s. From what height did it fall (m)? (g = 9.8 m/s²)',
      ), 1.84, 'm', 0.02, L(
        'h = v² / (2g) = 36 / 19,6 ≈ 1,84 m.',
        'h = v² / (2g) = 36 / 19,6 ≈ 1,84 м.',
        'h = v² / (2g) = 36 / 19.6 ≈ 1.84 m.',
      )),
      hwOpen('hw5', L(
        'Havo qarshiligi bo‘lsa, erga yetgandagi tezlik hisoblangan qiymatdan nega kichik chiqadi?',
        'Почему при наличии сопротивления воздуха скорость у земли получается меньше расчётной?',
        'Why is the speed at the ground smaller than the calculated value when air resistance is present?',
      ), L(
        'Havo qarshiligi manfiy ish bajaradi: mexanik energiyaning bir qismi issiqlikka aylanadi, shuning uchun kinetik energiya va tezlik kamroq bo‘ladi.',
        'Сила сопротивления воздуха совершает отрицательную работу: часть механической энергии переходит в тепло, поэтому кинетическая энергия и скорость меньше.',
        'Air resistance does negative work: part of the mechanical energy turns into heat, so the kinetic energy and the speed are smaller.',
      )),
    ],
    durationMin: 15,
    level: 'intermediate',
    param: { label: L('Balandlik', 'Высота', 'Height'), symbol: 'h', unit: U.m, min: 0.5, max: 5, step: 0.5, initial: 1, digits: 1 },
    columns: [
      { key: 'h', symbol: 'h', unit: U.m, digits: 1 },
      { key: 'v', symbol: 'v', unit: U.ms, digits: 2 },
      { key: 'ep', symbol: 'Ep/m', unit: L('J/kg', 'Дж/кг', 'J/kg'), digits: 1 },
      { key: 'ek', symbol: 'Ek/m', unit: L('J/kg', 'Дж/кг', 'J/kg'), digits: 1 },
    ],
    measure: h => {
      const t = Math.sqrt((2 * h) / g) // time of the fall, s
      const v = g * t // speed at the ground, m/s
      return { h, v, ep: g * h, ek: (v * v) / 2 }
    },
    conclusion: L(
      'Balandlik qanday bo‘lmasin, Ep/m ≈ Ek/m: potensial energiya to‘liq kinetik energiyaga aylandi. Mexanik energiya saqlanadi.',
      'При любой высоте Ep/m ≈ Ek/m: потенциальная энергия полностью перешла в кинетическую. Механическая энергия сохраняется.',
      'At any height Ep/m ≈ Ek/m: the potential energy fully turned into kinetic energy. The mechanical energy is conserved.',
    ),
    minRows: 3,
  },
  {
    id: 'energy-collision',
    sim: 'collision',
    group: 'extra',
    grade: 9,
    order: 10,
    title: L('Noelastik to‘qnashuvda energiyaning yo‘qolishi', 'Потеря энергии при неупругом столкновении', 'Loss of energy in an inelastic collision'),
    summary: L(
      'Harakatdagi aravacha tinch turgan aravachaga urilib, unga yopishadi. Turli massali tinch aravachalar uchun birgalikdagi tezlik va yo‘qolgan energiyani hisoblang.',
      'Движущаяся тележка сталкивается с покоящейся и сцепляется с ней. Для покоящихся тележек разной массы вычислите общую скорость и потерянную энергию.',
      'A moving cart hits a cart at rest and sticks to it. For resting carts of different masses, calculate the joint speed and the energy lost.',
    ),
    task: L(
      'Tinch aravacha massasining kamida 3 xil qiymatida tezlikni o‘lchang va sistemaning kinetik energiyasini oldin va keyin solishtiring.',
      'Измерьте скорость хотя бы при 3 массах покоящейся тележки и сравните кинетическую энергию системы до и после удара.',
      'Measure the speed for at least 3 masses of the cart at rest and compare the kinetic energy of the system before and after the collision.',
    ),
    goals: [
      L('Noelastik zarbada kinetik energiya saqlanmasligini ko‘rish', 'Увидеть, что при неупругом ударе кинетическая энергия не сохраняется', 'See that kinetic energy is not conserved in an inelastic collision'),
      L('Zarbada yo‘qolgan energiyani hisoblash', 'Вычислять энергию, потерянную при ударе', 'Calculate the energy lost in the collision'),
    ],
    theory: [
      L(
        '**Noelastik zarba** — to‘qnashgan jismlar birga harakatlanadi. Impuls saqlanadi, lekin kinetik energiya kamayadi: energiyaning bir qismi deformatsiyaga va ichki energiyaga (issiqlikka) aylanadi.',
        '**Неупругий удар** — столкнувшиеся тела движутся вместе. Импульс сохраняется, а кинетическая энергия уменьшается: часть энергии уходит на деформацию и во внутреннюю энергию (тепло).',
        '**Inelastic collision**: the colliding bodies move together. The momentum is conserved, but the kinetic energy decreases: part of the energy goes into deformation and internal energy (heat).',
      ),
      L(
        'Yo‘qolgan energiya ΔE = E₁ − E₂. Yo‘qolgan ulush ΔE / E₁ = m₂ / (m₁ + m₂): tinch jism qancha og‘ir bo‘lsa, shuncha ko‘p energiya yo‘qoladi.',
        'Потерянная энергия ΔE = E₁ − E₂. Потерянная доля ΔE / E₁ = m₂ / (m₁ + m₂): чем тяжелее покоящееся тело, тем больше энергии теряется.',
        'The energy lost is ΔE = E₁ − E₂. The lost fraction is ΔE / E₁ = m₂ / (m₁ + m₂): the heavier the body at rest, the more energy is lost.',
      ),
    ],
    formula: 'ΔE = E₁ − E₂',
    formulas: [
      fx('m₁v₁ = (m₁ + m₂)·v', L(
        'Impuls saqlanadi: birgalikdagi tezlik v = m₁v₁ / (m₁ + m₂). Masalan, m₁ = 0,4 kg, v₁ = 1 m/s, m₂ = 0,6 kg bo‘lsa, v = 0,4 m/s.',
        'Импульс сохраняется: общая скорость v = m₁v₁ / (m₁ + m₂). Например, m₁ = 0,4 кг, v₁ = 1 м/с, m₂ = 0,6 кг: v = 0,4 м/с.',
        'The momentum is conserved: the joint speed is v = m₁v₁ / (m₁ + m₂). For example, with m₁ = 0.4 kg, v₁ = 1 m/s, m₂ = 0.6 kg: v = 0.4 m/s.',
      )),
      fx('ΔE = E₁ − E₂', L(
        'E₁ = m₁v₁²/2 — zarbadan oldingi energiya, E₂ = (m₁+m₂)v²/2 — keyingi energiya. m₂ = 0,2 kg bo‘lsa, E₁ = 0,2 J, E₂ ≈ 0,13 J, ΔE ≈ 0,07 J.',
        'E₁ = m₁v₁²/2 — энергия до удара, E₂ = (m₁+m₂)v²/2 — энергия после удара. При m₂ = 0,2 кг: E₁ = 0,2 Дж, E₂ ≈ 0,13 Дж, ΔE ≈ 0,07 Дж.',
        'E₁ = m₁v₁²/2 is the energy before the collision, E₂ = (m₁+m₂)v²/2 after it. With m₂ = 0.2 kg: E₁ = 0.2 J, E₂ ≈ 0.13 J, ΔE ≈ 0.07 J.',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'Noelastik zarbada mexanik energiya qayerga ketadi?',
        'Куда уходит механическая энергия при неупругом ударе?',
        'Where does the mechanical energy go in an inelastic collision?',
      ), [
        L('Yo‘qolmaydi, to‘liq saqlanadi', 'Не теряется, полностью сохраняется', 'It is not lost; it is fully conserved'),
        L('Ichki energiyaga (issiqlikka) va deformatsiyaga aylanadi', 'Переходит во внутреннюю энергию (тепло) и деформацию', 'It turns into internal energy (heat) and deformation'),
        L('Faqat potensial energiyaga', 'Только в потенциальную энергию', 'Only into potential energy'),
        L('Impulsga', 'В импульс', 'Into momentum'),
      ], 1, L(
        'Zarbada energiyaning bir qismi deformatsiya va issiqlikka o‘tadi, shuning uchun kinetik energiya kamayadi.',
        'При ударе часть энергии переходит в деформацию и тепло, поэтому кинетическая энергия уменьшается.',
        'In the collision part of the energy goes into deformation and heat, so the kinetic energy decreases.',
      )),
      hwNum('hw2', L(
        'Massasi 0,4 kg aravacha 1 m/s tezlik bilan massasi 0,6 kg tinch aravachaga urilib, unga yopishdi. Birgalikdagi tezlik necha m/s?',
        'Тележка массой 0,4 кг со скоростью 1 м/с сталкивается с покоящейся тележкой массой 0,6 кг и сцепляется с ней. Какова общая скорость (м/с)?',
        'A 0.4 kg cart moving at 1 m/s hits a 0.6 kg cart at rest and sticks to it. What is the joint speed (m/s)?',
      ), 0.4, 'm/s', 0.01, L(
        'v = m₁v₁ / (m₁ + m₂) = 0,4 · 1 / 1,0 = 0,4 m/s.',
        'v = m₁v₁ / (m₁ + m₂) = 0,4 · 1 / 1,0 = 0,4 м/с.',
        'v = m₁v₁ / (m₁ + m₂) = 0.4 · 1 / 1.0 = 0.4 m/s.',
      )),
      hwNum('hw3', L(
        'Yuqoridagi aravachaning zarbagacha kinetik energiyasi necha J?',
        'Какова кинетическая энергия тележки до удара из задачи выше (Дж)?',
        'What is the kinetic energy of the cart before the collision in the task above (J)?',
      ), 0.2, 'J', 0.01, L(
        'E₁ = m₁v₁²/2 = 0,4 · 1² / 2 = 0,2 J.',
        'E₁ = m₁v₁²/2 = 0,4 · 1² / 2 = 0,2 Дж.',
        'E₁ = m₁v₁²/2 = 0.4 · 1² / 2 = 0.2 J.',
      )),
      hwNum('hw4', L(
        'Shu zarbada necha J energiya yo‘qoldi?',
        'Сколько энергии (Дж) потерялось при этом ударе?',
        'How many joules of energy were lost in this collision?',
      ), 0.12, 'J', 0.01, L(
        'E₂ = (m₁+m₂)v²/2 = 1,0 · 0,16 / 2 = 0,08 J; ΔE = 0,2 − 0,08 = 0,12 J.',
        'E₂ = (m₁+m₂)v²/2 = 1,0 · 0,16 / 2 = 0,08 Дж; ΔE = 0,2 − 0,08 = 0,12 Дж.',
        'E₂ = (m₁+m₂)v²/2 = 1.0 · 0.16 / 2 = 0.08 J; ΔE = 0.2 − 0.08 = 0.12 J.',
      )),
      hwOpen('hw5', L(
        'Nega tinch aravachaning massasi ortganda yo‘qolgan energiya ulushi ortadi?',
        'Почему с ростом массы покоящейся тележки доля потерянной энергии увеличивается?',
        'Why does the fraction of lost energy grow as the mass of the cart at rest increases?',
      ), L(
        'Yo‘qolgan ulush ΔE/E₁ = m₂/(m₁+m₂). Tinch jism og‘irroq bo‘lsa, impulsni birgalikda harakatlanuvchi katta massa oladi, tezlik va kinetik energiya ko‘proq kamayadi.',
        'Потерянная доля ΔE/E₁ = m₂/(m₁+m₂). Чем тяжелее покоящееся тело, тем сильнее падает скорость и кинетическая энергия.',
        'The lost fraction is ΔE/E₁ = m₂/(m₁+m₂). The heavier the body at rest, the more the speed and the kinetic energy drop.',
      )),
    ],
    durationMin: 20,
    level: 'advanced',
    param: { label: L('Tinch aravacha massasi m₂', 'Масса покоящейся тележки m₂', 'Mass of the cart at rest m₂'), symbol: 'm₂', unit: U.kg, min: 0.1, max: 0.6, step: 0.1, initial: 0.2, digits: 1 },
    columns: [
      { key: 'm2', symbol: 'm₂', unit: U.kg, digits: 1 },
      { key: 'v', symbol: 'v', unit: U.ms, digits: 2 },
      { key: 'E2', symbol: 'E₂', unit: L('J', 'Дж', 'J'), digits: 2 },
      { key: 'dE', symbol: 'ΔE', unit: L('J', 'Дж', 'J'), digits: 2 },
    ],
    measure: m2 => {
      const v = (COLLISION_M1 * COLLISION_V1) / (COLLISION_M1 + m2)
      const E1 = (COLLISION_M1 * COLLISION_V1 * COLLISION_V1) / 2
      const E2 = ((COLLISION_M1 + m2) * v * v) / 2
      return { m2, v, E2, dE: E1 - E2 }
    },
    conclusion: L(
      'Tinch aravacha massasi ortgani sari yo‘qolgan energiya ortdi (ΔE/E₁ = m₂/(m₁+m₂)). Impuls esa saqlandi: noelastik zarbada energiya saqlanmaydi.',
      'С ростом массы покоящейся тележки потерянная энергия растёт (ΔE/E₁ = m₂/(m₁+m₂)). Импульс при этом сохраняется: при неупругом ударе энергия не сохраняется.',
      'As the mass of the cart at rest grows, the lost energy grows (ΔE/E₁ = m₂/(m₁+m₂)). The momentum is conserved, but in an inelastic collision the energy is not.',
    ),
    minRows: 3,
  },
]
