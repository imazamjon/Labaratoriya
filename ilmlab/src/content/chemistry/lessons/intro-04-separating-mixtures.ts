/**
 * Intro lab 4 — Separating a mixture of sand and water by settling and decanting (filtration is explained in theory and
 * practised in `table-salt`). Engine: pouring liquid onto a sediment stirs it up (cloud 0,8); it settles with τ ≈ 18 s
 * of simulation time; liquid poured off a settled sediment (cloud < 0,3) carries only ≈3 % of the solid.
 * TZ: docs/content/intro-04-separating-mixtures.md
 */
import type { Lesson } from '../../../contracts/types'
import { fx, hwChoice, hwNumber, hwOpen, PPE_BENCH, ppeStep, q, quizStep, same, step, t } from './intro-kit'

export const separatingMixtures: Lesson = {
  id: 'separating-mixtures',
  order: 4,
  grade: 7,
  title: t('Aralashmalarni ajratish: tindirish va quyib olish', 'Разделение смесей: отстаивание и декантация', 'Separating mixtures: settling and decanting'),
  summary: t(
    'Qum va suv aralashmasini tayyorlaysiz, uni tindirasiz va tiniq suvni boshqa stakanga ehtiyotlik bilan quyib olasiz.',
    'Приготовите смесь песка с водой, дадите ей отстояться и осторожно сольёте прозрачную воду в другой стакан.',
    'Make a mixture of sand and water, let it settle and carefully pour the clear water off into another beaker.',
  ),
  goals: [
    t('Toza modda va aralashmani farqlash', 'Отличать чистое вещество от смеси', 'Tell a pure substance from a mixture'),
    t('Tindirish va dekantatsiya usulini bajarish', 'Выполнять отстаивание и декантацию', 'Carry out settling and decanting'),
    t('Filtrlash qachon kerakligini tushuntirish', 'Объяснять, когда нужно фильтрование', 'Explain when filtration is needed'),
  ],
  durationMin: 12,
  level: 'basic',
  theory: [
    t(
      '**Toza modda va aralashma.** Toza modda bir xil zarrachalardan iborat va doimiy xossalarga ega (distillangan suv). Aralashma ikki yoki undan ortiq moddadan iborat; har bir modda o‘z xossalarini saqlaydi (loyqa suv, tuzli suv, havo).',
      '**Чистое вещество и смесь.** Чистое вещество состоит из одинаковых частиц и имеет постоянные свойства (дистиллированная вода). Смесь состоит из двух и более веществ, каждое сохраняет свои свойства (мутная вода, солёная вода, воздух).',
      '**Pure substance and mixture.** A pure substance is made of identical particles and has constant properties (distilled water). A mixture contains two or more substances, each keeping its own properties (muddy water, salty water, air).',
    ),
    t(
      '**Tindirish** — erimaydigan og‘ir zarrachalarning (qum, loy) og‘irlik kuchi taʼsirida idish tubiga cho‘kishi. **Dekantatsiya** — cho‘kma ustidagi tiniq suyuqlikni cho‘kmani chayqatmasdan ehtiyotlik bilan boshqa idishga quyib olish.',
      '**Отстаивание** — оседание тяжёлых нерастворимых частиц (песок, глина) на дно под действием силы тяжести. **Декантация** — осторожное сливание прозрачной жидкости с осадка, не взмучивая его.',
      '**Settling** is when heavy insoluble particles (sand, clay) sink to the bottom under gravity. **Decanting** is carefully pouring the clear liquid off the sediment without stirring it up.',
    ),
    t(
      '**Filtrlash** mayda zarrachalarni ham ushlab qoladi: aralashma filtr qog‘ozli voronka orqali o‘tkaziladi, qattiq modda qog‘ozda qoladi, tiniq suyuqlik — **filtrat** — pastga oqadi. Dekantatsiyadan keyin qolgan loyqa odatda filtrlanadi.',
      '**Фильтрование** задерживает и мелкие частицы: смесь пропускают через воронку с фильтровальной бумагой, твёрдое вещество остаётся на бумаге, прозрачная жидкость — **фильтрат** — стекает вниз. Муть после декантации обычно фильтруют.',
      '**Filtration** catches even small particles: the mixture is passed through a funnel lined with filter paper; the solid stays on the paper and the clear liquid — the **filtrate** — runs through. Cloudy liquid left after decanting is usually filtered.',
    ),
    t(
      '**Eruvchan moddalar** (tuz, shakar) tindirish yoki filtrlash bilan ajralmaydi — ular eritma bilan birga o‘tadi. Ularni ajratish uchun suv bug‘latiladi (keyingi tajriba).',
      '**Растворимые вещества** (соль, сахар) не отделяются отстаиванием или фильтрованием — они проходят вместе с раствором. Чтобы их выделить, воду выпаривают (следующий опыт).',
      '**Soluble substances** (salt, sugar) cannot be separated by settling or filtering — they pass through with the solution. To recover them, the water is evaporated (next experiment).',
    ),
  ],
  equations: [],
  bench: [
    ...PPE_BENCH,
    { id: 'mix', kind: 'beaker', x: 430, y: 610, label: 'SiO₂', contents: [{ substance: 'sand', g: 3 }] },
    { id: 'water', kind: 'reagentBottle', x: 600, y: 610, label: 'H₂O', contents: [{ substance: 'water', ml: 80 }] },
    { id: 'clean', kind: 'beaker', x: 740, y: 610 },
  ],
  reagents: ['water'],
  steps: [
    ppeStep(),
    step({
      id: 'inspect',
      title: t('Aralashma tarkibiy qismlarini ko‘ring', 'Осмотрите компоненты смеси', 'Look at the parts of the mixture'),
      instruction: t('Qumli stakan va suv shishasi ustida kursorni ushlab, ularning tarkibini o‘qing.', 'Наведите курсор на стакан с песком и склянку с водой и прочитайте их состав.', 'Hover over the beaker of sand and the water bottle and read what they contain.'),
      safety: [t('Albatta to‘kilgan qumni darhol yig‘ishtiring — u sirpanchiq qiladi.', 'Обязательно сразу уберите рассыпанный песок — на нём легко поскользнуться.', 'Always sweep up spilt sand at once — it is slippery.')],
      hint: t('Qum chap stakanda, toza stakan o‘ngda.', 'Песок в левом стакане, чистый стакан справа.', 'The sand is in the left beaker; the clean beaker is on the right.'),
      observation: t('Qum — suvda erimaydigan qattiq modda (SiO₂), zichligi suvnikidan ≈2,6 marta katta.', 'Песок — нерастворимое в воде твёрдое вещество (SiO₂), его плотность в ≈2,6 раза больше, чем у воды.', 'Sand is a solid that does not dissolve in water (SiO₂); it is ≈2.6 times denser than water.'),
      goal: { type: 'inspect', kinds: ['beaker', 'reagentBottle'] },
    }),
    step({
      id: 'mix',
      title: t('Aralashma tayyorlang', 'Приготовьте смесь', 'Make the mixture'),
      instruction: t('Suv shishasidan qumli stakanga kamida 30 ml suv quying.', 'Налейте из склянки в стакан с песком не менее 30 мл воды.', 'Pour at least 30 mL of water from the bottle into the beaker of sand.'),
      safety: [t('Suvni sekin quying — sachramasin.', 'Наливайте воду медленно, чтобы не было брызг.', 'Pour slowly so it does not splash.')],
      hint: t('Shishani stakan ustida 15 soniyacha ushlab turing.', 'Держите склянку над стаканом около 15 секунд.', 'Hold the bottle over the beaker for about 15 seconds.'),
      observation: t('Suv loyqalandi: qum zarrachalari suv ichida tarqaldi. Bu — aralashma, qum erimadi.', 'Вода помутнела: частицы песка распределились в воде. Это смесь — песок не растворился.', 'The water turned cloudy: sand grains are spread through it. This is a mixture — the sand did not dissolve.'),
      goal: { type: 'add', substance: 'water', to: 'beaker', minMl: 30, target: 'mix' },
    }),
    step({
      id: 'settle',
      title: t('Aralashmani tindiring', 'Дайте смеси отстояться', 'Let the mixture settle'),
      instruction: t('Stakanni qimirlatmang va qum cho‘kishini kuting (model vaqti bo‘yicha 30 soniya).', 'Не трогайте стакан и подождите, пока песок осядет (30 секунд модельного времени).', 'Do not move the beaker; wait for the sand to settle (30 seconds of simulation time).'),
      safety: [t('Albatta tindirilayotgan idishni stol chetidan uzoqroq qo‘ying.', 'Обязательно ставьте отстаивающийся сосуд подальше от края стола.', 'Always keep a settling vessel away from the edge of the bench.')],
      hint: t('Kutishni tezlashtirish uchun vaqt tezligini ×5 qiling.', 'Чтобы не ждать долго, включите скорость ×5.', 'Switch the time speed to ×5 to wait less.'),
      observation: t('Qum tubga cho‘kdi, ustidagi suv tiniqlashdi. Og‘ir zarrachalar og‘irlik kuchi taʼsirida cho‘kadi.', 'Песок осел на дно, вода над ним просветлела. Тяжёлые частицы оседают под действием силы тяжести.', 'The sand has sunk to the bottom and the water above is clear. Heavy particles settle under gravity.'),
      goal: { type: 'settle', seconds: 30 },
    }),
    step({
      id: 'decant',
      title: t('Suvni quyib oling', 'Слейте воду', 'Pour off the water'),
      instruction: t('Qumli stakanni ehtiyotlik bilan toza stakan ustiga olib borib, kamida 20 ml tiniq suvni quyib oling. Cho‘kmani chayqatmang.', 'Осторожно перенесите стакан с песком к чистому стакану и слейте не менее 20 мл прозрачной воды, не взмучивая осадок.', 'Carefully carry the sand beaker over the clean beaker and pour off at least 20 mL of clear water without stirring up the sediment.'),
      safety: [t('Stakanni ikki tomonga silkitmang — cho‘kma yana loyqalanadi.', 'Не встряхивайте стакан — осадок снова взмутится.', 'Do not shake the beaker — the sediment will cloud the water again.')],
      hint: t('Stakanni toza stakan ustida ushlasangiz, u egilib quyiladi. Qum qolishi uchun hammasini quymang.', 'Если держать стакан над чистым стаканом, он наклонится и польёт. Не сливайте всё — песок должен остаться.', 'Hold the beaker over the clean one and it tilts and pours. Do not pour it all — the sand should stay behind.'),
      observation: t('Ikkinchi stakanda deyarli tiniq suv, birinchisida qum qoldi. Juda mayda zarrachalar qolgan bo‘lsa, suvni filtrlash kerak.', 'Во втором стакане почти прозрачная вода, в первом остался песок. Если остались мелкие частицы, воду нужно профильтровать.', 'The second beaker holds almost clear water; the sand stayed in the first. Any fine particles left would be removed by filtering.'),
      goal: { type: 'add', substance: 'water', to: 'beaker', minMl: 20, target: 'clean' },
    }),
    quizStep(t('Barakalla! Siz aralashmani tindirish va dekantatsiya yordamida ajratdingiz.', 'Молодец! Вы разделили смесь отстаиванием и декантацией.', 'Well done! You separated a mixture by settling and decanting.')),
  ],
  quiz: [
    q('q1', t('Qaysi biri aralashma?', 'Что из этого смесь?', 'Which of these is a mixture?'),
      [t('Distillangan suv', 'Дистиллированная вода', 'Distilled water'), t('Loyqa suv', 'Мутная вода', 'Muddy water'), t('Kislorod', 'Кислород', 'Oxygen'), t('Mis', 'Медь', 'Copper')],
      1, t('Loyqa suvda suv va qum (loy) zarrachalari bor — u aralashma.', 'В мутной воде есть вода и частицы песка (глины) — это смесь.', 'Muddy water contains water and grains of sand or clay — it is a mixture.')),
    q('q2', t('Dekantatsiya nima?', 'Что такое декантация?', 'What is decanting?'),
      [t('Suvni qaynatish', 'Кипячение воды', 'Boiling the water'), t('Cho‘kma ustidagi suyuqlikni quyib olish', 'Сливание жидкости с осадка', 'Pouring the liquid off a sediment'), t('Tuzni eritish', 'Растворение соли', 'Dissolving salt'), t('Aralashmani chayqatish', 'Взбалтывание смеси', 'Shaking the mixture')],
      1, t('Dekantatsiyada cho‘kma idishda qoladi, tiniq suyuqlik boshqa idishga quyiladi.', 'При декантации осадок остаётся в сосуде, прозрачную жидкость сливают в другой.', 'In decanting the sediment stays put and the clear liquid is poured into another vessel.')),
    q('q3', t('Tuzli suvdan tuzni filtrlash bilan ajratish mumkinmi?', 'Можно ли отделить соль от солёной воды фильтрованием?', 'Can salt be separated from salty water by filtering?'),
      [t('Ha', 'Да', 'Yes'), t('Yo‘q, tuz eritmada filtrdan o‘tadi', 'Нет, соль в растворе проходит через фильтр', 'No, dissolved salt passes through the filter'), t('Faqat sovuq suvda', 'Только в холодной воде', 'Only in cold water'), t('Faqat tindirilgandan keyin', 'Только после отстаивания', 'Only after settling')],
      1, t('Erigan moddalar filtrdan o‘tadi; ularni bug‘latish bilan ajratiladi.', 'Растворённые вещества проходят через фильтр; их выделяют выпариванием.', 'Dissolved substances pass through a filter; they are recovered by evaporation.')),
    q('q4', t('Nega qum suvda tez cho‘kadi?', 'Почему песок быстро оседает в воде?', 'Why does sand settle quickly in water?'),
      [t('U suvda eriydi', 'Он растворяется', 'It dissolves'), t('Uning zichligi suvnikidan katta', 'Его плотность больше, чем у воды', 'It is denser than water'), t('U suvdan yengil', 'Он легче воды', 'It is lighter than water'), t('U suv bilan reaksiyaga kirishadi', 'Он реагирует с водой', 'It reacts with water')],
      1, t('Qumning zichligi ≈2,65 g/ml, suvniki 1 g/ml — og‘ir zarrachalar cho‘kadi.', 'Плотность песка ≈2,65 г/мл, воды — 1 г/мл: тяжёлые частицы оседают.', 'Sand is ≈2.65 g/mL and water 1 g/mL — the heavier grains sink.')),
  ],
  formulas: [
    fx('ρ = m / V', t(
      'ρ — zichlik (g/cm³), m — massa (g), V — hajm (cm³). Zichligi suvnikidan (1 g/cm³) katta erimaydigan zarrachalar cho‘kadi: qum ≈ 2,6 g/cm³.',
      'ρ — плотность (г/см³), m — масса (г), V — объём (см³). Нерастворимые частицы плотнее воды (1 г/см³) оседают: песок ≈ 2,6 г/см³.',
      'ρ — density (g/cm³), m — mass (g), V — volume (cm³). Insoluble particles denser than water (1 g/cm³) settle: sand ≈ 2.6 g/cm³.',
    )),
    fx('m(aralashma) = m(qum) + m(suv)', t(
      'Aralashma massasi uning tarkibiy qismlari massalarining yig‘indisiga teng: aralashmada har bir modda o‘z massasi va xossalarini saqlaydi.',
      'Масса смеси равна сумме масс её составных частей: в смеси каждое вещество сохраняет свою массу и свойства.',
      'The mass of a mixture equals the sum of the masses of its parts: in a mixture each substance keeps its own mass and properties.',
    )),
    fx('ω(qum) = m(qum) / m(aralashma) · 100 %', t(
      'ω(qum) — aralashmadagi qumning massa ulushi (%), m(qum) — qum massasi, m(aralashma) — butun aralashma massasi (g).',
      'ω(песка) — массовая доля песка в смеси (%), m(песка) — масса песка, m(смеси) — масса всей смеси (г).',
      'ω(sand) — mass fraction of sand in the mixture (%), m(sand) — mass of sand, m(mixture) — mass of the whole mixture (g).',
    )),
  ],
  homework: [
    hwChoice('hw1', t('Qaysi aralashmani tindirish va dekantatsiya bilan ajratish mumkin?', 'Какую смесь можно разделить отстаиванием и декантацией?', 'Which mixture can be separated by settling and decanting?'),
      [t('Osh tuzi va suv', 'Поваренная соль и вода', 'Table salt and water'), t('Shakar va suv', 'Сахар и вода', 'Sugar and water'), t('Bo‘r kukuni va suv', 'Порошок мела и вода', 'Chalk powder and water'), t('Spirt va suv', 'Спирт и вода', 'Alcohol and water')],
      2, t('Bo‘r suvda erimaydi va suvdan og‘ir — u cho‘kadi. Tuz, shakar va spirt suvda eriydi, ular cho‘kmaydi.', 'Мел не растворяется в воде и тяжелее её — он оседает. Соль, сахар и спирт растворяются в воде и не оседают.', 'Chalk does not dissolve and is denser than water, so it settles. Salt, sugar and alcohol dissolve in water and do not settle.')),
    hwChoice('hw2', t('Filtrlashda filtr qog‘ozidan o‘tib, pastga oqib tushgan tiniq suyuqlik nima deb ataladi?', 'Как называется прозрачная жидкость, которая прошла через фильтровальную бумагу?', 'What is the clear liquid that passes through the filter paper called?'),
      [t('Cho‘kma', 'Осадок', 'Sediment'), t('Filtrat', 'Фильтрат', 'Filtrate'), t('Suspenziya', 'Суспензия', 'Suspension'), t('Kondensat', 'Конденсат', 'Condensate')],
      1, t('Filtr qog‘ozida qolgan qattiq modda — cho‘kma, o‘tib ketgan tiniq suyuqlik — filtrat.', 'Твёрдое вещество на бумаге — осадок, прошедшая прозрачная жидкость — фильтрат.', 'The solid left on the paper is the residue; the clear liquid that passes through is the filtrate.')),
    hwNumber('hw3', t('Aralashma 6 g qum va 54 g suvdan tayyorlandi. Aralashmadagi qumning massa ulushini toping.', 'Смесь приготовили из 6 г песка и 54 г воды. Найдите массовую долю песка в смеси.', 'A mixture was made from 6 g of sand and 54 g of water. Find the mass fraction of sand in it.'),
      10, '%', 0.1, t('m(aralashma) = 6 + 54 = 60 g; ω(qum) = 6 / 60 · 100 % = 10 %.', 'm(смеси) = 6 + 54 = 60 г; ω(песка) = 6 / 60 · 100 % = 10 %.', 'm(mixture) = 6 + 54 = 60 g; ω(sand) = 6 / 60 · 100% = 10%.')),
    hwNumber('hw4', t('Qumning zichligi 2,6 g/cm³. 13 g qum qancha hajmni egallaydi?', 'Плотность песка 2,6 г/см³. Какой объём занимают 13 г песка?', 'Sand has a density of 2.6 g/cm³. What volume do 13 g of sand take up?'),
      5, 'cm³', 0.05, t('V = m / ρ = 13 / 2,6 = 5 cm³. Xuddi shuncha hajmdagi suvning massasi atigi 5 g — qum 2,6 marta og‘ir, shuning uchun cho‘kadi.', 'V = m / ρ = 13 / 2,6 = 5 см³. Такой же объём воды весит всего 5 г — песок в 2,6 раза тяжелее, поэтому оседает.', 'V = m / ρ = 13 / 2.6 = 5 cm³. The same volume of water weighs only 5 g — sand is 2.6 times heavier, so it settles.')),
    hwOpen('hw5', t('Nega dekantatsiyada suyuqlik sekin va idishni chayqatmasdan quyiladi? Quyib olingan suv hali loyqa bo‘lsa, nima qilish kerak?', 'Почему при декантации жидкость сливают медленно и не встряхивая сосуд? Что делать, если слитая вода ещё мутная?', 'Why is the liquid poured slowly and without shaking during decanting? What should you do if the poured-off water is still cloudy?'),
      t(
        'Idish chayqatilsa yoki tez quyilsa, cho‘kma ko‘tarilib, zarrachalar yana suyuqlikka aralashadi va u bilan birga o‘tib ketadi. Shuning uchun aralashma avval yaxshi tindiriladi, so‘ng suyuqlik ehtiyotlik bilan, sekin quyiladi. Quyib olingan suv loyqa bo‘lsa, uni filtr qog‘ozli voronka orqali filtrlash kerak — mayda zarrachalar qog‘ozda qoladi.',
        'Если сосуд встряхнуть или лить быстро, осадок взмучивается, частицы снова смешиваются с жидкостью и уходят вместе с ней. Поэтому смеси сначала дают хорошо отстояться, затем сливают жидкость медленно и осторожно. Если слитая вода мутная, её нужно профильтровать через воронку с фильтровальной бумагой — мелкие частицы останутся на бумаге.',
        'If the vessel is shaken or the liquid poured fast, the sediment is stirred up and the particles mix back into the liquid and go with it. So the mixture is first left to settle well, then the liquid is poured off slowly and carefully. If the water is still cloudy, filter it through a funnel with filter paper — the fine particles stay on the paper.',
      )),
  ],
}
