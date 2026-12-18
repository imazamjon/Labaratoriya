/**
 * Demo 1 — "Margansovka diffuziyasi": a dry KMnO₄ crystal lies in a beaker; water from the wash bottle covers it.
 * The crystal dissolves gradually (KMnO₄ → K⁺ + MnO₄⁻) and the purple colour spreads without stirring.
 * Reaction 'demo-kmno4-dissolve': gradual (minTempC 0, rate 0.15); water has coefficient 0 = must be present.
 */
import type { Lesson, ReactionDef } from '../../../contracts/types'
import { fx, hwChoice, hwNumber, hwOpen, PPE_BENCH, ppeStep, q, quizStep, same, step, t } from '../lessons/intro-kit'

export const dissolveReactions: ReactionDef[] = [
  {
    // Dissolution enthalpy of KMnO₄ ≈ +43 kJ/mol (endothermic: the water cools a little).
    id: 'demo-kmno4-dissolve',
    equation: 'KMnO₄(s) → KMnO₄(aq)',
    reactants: [{ substance: 'kmno4-crystal', coef: 1 }, { substance: 'water', coef: 0 }],
    products: [{ substance: 'kmno4', coef: 1 }],
    conditions: { minTempC: 0, rate: 0.15 },
    deltaH_kJ: 43,
    summary: t(
      'Kristall suvda asta-sekin eriydi: KMnO₄ ionlarga ajraladi va suv binafsha rangga kiradi.',
      'Кристалл постепенно растворяется в воде: KMnO₄ распадается на ионы, и вода окрашивается в фиолетовый цвет.',
      'The crystal slowly dissolves in water: KMnO₄ splits into ions and the water turns purple.',
    ),
    effects: ['colorChange'],
    observation: t(
      'Kristall atrofida binafsha rang paydo bo‘ldi va asta-sekin butun suvga tarqaldi.',
      'Вокруг кристалла появилась фиолетовая окраска и постепенно разошлась по всей воде.',
      'A purple colour appeared around the crystal and gradually spread through all the water.',
    ),
    explanation: t(
      'Qattiq KMnO₄ suv molekulalari ta’sirida ionlarga ajraladi: KMnO₄ → K⁺ + MnO₄⁻. To‘q binafsha MnO₄⁻ ionlari diffuziya bilan eritma hajmi bo‘ylab tarqaladi, shuning uchun aralashtirmasdan ham rang bir tekis bo‘ladi.',
      'Твёрдый KMnO₄ распадается в воде на ионы: KMnO₄ → K⁺ + MnO₄⁻. Тёмно-фиолетовые ионы MnO₄⁻ диффундируют по всему объёму, поэтому окраска выравнивается даже без перемешивания.',
      'Solid KMnO₄ breaks into ions in water: KMnO₄ → K⁺ + MnO₄⁻. The dark purple MnO₄⁻ ions diffuse through the whole volume, so the colour evens out even without stirring.',
    ),
  },
]

