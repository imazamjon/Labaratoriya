/**
 * Human anatomy, grade 8 ("Odam va uning salomatligi", O. Mavlonov et al.): the textbook's 7 lab sessions.
 * Values are model data in a realistic school range (same input → same row).
 */
import { C, L, P, Q, U, type BioLab } from './types'

const BONE = [
  { m: 10, org: 33, min: 67, bend: 5 },
  { m: 6.7, org: 0, min: 100, bend: 0 },
  { m: 3.3, org: 100, min: 0, bend: 180 },
]
const SQUATS = [0, 10, 20, 30]
const LUNG = [0.5, 1.5, 1.5, 3.5]
const SALIVA_T = [0, 20, 37, 70]
const SALIVA_LEFT = [95, 55, 5, 100]
/** Per 100 g: protein, fat, carbohydrate (g). */
const FOOD = [
  { o: 8.1, y: 1.0, u: 48.8 },
  { o: 7.0, y: 1.0, u: 74.0 },
  { o: 18.9, y: 12.4, u: 0 },
  { o: 3.2, y: 3.6, u: 4.8 },
  { o: 0.4, y: 0.4, u: 9.8 },
  { o: 12.7, y: 11.5, u: 0.7 },
  { o: 15.2, y: 65.2, u: 7.0 },
]
const kcal = (f: { o: number; y: number; u: number }) => Math.round(4.1 * f.o + 9.3 * f.y + 4.1 * f.u)
const RULER_CM = [21, 16, 24, 31]
const g = 9.8

