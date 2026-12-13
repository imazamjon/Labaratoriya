/**
 * Intro lab 8 — Checking the purity of water: distilled water (№1) vs tap water (№2). Tap water is modelled as
 * 0,005 M NaCl (≈180 mg/L Cl⁻ — mineralised tap water; the Uzbek drinking-water standard allows up to 350 mg/L).
 * Universal indicator: both ≈ pH 7 (green). AgNO₃ 0,05 M: №1 stays clear, №2 turns slightly cloudy (AgCl).
 * TZ: docs/content/intro-08-water-purity.md
 */
import type { Lesson } from '../../../contracts/types'
import { PPE_BENCH, ppeStep, q, quizStep, rackWithTubes, same, step, t } from './intro-kit'

export const waterPurity: Lesson = {
  id: 'water-purity',
  order: 8,
  title: t('Suvning tozaligini tekshirish', 'Проверка чистоты воды', 'Testing the purity of water'),
  summary: t(
    'Distillangan va vodoprovod suvini indikator va kumush nitrat bilan sinab, ulardagi erigan tuzlarni aniqlaysiz.',
    'Проверите дистиллированную и водопроводную воду индикатором и нитратом серебра и обнаружите растворённые соли.',
    'Test distilled and tap water with an indicator and silver nitrate and detect dissolved salts.',
  ),
  goals: [
    t('Toza suv va tabiiy suv farqini tushuntirish', 'Объяснять разницу между чистой и природной водой', 'Explain how pure water differs from natural water'),
    t('Xlorid ionlariga sifat reaksiyasini o‘tkazish', 'Проводить качественную реакцию на хлорид-ионы', 'Carry out the test for chloride ions'),
    t('Nazorat namunasi bilan solishtirish', 'Сравнивать с контрольным образцом', 'Compare with a control sample'),
  ],
  durationMin: 15,
  level: 'basic',
  theory: [
    t(
      '**Tabiiy suv** — aralashma: unda erigan tuzlar (xloridlar, sulfatlar, kalsiy va magniy tuzlari) va gazlar bor. **Distillangan suv** bug‘latib, so‘ng kondensatsiyalab olinadi — unda tuzlar deyarli yo‘q, u toza modda.',
      '**Природная вода** — смесь: в ней растворены соли (хлориды, сульфаты, соли кальция и магния) и газы. **Дистиллированную воду** получают испарением и конденсацией — солей в ней почти нет, это чистое вещество.',
      '**Natural water** is a mixture: it contains dissolved salts (chlorides, sulfates, calcium and magnesium salts) and gases. **Distilled water** is made by evaporating and condensing water — it has almost no salts and is a pure substance.',
    ),
    t(
      '**Indikator** suvning muhitini ko‘rsatadi: toza suv neytral (pH = 7), universal indikator yashil. Lekin neytral tuzlar (NaCl) pH ni o‘zgartirmaydi, shuning uchun indikator ularni sezmaydi.',
      '**Индикатор** показывает среду воды: чистая вода нейтральна (pH = 7), универсальный индикатор зелёный. Но нейтральные соли (NaCl) не меняют pH, поэтому индикатор их не замечает.',
      'An **indicator** shows whether water is acidic or alkaline: pure water is neutral (pH 7) and universal indicator is green. Neutral salts such as NaCl do not change the pH, so the indicator cannot detect them.',
    ),
    t(
      '**Xlorid ionlariga sifat reaksiyasi:** kumush nitrat Cl⁻ ionlari bilan oq cho‘kma beradi: AgNO₃ + NaCl → AgCl↓ + NaNO₃. Juda oz miqdorda ham suv oqarib loyqalanadi. Distillangan suv — **nazorat namunasi**: unda loyqa bo‘lmasligi kerak.',
      '**Качественная реакция на хлорид-ионы:** нитрат серебра даёт с ионами Cl⁻ белый осадок: AgNO₃ + NaCl → AgCl↓ + NaNO₃. Даже при малом содержании вода белеет и мутнеет. Дистиллированная вода — **контрольный образец**: мути в ней быть не должно.',
      '**Test for chloride ions:** silver nitrate gives a white precipitate with Cl⁻ ions: AgNO₃ + NaCl → AgCl↓ + NaNO₃. Even a little chloride makes water white and cloudy. Distilled water is the **control**: it must stay clear.',
    ),
  ],
  equations: ['AgNO₃ + NaCl → AgCl↓ + NaNO₃', 'Ag⁺ + Cl⁻ → AgCl↓'],
  bench: [
    ...PPE_BENCH,
    ...rackWithTubes(420, [{ id: 'tube1', label: '№1' }, { id: 'tube2', label: '№2' }]),
    { id: 'bottle1', kind: 'reagentBottle', x: 700, y: 610, label: '№1 H₂O', contents: [{ substance: 'water', ml: 60 }] },
    { id: 'bottle2', kind: 'reagentBottle', x: 800, y: 610, label: '№2 H₂O', contents: [{ substance: 'nacl', ml: 60, molL: 0.005 }] },
    { id: 'bottleUi', kind: 'reagentBottle', x: 900, y: 610, contents: [{ substance: 'universal-indicator', ml: 50, molL: 0.01 }] },
    { id: 'dropperUi', kind: 'dropper', x: 990, y: 600 },
    { id: 'bottleAg', kind: 'reagentBottle', x: 1040, y: 610, label: 'AgNO₃ 0,05 M', contents: [{ substance: 'agno3', ml: 50, molL: 0.05 }] },
    { id: 'dropperAg', kind: 'dropper', x: 1130, y: 600 },
  ],
  reagents: ['water', 'universal-indicator', 'agno3'],
  steps: [
    ppeStep(t('Kumush nitrat teriga tegsa, qora dog‘ qoldiradi — qo‘lqopni yechmang.', 'Нитрат серебра оставляет на коже чёрные пятна — не снимайте перчатки.', 'Silver nitrate leaves black stains on skin — keep your gloves on.')),
    step({
      id: 'inspect',
      title: t('Namunalarni ko‘zdan kechiring', 'Осмотрите образцы', 'Look at the samples'),
      instruction: t('Shishalar ustida kursorni ushlab turing: №1 — distillangan suv, №2 — vodoprovod suvi.', 'Наведите курсор на склянки: №1 — дистиллированная вода, №2 — водопроводная.', 'Hover over the bottles: №1 is distilled water, №2 is tap water.'),
      safety: [t('Albatta laboratoriyadagi suvni ichmang — hatto distillangan suvni ham.', 'Обязательно помните: лабораторную воду пить нельзя, даже дистиллированную.', 'Always remember: never drink lab water, not even distilled water.')],
      hint: t('Ikkala suv tashqi ko‘rinishdan bir xil.', 'Внешне обе воды одинаковы.', 'Both waters look exactly the same.'),
      observation: t('Ikkala namuna rangsiz va tiniq. №2 da oz miqdorda erigan tuz (NaCl) bor — uni ko‘z bilan ko‘rib bo‘lmaydi.', 'Оба образца бесцветны и прозрачны. В №2 растворено немного соли (NaCl) — глазом её не увидеть.', 'Both samples are colourless and clear. №2 contains a little dissolved salt (NaCl) that the eye cannot see.'),
      goal: { type: 'inspect', kinds: ['reagentBottle'] },
    }),
    step({
      id: 'pour1',
      title: t('№1 namunani quying', 'Налейте образец №1', 'Pour sample №1'),
      instruction: t('№1 shishadan №1 probirkaga taxminan 2 ml suv quying.', 'Налейте около 2 мл из склянки №1 в пробирку №1.', 'Pour about 2 mL from bottle №1 into tube №1.'),
      safety: [t('Namunalarni aralashtirib yubormang — har biri o‘z probirkasiga.', 'Не перепутайте образцы — каждый в свою пробирку.', 'Do not mix up the samples — each goes into its own tube.')],
      hint: t('Shishani probirka ustida 1 soniya ushlang.', 'Держите склянку над пробиркой 1 секунду.', 'Hold the bottle over the tube for 1 second.'),
      observation: t('№1 probirkada distillangan suv.', 'В пробирке №1 дистиллированная вода.', 'Tube №1 holds distilled water.'),
      goal: { type: 'add', substance: 'water', to: 'testTube', minMl: 2, target: 'tube1' },
    }),
    step({
      id: 'pour2',
      title: t('№2 namunani quying', 'Налейте образец №2', 'Pour sample №2'),
      instruction: t('№2 shishadan №2 probirkaga taxminan 2 ml suv quying.', 'Налейте около 2 мл из склянки №2 в пробирку №2.', 'Pour about 2 mL from bottle №2 into tube №2.'),
      safety: [t('Albatta to‘kilgan suvni artib oling.', 'Обязательно вытрите пролитую воду.', 'Always wipe up spills.')],
      hint: t('№2 shisha №1 ning o‘ng tomonida.', 'Склянка №2 справа от №1.', 'Bottle №2 is to the right of №1.'),
      observation: t('№2 probirkada vodoprovod suvi.', 'В пробирке №2 водопроводная вода.', 'Tube №2 holds tap water.'),
      goal: { type: 'add', substance: 'nacl', to: 'testTube', minMl: 2, target: 'tube2' },
    }),
    step({
      id: 'indicator',
      title: t('Muhitni tekshiring', 'Проверьте среду', 'Check the pH'),
      instruction: t('Universal indikatordan ikkala probirkaga 2 tomchidan tomizing.', 'Добавьте по 2 капли универсального индикатора в обе пробирки.', 'Add 2 drops of universal indicator to each tube.'),
      safety: [t('Universal indikator spirtli — alangadan uzoqda saqlang.', 'Универсальный индикатор спиртовой — держите вдали от огня.', 'Universal indicator contains alcohol — keep it away from flames.')],
      hint: t('Tomizgichni indikator shishasida to‘ldiring, keyin probirkalar ustida bosing.', 'Наберите индикатор пипеткой, затем нажимайте над пробирками.', 'Fill the dropper at the indicator bottle, then click over the tubes.'),
      observation: t('Ikkalasi ham yashil — pH ≈7, muhit neytral. Indikator osh tuzini sezmaydi: kerakli tekshiruv boshqa.', 'Обе зелёные — pH ≈7, среда нейтральная. Индикатор не замечает поваренную соль: нужна другая проба.', 'Both are green — pH ≈7, neutral. The indicator cannot detect table salt: another test is needed.'),
      goal: { type: 'add', substance: 'universal-indicator', to: 'testTube', minDrops: 2, target: 'tube2' },
    }),
    step({
      id: 'silver1',
      title: t('Nazorat: №1 ga AgNO₃', 'Контроль: AgNO₃ в №1', 'Control: AgNO₃ in №1'),
      instruction: t('Kumush nitrat tomizgichi bilan №1 probirkaga 2–3 tomchi tomizing.', 'Пипеткой для нитрата серебра добавьте 2–3 капли в пробирку №1.', 'With the silver-nitrate dropper add 2–3 drops to tube №1.'),
      safety: [t('AgNO₃ o‘yuvchi va oksidlovchi — teriga tegsa, darhol yuving.', 'AgNO₃ едкий и окислитель — при попадании на кожу сразу промойте.', 'AgNO₃ is corrosive and an oxidiser — rinse it off your skin at once.')],
      hint: t('AgNO₃ shishasi eng o‘ngda.', 'Склянка AgNO₃ — крайняя справа.', 'The AgNO₃ bottle is on the far right.'),
      observation: t('Distillangan suv tiniq qoldi — unda xlorid ionlari yo‘q.', 'Дистиллированная вода осталась прозрачной — хлорид-ионов в ней нет.', 'The distilled water stays clear — it has no chloride ions.'),
      goal: { type: 'add', substance: 'agno3', to: 'testTube', minDrops: 2, target: 'tube1' },
    }),
    step({
      id: 'silver2',
      title: t('№2 ga AgNO₃', 'AgNO₃ в №2', 'AgNO₃ in №2'),
      instruction: t('Endi №2 probirkaga 2–3 tomchi kumush nitrat tomizing va №1 bilan solishtiring.', 'Теперь добавьте 2–3 капли нитрата серебра в пробирку №2 и сравните с №1.', 'Now add 2–3 drops of silver nitrate to tube №2 and compare it with №1.'),
      safety: [t('Albatta kumush tuzlari qoldiqlarini maxsus idishga to‘king.', 'Обязательно сливайте остатки солей серебра в отдельную ёмкость.', 'Always pour silver residues into the special waste container.')],
      hint: t('Probirkalarni oq fonda yonma-yon solishtiring.', 'Сравните пробирки рядом на белом фоне.', 'Compare the tubes side by side against a white background.'),
      observation: t('№2 probirkada oq loyqa paydo bo‘ldi — AgCl. Vodoprovod suvida xloridlar bor, u toza modda emas.', 'В пробирке №2 появилась белая муть — AgCl. В водопроводной воде есть хлориды, она не чистое вещество.', 'Tube №2 turned slightly white and cloudy — AgCl. Tap water contains chlorides; it is not a pure substance.'),
      goal: { type: 'reaction', reaction: 'agno3-nacl-precipitation' },
    }),
    quizStep(t('Yaxshi! Siz suvda erigan xloridlarni aniqlashni o‘rgandingiz.', 'Хорошо! Вы научились обнаруживать хлориды в воде.', 'Well done! You can now detect chlorides in water.')),
  ],
  quiz: [
    q('q1', t('Qaysi suv toza modda hisoblanadi?', 'Какая вода является чистым веществом?', 'Which water is a pure substance?'),
      [t('Daryo suvi', 'Речная вода', 'River water'), t('Vodoprovod suvi', 'Водопроводная вода', 'Tap water'), t('Distillangan suv', 'Дистиллированная вода', 'Distilled water'), t('Dengiz suvi', 'Морская вода', 'Sea water')],
      2, t('Distillangan suvda erigan tuzlar deyarli yo‘q.', 'В дистиллированной воде почти нет растворённых солей.', 'Distilled water has almost no dissolved salts.')),
    q('q2', t('Xlorid ionlarini qaysi reaktiv aniqlaydi?', 'Каким реактивом обнаруживают хлорид-ионы?', 'Which reagent detects chloride ions?'),
      [t('Fenolftalein', 'Фенолфталеин', 'Phenolphthalein'), t('Kumush nitrat', 'Нитрат серебра', 'Silver nitrate'), t('Natriy gidroksid', 'Гидроксид натрия', 'Sodium hydroxide'), t('Suv', 'Вода', 'Water')],
      1, t('Ag⁺ + Cl⁻ → AgCl↓ — oq cho‘kma.', 'Ag⁺ + Cl⁻ → AgCl↓ — белый осадок.', 'Ag⁺ + Cl⁻ → AgCl↓ — a white precipitate.')),
    q('q3', t('Nega universal indikator ikkala namunada bir xil rang berdi?', 'Почему универсальный индикатор одинаково окрасил оба образца?', 'Why did universal indicator give the same colour in both samples?'),
      [t('Indikator buzilgan', 'Индикатор испорчен', 'The indicator was spoilt'), t('NaCl neytral tuz — pH ni o‘zgartirmaydi', 'NaCl — нейтральная соль и не меняет pH', 'NaCl is a neutral salt and does not change the pH'), t('Ikkala suv distillangan', 'Обе воды дистиллированные', 'Both are distilled'), t('Indikator kam tomizildi', 'Мало индикатора', 'Too little indicator')],
      1, t('Indikator faqat kislotali yoki ishqoriy muhitni sezadi.', 'Индикатор чувствует только кислую или щелочную среду.', 'An indicator only senses acidity or alkalinity.')),
    q('q4', t('Reaksiya tenglamasini tanlang.', 'Выберите уравнение реакции.', 'Choose the equation.'),
      [same('AgNO₃ + NaCl → AgCl↓ + NaNO₃'), same('AgNO₃ + NaCl → Ag + Cl₂ + NaNO₃'), same('2AgNO₃ + NaCl → Ag₂Cl + NaNO₃'), same('AgNO₃ + H₂O → AgOH + HNO₃')],
      0, t('Ionlar o‘rin almashadi: Ag⁺ va Cl⁻ erimaydigan AgCl hosil qiladi.', 'Ионы обмениваются: Ag⁺ и Cl⁻ образуют нерастворимый AgCl.', 'The ions swap partners: Ag⁺ and Cl⁻ form insoluble AgCl.')),
    q('q5', t('№1 probirka (distillangan suv) nima uchun kerak edi?', 'Зачем нужна пробирка №1 (дистиллированная вода)?', 'Why was tube №1 (distilled water) needed?'),
      [t('Nazorat namunasi sifatida solishtirish uchun', 'Как контрольный образец для сравнения', 'As a control for comparison'), t('Kumush nitratni suyultirish uchun', 'Чтобы разбавить нитрат серебра', 'To dilute the silver nitrate'), t('Kerak emas edi', 'Она не нужна', 'It was not needed'), t('Tomizgichni yuvish uchun', 'Чтобы мыть пипетку', 'To rinse the dropper')],
      0, t('Nazorat namunasi reaktivning o‘zi loyqa bermasligini ko‘rsatadi.', 'Контрольный образец показывает, что сам реактив муть не даёт.', 'The control shows that the reagent alone does not make the water cloudy.')),
  ],
}
