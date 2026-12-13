/**
 * Biology, grade 7 (K. Saparov et al., 2022): the textbook's lab works and practicals, numbered by paragraph.
 * Measured values are model data in a realistic school range (same input → same row).
 */
import { C, L, P, Q, U, type BioLab } from './types'

const OBJ = [4, 10, 40]
/** Field of view diameter (mm) of a school microscope with a 10× eyepiece (field number 18). */
const FOV = [4.5, 1.8, 0.45]
/** Onion epidermis cell ≈ 0.25 × 0.06 mm. */
const ONION_CELL_MM2 = 0.015

const WORM = [
  { short: 20, time: 0.6 },
  { short: 45, time: 0.3 },
  { short: 30, time: 0.4 },
  { short: 10, time: 2.0 },
  { short: 35, time: 0.8 },
]

export const grade7Labs: BioLab[] = [
  // ───────────── 1.9 Practical: systematic groups ─────────────
  {
    id: 'taxonomy', subject: 'biology', scene: 'taxonomy', topic: '1.9', kind: 'practice', order: 1,
    title: L('O‘simlik va hayvonot dunyosi sistematik guruhlarini o‘rganish', 'Изучение систематических групп растений и животных', 'Systematic groups of plants and animals'),
    summary: L(
      'Har bir organizmni o‘zining sistematik guruhiga joylashtirasiz: suvo‘tlardan sutemizuvchilargacha.',
      'Разместите каждый организм в его систематическую группу: от водорослей до млекопитающих.',
      'Place every organism in its systematic group: from algae to mammals.',
    ),
    task: L('10 ta organizmni o‘simliklar va hayvonlar daraxtidagi to‘g‘ri guruhga qo‘ying.', 'Поместите 10 организмов в правильные группы на древе растений и животных.', 'Put 10 organisms into the right groups on the plant and animal tree.'),
    goals: [
      L('Tirik organizmlarning asosiy sistematik guruhlarini bilish', 'Знать основные систематические группы', 'Know the main systematic groups'),
      L('Organizmni belgilariga qarab guruhga ajratish', 'Относить организм к группе по признакам', 'Assign an organism to a group by its features'),
    ],
    theory: [
      L(
        '**Sistematika** — tirik organizmlarni o‘xshashligi va kelib chiqishiga qarab guruhlarga ajratuvchi fan. Guruhlar pog‘onalari: **tur → avlod → oila → turkum → sinf → bo‘lim (tip) → dunyo**.',
        '**Систематика** — наука о распределении организмов по группам по сходству и происхождению. Ступени: **вид → род → семейство → порядок → класс → отдел (тип) → царство**.',
        '**Taxonomy** sorts living things into groups by similarity and origin. The ranks: **species → genus → family → order → class → division (phylum) → kingdom**.',
      ),
      L(
        '**O‘simliklar dunyosi:** suvo‘tlar (ildiz, poya, bargi yo‘q), yo‘sinlar, qirqquloqlar (spora bilan ko‘payadi), ochiq urug‘lilar (urug‘i qubbada ochiq yotadi) va yopiq urug‘lilar (gul va meva hosil qiladi).',
        '**Царство растений:** водоросли (нет корня, стебля, листьев), мхи, папоротники (размножаются спорами), голосеменные (семена открыто лежат на чешуях шишек) и покрытосеменные (образуют цветок и плод).',
        '**Plant kingdom:** algae (no roots, stems or leaves), mosses, ferns (reproduce by spores), gymnosperms (seeds lie open on cone scales) and flowering plants (form flowers and fruit).',
      ),
      L(
        '**Hayvonot dunyosi:** bo‘shliqichlilar (gidra), halqali chuvalchanglar, mollyuskalar (chig‘anoqli), bo‘g‘imoyoqlilar (hasharotlar), shuningdek umurtqalilar — baliqlar, qushlar, sutemizuvchilar.',
        '**Царство животных:** кишечнополостные (гидра), кольчатые черви, моллюски (с раковиной), членистоногие (насекомые), а также позвоночные — рыбы, птицы, млекопитающие.',
        '**Animal kingdom:** cnidarians (hydra), segmented worms, molluscs (with a shell), arthropods (insects) and the vertebrates — fish, birds, mammals.',
      ),
    ],
    key: 'tur → avlod → oila → turkum → sinf → tip → dunyo',
    durationMin: 15, level: 'basic',
    parts: [
      P('algae', 'layers', L('Spirogira', 'Спирогира', 'Spirogyra'), L('Suvo‘tlar', 'Водоросли', 'Algae')),
      P('gymno', 'tree', L('Qarag‘ay', 'Сосна', 'Pine'), L('Ochiq urug‘lilar', 'Голосеменные', 'Gymnosperms')),
      P('angio', 'apple', L('Olma daraxti', 'Яблоня', 'Apple tree'), L('Yopiq urug‘lilar', 'Покрытосеменные', 'Flowering plants')),
      P('cnid', 'drop', L('Gidra', 'Гидра', 'Hydra'), L('Bo‘shliqichlilar', 'Кишечнополостные', 'Cnidarians')),
      P('annel', 'worm', L('Yomg‘ir chuvalchangi', 'Дождевой червь', 'Earthworm'), L('Halqali chuvalchanglar', 'Кольчатые черви', 'Segmented worms')),
      P('moll', 'snail', L('Tokshilliq', 'Виноградная улитка', 'Garden snail'), L('Mollyuskalar', 'Моллюски', 'Molluscs')),
      P('arthr', 'bug', L('Asalari', 'Пчела', 'Honeybee'), L('Bo‘g‘imoyoqlilar', 'Членистоногие', 'Arthropods')),
      P('fish', 'fish', L('Zog‘ora baliq', 'Сазан', 'Carp'), L('Baliqlar', 'Рыбы', 'Fish')),
      P('bird', 'bird', L('Kaptar', 'Голубь', 'Pigeon'), L('Qushlar', 'Птицы', 'Birds')),
      P('mamm', 'rabbit', L('Quyon', 'Заяц', 'Hare'), L('Sutemizuvchilar', 'Млекопитающие', 'Mammals')),
    ],
    observation: L(
      'Daraxt to‘ldi: o‘simliklar oddiydan murakkabga (suvo‘t → qarag‘ay → olma), hayvonlar umurtqasizlardan umurtqalilarga qarab joylashdi.',
      'Древо заполнено: растения идут от простых к сложным (водоросль → сосна → яблоня), животные — от беспозвоночных к позвоночным.',
      'The tree is complete: plants run from simple to complex (alga → pine → apple), animals from invertebrates to vertebrates.',
    ),
    conclusion: L(
      'Organizmlar umumiy belgilariga ko‘ra guruhlarga birlashtiriladi. Gul va meva — yopiq urug‘lilarning, urug‘i qubbada ochiq yotishi — ochiq urug‘lilarning belgisi; umurtqa pog‘onasi baliq, qush va sutemizuvchilarni bir guruhga — umurtqalilarga birlashtiradi.',
      'Организмы объединяют в группы по общим признакам. Цветок и плод — признак покрытосеменных, открытые семена на шишке — голосеменных; позвоночник объединяет рыб, птиц и млекопитающих в позвоночных.',
      'Organisms are grouped by shared features. Flowers and fruit mark flowering plants, open seeds on cones mark gymnosperms; the backbone unites fish, birds and mammals as vertebrates.',
    ),
    quiz: [
      Q(L('Qaysi o‘simlik ochiq urug‘lilarga kiradi?', 'Какое растение относится к голосеменным?', 'Which plant is a gymnosperm?'),
        [L('Olma', 'Яблоня', 'Apple'), L('Qarag‘ay', 'Сосна', 'Pine'), L('Spirogira', 'Спирогира', 'Spirogyra'), L('Bug‘doy', 'Пшеница', 'Wheat')], 1,
        L('Qarag‘ay urug‘i qubba tangachalarida ochiq yotadi, gul va meva hosil qilmaydi.', 'Семена сосны лежат открыто на чешуях шишки, цветков и плодов нет.', 'Pine seeds lie open on cone scales; there are no flowers or fruit.')),
      Q(L('Asalari qaysi tipga kiradi?', 'К какому типу относится пчела?', 'Which phylum does the honeybee belong to?'),
        [L('Mollyuskalar', 'Моллюски', 'Molluscs'), L('Halqali chuvalchanglar', 'Кольчатые черви', 'Segmented worms'), L('Bo‘g‘imoyoqlilar', 'Членистоногие', 'Arthropods'), L('Bo‘shliqichlilar', 'Кишечнополостные', 'Cnidarians')], 2,
        L('Asalarining oyoqlari bo‘g‘imli, tanasi xitin qoplag‘ich bilan qoplangan.', 'У пчелы членистые ноги и хитиновый покров.', 'The bee has jointed legs and a chitin covering.')),
      Q(L('Sistematik guruhlarning to‘g‘ri tartibi qaysi?', 'Какой порядок систематических групп верный?', 'Which order of ranks is correct?'),
        [L('tur → avlod → oila', 'вид → род → семейство', 'species → genus → family'), L('oila → tur → avlod', 'семейство → вид → род', 'family → species → genus'), L('sinf → tur → dunyo', 'класс → вид → царство', 'class → species → kingdom'), L('avlod → dunyo → tur', 'род → царство → вид', 'genus → kingdom → species')], 0,
        L('Eng kichik guruh — tur, eng kattasi — dunyo.', 'Самая мелкая группа — вид, самая крупная — царство.', 'The smallest rank is species, the largest is kingdom.')),
    ],
  },

  // ───────────── 2.3 Lab: magnifying instruments, temporary slide ─────────────
  {
    id: 'microscope-slide', subject: 'biology', scene: 'microscope', topic: '2.3', kind: 'lab', order: 2,
    title: L('Kattalashtiruvchi asboblar. O‘simlik to‘qimasidan vaqtinchalik preparat tayyorlash', 'Увеличительные приборы. Временный препарат растительной ткани', 'Magnifying instruments. A temporary slide of plant tissue'),
    summary: L(
      'Piyoz po‘stidan preparat tayyorlab, uni mikroskopda turli obyektivlar bilan ko‘rasiz va hujayralarni sanaysiz.',
      'Приготовите препарат кожицы лука, рассмотрите его с разными объективами и посчитаете клетки.',
      'Make an onion-skin slide, look at it with different objectives and count the cells.',
    ),
    task: L('Preparat tayyorlang va 3 ta obyektivda kattalashtirish, ko‘rish maydoni va hujayralar sonini yozing.', 'Приготовьте препарат и запишите увеличение, поле зрения и число клеток для 3 объективов.', 'Prepare the slide and record magnification, field of view and cell count for 3 objectives.'),
    goals: [
      L('Mikroskop qismlarini va ishlash qoidasini bilish', 'Знать части микроскопа и правила работы', 'Know the parts of a microscope and how to use it'),
      L('Vaqtinchalik preparat tayyorlash', 'Готовить временный препарат', 'Make a temporary slide'),
      L('Umumiy kattalashtirishni hisoblash', 'Вычислять общее увеличение', 'Work out total magnification'),
    ],
    theory: [
      L(
        '**Lupa** narsalarni 2–25 marta, **yorug‘lik mikroskopi** esa 3600 martagacha kattalashtiradi. Mikroskopning asosiy qismlari: okulyar, obyektivlar (revolverda), buyum stolchasi, oyna (yoki yoritgich), makro- va mikrovint.',
        '**Лупа** увеличивает в 2–25 раз, **световой микроскоп** — до 3600 раз. Основные части микроскопа: окуляр, объективы (на револьвере), предметный столик, зеркало (или осветитель), макро- и микровинт.',
        'A **hand lens** magnifies 2–25 times, a **light microscope** up to 3600 times. Its main parts: eyepiece, objectives (on the turret), stage, mirror (or lamp), coarse and fine focus.',
      ),
      L(
        '**Umumiy kattalashtirish = okulyar × obyektiv.** Okulyar 10× va obyektiv 40× bo‘lsa, tasvir 400 marta kattalashadi. Kattalashtirish ortgan sari ko‘rish maydoni torayadi va unda kamroq hujayra ko‘rinadi.',
        '**Общее увеличение = окуляр × объектив.** Окуляр 10× и объектив 40× дают увеличение в 400 раз. Чем больше увеличение, тем уже поле зрения и тем меньше в нём клеток.',
        '**Total magnification = eyepiece × objective.** A 10× eyepiece with a 40× objective gives 400×. The higher the magnification, the narrower the field of view and the fewer cells you see.',
      ),
      L(
        '**Preparat tayyorlash:** buyum oynasiga pipetka bilan bir tomchi suv tomiziladi, unga piyozning yupqa ichki po‘sti qo‘yiladi, ustidan qoplag‘ich oyna yopiladi. Bir tomchi yod eritmasi hujayra yadrolarini bo‘yaydi.',
        '**Приготовление препарата:** на предметное стекло пипеткой наносят каплю воды, кладут тонкую внутреннюю кожицу лука и накрывают покровным стеклом. Капля раствора йода окрашивает ядра клеток.',
        '**Making the slide:** put a drop of water on the glass slide with a pipette, lay the thin inner onion skin in it and cover it with a cover slip. A drop of iodine stains the cell nuclei.',
      ),
    ],
    key: 'K = K(ok) × K(ob)',
    durationMin: 20, level: 'basic',
    parts: [
      P('microscope', 'microscope', L('Mikroskop', 'Микроскоп', 'Microscope')),
      P('slide', 'slide', L('Buyum oynasi', 'Предметное стекло', 'Glass slide')),
      P('water', 'pipette', L('Pipetka bilan suv', 'Пипетка с водой', 'Pipette with water'), undefined, 'slide'),
      P('onion', 'layers', L('Piyoz po‘sti', 'Кожица лука', 'Onion skin'), undefined, 'water'),
      P('cover', 'slide', L('Qoplag‘ich oyna', 'Покровное стекло', 'Cover slip'), undefined, 'onion'),
      P('iodine', 'drop', L('Yod eritmasi', 'Раствор йода', 'Iodine solution'), undefined, 'cover'),
    ],
    measure: {
      param: { label: L('Obyektiv', 'Объектив', 'Objective'), symbol: 'ob', unit: U.x, min: 0, max: 2, step: 1, initial: 0, digits: 0, labels: [L('4×', '4×', '4×'), L('10×', '10×', '10×'), L('40×', '40×', '40×')] },
      columns: [C('idx', 'ob', L('Obyektiv', 'Объектив', 'Objective'), 0), C('k', 'K', U.x, 0), C('d', 'd', U.mm, 2), C('n', 'N', U.pcs, 0)],
      fn: i => {
        const d = FOV[i]
        const n = Math.PI * (d / 2) ** 2 / ONION_CELL_MM2
        return { idx: i, k: 10 * OBJ[i], d, n: n > 100 ? Math.round(n / 10) * 10 : Math.round(n) }
      },
      minRows: 3,
    },
    conclusion: L(
      'Umumiy kattalashtirish okulyar va obyektiv kattalashtirishlarining ko‘paytmasiga teng: 40×, 100×, 400×. Kattalashtirish 10 marta ortganda ko‘rish maydoni diametri 10 marta, maydondagi hujayralar soni esa ≈100 marta kamayadi. Piyoz po‘sti cho‘ziq hujayralardan iborat, yod bilan har birida yadro ko‘rinadi.',
      'Общее увеличение равно произведению увеличений окуляра и объектива: 40×, 100×, 400×. При росте увеличения в 10 раз диаметр поля зрения уменьшается в 10 раз, а число клеток в нём — примерно в 100 раз. Кожица лука состоит из вытянутых клеток, йод делает видимым ядро каждой.',
      'Total magnification is eyepiece × objective: 40×, 100×, 400×. Ten times more magnification makes the field 10 times narrower and shows about 100 times fewer cells. Onion skin is made of long cells; iodine shows a nucleus in each.',
    ),
    quiz: [
      Q(L('Okulyar 10×, obyektiv 40×. Umumiy kattalashtirish qancha?', 'Окуляр 10×, объектив 40×. Каково общее увеличение?', 'Eyepiece 10×, objective 40×. What is the total magnification?'),
        [L('50×', '50×', '50×'), L('400×', '400×', '400×'), L('4×', '4×', '4×'), L('4000×', '4000×', '4000×')], 1,
        L('10 × 40 = 400.', '10 × 40 = 400.', '10 × 40 = 400.')),
      Q(L('Nega preparatga yod eritmasi tomiziladi?', 'Зачем на препарат капают раствор йода?', 'Why is iodine added to the slide?'),
        [L('Hujayralarni o‘ldirish uchun', 'Чтобы убить клетки', 'To kill the cells'), L('Yadroni bo‘yab, yaxshi ko‘rsatish uchun', 'Чтобы окрасить ядро и лучше его видеть', 'To stain the nucleus so it shows up'), L('Oynani yopishtirish uchun', 'Чтобы приклеить стекло', 'To glue the cover slip'), L('Hujayralarni kattalashtirish uchun', 'Чтобы увеличить клетки', 'To make the cells bigger')], 1,
        L('Yod yadro va kraxmalni bo‘yaydi — ular aniq ko‘rinadi.', 'Йод окрашивает ядро и крахмал — они становятся заметны.', 'Iodine stains the nucleus and starch so they stand out.')),
      Q(L('Kattalashtirish oshganda ko‘rish maydonidagi hujayralar soni...', 'При росте увеличения число клеток в поле зрения...', 'As magnification rises, the number of cells in view...'),
        [L('ortadi', 'растёт', 'goes up'), L('o‘zgarmaydi', 'не меняется', 'stays the same'), L('kamayadi', 'уменьшается', 'goes down'), L('nolga teng bo‘ladi', 'становится нулём', 'drops to zero')], 2,
        L('Ko‘rish maydoni torayadi, shuning uchun unga kamroq hujayra sig‘adi.', 'Поле зрения сужается, и в нём помещается меньше клеток.', 'The field narrows, so fewer cells fit in it.')),
    ],
  },

  // ───────────── 3.3 Practical: metamorphosis of vegetative organs ─────────────
  {
    id: 'metamorphosis', subject: 'biology', scene: 'metamorphosis', topic: '3.3', kind: 'practice', order: 3,
    title: L('Vegetativ organlar metamorfozini o‘rganish', 'Изучение метаморфозов вегетативных органов', 'Metamorphoses of vegetative organs'),
    summary: L(
      'Sabzi, kartoshka, piyoz, ajriq, kaktus va no‘xatning shakli o‘zgargan organlarini ildiz, poya yoki bargga ajratasiz.',
      'Разделите видоизменённые органы моркови, картофеля, лука, пырея, кактуса и гороха на корень, стебель и лист.',
      'Sort the modified organs of carrot, potato, onion, couch grass, cactus and pea into root, stem and leaf.',
    ),
    task: L('Har bir o‘simlik namunasini u qaysi organning metamorfozi ekaniga qarab joyiga qo‘ying.', 'Поставьте каждый образец туда, видоизменением какого органа он является.', 'Put each sample where it belongs by which organ it is a modification of.'),
    goals: [
      L('Metamorfoz tushunchasini bilish', 'Знать, что такое метаморфоз', 'Know what a metamorphosis is'),
      L('Ildiz, poya va barg metamorfozlarini farqlash', 'Различать видоизменения корня, стебля и листа', 'Tell root, stem and leaf modifications apart'),
    ],
    theory: [
      L(
        '**Metamorfoz** — organning yangi vazifaga moslashib, shakli o‘zgarishi. Masalan, ildiz oziq to‘playdi, poya yer ostida qishlaydi, barg tikan bo‘lib suvni tejaydi.',
        '**Метаморфоз** — видоизменение органа, приспособившегося к новой функции. Корень запасает вещества, стебель зимует под землёй, лист превращается в колючку и экономит воду.',
        'A **metamorphosis** is an organ changing shape for a new job: a root stores food, a stem overwinters underground, a leaf becomes a spine to save water.',
      ),
      L(
        '**Ildiz metamorfozi:** ildizmeva (sabzi, lavlagi), ildiz tuganagi (georgina). **Poya metamorfozi:** tugunak (kartoshka — ko‘zchalari bor), piyozbosh (piyoz — kalta poya «tubi»), ildizpoya (ajriq — bo‘g‘imli, kurtakli).',
        '**Видоизменения корня:** корнеплод (морковь, свёкла), корневые клубни (георгин). **Видоизменения стебля:** клубень (картофель — есть глазки), луковица (лук — укороченный стебель «донце»), корневище (пырей — с узлами и почками).',
        '**Root modifications:** storage root (carrot, beet), root tubers (dahlia). **Stem modifications:** tuber (potato — it has eyes), bulb (onion — a short stem, the basal plate), rhizome (couch grass — with nodes and buds).',
      ),
      L(
        '**Barg metamorfozi:** tikan (kaktus, zirk), jingalak (no‘xat). Poyada kurtak va bo‘g‘im bo‘lishi — uning ildizdan asosiy farqi.',
        '**Видоизменения листа:** колючка (кактус, барбарис), усик (горох). Почки и узлы на органе — главное отличие стебля от корня.',
        '**Leaf modifications:** spine (cactus, barberry), tendril (pea). Buds and nodes are what set a stem apart from a root.',
      ),
    ],
    key: 'ildiz · poya · barg → metamorfoz',
    durationMin: 15, level: 'basic',
    parts: [
      P('carrot', 'carrot', L('Sabzi', 'Морковь', 'Carrot'), L('Ildiz → ildizmeva', 'Корень → корнеплод', 'Root → storage root')),
      P('potato', 'bean', L('Kartoshka', 'Картофель', 'Potato'), L('Poya → tugunak', 'Стебель → клубень', 'Stem → tuber')),
      P('onion', 'layers', L('Piyoz', 'Лук', 'Onion'), L('Poya → piyozbosh', 'Стебель → луковица', 'Stem → bulb')),
      P('couch', 'wheat', L('Ajriq', 'Пырей', 'Couch grass'), L('Poya → ildizpoya', 'Стебель → корневище', 'Stem → rhizome')),
      P('cactus', 'plant', L('Kaktus', 'Кактус', 'Cactus'), L('Barg → tikan', 'Лист → колючка', 'Leaf → spine')),
      P('pea', 'leaf', L('No‘xat', 'Горох', 'Pea'), L('Barg → jingalak', 'Лист → усик', 'Leaf → tendril')),
    ],
    observation: L(
      'Kartoshka, piyoz va ajriqda kurtak (ko‘zcha) bor — ular poya; sabzida kurtak yo‘q — u ildiz; kaktus tikani va no‘xat jingalagi — barg.',
      'У картофеля, лука и пырея есть почки (глазки) — это стебли; у моркови почек нет — это корень; колючка кактуса и усик гороха — листья.',
      'Potato, onion and couch grass have buds (eyes) — they are stems; carrot has none — it is a root; the cactus spine and pea tendril are leaves.',
    ),
    conclusion: L(
      'Vegetativ organlar sharoitga moslashib shaklini o‘zgartiradi, lekin kelib chiqishini saqlaydi: kurtak va bo‘g‘imi bor yer osti organlari — poya, kurtaksiz — ildiz. Metamorfoz o‘simlikka oziq to‘plash, qishlash va suvni tejashga yordam beradi.',
      'Вегетативные органы меняют форму, приспосабливаясь к условиям, но сохраняют происхождение: подземные органы с почками и узлами — стебли, без почек — корни. Метаморфоз помогает запасать вещества, зимовать и экономить воду.',
      'Vegetative organs change shape to fit conditions but keep their origin: underground organs with buds and nodes are stems, without buds roots. Metamorphosis helps a plant store food, overwinter and save water.',
    ),
    quiz: [
      Q(L('Kartoshka tugunagi qaysi organning metamorfozi?', 'Видоизменением какого органа является клубень картофеля?', 'Which organ is a potato tuber a modification of?'),
        [L('Ildiz', 'Корня', 'Root'), L('Poya', 'Стебля', 'Stem'), L('Barg', 'Листа', 'Leaf'), L('Gul', 'Цветка', 'Flower')], 1,
        L('Tugunakda ko‘zchalar — kurtaklar bor, demak u poya.', 'На клубне есть глазки — почки, значит это стебель.', 'The tuber has eyes — buds — so it is a stem.')),
      Q(L('Kaktus tikani nimaning o‘zgargan shakli?', 'Чем является колючка кактуса?', 'What is a cactus spine?'),
        [L('Barg', 'Листом', 'A leaf'), L('Ildiz', 'Корнем', 'A root'), L('Meva', 'Плодом', 'A fruit'), L('Poya', 'Стеблем', 'A stem')], 0,
        L('Barg tikanga aylanib, suv bug‘lanishini kamaytiradi.', 'Лист превратился в колючку и уменьшает испарение.', 'The leaf turned into a spine to cut water loss.')),
      Q(L('Poyani ildizdan qaysi belgi ajratadi?', 'Какой признак отличает стебель от корня?', 'Which feature tells a stem from a root?'),
        [L('Rangi', 'Цвет', 'Colour'), L('Kurtak va bo‘g‘imlari borligi', 'Наличие почек и узлов', 'Buds and nodes'), L('Yer ostida bo‘lishi', 'Нахождение под землёй', 'Being underground'), L('Mazasi', 'Вкус', 'Taste')], 1,
        L('Kurtaklar faqat poyada bo‘ladi.', 'Почки бывают только на стебле.', 'Only stems carry buds.')),
    ],
  },

  // ───────────── 4.2 Practical: model of a reflex arc ─────────────
  {
    id: 'reflex-arc', subject: 'biology', scene: 'reflexArc', topic: '4.2', kind: 'practice', order: 4,
    title: L('Reflektor yoyini modellashtirish', 'Моделирование рефлекторной дуги', 'Modelling a reflex arc'),
    summary: L(
      'Qo‘l issiq narsaga tekkanda ishlaydigan reflektor yoyining besh qismini to‘g‘ri tartibda yig‘asiz va impuls yo‘lini kuzatasiz.',
      'Соберёте пять звеньев рефлекторной дуги, срабатывающей при касании горячего, и проследите путь импульса.',
      'Build the five links of the reflex arc that fires when a hand touches something hot, and follow the impulse.',
    ),
    task: L('Reflektor yoyining har bir qismini uning vazifasi yozilgan joyga qo‘ying.', 'Поставьте каждое звено дуги на место с его функцией.', 'Put each link of the arc on the place that names its job.'),
    goals: [
      L('Refleks va reflektor yoyi tushunchalarini bilish', 'Знать понятия рефлекс и рефлекторная дуга', 'Know what a reflex and a reflex arc are'),
      L('Reflektor yoyi qismlarining vazifasini tushunish', 'Понять функции звеньев дуги', 'Understand what each link does'),
    ],
    theory: [
      L(
        '**Refleks** — organizmning nerv sistemasi ishtirokida ta’sirga javobi. Masalan, issiq choynakka tekkan qo‘l bir zumda tortib olinadi.',
        '**Рефлекс** — ответ организма на раздражение при участии нервной системы. Например, рука, коснувшаяся горячего чайника, мгновенно отдёргивается.',
        'A **reflex** is the body’s response to a stimulus through the nervous system — a hand touching a hot kettle jerks away at once.',
      ),
      L(
        '**Reflektor yoyi** — nerv impulsi o‘tadigan yo‘l: **retseptor** (ta’sirni qabul qiladi) → **sezuvchi neyron** (impulsni markazga olib boradi) → **oraliq neyron** orqa miyada → **harakatlantiruvchi neyron** → **ishchi organ** (muskul qisqaradi).',
        '**Рефлекторная дуга** — путь нервного импульса: **рецептор** (воспринимает раздражение) → **чувствительный нейрон** (несёт импульс в центр) → **вставочный нейрон** в спинном мозге → **двигательный нейрон** → **рабочий орган** (мышца сокращается).',
        'A **reflex arc** is the path of a nerve impulse: **receptor** (senses the stimulus) → **sensory neuron** (carries it to the centre) → **interneuron** in the spinal cord → **motor neuron** → **effector** (the muscle contracts).',
      ),
      L(
        'Yoyning birorta qismi shikastlansa, refleks amalga oshmaydi. Og‘riq hissi esa impuls bosh miyaga yetgach paydo bo‘ladi — qo‘l undan oldin tortib olinadi.',
        'Если повреждено любое звено дуги, рефлекс не осуществится. Боль ощущается, когда импульс доходит до головного мозга, — рука отдёргивается раньше.',
        'If any link is damaged, the reflex fails. Pain is felt only when the impulse reaches the brain — the hand has already pulled away.',
      ),
    ],
    key: 'retseptor → sezuvchi → oraliq → harakat → muskul',
    durationMin: 12, level: 'basic',
    parts: [
      P('receptor', 'hand', L('Teri retseptori', 'Рецептор кожи', 'Skin receptor'), L('1. Ta’sirni (issiqni) sezadi', '1. Воспринимает раздражение (жар)', '1. Senses the stimulus (heat)')),
      P('sensory', 'neuron', L('Sezuvchi neyron', 'Чувствительный нейрон', 'Sensory neuron'), L('2. Impulsni orqa miyaga olib boradi', '2. Несёт импульс в спинной мозг', '2. Carries the impulse to the spinal cord')),
      P('inter', 'brain', L('Oraliq neyron', 'Вставочный нейрон', 'Interneuron'), L('3. Orqa miyada impulsni uzatadi', '3. Передаёт импульс в спинном мозге', '3. Passes the impulse on in the spinal cord')),
      P('motor', 'neuron', L('Harakatlantiruvchi neyron', 'Двигательный нейрон', 'Motor neuron'), L('4. Buyruqni muskulga olib boradi', '4. Несёт команду к мышце', '4. Carries the command to the muscle')),
      P('muscle', 'pulse', L('Muskul (ishchi organ)', 'Мышца (рабочий орган)', 'Muscle (effector)'), L('5. Qisqarib, qo‘lni tortadi', '5. Сокращается и отдёргивает руку', '5. Contracts and pulls the hand away')),
    ],
    observation: L(
      'Yoy yopildi: impuls teridan orqa miyaga va qaytib muskulga yugurdi — qo‘l issiq narsadan tortib olindi.',
      'Дуга замкнута: импульс пробежал от кожи к спинному мозгу и обратно к мышце — рука отдёрнулась от горячего.',
      'The arc is closed: the impulse ran from the skin to the spinal cord and back to the muscle — the hand pulled away from the heat.',
    ),
    conclusion: L(
      'Refleks reflektor yoyi orqali amalga oshadi: retseptor → sezuvchi neyron → orqa miyadagi oraliq neyron → harakatlantiruvchi neyron → muskul. Himoya reflekslari bosh miya ishtirokisiz, juda tez bajariladi.',
      'Рефлекс осуществляется по рефлекторной дуге: рецептор → чувствительный нейрон → вставочный нейрон спинного мозга → двигательный нейрон → мышца. Защитные рефлексы идут очень быстро, без участия головного мозга.',
      'A reflex runs along a reflex arc: receptor → sensory neuron → interneuron in the spinal cord → motor neuron → muscle. Protective reflexes are very fast and bypass the brain.',
    ),
    quiz: [
      Q(L('Reflektor yoyi qaysi qismdan boshlanadi?', 'С какого звена начинается рефлекторная дуга?', 'Where does a reflex arc start?'),
        [L('Muskul', 'Мышца', 'Muscle'), L('Retseptor', 'Рецептор', 'Receptor'), L('Bosh miya', 'Головной мозг', 'Brain'), L('Harakatlantiruvchi neyron', 'Двигательный нейрон', 'Motor neuron')], 1,
        L('Retseptor ta’sirni qabul qilib, uni nerv impulsiga aylantiradi.', 'Рецептор воспринимает раздражение и превращает его в нервный импульс.', 'The receptor senses the stimulus and turns it into a nerve impulse.')),
      Q(L('Impulsni muskulga qaysi neyron olib boradi?', 'Какой нейрон несёт импульс к мышце?', 'Which neuron carries the impulse to the muscle?'),
        [L('Sezuvchi', 'Чувствительный', 'Sensory'), L('Oraliq', 'Вставочный', 'Interneuron'), L('Harakatlantiruvchi', 'Двигательный', 'Motor'), L('Hech biri', 'Никакой', 'None')], 2,
        L('Harakatlantiruvchi neyron orqa miyadan ishchi organga boradi.', 'Двигательный нейрон идёт от спинного мозга к рабочему органу.', 'The motor neuron runs from the spinal cord to the effector.')),
      Q(L('Sezuvchi neyron shikastlansa nima bo‘ladi?', 'Что будет, если повреждён чувствительный нейрон?', 'What happens if the sensory neuron is damaged?'),
        [L('Refleks kuchayadi', 'Рефлекс усилится', 'The reflex gets stronger'), L('Refleks amalga oshmaydi', 'Рефлекс не осуществится', 'The reflex does not happen'), L('Hech narsa o‘zgarmaydi', 'Ничего не изменится', 'Nothing changes'), L('Muskul doim qisqaradi', 'Мышца сокращается постоянно', 'The muscle stays contracted')], 1,
        L('Yoy uzilsa, impuls muskulga yetib bormaydi.', 'Если дуга разорвана, импульс не дойдёт до мышцы.', 'With a broken arc the impulse never reaches the muscle.')),
    ],
  },

  // ───────────── 4.4 Lab: the earthworm's reflex ─────────────
  {
    id: 'earthworm-reflex', subject: 'biology', scene: 'worm', topic: '4.4', kind: 'lab', order: 5,
    title: L('Yomg‘ir chuvalchangining refleksini kuzatish', 'Наблюдение рефлекса дождевого червя', 'Observing the earthworm’s reflex'),
    summary: L(
      'Chuvalchangga turli ta’sir ko‘rsatib, uning qanchalik qisqarishi va qancha vaqtda javob berishini o‘lchaysiz.',
      'Будете действовать на червя разными раздражителями и измерять, насколько он сокращается и как быстро отвечает.',
      'Apply different stimuli to the worm and measure how much it contracts and how fast it responds.',
    ),
    task: L('Kamida 4 xil ta’sirni sinab, qisqarish va reaksiya vaqtini jadvalga yozing.', 'Испытайте не меньше 4 раздражителей и запишите сокращение и время реакции.', 'Try at least 4 stimuli and record the contraction and reaction time.'),
    goals: [
      L('Halqali chuvalchang nerv sistemasining ishini kuzatish', 'Наблюдать работу нервной системы кольчатого червя', 'Watch a segmented worm’s nervous system at work'),
      L('Ta’sir kuchi va javob orasidagi bog‘liqlikni topish', 'Найти связь силы раздражения и ответа', 'Link the strength of a stimulus to the response'),
    ],
    theory: [
      L(
        'Yomg‘ir chuvalchangining nerv sistemasi **nerv tugunli** — har bir bo‘g‘imda nerv tuguni bor, ular qorin nerv zanjirini hosil qiladi; old uchida halqum usti tuguni (“miya”) joylashgan.',
        'Нервная система дождевого червя **узловая**: в каждом сегменте есть нервный узел, вместе они образуют брюшную нервную цепочку; на переднем конце — надглоточный узел («мозг»).',
        'The earthworm has a **ganglionic** nervous system: a nerve ganglion in every segment forms the ventral nerve cord, with a “brain” ganglion above the pharynx at the front.',
      ),
      L(
        'Teridagi sezuvchi hujayralar tegish, yorug‘lik va kimyoviy moddalarni sezadi. Javob — **refleks**: chuvalchang qisqaradi yoki ta’sirdan uzoqlashadi. Kuchli ta’sirga javob tezroq va kuchliroq bo‘ladi; old uchi orqa uchidan sezgirroq.',
        'Чувствительные клетки кожи воспринимают касание, свет и химические вещества. Ответ — **рефлекс**: червь сокращается или уползает. На сильное раздражение ответ быстрее и сильнее; передний конец чувствительнее заднего.',
        'Sensory cells in the skin detect touch, light and chemicals. The answer is a **reflex**: the worm contracts or crawls away. A stronger stimulus gives a faster, bigger response; the front end is more sensitive than the back.',
      ),
      L(
        '**Ehtiyot bo‘ling:** chuvalchangni nam qog‘ozda saqlang (u teri orqali nafas oladi), ta’sir yengil bo‘lsin, tajribadan keyin tuproqqa qaytaring.',
        '**Бережно:** держите червя на влажной бумаге (он дышит кожей), раздражайте мягко, после опыта верните его в почву.',
        '**Be gentle:** keep the worm on damp paper (it breathes through its skin), stimulate lightly and return it to the soil afterwards.',
      ),
    ],
    key: 'ta’sir → teri retseptori → nerv tuguni → muskul',
    durationMin: 15, level: 'basic',
    parts: [
      P('dish', 'layers', L('Petri likopchasi', 'Чашка Петри', 'Petri dish')),
      P('paper', 'paper', L('Nam filtr qog‘oz', 'Влажная фильтровальная бумага', 'Damp filter paper'), undefined, 'dish'),
      P('worm', 'worm', L('Yomg‘ir chuvalchangi', 'Дождевой червь', 'Earthworm'), undefined, 'paper'),
      P('stick', 'pipette', L('Cho‘p (ta’sirlovchi)', 'Палочка (раздражитель)', 'Probe stick')),
      P('lens', 'eye', L('Lupa', 'Лупа', 'Hand lens')),
    ],
    measure: {
      param: {
        label: L('Ta’sir', 'Раздражитель', 'Stimulus'), symbol: '', unit: U.none, min: 0, max: 4, step: 1, initial: 0, digits: 0,
        labels: [
          L('Old uchiga yengil tegish', 'Лёгкое касание переднего конца', 'Light touch, front end'),
          L('Old uchiga kuchli tegish', 'Сильное касание переднего конца', 'Firm touch, front end'),
          L('Orqa uchiga tegish', 'Касание заднего конца', 'Touch, back end'),
          L('Fonar yorug‘ligi', 'Свет фонарика', 'Torch light'),
          L('Sirka hidli paxta', 'Вата с запахом уксуса', 'Vinegar-scented cotton'),
        ],
      },
      columns: [C('idx', '', U.idx, 0), C('short', 'ΔL', U.pct, 0), C('time', 't', U.s, 1)],
      fn: i => ({ idx: i, short: WORM[i].short, time: WORM[i].time }),
      minRows: 4,
    },
    conclusion: L(
      'Chuvalchang har qanday ta’sirga refleks bilan javob beradi. Kuchli tegishga javob eng kuchli (≈45 % qisqarish) va eng tez (0,3 s); old uchi orqa uchidan sezgir; yorug‘likka javob sekin (≈2 s), chunki uni maxsus ko‘z emas, teridagi hujayralar sezadi.',
      'Червь отвечает рефлексом на любое раздражение. На сильное касание ответ самый сильный (≈45 % сокращения) и быстрый (0,3 с); передний конец чувствительнее заднего; на свет ответ медленный (≈2 с), так как его воспринимают клетки кожи, а не глаза.',
      'The worm answers every stimulus with a reflex. A firm touch gives the biggest (≈45% shortening) and fastest (0.3 s) response; the front end is more sensitive than the back; the response to light is slow (≈2 s) because skin cells, not eyes, sense it.',
    ),
    quiz: [
      Q(L('Yomg‘ir chuvalchangining nerv sistemasi qanday tuzilgan?', 'Как устроена нервная система дождевого червя?', 'What kind of nervous system does an earthworm have?'),
        [L('Diffuz (to‘rsimon)', 'Диффузная (сетчатая)', 'Diffuse (a net)'), L('Nerv tugunli zanjir', 'Цепочка нервных узлов', 'A chain of ganglia'), L('Bosh va orqa miya', 'Головной и спинной мозг', 'Brain and spinal cord'), L('Nerv sistemasi yo‘q', 'Нет нервной системы', 'None')], 1,
        L('Har bo‘g‘imda tugun bor, ular qorin nerv zanjirini hosil qiladi.', 'В каждом сегменте узел, вместе — брюшная нервная цепочка.', 'A ganglion in each segment forms the ventral nerve cord.')),
      Q(L('Qaysi ta’sirga javob eng tez bo‘ldi?', 'На какое раздражение ответ был самым быстрым?', 'Which stimulus got the fastest response?'),
        [L('Yorug‘lik', 'Свет', 'Light'), L('Kuchli tegish', 'Сильное касание', 'Firm touch'), L('Sirka hidi', 'Запах уксуса', 'Vinegar smell'), L('Yengil tegish', 'Лёгкое касание', 'Light touch')], 1,
        L('Kuchli ta’sir ko‘proq retseptorni qo‘zg‘atadi — javob tez va kuchli.', 'Сильное раздражение возбуждает больше рецепторов — ответ быстрый и сильный.', 'A strong stimulus excites more receptors — the response is fast and strong.')),
      Q(L('Nega chuvalchangni nam qog‘ozda saqlash kerak?', 'Почему червя держат на влажной бумаге?', 'Why keep the worm on damp paper?'),
        [L('U teri orqali nafas oladi', 'Он дышит кожей', 'It breathes through its skin'), L('U suvda yashaydi', 'Он живёт в воде', 'It lives in water'), L('Qog‘ozni yeydi', 'Он ест бумагу', 'It eats paper'), L('Sovuq bo‘lishi uchun', 'Чтобы было холодно', 'To keep it cold')], 0,
        L('Quruq teri orqali kislorod o‘tmaydi.', 'Через сухую кожу кислород не проходит.', 'Oxygen cannot pass through dry skin.')),
    ],
  },

  // ───────────── 5.3 Lab: organic matter forms in the leaf ─────────────
  {
    id: 'leaf-starch', subject: 'biology', scene: 'starchLeaf', topic: '5.3', kind: 'lab', order: 6,
    title: L('Bargda organik moddalarning hosil bo‘lishi', 'Образование органических веществ в листе', 'Organic matter forms in the leaf'),
    summary: L(
      'Bargning bir qismini qora qog‘oz bilan yopib, yorug‘likda saqlaysiz, so‘ng yod bilan kraxmal qayerda hosil bo‘lganini aniqlaysiz.',
      'Закроете часть листа чёрной бумагой, выдержите на свету и йодом определите, где образовался крахмал.',
      'Cover part of a leaf with black paper, keep it in the light, then use iodine to find where starch formed.',
    ),
    task: L('Har xil yoritish vaqtida ochiq va yopiq qismdagi kraxmal miqdorini solishtiring.', 'Сравните количество крахмала в открытой и закрытой части при разном времени освещения.', 'Compare the starch in the open and covered parts after different times in the light.'),
    goals: [
      L('Fotosintezda kraxmal hosil bo‘lishini isbotlash', 'Доказать образование крахмала при фотосинтезе', 'Show that photosynthesis makes starch'),
      L('Yorug‘lik zarurligini tajribada ko‘rsatish', 'Показать опытом необходимость света', 'Show that light is needed'),
    ],
    theory: [
      L(
        '**Fotosintez** — yashil barglarda yorug‘lik energiyasi hisobiga karbonat angidrid va suvdan organik moddalar (glyukoza, so‘ng kraxmal) hosil bo‘lishi; bunda kislorod ajraladi: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂.',
        '**Фотосинтез** — образование в зелёных листьях органических веществ (глюкозы, затем крахмала) из углекислого газа и воды за счёт энергии света; выделяется кислород: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂.',
        '**Photosynthesis** makes organic matter (glucose, then starch) from carbon dioxide and water in green leaves, using light energy, and gives off oxygen: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂.',
      ),
      L(
        '**Tajriba tartibi:** o‘simlik 2–3 kun qorong‘ida saqlanadi (bargdagi kraxmal sarflanadi). Bargning bir qismi qora qog‘oz bilan yopiladi va o‘simlik yorug‘likka qo‘yiladi. So‘ng barg spirtda qaynatilib (xlorofill chiqadi, barg oqaradi), yod eritmasiga solinadi.',
        '**Ход опыта:** растение 2–3 дня держат в темноте (крахмал в листьях расходуется). Часть листа закрывают чёрной бумагой и ставят растение на свет. Затем лист кипятят в спирте (хлорофилл выходит, лист белеет) и помещают в раствор йода.',
        '**Method:** keep the plant in the dark for 2–3 days (the leaf uses up its starch). Cover part of a leaf with black paper and put the plant in the light. Then boil the leaf in alcohol (the chlorophyll comes out, the leaf turns pale) and dip it in iodine.',
      ),
      L(
        'Yod kraxmal bilan **ko‘k-qora** rang beradi. Kraxmal yo‘q joy sarg‘ish-jigarrang bo‘lib qoladi.',
        'Йод с крахмалом даёт **сине-чёрную** окраску. Там, где крахмала нет, лист остаётся желтовато-коричневым.',
        'Iodine turns **blue-black** with starch. Where there is no starch the leaf stays yellowish-brown.',
      ),
    ],
    key: '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂',
    durationMin: 20, level: 'intermediate',
    parts: [
      P('plant', 'plant', L('Pelargoniya (qorong‘ida saqlangan)', 'Пеларгония (из темноты)', 'Geranium (kept in the dark)')),
      P('paper', 'paper', L('Qora qog‘oz', 'Чёрная бумага', 'Black paper'), undefined, 'plant'),
      P('lamp', 'sun', L('Lampa (yorug‘lik)', 'Лампа (свет)', 'Lamp (light)'), undefined, 'paper'),
      P('alcohol', 'flame', L('Qaynoq spirt', 'Горячий спирт', 'Hot alcohol')),
      P('iodine', 'drop', L('Yod eritmasi', 'Раствор йода', 'Iodine solution'), undefined, 'alcohol'),
    ],
    measure: {
      param: { label: L('Yorug‘likda saqlash vaqti', 'Время на свету', 'Time in the light'), symbol: 't', unit: U.h, min: 0, max: 8, step: 2, initial: 0, digits: 0 },
      columns: [C('t', 't', U.h, 0), C('open', 'S(ochiq)', U.pct, 0), C('closed', 'S(yopiq)', U.pct, 0)],
      fn: t => ({ t, open: Math.round(100 * (1 - Math.exp(-t / 3))), closed: 0 }),
      minRows: 3,
    },
    conclusion: L(
      'Yorug‘lik tushgan qismda kraxmal hosil bo‘ldi — yod uni ko‘k-qora rangga bo‘yadi, yorug‘lik qancha uzoq tushsa, rang shuncha to‘q. Qora qog‘oz ostidagi qism bo‘yalmadi. Demak, organik moddalar bargda faqat yorug‘likda — fotosintez natijasida hosil bo‘ladi.',
      'В освещённой части образовался крахмал — йод окрасил её в сине-чёрный цвет, и чем дольше свет, тем темнее. Часть под чёрной бумагой не окрасилась. Значит, органические вещества образуются в листе только на свету — при фотосинтезе.',
      'Starch formed where light fell — iodine turned it blue-black, darker the longer the light. The part under the black paper stayed unstained. So organic matter forms in the leaf only in light — by photosynthesis.',
    ),
    quiz: [
      Q(L('Nega o‘simlik tajribadan oldin qorong‘ida saqlanadi?', 'Зачем растение перед опытом держат в темноте?', 'Why is the plant kept in the dark first?'),
        [L('Bargdagi kraxmal sarflanishi uchun', 'Чтобы израсходовался крахмал в листьях', 'So the leaf uses up its starch'), L('O‘sishi uchun', 'Чтобы оно выросло', 'So it grows'), L('Sovishi uchun', 'Чтобы оно остыло', 'So it cools'), L('Gullashi uchun', 'Чтобы оно зацвело', 'So it flowers')], 0,
        L('Aks holda kraxmal tajribadan oldin ham bo‘lardi va natija noaniq chiqardi.', 'Иначе крахмал был бы и до опыта, и результат был бы неясен.', 'Otherwise starch would already be there and the result would mean nothing.')),
      Q(L('Yod kraxmal bilan qanday rang beradi?', 'Какую окраску даёт йод с крахмалом?', 'What colour does iodine give with starch?'),
        [L('Qizil', 'Красную', 'Red'), L('Ko‘k-qora', 'Сине-чёрную', 'Blue-black'), L('Yashil', 'Зелёную', 'Green'), L('Oq', 'Белую', 'White')], 1,
        L('Bu kraxmalni aniqlovchi sifat reaksiyasi.', 'Это качественная реакция на крахмал.', 'It is the test for starch.')),
      Q(L('Nega barg spirtda qaynatiladi?', 'Зачем лист кипятят в спирте?', 'Why is the leaf boiled in alcohol?'),
        [L('Xlorofillni chiqarib, rangni yaxshi ko‘rish uchun', 'Чтобы удалить хлорофилл и лучше видеть окраску', 'To remove chlorophyll so the colour shows'), L('Kraxmal hosil qilish uchun', 'Чтобы образовался крахмал', 'To make starch'), L('Bargni yumshatish uchun', 'Чтобы лист размягчился', 'To soften it'), L('Mikroblarni o‘ldirish uchun', 'Чтобы убить микробы', 'To kill microbes')], 0,
        L('Yashil xlorofill ko‘k rangni yashirib qo‘yardi.', 'Зелёный хлорофилл маскировал бы синюю окраску.', 'Green chlorophyll would hide the blue.')),
    ],
  },

  // ───────────── 5.6 Practical: model of the digestive system ─────────────
  {
    id: 'digestive-model', subject: 'biology', scene: 'digestion', topic: '5.6', kind: 'practice', order: 7,
    title: L('Ovqat hazm qilish sistemasini modellashtirish', 'Моделирование пищеварительной системы', 'Modelling the digestive system'),
    summary: L(
      'Odam tanasi chizmasiga hazm organlarini vazifasiga qarab joylashtirib, ovqatning yo‘lini kuzatasiz.',
      'Расставите органы пищеварения на схеме тела по их функциям и проследите путь пищи.',
      'Place the digestive organs on a body outline by their jobs and follow the path of food.',
    ),
    task: L('7 ta organni ularning vazifasi yozilgan joylarga qo‘yib, hazm yo‘lini yig‘ing.', 'Соберите пищеварительный тракт: поставьте 7 органов на места с их функциями.', 'Build the digestive tract: put 7 organs on the places that name their jobs.'),
    goals: [
      L('Hazm organlarining joylashuvi va ketma-ketligini bilish', 'Знать расположение и порядок органов пищеварения', 'Know where the digestive organs are and their order'),
      L('Har bir organ vazifasini tushunish', 'Понимать функцию каждого органа', 'Understand what each organ does'),
    ],
    theory: [
      L(
        '**Hazm yo‘li:** og‘iz bo‘shlig‘i → halqum → qizilo‘ngach → oshqozon → ingichka ichak → yo‘g‘on ichak. **Hazm bezlari:** so‘lak bezlari, jigar, oshqozon osti bezi — ular hazm shiralarini ishlab chiqaradi.',
        '**Пищеварительный тракт:** ротовая полость → глотка → пищевод → желудок → тонкий кишечник → толстый кишечник. **Пищеварительные железы:** слюнные, печень, поджелудочная — выделяют пищеварительные соки.',
        '**The digestive tract:** mouth → pharynx → oesophagus → stomach → small intestine → large intestine. **Digestive glands:** salivary glands, liver and pancreas make the digestive juices.',
      ),
      L(
        'Og‘izda ovqat maydalanadi, so‘lak kraxmalni parchalay boshlaydi. Oshqozonda pepsin oqsillarni parchalaydi. Ingichka ichakda jigar o‘ti yog‘larni mayda tomchilarga ajratadi, oshqozon osti bezi shirasi barcha moddalarni hazm qiladi va oziq qonga so‘riladi. Yo‘g‘on ichakda suv so‘riladi.',
        'Во рту пища измельчается, слюна начинает расщеплять крахмал. В желудке пепсин расщепляет белки. В тонкой кишке желчь печени дробит жиры, сок поджелудочной железы переваривает все вещества, и они всасываются в кровь. В толстой кишке всасывается вода.',
        'In the mouth food is chewed and saliva starts breaking down starch. In the stomach pepsin breaks down proteins. In the small intestine bile from the liver splits fats into droplets, pancreatic juice digests everything and nutrients pass into the blood. The large intestine absorbs water.',
      ),
    ],
    key: 'og‘iz → qizilo‘ngach → oshqozon → ingichka → yo‘g‘on ichak',
    durationMin: 15, level: 'basic',
    parts: [
      P('mouth', 'food', L('Og‘iz bo‘shlig‘i', 'Ротовая полость', 'Mouth'), L('Ovqat maydalanadi, so‘lak bilan aralashadi', 'Пища измельчается и смачивается слюной', 'Food is chewed and mixed with saliva')),
      P('esoph', 'layers', L('Qizilo‘ngach', 'Пищевод', 'Oesophagus'), L('Luqmani oshqozonga o‘tkazadi', 'Проводит комок пищи в желудок', 'Moves each mouthful to the stomach')),
      P('stomach', 'beaker', L('Oshqozon', 'Желудок', 'Stomach'), L('Pepsin oqsillarni parchalaydi', 'Пепсин расщепляет белки', 'Pepsin breaks down proteins')),
      P('liver', 'drop', L('Jigar', 'Печень', 'Liver'), L('O‘t ishlab chiqaradi (yog‘larni maydalaydi)', 'Вырабатывает желчь (дробит жиры)', 'Makes bile (splits fats)')),
      P('pancreas', 'leaf', L('Oshqozon osti bezi', 'Поджелудочная железа', 'Pancreas'), L('Fermentli shira chiqaradi', 'Выделяет сок с ферментами', 'Releases enzyme-rich juice')),
      P('small', 'worm', L('Ingichka ichak', 'Тонкий кишечник', 'Small intestine'), L('Asosiy hazm va qonga so‘rilish', 'Основное переваривание и всасывание', 'Main digestion and absorption')),
      P('large', 'shell', L('Yo‘g‘on ichak', 'Толстый кишечник', 'Large intestine'), L('Suv so‘riladi', 'Всасывается вода', 'Water is absorbed')),
    ],
    observation: L(
      'Model yig‘ildi: ovqat luqmasi og‘izdan qizilo‘ngach, oshqozon va ichaklar bo‘ylab yo‘l oldi; jigar va oshqozon osti bezi o‘z shiralarini ingichka ichakka quyadi.',
      'Модель собрана: пищевой комок прошёл ото рта по пищеводу, желудку и кишечнику; печень и поджелудочная изливают соки в тонкую кишку.',
      'The model is complete: food travels from the mouth down the oesophagus, stomach and intestines; the liver and pancreas pour their juices into the small intestine.',
    ),
    conclusion: L(
      'Hazm sistemasi — hazm yo‘li va hazm bezlaridan iborat yaxlit tizim. Har bir bo‘lim o‘z vazifasini bajaradi: og‘izda maydalash, oshqozonda oqsil hazmi, ingichka ichakda asosiy hazm va so‘rilish, yo‘g‘on ichakda suv so‘rilishi.',
      'Пищеварительная система — единое целое из пищеварительного тракта и желёз. Каждый отдел делает своё: во рту — измельчение, в желудке — переваривание белков, в тонкой кишке — основное переваривание и всасывание, в толстой — всасывание воды.',
      'The digestive system is one whole: the tract plus the glands. Each part has its job: chewing in the mouth, protein digestion in the stomach, main digestion and absorption in the small intestine, water absorption in the large intestine.',
    ),
    quiz: [
      Q(L('Oziq moddalar asosan qayerda qonga so‘riladi?', 'Где в основном всасываются питательные вещества?', 'Where are most nutrients absorbed?'),
        [L('Oshqozonda', 'В желудке', 'Stomach'), L('Ingichka ichakda', 'В тонком кишечнике', 'Small intestine'), L('Qizilo‘ngachda', 'В пищеводе', 'Oesophagus'), L('Og‘izda', 'Во рту', 'Mouth')], 1,
        L('Ingichka ichak devoridagi vorsinkalar so‘rilish yuzasini juda kattalashtiradi.', 'Ворсинки тонкой кишки многократно увеличивают поверхность всасывания.', 'Villi in the small intestine greatly enlarge the absorbing surface.')),
      Q(L('O‘tni qaysi organ ishlab chiqaradi?', 'Какой орган вырабатывает желчь?', 'Which organ makes bile?'),
        [L('Oshqozon', 'Желудок', 'Stomach'), L('Jigar', 'Печень', 'Liver'), L('Yo‘g‘on ichak', 'Толстая кишка', 'Large intestine'), L('So‘lak bezi', 'Слюнная железа', 'Salivary gland')], 1,
        L('Jigar o‘ti yog‘larni mayda tomchilarga ajratadi.', 'Желчь печени дробит жиры на мелкие капли.', 'Bile from the liver splits fats into tiny droplets.')),
      Q(L('Oqsillar hazmi qayerda boshlanadi?', 'Где начинается переваривание белков?', 'Where does protein digestion begin?'),
        [L('Og‘izda', 'Во рту', 'Mouth'), L('Oshqozonda', 'В желудке', 'Stomach'), L('Yo‘g‘on ichakda', 'В толстой кишке', 'Large intestine'), L('Qizilo‘ngachda', 'В пищеводе', 'Oesophagus')], 1,
        L('Oshqozon shirasidagi pepsin oqsillarni parchalay boshlaydi.', 'Пепсин желудочного сока начинает расщеплять белки.', 'Pepsin in gastric juice starts breaking proteins down.')),
    ],
  },
]