export const anatomyLabs: BioLab[] = [
  // ───────────── Lab 1 (III chapter): the chemical make-up of bone ─────────────
  {
    id: 'bone-composition', subject: 'anatomy', scene: 'bone', topic: '1', kind: 'lab', order: 1,
    title: L('Suyakning kimyoviy tarkibi va xossalari', 'Химический состав и свойства кости', 'The chemical make-up and properties of bone'),
    summary: L(
      'Tabiiy, kuydirilgan va kislotada saqlangan suyakni tortib, egib ko‘rasiz — mustahkamlik va egiluvchanlik nimaga bog‘liqligini aniqlaysiz.',
      'Взвесите и попробуете согнуть обычную, прокалённую и выдержанную в кислоте кость — узнаете, от чего зависят твёрдость и упругость.',
      'Weigh and bend a normal, a burnt and an acid-soaked bone to find what makes bone hard and what makes it flexible.',
    ),
    task: L('Uch xil suyakning massasi, tarkibi va egilish burchagini jadvalga yozing.', 'Запишите массу, состав и угол изгиба трёх костей.', 'Record the mass, make-up and bend angle of the three bones.'),
    goals: [
      L('Suyakning organik va mineral moddalarini bilish', 'Знать органические и минеральные вещества кости', 'Know bone’s organic and mineral parts'),
      L('Har bir modda suyakka qanday xossa berishini aniqlash', 'Определить, какое свойство даёт каждое вещество', 'Find which property each part gives'),
    ],
    theory: [
      L(
        'Suyak tarkibining ≈1/3 qismi **organik modda** — ossein (kollagen tolalari), ≈2/3 qismi **mineral moddalar** — asosan kalsiy fosfat va kalsiy karbonat.',
        'Около 1/3 кости — **органическое вещество** оссеин (коллагеновые волокна), около 2/3 — **минеральные вещества**, в основном фосфат и карбонат кальция.',
        'About 1/3 of bone is **organic matter** — ossein (collagen fibres) — and about 2/3 is **mineral**, mostly calcium phosphate and carbonate.',
      ),
      L(
        '**Kuydirilganda** organik modda yonib ketadi — suyak shaklini saqlaydi, ammo mo‘rt bo‘lib, ushatilsa uqalanadi. **Xlorid kislotada** mineral tuzlar eriydi — suyak shunchalik egiluvchan bo‘ladiki, uni tugun qilib bog‘lash mumkin.',
        'При **прокаливании** органическое вещество сгорает — кость сохраняет форму, но становится хрупкой и крошится. В **соляной кислоте** растворяются минеральные соли — кость становится настолько гибкой, что её можно завязать узлом.',
        '**Burning** destroys the organic matter — the bone keeps its shape but becomes brittle and crumbles. In **hydrochloric acid** the mineral salts dissolve — the bone becomes so flexible it can be tied in a knot.',
      ),
      L(
        'Bolalarda organik modda ko‘p — suyaklari egiluvchan; keksalarda mineral ko‘payadi — suyaklar mo‘rt, oson sinadi. **Xavfsizlik:** kislota va alanga bilan faqat o‘qituvchi kuzatuvida ishlang.',
        'У детей больше органических веществ — кости гибкие; у пожилых больше минеральных — кости хрупкие. **Безопасность:** с кислотой и пламенем работайте только под наблюдением учителя.',
        'Children have more organic matter — their bones bend; older people have more mineral — their bones are brittle. **Safety:** use acid and flame only with a teacher.',
      ),
    ],
    key: 'organik ≈ 1/3 · mineral ≈ 2/3',
    durationMin: 15, level: 'basic',
    parts: [
      P('bones', 'bone', L('Suyak namunalari', 'Образцы кости', 'Bone samples')),
      P('scale', 'scale', L('Tarozi', 'Весы', 'Balance')),
      P('burner', 'flame', L('Spirt lampa', 'Спиртовка', 'Spirit lamp')),
      P('acid', 'beaker', L('Xlorid kislota (10 %)', 'Соляная кислота (10 %)', 'Hydrochloric acid (10%)')),
      P('tongs', 'hand', L('Tigel qisqichi', 'Тигельные щипцы', 'Crucible tongs'), undefined, 'burner'),
    ],
    measure: {
      param: {
        label: L('Namuna', 'Образец', 'Sample'), symbol: '', unit: U.none, min: 0, max: 2, step: 1, initial: 0, digits: 0,
        labels: [L('Tabiiy suyak', 'Обычная кость', 'Normal bone'), L('Kuydirilgan', 'Прокалённая', 'Burnt'), L('Kislotada saqlangan', 'После кислоты', 'Acid-soaked')],
      },
      columns: [C('idx', '', U.idx, 0), C('m', 'm', U.g, 1), C('org', 'org.', U.pct, 0), C('min', 'min.', U.pct, 0), C('bend', 'α', U.deg, 0)],
      fn: i => ({ idx: i, ...BONE[i] }),
      minRows: 3,
    },
    conclusion: L(
      '10 g suyakdan kuydirgach 6,7 g (mineral qism), kislotadan keyin 3,3 g (organik qism) qoldi. Mineral moddalar suyakka **qattiqlik**, organik moddalar esa **egiluvchanlik** beradi. Ikkalasi birga bo‘lgani uchun tirik suyak ham mustahkam, ham chidamli.',
      'Из 10 г кости после прокаливания осталось 6,7 г (минеральная часть), после кислоты — 3,3 г (органическая часть). Минеральные вещества дают кости **твёрдость**, органические — **упругость**. Вместе они делают живую кость прочной и выносливой.',
      'From 10 g of bone, 6.7 g (the mineral part) was left after burning and 3.3 g (the organic part) after acid. Minerals give bone **hardness**, organic matter gives **flexibility**; together they make living bone strong and tough.',
    ),
    quiz: [
      Q(L('Kuydirilgan suyak qanday bo‘lib qoladi?', 'Какой становится прокалённая кость?', 'What is a burnt bone like?'),
        [L('Egiluvchan', 'Гибкой', 'Flexible'), L('Mo‘rt, uqalanadigan', 'Хрупкой, крошится', 'Brittle, it crumbles'), L('Og‘irroq', 'Тяжелее', 'Heavier'), L('Yumshoq', 'Мягкой', 'Soft')], 1,
        L('Organik modda yonib ketgani uchun egiluvchanlik yo‘qoladi.', 'Органическое вещество сгорело, и упругость пропала.', 'The organic matter has burnt away, so the flexibility is gone.')),
      Q(L('Kislota suyakdan nimani chiqarib yuboradi?', 'Что кислота удаляет из кости?', 'What does acid remove from bone?'),
        [L('Mineral tuzlarni', 'Минеральные соли', 'The mineral salts'), L('Osseinni', 'Оссеин', 'Ossein'), L('Suvni', 'Воду', 'Water'), L('Ilikni', 'Костный мозг', 'Marrow')], 0,
        L('Kalsiy tuzlari kislotada eriydi — suyak egiluvchan bo‘lib qoladi.', 'Соли кальция растворяются в кислоте — кость становится гибкой.', 'Calcium salts dissolve in acid — the bone turns flexible.')),
      Q(L('Nega keksalarning suyaklari oson sinadi?', 'Почему кости пожилых легче ломаются?', 'Why do older people’s bones break more easily?'),
        [L('Organik modda ko‘payadi', 'Больше органических веществ', 'More organic matter'), L('Mineral moddalar ulushi ortadi', 'Больше доля минеральных веществ', 'A bigger share of minerals'), L('Suyak yo‘qoladi', 'Кость исчезает', 'Bone disappears'), L('Suyakda suv ko‘payadi', 'Больше воды', 'More water')], 1,
        L('Organik qism kamaygani uchun suyak mo‘rt bo‘ladi.', 'Органической части меньше, и кость хрупкая.', 'With less organic part the bone is brittle.')),
    ],
  },

  // ───────────── Lab 2 (V chapter): exercise and the heart ─────────────
  {
    id: 'exercise-pulse', subject: 'anatomy', scene: 'pulse', topic: '2', kind: 'lab', order: 2,
    title: L('Jismoniy mashqlarning yurak faoliyatiga ta’siri', 'Влияние физических упражнений на работу сердца', 'How exercise affects the heart'),
    summary: L(
      'Har xil sonli o‘tirib-turishdan keyin pulsni sanaysiz va u qancha vaqtda tiklanishini o‘lchaysiz.',
      'Посчитаете пульс после разного числа приседаний и измерите, за сколько он восстанавливается.',
      'Count the pulse after different numbers of squats and time how long it takes to recover.',
    ),
    task: L('0, 10, 20 va 30 o‘tirib-turishdan keyingi puls va tiklanish vaqtini yozing.', 'Запишите пульс и время восстановления после 0, 10, 20 и 30 приседаний.', 'Record the pulse and recovery time after 0, 10, 20 and 30 squats.'),
    goals: [
      L('Pulsni to‘g‘ri sanashni o‘rganish', 'Научиться правильно считать пульс', 'Learn to take a pulse'),
      L('Yuklama va yurak ishi orasidagi bog‘liqlikni topish', 'Найти связь нагрузки и работы сердца', 'Link effort to the heart’s work'),
    ],
    theory: [
      L(
        '**Puls** — yurak qisqarganda arteriya devorining ritmik tebranishi. U bilak (bilak arteriyasi) yoki bo‘yin (uyqu arteriyasi) da sanaladi: 15 s dagi zarbalar soni 4 ga ko‘paytiriladi.',
        '**Пульс** — ритмичные толчки стенки артерии при сокращении сердца. Его считают на запястье (лучевая артерия) или шее (сонная артерия): число ударов за 15 с умножают на 4.',
        'The **pulse** is the rhythmic push of an artery wall each time the heart beats. Take it at the wrist (radial artery) or neck (carotid): count beats for 15 s and multiply by 4.',
      ),
      L(
        'Tinch holatda o‘smirning pulsi 70–80 zarba/daq. Jismoniy ish vaqtida muskullarga ko‘proq kislorod kerak — yurak tezroq uradi. Chiniqqan odamda puls dam olgach tez tiklanadi.',
        'В покое пульс подростка 70–80 уд/мин. При работе мышцам нужно больше кислорода — сердце бьётся чаще. У тренированного человека пульс после нагрузки быстро восстанавливается.',
        'A teenager’s resting pulse is 70–80 bpm. During work the muscles need more oxygen, so the heart beats faster. In a fit person the pulse recovers quickly after effort.',
      ),
      L(
        '**Diqqat:** yurak og‘rig‘i yoki bosh aylanishi bo‘lsa, mashqni darhol to‘xtating.',
        '**Внимание:** при боли в сердце или головокружении сразу прекратите упражнение.',
        '**Caution:** stop at once if you feel chest pain or dizziness.',
      ),
    ],
    key: 'puls = zarbalar(15 s) × 4',
    durationMin: 15, level: 'basic',
    parts: [
      P('stopwatch', 'stopwatch', L('Sekundomer', 'Секундомер', 'Stopwatch')),
      P('chair', 'chair', L('Stul', 'Стул', 'Chair')),
      P('mat', 'layers', L('Gilamcha', 'Коврик', 'Mat')),
      P('notebook', 'table', L('Kuzatuv daftari', 'Дневник наблюдений', 'Log book')),
    ],
    measure: {
      param: { label: L('O‘tirib-turishlar soni', 'Число приседаний', 'Number of squats'), symbol: 'n', unit: U.pcs, min: 0, max: 30, step: 10, initial: 0, digits: 0 },
      columns: [C('n', 'n', U.pcs, 0), C('p15', 'N(15 s)', U.pcs, 0), C('pulse', 'P', U.bpm, 0), C('rec', 't', U.s, 0)],
      fn: n => { const pulse = 72 + 1.6 * n; return { n, p15: pulse / 4, pulse, rec: [0, 60, 100, 150][SQUATS.indexOf(n)] ?? 0 } },
      minRows: 3,
    },
    conclusion: L(
      'Yuklama ortishi bilan puls ortdi: tinch holatda 72, 30 o‘tirib-turishdan keyin 120 zarba/daq. Yuklama qancha katta bo‘lsa, puls tiklanishiga shuncha ko‘p vaqt kerak (2,5 daqiqagacha). Muntazam mashq yurakni chiniqtiradi — tiklanish tezlashadi.',
      'С ростом нагрузки пульс вырос: 72 в покое, 120 уд/мин после 30 приседаний. Чем больше нагрузка, тем дольше восстанавливается пульс (до 2,5 мин). Регулярные упражнения тренируют сердце — восстановление ускоряется.',
      'The pulse rose with the load: 72 at rest, 120 bpm after 30 squats. The bigger the load, the longer the pulse takes to recover (up to 2.5 min). Regular exercise trains the heart and speeds up recovery.',
    ),
    quiz: [
      Q(L('15 soniyada 20 zarba sanaldi. Puls qancha?', 'За 15 с насчитали 20 ударов. Каков пульс?', '20 beats in 15 s. What is the pulse?'),
        [L('20', '20', '20'), L('60', '60', '60'), L('80', '80', '80'), L('35', '35', '35')], 2,
        L('20 × 4 = 80 zarba/daq.', '20 × 4 = 80 уд/мин.', '20 × 4 = 80 bpm.')),
      Q(L('Jismoniy ishda yurak nega tezroq uradi?', 'Почему при работе сердце бьётся чаще?', 'Why does the heart beat faster during exercise?'),
        [L('Muskullarga ko‘proq kislorod kerak', 'Мышцам нужно больше кислорода', 'Muscles need more oxygen'), L('Qon kamayadi', 'Крови становится меньше', 'There is less blood'), L('Yurak charchaydi', 'Сердце устаёт', 'The heart is tired'), L('Harorat pasayadi', 'Температура падает', 'Temperature falls')], 0,
        L('Qon kislorod va oziqni tezroq yetkazishi kerak.', 'Кровь должна быстрее доставлять кислород и питательные вещества.', 'Blood must deliver oxygen and food faster.')),
      Q(L('Chiniqqan odamning pulsi yuklamadan keyin...', 'У тренированного человека пульс после нагрузки...', 'After effort a fit person’s pulse...'),
        [L('sekin tiklanadi', 'восстанавливается медленно', 'recovers slowly'), L('tez tiklanadi', 'быстро восстанавливается', 'recovers quickly'), L('to‘xtaydi', 'останавливается', 'stops'), L('o‘zgarmaydi', 'не меняется', 'does not change')], 1,
        L('Chiniqqan yurak bir qisqarishda ko‘proq qon haydaydi.', 'Тренированное сердце за удар выталкивает больше крови.', 'A trained heart pumps more blood per beat.')),
    ],
  },

  // ───────────── Lab 3 (VI chapter): vital capacity of the lungs ─────────────
  {
    id: 'vital-capacity', subject: 'anatomy', scene: 'spirometer', topic: '3', kind: 'lab', order: 3,
    title: L('O‘pkaning tiriklik sig‘imini aniqlash', 'Определение жизненной ёмкости лёгких', 'Measuring the vital capacity of the lungs'),
    summary: L(
      'Spirometr bilan nafas hajmi va qo‘shimcha hajmlarni o‘lchab, o‘pkaning tiriklik sig‘imini hisoblaysiz.',
      'Измерите спирометром дыхательный и резервные объёмы и вычислите жизненную ёмкость лёгких.',
      'Measure the tidal and reserve volumes with a spirometer and work out the vital capacity.',
    ),
    task: L('To‘rtta hajmni o‘lchang va TSS = NH + QNO + QNCh ekanini tekshiring.', 'Измерьте четыре объёма и проверьте, что ЖЁЛ = ДО + РОвд + РОвыд.', 'Measure the four volumes and check that VC = TV + IRV + ERV.'),
    goals: [
      L('O‘pka hajmlarini bilish', 'Знать объёмы лёгких', 'Know the lung volumes'),
      L('Spirometr bilan ishlashni o‘rganish', 'Научиться работать со спирометром', 'Learn to use a spirometer'),
    ],
    theory: [
      L(
        '**Nafas hajmi (NH)** — tinch nafasda olinadigan havo, ≈0,5 l. **Qo‘shimcha nafas olish hajmi** — tinch nafasdan keyin yana chuqur olish mumkin bo‘lgan havo, ≈1,5 l. **Qo‘shimcha nafas chiqarish hajmi** — tinch nafas chiqarishdan keyin yana chiqarish mumkin bo‘lgan havo, ≈1,5 l.',
        '**Дыхательный объём (ДО)** — воздух при спокойном вдохе, ≈0,5 л. **Резервный объём вдоха** — сколько можно дополнительно вдохнуть, ≈1,5 л. **Резервный объём выдоха** — сколько можно дополнительно выдохнуть, ≈1,5 л.',
        '**Tidal volume (TV)** — air in a quiet breath, ≈0.5 L. **Inspiratory reserve** — the extra you can breathe in, ≈1.5 L. **Expiratory reserve** — the extra you can breathe out, ≈1.5 L.',
      ),
      L(
        '**O‘pkaning tiriklik sig‘imi (TSS)** — eng chuqur nafas olgandan keyin chiqarish mumkin bo‘lgan eng ko‘p havo: TSS = NH + QNO + QNCh ≈ 3,5 l. Sportchilarda u 5–6 l gacha yetadi.',
        '**Жизненная ёмкость лёгких (ЖЁЛ)** — наибольший объём воздуха, который можно выдохнуть после самого глубокого вдоха: ЖЁЛ = ДО + РОвд + РОвыд ≈ 3,5 л. У спортсменов — до 5–6 л.',
        '**Vital capacity (VC)** — the most air you can breathe out after the deepest breath in: VC = TV + IRV + ERV ≈ 3.5 L. Athletes reach 5–6 L.',
      ),
      L(
        '**Gigiyena:** spirometr mundshtugini har bir o‘quvchidan oldin spirtli paxta bilan arting.',
        '**Гигиена:** мундштук спирометра протирайте спиртовой ватой перед каждым учеником.',
        '**Hygiene:** wipe the mouthpiece with alcohol-soaked cotton before each student.',
      ),
    ],
    key: 'TSS = NH + QNO + QNCh',
    durationMin: 15, level: 'intermediate',
    parts: [
      P('spiro', 'lungs', L('Spirometr', 'Спирометр', 'Spirometer')),
      P('mouth', 'testtube', L('Mundshtuk', 'Мундштук', 'Mouthpiece'), undefined, 'spiro'),
      P('alcohol', 'drop', L('Spirt va paxta', 'Спирт и вата', 'Alcohol and cotton')),
      P('clip', 'hand', L('Burun qisqichi', 'Носовой зажим', 'Nose clip')),
    ],
    measure: {
      param: {
        label: L('O‘lchanadigan hajm', 'Измеряемый объём', 'Volume measured'), symbol: '', unit: U.none, min: 0, max: 3, step: 1, initial: 0, digits: 0,
        labels: [
          L('Nafas hajmi (tinch)', 'Дыхательный объём', 'Tidal volume'),
          L('Qo‘shimcha nafas chiqarish', 'Резервный объём выдоха', 'Expiratory reserve'),
          L('Qo‘shimcha nafas olish', 'Резервный объём вдоха', 'Inspiratory reserve'),
          L('Tiriklik sig‘imi (TSS)', 'ЖЁЛ', 'Vital capacity'),
        ],
      },
      columns: [C('idx', '', U.idx, 0), C('v', 'V', U.l, 1)],
      fn: i => ({ idx: i, v: LUNG[i] }),
      minRows: 4,
    },
    conclusion: L(
      'Nafas hajmi 0,5 l, qo‘shimcha nafas chiqarish va olish hajmlari 1,5 l dan. Ularning yig‘indisi 3,5 l — spirometrda to‘g‘ridan-to‘g‘ri o‘lchangan tiriklik sig‘imiga teng. Tinch nafasda o‘pka imkoniyatining atigi ≈1/7 qismi ishlatiladi.',
      'Дыхательный объём 0,5 л, резервные объёмы вдоха и выдоха — по 1,5 л. Их сумма 3,5 л совпадает с ЖЁЛ, измеренной спирометром напрямую. При спокойном дыхании используется лишь ≈1/7 возможностей лёгких.',
      'Tidal volume is 0.5 L and each reserve 1.5 L. Their sum, 3.5 L, matches the vital capacity measured directly. Quiet breathing uses only about 1/7 of what the lungs can do.',
    ),
    quiz: [
      Q(L('Tinch nafasda qancha havo olinadi?', 'Сколько воздуха при спокойном вдохе?', 'How much air is in a quiet breath?'),
        [L('≈0,5 l', '≈0,5 л', '≈0.5 L'), L('≈3,5 l', '≈3,5 л', '≈3.5 L'), L('≈1,5 l', '≈1,5 л', '≈1.5 L'), L('≈6 l', '≈6 л', '≈6 L')], 0,
        L('Bu nafas hajmi.', 'Это дыхательный объём.', 'That is the tidal volume.')),
      Q(L('TSS qanday hisoblanadi?', 'Как вычисляют ЖЁЛ?', 'How is VC worked out?'),
        [L('NH × 2', 'ДО × 2', 'TV × 2'), L('NH + QNO + QNCh', 'ДО + РОвд + РОвыд', 'TV + IRV + ERV'), L('QNO − QNCh', 'РОвд − РОвыд', 'IRV − ERV'), L('Faqat NH', 'Только ДО', 'TV only')], 1,
        L('0,5 + 1,5 + 1,5 = 3,5 l.', '0,5 + 1,5 + 1,5 = 3,5 л.', '0.5 + 1.5 + 1.5 = 3.5 L.')),
      Q(L('Kimlarda TSS katta bo‘ladi?', 'У кого ЖЁЛ больше?', 'Who has a larger VC?'),
        [L('Chekuvchilarda', 'У курящих', 'Smokers'), L('Sportchilarda', 'У спортсменов', 'Athletes'), L('Kam harakat qiluvchilarda', 'У малоподвижных', 'Inactive people'), L('Hammada bir xil', 'У всех одинакова', 'Everyone the same')], 1,
        L('Muntazam mashq nafas muskullarini kuchaytiradi.', 'Тренировки укрепляют дыхательные мышцы.', 'Training strengthens the breathing muscles.')),
    ],
  },

  // ───────────── Lab 4 (VII chapter): saliva acts on starch ─────────────
  {
    id: 'saliva-starch', subject: 'anatomy', scene: 'saliva', topic: '4', kind: 'lab', order: 4,
    title: L('So‘lakning kraxmalga ta’sirini o‘rganish', 'Действие слюны на крахмал', 'How saliva acts on starch'),
    summary: L(
      'Kraxmal kleysteriga so‘lak qo‘shib, uni turli haroratda saqlaysiz va yod bilan qancha kraxmal qolganini aniqlaysiz.',
      'Добавите слюну к крахмальному клейстеру, выдержите при разной температуре и йодом определите, сколько крахмала осталось.',
      'Add saliva to starch paste, keep it at different temperatures and use iodine to see how much starch is left.',
    ),
    task: L('4 xil haroratda 10 daqiqadan keyin qolgan kraxmal miqdorini solishtiring.', 'Сравните остаток крахмала через 10 минут при 4 температурах.', 'Compare the starch left after 10 minutes at 4 temperatures.'),
    goals: [
      L('So‘lak fermenti — amilaza ta’sirini kuzatish', 'Наблюдать действие фермента слюны — амилазы', 'Watch the salivary enzyme amylase at work'),
      L('Ferment uchun eng qulay haroratni topish', 'Найти оптимальную температуру фермента', 'Find the enzyme’s best temperature'),
    ],
    theory: [
      L(
        'So‘lakda **amilaza** fermenti bor: u kraxmalni shirin ta’mli maltozaga parchalaydi. Shuning uchun nonni uzoq chaynasangiz, shirin tuyiladi.',
        'В слюне есть фермент **амилаза**: он расщепляет крахмал до сладкой мальтозы. Поэтому хлеб при долгом жевании кажется сладким.',
        'Saliva contains the enzyme **amylase**, which breaks starch into sweet maltose — that is why bread tastes sweet if you chew it long.',
      ),
      L(
        'Fermentlar tana haroratida — **37 °C** da eng faol. Sovuqda ular sekin ishlaydi, 60–70 °C dan yuqorida esa oqsil tuzilishi buziladi va ferment butunlay ishdan chiqadi.',
        'Ферменты активнее всего при температуре тела — **37 °C**. На холоде они работают медленно, а выше 60–70 °C белок разрушается, и фермент перестаёт работать.',
        'Enzymes work best at body temperature, **37 °C**. In the cold they are slow; above 60–70 °C the protein is destroyed and the enzyme stops working.',
      ),
      L(
        'Kraxmal qolgan bo‘lsa, yod **ko‘k** rang beradi; kraxmal parchalangan bo‘lsa, eritma **sarg‘ish** bo‘lib qoladi.',
        'Если крахмал остался, йод даёт **синюю** окраску; если расщеплён — раствор остаётся **жёлтым**.',
        'If starch is left, iodine turns **blue**; if it has been broken down the mixture stays **yellow**.',
      ),
    ],
    key: 'kraxmal —(amilaza, 37 °C)→ maltoza',
    durationMin: 15, level: 'intermediate',
    parts: [
      P('tube', 'testtube', L('Probirka', 'Пробирка', 'Test tube')),
      P('starch', 'drop', L('Kraxmal kleysteri', 'Крахмальный клейстер', 'Starch paste'), undefined, 'tube'),
      P('saliva', 'pipette', L('So‘lak', 'Слюна', 'Saliva'), undefined, 'starch'),
      P('bath', 'thermometer', L('Suv hammomi va termometr', 'Водяная баня и термометр', 'Water bath and thermometer')),
      P('iodine', 'drop', L('Yod eritmasi', 'Раствор йода', 'Iodine solution'), undefined, 'saliva'),
    ],
    measure: {
      param: {
        label: L('Suv hammomi harorati', 'Температура бани', 'Bath temperature'), symbol: 'T', unit: U.C, min: 0, max: 3, step: 1, initial: 0, digits: 0,
        labels: [L('0 °C (muz)', '0 °C (лёд)', '0 °C (ice)'), L('20 °C', '20 °C', '20 °C'), L('37 °C', '37 °C', '37 °C'), L('70 °C', '70 °C', '70 °C')],
      },
      columns: [C('T', 'T', U.C, 0), C('left', 'kraxmal', U.pct, 0)],
      fn: i => ({ T: SALIVA_T[i], left: SALIVA_LEFT[i] }),
      minRows: 4,
    },
    conclusion: L(
      '37 °C da 10 daqiqada kraxmalning ≈95 % i parchalandi — yod rangi deyarli o‘zgarmadi (sarg‘ish). 0 °C da ferment juda sekin ishladi, 70 °C da esa butunlay ishdan chiqdi — eritma to‘q ko‘k. So‘lak amilazasi tana haroratida eng faol.',
      'При 37 °C за 10 минут расщепилось ≈95 % крахмала — йод почти не окрасил смесь (жёлтая). При 0 °C фермент работал очень медленно, а при 70 °C разрушился — раствор тёмно-синий. Амилаза слюны активнее всего при температуре тела.',
      'At 37 °C about 95% of the starch was broken down in 10 minutes — iodine barely coloured it (yellow). At 0 °C the enzyme was very slow and at 70 °C it was destroyed — deep blue. Salivary amylase works best at body temperature.',
    ),
    quiz: [
      Q(L('So‘lakdagi qaysi ferment kraxmalni parchalaydi?', 'Какой фермент слюны расщепляет крахмал?', 'Which salivary enzyme breaks down starch?'),
        [L('Pepsin', 'Пепсин', 'Pepsin'), L('Amilaza', 'Амилаза', 'Amylase'), L('Lipaza', 'Липаза', 'Lipase'), L('Tripsin', 'Трипсин', 'Trypsin')], 1,
        L('Amilaza kraxmalni maltozaga parchalaydi.', 'Амилаза расщепляет крахмал до мальтозы.', 'Amylase breaks starch into maltose.')),
      Q(L('Ferment qaysi haroratda eng faol?', 'При какой температуре фермент активнее всего?', 'At what temperature is the enzyme most active?'),
        [L('0 °C', '0 °C', '0 °C'), L('20 °C', '20 °C', '20 °C'), L('37 °C', '37 °C', '37 °C'), L('70 °C', '70 °C', '70 °C')], 2,
        L('Tana harorati — fermentlar uchun eng qulay.', 'Температура тела — оптимальная для ферментов.', 'Body temperature suits the enzymes best.')),
      Q(L('70 °C dagi probirkada yod qanday rang berdi?', 'Какой цвет дал йод в пробирке при 70 °C?', 'What colour did iodine give in the 70 °C tube?'),
        [L('Sarg‘ish', 'Жёлтый', 'Yellow'), L('Ko‘k', 'Синий', 'Blue'), L('Qizil', 'Красный', 'Red'), L('Rangsiz', 'Бесцветный', 'Colourless')], 1,
        L('Ferment buzilgan — kraxmal parchalanmay qolgan.', 'Фермент разрушен — крахмал остался.', 'The enzyme was destroyed, so the starch remained.')),
    ],
  },

  // ───────────── Lab 5 (VIII chapter): food and energy ─────────────
  {
    id: 'food-energy', subject: 'anatomy', scene: 'diet', topic: '5', kind: 'lab', order: 5,
    title: L('Oziq-ovqat tarkibi va energiya qiymatini aniqlash', 'Состав и энергетическая ценность пищи', 'Food make-up and energy value'),
    summary: L(
      'Turli mahsulotlarning 100 g idagi oqsil, yog‘ va uglevod miqdoridan ularning energiya qiymatini hisoblaysiz.',
      'По содержанию белков, жиров и углеводов в 100 г разных продуктов вычислите их энергетическую ценность.',
      'Work out the energy value of different foods from the protein, fat and carbohydrate in 100 g.',
    ),
    task: L('Kamida 4 ta mahsulotning energiya qiymatini hisoblab, solishtiring.', 'Вычислите и сравните энергетическую ценность не меньше 4 продуктов.', 'Work out and compare the energy value of at least 4 foods.'),
    goals: [
      L('Oziq moddalarning energiya qiymatini bilish', 'Знать энергетическую ценность питательных веществ', 'Know the energy value of nutrients'),
      L('Ratsion tuzish asoslarini o‘rganish', 'Освоить основы составления рациона', 'Learn the basics of planning a diet'),
    ],
    theory: [
      L(
        'Organizmda 1 g **oqsil** va 1 g **uglevod** parchalanganda ≈4,1 kkal, 1 g **yog‘** parchalanganda ≈9,3 kkal energiya ajraladi.',
        'При расщеплении 1 г **белка** и 1 г **углеводов** выделяется ≈4,1 ккал, 1 г **жира** — ≈9,3 ккал.',
        'Breaking down 1 g of **protein** or **carbohydrate** releases ≈4.1 kcal, and 1 g of **fat** ≈9.3 kcal.',
      ),
      L(
        'Mahsulotning energiya qiymati: **E = 4,1·oqsil + 9,3·yog‘ + 4,1·uglevod**. 13–15 yoshli o‘smirga kuniga ≈2500–2900 kkal kerak. Ratsionda oqsil, yog‘ va uglevod nisbati taxminan 1 : 1 : 4 bo‘lishi tavsiya etiladi.',
        'Энергетическая ценность продукта: **E = 4,1·белки + 9,3·жиры + 4,1·углеводы**. Подростку 13–15 лет нужно ≈2500–2900 ккал в сутки. Рекомендуемое соотношение белков, жиров и углеводов — около 1 : 1 : 4.',
        'A food’s energy value: **E = 4.1·protein + 9.3·fat + 4.1·carbs**. A 13–15-year-old needs about 2500–2900 kcal a day. A protein : fat : carbs ratio of about 1 : 1 : 4 is recommended.',
      ),
    ],
    key: 'E = 4,1·O + 9,3·Y + 4,1·U',
    durationMin: 15, level: 'intermediate',
    parts: [
      P('scale', 'scale', L('Tarozi', 'Весы', 'Kitchen scale')),
      P('plate', 'layers', L('Likopcha', 'Тарелка', 'Plate'), undefined, 'scale'),
      P('table', 'table', L('Tarkib jadvali', 'Таблица состава', 'Nutrition table')),
      P('calc', 'calculator', L('Kalkulyator', 'Калькулятор', 'Calculator')),
    ],
    measure: {
      param: {
        label: L('Mahsulot (100 g)', 'Продукт (100 г)', 'Food (100 g)'), symbol: '', unit: U.none, min: 0, max: 6, step: 1, initial: 0, digits: 0,
        labels: [
          L('Bug‘doy noni', 'Пшеничный хлеб', 'Wheat bread'), L('Guruch', 'Рис', 'Rice'), L('Mol go‘shti', 'Говядина', 'Beef'),
          L('Sut', 'Молоко', 'Milk'), L('Olma', 'Яблоко', 'Apple'), L('Tuxum', 'Яйцо', 'Egg'), L('Yong‘oq', 'Грецкий орех', 'Walnut'),
        ],
      },
      columns: [C('idx', '', L('Mahsulot', 'Продукт', 'Food'), 0), C('o', 'O', U.g, 1), C('y', 'Y', U.g, 1), C('u', 'U', U.g, 1), C('e', 'E', U.kcal, 0)],
      fn: i => ({ idx: i, ...FOOD[i], e: kcal(FOOD[i]) }),
      minRows: 4,
    },
    conclusion: L(
      'Eng ko‘p energiya yong‘oqda (≈700 kkal) — unda yog‘ ko‘p, yog‘ esa uglevoddan 2 marta ko‘p energiya beradi. Olma va sutda energiya kam (≈45–65 kkal), lekin vitamin va suv bor. Go‘sht va tuxum — oqsil manbai, non va guruch — uglevod manbai. Sog‘lom ratsion turli mahsulotlardan tuziladi.',
      'Больше всего энергии в орехе (≈700 ккал) — в нём много жира, а жир даёт вдвое больше энергии, чем углеводы. В яблоке и молоке энергии мало (≈45–65 ккал), но есть витамины и вода. Мясо и яйца — источник белка, хлеб и рис — углеводов. Здоровый рацион составляют из разных продуктов.',
      'Walnuts give the most energy (≈700 kcal) — they are rich in fat, which gives twice the energy of carbohydrate. Apple and milk are low (≈45–65 kcal) but bring vitamins and water. Meat and eggs supply protein, bread and rice carbohydrate. A healthy diet mixes many foods.',
    ),
    quiz: [
      Q(L('1 g yog‘ parchalanganda qancha energiya ajraladi?', 'Сколько энергии даёт 1 г жира?', 'How much energy does 1 g of fat give?'),
        [L('4,1 kkal', '4,1 ккал', '4.1 kcal'), L('9,3 kkal', '9,3 ккал', '9.3 kcal'), L('1 kkal', '1 ккал', '1 kcal'), L('17 kkal', '17 ккал', '17 kcal')], 1,
        L('Yog‘ eng energiyaga boy oziq modda.', 'Жир — самое энергоёмкое питательное вещество.', 'Fat is the most energy-rich nutrient.')),
      Q(L('Qaysi mahsulot asosiy oqsil manbai?', 'Какой продукт — главный источник белка?', 'Which food is the main protein source?'),
        [L('Olma', 'Яблоко', 'Apple'), L('Mol go‘shti', 'Говядина', 'Beef'), L('Guruch', 'Рис', 'Rice'), L('Sut yog‘i', 'Сливочное масло', 'Butter')], 1,
        L('100 g go‘shtda ≈19 g oqsil bor.', 'В 100 г мяса ≈19 г белка.', '100 g of beef has about 19 g of protein.')),
      Q(L('10 g oqsil, 5 g yog‘ va 20 g uglevodli taomning energiyasi qancha?', 'Какова энергия блюда: 10 г белка, 5 г жира, 20 г углеводов?', 'Energy of a dish with 10 g protein, 5 g fat and 20 g carbs?'),
        [L('≈170 kkal', '≈170 ккал', '≈170 kcal'), L('≈35 kkal', '≈35 ккал', '≈35 kcal'), L('≈500 kkal', '≈500 ккал', '≈500 kcal'), L('≈90 kkal', '≈90 ккал', '≈90 kcal')], 0,
        L('4,1·10 + 9,3·5 + 4,1·20 = 41 + 46,5 + 82 ≈ 170.', '4,1·10 + 9,3·5 + 4,1·20 = 41 + 46,5 + 82 ≈ 170.', '4.1·10 + 9.3·5 + 4.1·20 = 41 + 46.5 + 82 ≈ 170.')),
    ],
  },

  // ───────────── Lab 6 (X chapter): nervous system — reaction time ─────────────
  {
    id: 'reaction-time', subject: 'anatomy', scene: 'reaction', topic: '6', kind: 'lab', order: 6,
    title: L('Nerv sistemasi: reaksiya vaqtini aniqlash', 'Нервная система: определение времени реакции', 'Nervous system: measuring reaction time'),
    summary: L(
      'Tushib ketayotgan chizg‘ichni ushlab qolib, u qancha masofa tushganidan reaksiya vaqtingizni hisoblaysiz.',
      'Поймаете падающую линейку и по пройденному ею расстоянию вычислите время своей реакции.',
      'Catch a falling ruler and work out your reaction time from how far it fell.',
    ),
    task: L('4 xil sharoitda chizg‘ich tushgan masofani o‘lchab, reaksiya vaqtini hisoblang.', 'Измерьте расстояние падения линейки в 4 условиях и вычислите время реакции.', 'Measure how far the ruler falls in 4 conditions and work out the reaction time.'),
    goals: [
      L('Reaksiya vaqti va unga ta’sir qiluvchi omillarni bilish', 'Знать время реакции и что на него влияет', 'Know reaction time and what affects it'),
      L('Shartsiz va shartli reflekslarni farqlash', 'Различать безусловные и условные рефлексы', 'Tell inborn and learned reflexes apart'),
    ],
    theory: [
      L(
        '**Reaksiya vaqti** — ta’sir paydo bo‘lgandan javob harakatigacha o‘tgan vaqt. Bu vaqtda impuls ko‘zdan bosh miyaga, undan qo‘l muskullariga yetib boradi. Odamda u odatda 0,15–0,30 s.',
        '**Время реакции** — время от появления раздражителя до ответного движения. За это время импульс проходит от глаза в мозг и к мышцам руки. Обычно 0,15–0,30 с.',
        '**Reaction time** is the time from a stimulus to the response. In it the impulse travels from the eye to the brain and on to the hand muscles — usually 0.15–0.30 s.',
      ),
      L(
        'Chizg‘ich erkin tushadi, shuning uchun vaqt masofadan hisoblanadi: **t = √(2d/g)**, bunda g = 9,8 m/s². Mashq qilganda reaksiya tezlashadi — bu **shartli refleks** shakllanishi. Charchoq va chalg‘ish uni sekinlashtiradi.',
        'Линейка падает свободно, поэтому время находят по расстоянию: **t = √(2d/g)**, g = 9,8 м/с². С тренировкой реакция ускоряется — формируется **условный рефлекс**. Усталость и отвлечение её замедляют.',
        'The ruler falls freely, so time comes from distance: **t = √(2d/g)**, g = 9.8 m/s². Practice speeds the reaction up — a **learned (conditioned) reflex** forms. Tiredness and distraction slow it down.',
      ),
      L(
        'Tizza refleksi kabi **shartsiz reflekslar** tug‘ma bo‘lib, orqa miya orqali o‘tadi va juda tez (≈0,05 s) bajariladi.',
        '**Безусловные рефлексы**, например коленный, врождённые, замыкаются в спинном мозге и очень быстрые (≈0,05 с).',
        '**Inborn reflexes** such as the knee jerk pass through the spinal cord and are very fast (≈0.05 s).',
      ),
    ],
    key: 't = √(2d/g)',
    durationMin: 12, level: 'intermediate',
    parts: [
      P('ruler', 'ruler', L('Chizg‘ich (50 sm)', 'Линейка (50 см)', 'Ruler (50 cm)')),
      P('table', 'table', L('Stol', 'Стол', 'Table')),
      P('chair', 'chair', L('Stul', 'Стул', 'Chair')),
      P('notebook', 'paper', L('Daftar', 'Тетрадь', 'Notebook')),
    ],
    measure: {
      param: {
        label: L('Sharoit', 'Условие', 'Condition'), symbol: '', unit: U.none, min: 0, max: 3, step: 1, initial: 0, digits: 0,
        labels: [
          L('Ko‘rib (1-urinish)', 'Глядя (1-я попытка)', 'Watching (1st try)'),
          L('Ko‘rib (10 ta mashqdan keyin)', 'Глядя (после 10 тренировок)', 'Watching (after 10 tries)'),
          L('Faqat ovoz signali bilan', 'Только по звуку', 'Sound signal only'),
          L('Chalg‘itilgan holda', 'С отвлечением', 'Distracted'),
        ],
      },
      columns: [C('idx', '', U.idx, 0), C('d', 'd', U.cm, 0), C('t', 't', U.s, 2)],
      fn: i => ({ idx: i, d: RULER_CM[i], t: Math.sqrt((2 * RULER_CM[i]) / 100 / g) }),
      minRows: 4,
    },
    conclusion: L(
      'Birinchi urinishda reaksiya vaqti ≈0,21 s, mashqdan keyin ≈0,18 s ga qisqardi — shartli refleks shakllandi. Chalg‘itilganda vaqt ≈0,25 s ga oshdi. Bunday javoblarni bosh miya boshqaradi, shuning uchun ular orqa miya reflekslaridan sekinroq.',
      'В первой попытке время реакции ≈0,21 с, после тренировки сократилось до ≈0,18 с — сформировался условный рефлекс. При отвлечении выросло до ≈0,25 с. Такими ответами управляет головной мозг, поэтому они медленнее спинномозговых рефлексов.',
      'The first try gave ≈0.21 s; after practice it fell to ≈0.18 s — a learned reflex formed. Distraction raised it to ≈0.25 s. The brain controls these responses, which is why they are slower than spinal reflexes.',
    ),
    quiz: [
      Q(L('Chizg‘ich 20 sm tushdi. Reaksiya vaqti taxminan qancha?', 'Линейка упала на 20 см. Каково время реакции?', 'The ruler fell 20 cm. What is the reaction time?'),
        [L('0,02 s', '0,02 с', '0.02 s'), L('0,2 s', '0,2 с', '0.2 s'), L('2 s', '2 с', '2 s'), L('0,5 s', '0,5 с', '0.5 s')], 1,
        L('t = √(2·0,2/9,8) ≈ 0,20 s.', 't = √(2·0,2/9,8) ≈ 0,20 с.', 't = √(2·0.2/9.8) ≈ 0.20 s.')),
      Q(L('Mashqdan keyin reaksiya nega tezlashdi?', 'Почему после тренировки реакция ускорилась?', 'Why did practice speed the reaction up?'),
        [L('Shartli refleks shakllandi', 'Сформировался условный рефлекс', 'A learned reflex formed'), L('Qo‘l uzaydi', 'Рука удлинилась', 'The arm got longer'), L('Chizg‘ich yengillashdi', 'Линейка стала легче', 'The ruler got lighter'), L('Ko‘z kattalashdi', 'Глаза увеличились', 'The eyes grew')], 0,
        L('Takrorlash bosh miyada yangi vaqtinchalik bog‘lanish hosil qiladi.', 'Повторение создаёт в мозге временную связь.', 'Repetition builds a new temporary link in the brain.')),
      Q(L('Qaysi refleks shartsiz?', 'Какой рефлекс безусловный?', 'Which reflex is inborn?'),
        [L('Velosiped haydash', 'Езда на велосипеде', 'Riding a bike'), L('Tizza refleksi', 'Коленный рефлекс', 'The knee jerk'), L('Qo‘ng‘iroqqa qarab turish', 'Вставать по звонку', 'Standing at the bell'), L('Yozish', 'Письмо', 'Writing')], 1,
        L('Shartsiz reflekslar tug‘ma va doimiy.', 'Безусловные рефлексы врождённые и постоянные.', 'Inborn reflexes are present from birth and permanent.')),
    ],
  },

  // ───────────── Lab 7 (XII chapter): visual acuity ─────────────
  {
    id: 'visual-acuity', subject: 'anatomy', scene: 'vision', topic: '7', kind: 'lab', order: 7,
    title: L('Ko‘rish o‘tkirligini aniqlash', 'Определение остроты зрения', 'Measuring visual acuity'),
    summary: L(
      'Golovin–Sivtsev jadvalini 5 m masofadan o‘qib, har bir qator uchun ko‘rish o‘tkirligini hisoblaysiz.',
      'Читая таблицу Головина–Сивцева с 5 м, вычислите остроту зрения для каждой строки.',
      'Read the Golovin–Sivtsev chart from 5 m and work out the acuity for each row.',
    ),
    task: L('Kamida 4 ta qatorni o‘qib, V = d / D formulasi bilan ko‘rish o‘tkirligini toping.', 'Прочитайте не меньше 4 строк и найдите остроту по формуле V = d / D.', 'Read at least 4 rows and find the acuity with V = d / D.'),
    goals: [
      L('Ko‘rish o‘tkirligi tushunchasini bilish', 'Знать понятие остроты зрения', 'Know what visual acuity is'),
      L('Ko‘rish gigiyenasi qoidalarini o‘rganish', 'Изучить гигиену зрения', 'Learn eye-care rules'),
    ],
    theory: [
      L(
        '**Ko‘rish o‘tkirligi** — ko‘zning ikki nuqtani alohida ko‘ra olish qobiliyati. U Golovin–Sivtsev jadvali bilan 5 m masofadan, har bir ko‘z alohida tekshiriladi (ikkinchisi to‘sgich bilan yopiladi).',
        '**Острота зрения** — способность глаза различать две точки раздельно. Её проверяют по таблице Головина–Сивцева с 5 м, каждым глазом отдельно (второй закрывают щитком).',
        '**Visual acuity** is the eye’s ability to see two points as separate. It is tested with the Golovin–Sivtsev chart from 5 m, one eye at a time (the other behind an occluder).',
      ),
      L(
        'Jadvalda 12 qator bor; har bir qator yonida uni normal ko‘z o‘qiy oladigan masofa **D** yozilgan (1-qator — 50 m, 10-qator — 5 m). Ko‘rish o‘tkirligi **V = d / D**, d — tekshirish masofasi (5 m). 10-qatorni o‘qigan ko‘z uchun V = 1,0 — me’yor.',
        'В таблице 12 строк; у каждой указано расстояние **D**, с которого её читает нормальный глаз (1-я строка — 50 м, 10-я — 5 м). Острота **V = d / D**, d — расстояние проверки (5 м). Глаз, читающий 10-ю строку, имеет V = 1,0 — норма.',
        'The chart has 12 rows, each marked with the distance **D** at which a normal eye reads it (row 1 — 50 m, row 10 — 5 m). Acuity is **V = d / D**, where d is the test distance (5 m). An eye that reads row 10 has V = 1.0 — normal.',
      ),
      L(
        'Harf balandligi 5 burchak daqiqasiga mos: h ≈ 1,45·D mm. **Gigiyena:** o‘qiganda kitobni 30–35 sm uzoqlikda tuting, yorug‘lik chapdan tushsin, har 30–40 daqiqada ko‘zga dam bering.',
        'Высота буквы соответствует 5 угловым минутам: h ≈ 1,45·D мм. **Гигиена:** держите книгу в 30–35 см, свет — слева, каждые 30–40 минут давайте глазам отдых.',
        'Letter height matches 5 minutes of arc: h ≈ 1.45·D mm. **Eye care:** hold a book 30–35 cm away, have light from the left and rest your eyes every 30–40 minutes.',
      ),
    ],
    key: 'V = d / D',
    durationMin: 12, level: 'basic',
    parts: [
      P('chart', 'eye', L('Golovin–Sivtsev jadvali', 'Таблица Головина–Сивцева', 'Golovin–Sivtsev chart')),
      P('lamp', 'lamp', L('Yoritgich', 'Осветитель', 'Chart lamp'), undefined, 'chart'),
      P('chair', 'chair', L('Stul (5 m da)', 'Стул (в 5 м)', 'Chair (at 5 m)')),
      P('occluder', 'hand', L('Ko‘z to‘sgichi', 'Щиток', 'Occluder'), undefined, 'chair'),
      P('pointer', 'ruler', L('Ko‘rsatkich', 'Указка', 'Pointer')),
    ],
    measure: {
      param: { label: L('Jadval qatori', 'Строка таблицы', 'Chart row'), symbol: 'n', unit: U.none, min: 1, max: 10, step: 1, initial: 1, digits: 0 },
      columns: [C('n', 'n', L('qator', 'строка', 'row'), 0), C('D', 'D', U.m, 1), C('V', 'V', U.none, 1), C('h', 'h', U.mm, 1)],
      fn: n => { const D = 50 / n; return { n, D, V: 5 / D, h: 1.454 * D } },
      minRows: 4,
    },
    conclusion: L(
      'Qator raqami ortgan sari harflar kichrayadi va ko‘rish o‘tkirligi 0,1 dan 1,0 gacha ortadi: V = 5 / D. 10-qatorni 5 m dan o‘qigan ko‘z — normal (V = 1,0). Yaqindan ko‘ra olmaslik yoki uzoqni ko‘ra olmaslik bo‘lsa, ko‘z shifokoriga murojaat qilish kerak.',
      'С ростом номера строки буквы мельчают, а острота растёт от 0,1 до 1,0: V = 5 / D. Глаз, читающий 10-ю строку с 5 м, — нормальный (V = 1,0). При близорукости или дальнозоркости нужно обратиться к окулисту.',
      'As the row number grows the letters shrink and acuity rises from 0.1 to 1.0: V = 5 / D. An eye that reads row 10 from 5 m is normal (V = 1.0). Short- or long-sightedness needs an eye doctor.',
    ),
    quiz: [
      Q(L('O‘quvchi 5 m dan faqat 5-qatorni (D = 10 m) o‘qidi. V qancha?', 'Ученик с 5 м читает лишь 5-ю строку (D = 10 м). Чему равна V?', 'From 5 m a student reads only row 5 (D = 10 m). What is V?'),
        [L('1,0', '1,0', '1.0'), L('0,5', '0,5', '0.5'), L('2,0', '2,0', '2.0'), L('0,1', '0,1', '0.1')], 1,
        L('V = 5 / 10 = 0,5.', 'V = 5 / 10 = 0,5.', 'V = 5 / 10 = 0.5.')),
      Q(L('Ko‘rish o‘tkirligi me’yorda qancha?', 'Какова нормальная острота зрения?', 'What is normal visual acuity?'),
        [L('0,1', '0,1', '0.1'), L('0,5', '0,5', '0.5'), L('1,0', '1,0', '1.0'), L('5,0', '5,0', '5.0')], 2,
        L('10-qatorni 5 m dan o‘qish — V = 1,0.', 'Чтение 10-й строки с 5 м — V = 1,0.', 'Reading row 10 from 5 m gives V = 1.0.')),
      Q(L('O‘qiganda kitobni qancha uzoqlikda tutish kerak?', 'На каком расстоянии держать книгу при чтении?', 'How far away should you hold a book?'),
        [L('5–10 sm', '5–10 см', '5–10 cm'), L('30–35 sm', '30–35 см', '30–35 cm'), L('1 m', '1 м', '1 m'), L('Farqi yo‘q', 'Не важно', 'It does not matter')], 1,
        L('Juda yaqin o‘qish ko‘zni zo‘riqtiradi va yaqinni ko‘rishga olib keladi.', 'Чтение слишком близко перенапрягает глаза и ведёт к близорукости.', 'Reading too close strains the eyes and leads to short sight.')),
    ],
  },
]