export const permanganateDiffusion: Lesson = {
  id: 'demo-permanganate-diffusion',
  track: 'demo',
  order: 1,
  title: t('Margansovka diffuziyasi', 'Диффузия марганцовки', 'Permanganate diffusion'),
  summary: t(
    'Margansovka kristalini suvga solamiz: u sekin eriydi, binafsha rang esa aralashtirmasdan butun idishga tarqaladi.',
    'Кристалл марганцовки опускаем в воду: он медленно растворяется, а фиолетовая окраска без перемешивания расходится по всему сосуду.',
    'A permanganate crystal goes into water: it dissolves slowly and the purple colour spreads through the whole vessel without stirring.',
  ),
  goals: [
    t('Erish va diffuziyani farqlash', 'Отличать растворение от диффузии', 'Tell dissolving apart from diffusion'),
    t('Rangning to‘qligidan eritma konsentratsiyasini baholash', 'Оценивать концентрацию раствора по насыщенности окраски', 'Judge a solution’s concentration from the depth of its colour'),
    t('Ionlarning suvda tarqalishini tushuntirish', 'Объяснять распространение ионов в воде', 'Explain how ions spread through water'),
  ],
  durationMin: 7,
  level: 'basic',
  theory: [
    t(
      '**Diffuziya** — zarrachalarning o‘z-o‘zidan aralashishi: ular yuqori konsentratsiyali joydan past konsentratsiyali joyga tarqaladi. Zarrachalar doimo betartib harakatda bo‘lgani uchun, hatto aralashtirmasdan ham rang butun hajmga yetadi.',
      '**Диффузия** — самопроизвольное перемешивание частиц: они переходят из области с большей концентрацией в область с меньшей. Частицы всё время хаотично движутся, поэтому окраска охватывает весь объём даже без перемешивания.',
      '**Diffusion** is the spontaneous mixing of particles: they move from a region of higher concentration to one of lower concentration. Particles are in constant random motion, so the colour spreads through the whole volume even without stirring.',
    ),
    t(
      '**Erish** — qattiq moddaning suvda zarrachalarga (ionlarga) ajralishi. Margansovka eriganda kaliy ionlari va to‘q binafsha permanganat-ionlar hosil bo‘ladi: KMnO₄ → K⁺ + MnO₄⁻. Ionlar suvda erkin harakatlanadi va o‘zi bilan rangni tarqatadi.',
      '**Растворение** — распад твёрдого вещества в воде на частицы (ионы). При растворении марганцовки образуются ионы калия и фиолетовые перманганат-ионы: KMnO₄ → K⁺ + MnO₄⁻. Ионы свободно движутся в воде и переносят окраску.',
      '**Dissolving** is the break-up of a solid into particles (ions) in water. When permanganate dissolves, potassium ions and purple permanganate ions form: KMnO₄ → K⁺ + MnO₄⁻. The ions move freely in water and carry the colour with them.',
    ),
    t(
      '**Rang va konsentratsiya.** Eritmaning to‘qligi unda erigan margansovka miqdoriga bog‘liq: qancha ko‘p kristall erisa, eritma shuncha to‘q binafsha bo‘ladi. Shu sababli rangga qarab konsentratsiyani taxminan baholash mumkin.',
      '**Цвет и концентрация.** Насыщенность окраски зависит от количества растворённой марганцовки: чем больше кристалла растворилось, тем темнее фиолетовый цвет. Поэтому по цвету можно примерно судить о концентрации.',
      '**Colour and concentration.** The depth of the colour depends on how much permanganate is dissolved: the more crystal dissolves, the darker the purple. So the colour gives a rough idea of the concentration.',
    ),
  ],
  equations: ['KMnO₄(s) → KMnO₄(aq)', 'KMnO₄ → K⁺ + MnO₄⁻'],
  formulas: [
    fx('n = m / M', t(
      'n — modda miqdori (mol), m — massa (g), M — molyar massa (g/mol). Masalan, 0,2 g KMnO₄ (M = 158 g/mol) — taxminan 0,0013 mol.',
      'n — количество вещества (моль), m — масса (г), M — молярная масса (г/моль). Например, 0,2 г KMnO₄ (M = 158 г/моль) — около 0,0013 моль.',
      'n — amount of substance (mol), m — mass (g), M — molar mass (g/mol). For example, 0.2 g KMnO₄ (M = 158 g/mol) is about 0.0013 mol.',
    )),
    fx('M(KMnO₄) = 39 + 55 + 4 · 16 = 158 g/mol', t(
      'Ar(K) = 39, Ar(Mn) = 55, Ar(O) = 16. Formuladagi atomlar massalarini qo‘shamiz.',
      'Ar(K) = 39, Ar(Mn) = 55, Ar(O) = 16. Складываем массы атомов в формуле.',
      'Ar(K) = 39, Ar(Mn) = 55, Ar(O) = 16. Add up the atomic masses in the formula.',
    )),
    fx('ω = m(modda) / m(eritma) · 100 %', t(
      'ω — massa ulushi (%), m(modda) — erigan modda massasi (g), m(eritma) — eritma massasi (g) (suv + erigan modda).',
      'ω — массовая доля (%), m(вещества) — масса растворённого вещества (г), m(раствора) — масса раствора (г) (вода + вещество).',
      'ω — mass fraction (%), m(substance) — mass of the dissolved substance (g), m(solution) — mass of the solution (g) (water + substance).',
    )),
  ],
  homework: [
    hwChoice('hw1', t('Diffuziya nima?', 'Что такое диффузия?', 'What is diffusion?'),
      [
        t('Moddaning suvda erib, ionlarga ajralishi', 'Распад вещества в воде на ионы', 'A substance splitting into ions in water'),
        t('Zarrachalarning yuqori konsentratsiyali joydan past konsentratsiyali joyga o‘z-o‘zidan tarqalishi', 'Самопроизвольный переход частиц из области большей концентрации в область меньшей', 'Spontaneous spreading of particles from higher to lower concentration'),
        t('Qattiq moddaning suyuqlik tagiga cho‘kishi', 'Оседание твёрдого вещества на дно жидкости', 'A solid settling to the bottom of a liquid'),
        t('Suyuqlikning qaynab bug‘ga aylanishi', 'Кипение жидкости и переход её в пар', 'A liquid boiling into vapour'),
      ], 1,
      t('Diffuziya — zarrachalarning o‘z-o‘zidan aralashishi. Erish — boshqa jarayon: modda ionlarga ajraladi.', 'Диффузия — самопроизвольное перемешивание частиц. Растворение — другой процесс: вещество распадается на ионы.', 'Diffusion is the spontaneous mixing of particles. Dissolving is a different process: the substance breaks into ions.')),
    hwNumber('hw2', t('0,5 g KMnO₄ necha mol? (M = 158 g/mol)', 'Сколько моль в 0,5 г KMnO₄? (M = 158 г/моль)', 'How many moles are in 0.5 g of KMnO₄? (M = 158 g/mol)'),
      0.00316, 'mol', 0.0001,
      t('n = m / M = 0,5 / 158 ≈ 0,00316 mol.', 'n = m / M = 0,5 / 158 ≈ 0,00316 моль.', 'n = m / M = 0.5 / 158 ≈ 0.00316 mol.')),
    hwNumber('hw3', t('10 g suvda 0,5 g KMnO₄ eritildi. Eritmaning massa ulushi necha foiz?', 'В 10 г воды растворили 0,5 г KMnO₄. Какова массовая доля раствора в процентах?', '0.5 g of KMnO₄ is dissolved in 10 g of water. What is the mass fraction of the solution in percent?'),
      4.76, '%', 0.02,
      t('m(eritma) = 10 + 0,5 = 10,5 g; ω = 0,5 / 10,5 · 100 % ≈ 4,76 %.', 'm(раствора) = 10 + 0,5 = 10,5 г; ω = 0,5 / 10,5 · 100 % ≈ 4,76 %.', 'm(solution) = 10 + 0.5 = 10.5 g; ω = 0.5 / 10.5 · 100 % ≈ 4.76 %.')),
    hwOpen('hw4', t('Nega kristallni aralashtirmasdan ham binafsha rang butun suvga tarqaladi? Bu jarayonda diffuziya va erish qanday rol o‘ynaydi?', 'Почему фиолетовая окраска распространяется по всей воде даже без перемешивания? Какую роль играют диффузия и растворение?', 'Why does the purple colour spread through all the water without stirring? What roles do diffusion and dissolving play?'),
      t(
        'Kristall suvda erib, KMnO₄ ionlarga ajraladi. MnO₄⁻ ionlari suv molekulalari orasida o‘z-o‘zidan harakatlanadi (diffuziya), shuning uchun ular butun hajmga tarqaladi va rang bir tekis bo‘ladi. Erish ionlarni hosil qiladi, diffuziya esa ularni tarqatadi.',
        'Кристалл растворяется, и KMnO₄ распадается на ионы. Ионы MnO₄⁻ самопроизвольно движутся между молекулами воды (диффузия), поэтому они распределяются по всему объёму и окраска выравнивается. Растворение создаёт ионы, диффузия их распределяет.',
        'The crystal dissolves and KMnO₄ splits into ions. The MnO₄⁻ ions move on their own between water molecules (diffusion), so they spread through the whole volume and the colour evens out. Dissolving creates the ions; diffusion spreads them.',
      )),
  ],
  bench: [
    ...PPE_BENCH,
    { id: 'beaker', kind: 'beaker', x: 700, y: 610, label: 'KMnO₄ (kr.)', contents: [{ substance: 'kmno4-crystal', g: 0.2 }] },
    { id: 'wash', kind: 'washBottle', x: 880, y: 592 },
  ],
  reagents: ['kmno4-crystal', 'water'],
  steps: [
    ppeStep(t(
      'Margansovka teriga va kiyimga dog‘ tushiradi — tekkan joyni darhol suv bilan yuving.',
      'Марганцовка оставляет пятна на коже и одежде — сразу промойте место водой.',
      'Permanganate stains skin and clothes — rinse the spot with water at once.',
    )),
    step({
      id: 'inspect',
      title: t('Kristall va suvni ko‘zdan kechiring', 'Осмотрите кристалл и воду', 'Look at the crystal and the water'),
      instruction: t('Stakanda quruq kristall, yuvgichda distillangan suv bor. Kursorni ularning ustiga olib boring.', 'В стакане сухой кристалл, в промывалке дистиллированная вода. Наведите курсор на каждый предмет.', 'The beaker holds a dry crystal and the wash bottle holds distilled water. Hover over each.'),
      safety: [t('Kristallga qo‘l bilan tegmang — u kuchli oksidlovchi.', 'Не трогайте кристалл руками — это сильный окислитель.', 'Do not touch the crystal with your hands — it is a strong oxidiser.')],
      observation: t('Stakanda qora-binafsha yaltiroq kristall; yuvgichda toza distillangan suv.', 'В стакане чёрно-фиолетовый блестящий кристалл; в промывалке чистая дистиллированная вода.', 'The beaker holds a shiny black-purple crystal; the wash bottle holds clean distilled water.'),
      goal: { type: 'inspect', kinds: ['beaker', 'washBottle'] },
    }),
    step({
      id: 'water-in',
      title: t('Kristall ustiga suv quying', 'Залейте кристалл водой', 'Pour water over the crystal'),
      instruction: t('Yuvgichni stakan ustida bir necha marta siqing — kristall suv ostida qoladi.', 'Несколько раз сожмите промывалку над стаканом — кристалл окажется под водой.', 'Squeeze the wash bottle a few times over the beaker — the crystal ends up under water.'),
      safety: [t('Yuvgich uchini stakan devoriga tekkizmang; suvni stakan tashqarisiga sachratmang.', 'Не касайтесь носиком промывалки стенок стакана и не брызгайте мимо.', 'Do not touch the wash bottle tip to the beaker wall or splash water outside the beaker.')],
      hint: t('Yuvgich uchini stakan og‘zi ustida tuting va siqing.', 'Держите носик промывалки над горлышком стакана и нажимайте.', 'Hold the wash bottle tip over the beaker mouth and squeeze.'),
      observation: t('Kristall atrofida binafsha rang paydo bo‘ldi va sekin kengaya boshladi.', 'Вокруг кристалла появилась фиолетовая окраска и начала медленно расходиться.', 'A purple colour appeared around the crystal and began to spread slowly.'),
      goal: { type: 'reaction', reaction: 'demo-kmno4-dissolve' },
    }),
    step({
      id: 'diffuse',
      title: t('Rang tarqalishini kuzating', 'Наблюдайте, как расходится окраска', 'Watch the colour spread'),
      instruction: t('Aralashtirmasdan 25 soniya kuzating: binafsha rang kristalldan uzoqlasha boradi.', 'Не перемешивая, наблюдайте 25 секунд: фиолетовый цвет расходится от кристалла.', 'Without stirring, watch for 25 seconds: the purple colour spreads out from the crystal.'),
      safety: [t('Stakanni silkitmang va suyuqlikka qo‘l tekkizmang.', 'Не встряхивайте стакан и не трогайте жидкость руками.', 'Do not shake the beaker or touch the liquid.')],
      hint: t('Vaqt o‘tishi bilan kristall kichrayadi, rang esa butun stakanga yetadi.', 'Со временем кристалл уменьшается, а окраска доходит до всего стакана.', 'Over time the crystal shrinks and the colour reaches the whole beaker.'),
      observation: t('Rang butun suvni egalladi: kristall deyarli erib bo‘ldi, zarrachalar diffuziya bilan tarqaldi.', 'Окраска заполнила всю воду: кристалл почти растворился, частицы распределились диффузией.', 'The colour has filled all the water: the crystal has almost dissolved and the particles have spread by diffusion.'),
      goal: { type: 'settle', seconds: 25 },
    }),
    quizStep(t('Ajoyib! Siz erish va diffuziyani kuzatdingiz.', 'Отлично! Вы наблюдали растворение и диффузию.', 'Great! You watched dissolving and diffusion.')),
  ],
  quiz: [
    q('q1', t('Suvga tushgan margansovka kristali atrofida nima sodir bo‘ladi?', 'Что происходит вокруг кристалла марганцовки, упавшего в воду?', 'What happens around a permanganate crystal dropped into water?'),
      [
        t('Eritma darhol qaynaydi', 'Раствор сразу закипает', 'The solution boils at once'),
        t('Kristall erib, suv binafsha rang oladi', 'Кристалл растворяется, и вода окрашивается в фиолетовый', 'The crystal dissolves and the water turns purple'),
        t('Kristall suv yuzasiga suzib chiqadi', 'Кристалл всплывает на поверхность', 'The crystal floats up to the surface'),
        t('Suv oqarib, rangsiz bo‘lib qoladi', 'Вода обесцвечивается', 'The water turns colourless'),
      ], 1,
      t('Margansovka suvda eriydi: ionlar hosil bo‘lib, eritma binafsha rang oladi.', 'Марганцовка растворяется в воде: образуются ионы, и раствор окрашивается в фиолетовый цвет.', 'Permanganate dissolves in water: ions form and the solution takes on a purple colour.')),
    q('q2', t('Rang aralashtirmasdan ham butun idishga nima uchun tarqaladi?', 'Почему окраска распространяется по всему сосуду даже без перемешивания?', 'Why does the colour spread through the whole vessel even without stirring?'),
      [
        t('Idish aylanib turadi', 'Сосуд вращается', 'The vessel rotates'),
        t('Zarrachalar doimo betartib harakatda — bu diffuziya', 'Частицы всё время хаотично движутся — это диффузия', 'Particles are always moving at random — this is diffusion'),
        t('Kristall suvda yonadi', 'Кристалл горит в воде', 'The crystal burns in the water'),
        t('Suv og‘irlashadi', 'Вода становится тяжелее', 'The water becomes heavier'),
      ], 1,
      t('Diffuziya — zarrachalarning betartib harakati tufayli modda sekin tarqalishi.', 'Диффузия — медленное распространение вещества из-за хаотичного движения частиц.', 'Diffusion is the slow spreading of a substance caused by the random motion of particles.')),
    q('q3', t('Margansovka suvda eriganda qanday ionlar hosil bo‘ladi?', 'Какие ионы образуются, когда марганцовка растворяется в воде?', 'Which ions form when permanganate dissolves in water?'),
      [same('H⁺ va OH⁻'), same('K⁺ va MnO₄⁻'), same('Na⁺ va Cl⁻'), same('Mn²⁺ va O²⁻')], 1,
      t('KMnO₄ → K⁺ + MnO₄⁻: to‘q binafsha rangni MnO₄⁻ ioni beradi.', 'KMnO₄ → K⁺ + MnO₄⁻: тёмно-фиолетовую окраску даёт ион MnO₄⁻.', 'KMnO₄ → K⁺ + MnO₄⁻: the dark purple colour comes from the MnO₄⁻ ion.')),
    q('q4', t('Eritmaning rangi qanchalik to‘q bo‘lsa, unda...', 'Чем темнее окраска раствора, тем...', 'The darker the colour of a solution, the...'),
      [
        t('erigan modda kamroq', 'растворённого вещества меньше', 'less substance is dissolved'),
        t('erigan modda ko‘proq', 'растворённого вещества больше', 'more substance is dissolved'),
        t('suv umuman yo‘q', 'воды нет совсем', 'there is no water at all'),
        t('harorat past', 'температура ниже', 'the temperature is lower'),
      ], 1,
      t('To‘qroq rang — ko‘proq erigan margansovka, ya’ni yuqoriroq konsentratsiya.', 'Более тёмная окраска — больше растворённой марганцовки, то есть выше концентрация.', 'A darker colour means more dissolved permanganate, that is, a higher concentration.')),
  ],
}
