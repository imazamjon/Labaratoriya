/**
 * Intro lab 7 — Signs of chemical reactions: colour change (phenolphthalein in NaOH), precipitate (CuSO₄ + NaOH),
 * gas (Na₂CO₃ dropped into an excess of 1 M HCl → CO₂). One dropper per reagent. TZ: docs/content/intro-07-reaction-signs.md
 */
import type { Lesson } from '../../../contracts/types'
import { PPE_BENCH, ppeStep, q, quizStep, rackWithTubes, step, t } from './intro-kit'

export const reactionSigns: Lesson = {
  id: 'reaction-signs',
  order: 7,
  title: t('Kimyoviy reaksiya belgilari', 'Признаки химических реакций', 'Signs of chemical reactions'),
  summary: t(
    'Uchta tajribada reaksiya belgilarini kuzatasiz: rang o‘zgarishi, cho‘kma tushishi va gaz ajralishi.',
    'В трёх опытах увидите признаки реакций: изменение окраски, выпадение осадка и выделение газа.',
    'In three experiments you will see the signs of reactions: a colour change, a precipitate and a gas.',
  ),
  goals: [
    t('Kimyoviy reaksiya belgilarini sanash', 'Перечислять признаки химических реакций', 'List the signs of chemical reactions'),
    t('Har bir belgini tajribada kuzatish', 'Наблюдать каждый признак на опыте', 'Observe each sign in an experiment'),
    t('Tomizgich bilan aniq ishlash', 'Аккуратно работать с пипеткой', 'Work neatly with a dropper'),
  ],
  durationMin: 15,
  level: 'basic',
  theory: [
    t(
      '**Kimyoviy reaksiya belgilari:** rang o‘zgarishi, cho‘kma tushishi yoki erishi, gaz ajralishi, hid paydo bo‘lishi, issiqlik va yorug‘lik chiqishi (yoki yutilishi). Bitta belgi ham reaksiya borligini ko‘rsatadi.',
      '**Признаки химических реакций:** изменение окраски, выпадение или растворение осадка, выделение газа, появление запаха, выделение (или поглощение) теплоты и света. Даже один признак говорит о реакции.',
      '**Signs of a chemical reaction:** a colour change, a precipitate forming or dissolving, a gas given off, a new smell, heat and light given out (or taken in). Even one sign shows a reaction.',
    ),
    t(
      '**Rang o‘zgarishi.** Fenolftalein ishqor bilan malina rangli shakl hosil qiladi. **Cho‘kma** — suvda erimaydigan modda: CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄.',
      '**Изменение окраски.** Фенолфталеин со щёлочью образует малиновую форму. **Осадок** — нерастворимое в воде вещество: CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄.',
      '**Colour change.** Phenolphthalein forms a magenta form with an alkali. **A precipitate** is a substance that does not dissolve in water: CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄.',
    ),
    t(
      '**Gaz ajralishi.** Soda (Na₂CO₃) kislota bilan karbonat angidrid gazini chiqaradi: Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑. Pufakchalar — gaz belgisi. Oshxonada sodani sirka bilan so‘ndirish ham shu reaksiya.',
      '**Выделение газа.** Сода (Na₂CO₃) с кислотой выделяет углекислый газ: Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑. Пузырьки — признак газа. Гашение соды уксусом на кухне — та же реакция.',
      '**A gas.** Soda (Na₂CO₃) gives off carbon dioxide with an acid: Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑. Bubbles show a gas. Mixing baking soda with vinegar in the kitchen is the same kind of reaction.',
    ),
  ],
  equations: ['CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄', 'Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑'],
  bench: [
    ...PPE_BENCH,
    ...rackWithTubes(420, [
      { id: 'tube1', label: 'NaOH', contents: [{ substance: 'naoh', ml: 2, molL: 0.1 }] },
      { id: 'tube2', label: 'CuSO₄', contents: [{ substance: 'cuso4', ml: 2, molL: 0.1 }] },
      { id: 'tube3', label: 'HCl 1 M', contents: [{ substance: 'hcl', ml: 2, molL: 1 }] },
    ]),
    { id: 'bottlePhph', kind: 'reagentBottle', x: 700, y: 610, contents: [{ substance: 'phenolphthalein', ml: 50, molL: 0.03 }] },
    { id: 'dropperPhph', kind: 'dropper', x: 790, y: 600 },
    { id: 'bottleNaoh', kind: 'reagentBottle', x: 840, y: 610, label: 'NaOH 1 M', contents: [{ substance: 'naoh', ml: 50, molL: 1 }] },
    { id: 'dropperNaoh', kind: 'dropper', x: 930, y: 600 },
    { id: 'bottleSoda', kind: 'reagentBottle', x: 980, y: 610, label: 'Na₂CO₃ 0,5 M', contents: [{ substance: 'na2co3', ml: 50, molL: 0.5 }] },
    { id: 'dropperSoda', kind: 'dropper', x: 1070, y: 600 },
  ],
  reagents: ['phenolphthalein', 'naoh', 'na2co3', 'hcl'],
  steps: [
    ppeStep(t('Albatta har bir reaktiv uchun alohida tomizgich ishlating.', 'Обязательно используйте для каждого реактива отдельную пипетку.', 'Always use a separate dropper for each reagent.')),
    step({
      id: 'inspect',
      title: t('Reaktivlarni ko‘zdan kechiring', 'Осмотрите реактивы', 'Look at the reagents'),
      instruction: t('Probirkalar va reagent shishalari ustida kursorni ushlab, ularning tarkibini o‘qing.', 'Наведите курсор на пробирки и склянки и прочитайте их состав.', 'Hover over the tubes and the reagent bottles and read what they contain.'),
      safety: [t('HCl va NaOH o‘yuvchi — teriga tegsa, ko‘p suv bilan yuving.', 'HCl и NaOH едкие — при попадании на кожу промойте большим количеством воды.', 'HCl and NaOH are corrosive — rinse skin with plenty of water if splashed.')],
      hint: t('Har bir tomizgich o‘z shishasining yonida turibdi.', 'Каждая пипетка лежит рядом со своей склянкой.', 'Each dropper lies next to its own bottle.'),
      observation: t('1-probirkada NaOH, 2-da CuSO₄ (ko‘k), 3-da xlorid kislota. Reaktivlar: fenolftalein, NaOH va soda eritmalari.', 'В 1-й пробирке NaOH, во 2-й CuSO₄ (синий), в 3-й соляная кислота. Реактивы: фенолфталеин, NaOH и раствор соды.', 'Tube 1 holds NaOH, tube 2 CuSO₄ (blue), tube 3 hydrochloric acid. Reagents: phenolphthalein, NaOH and soda solution.'),
      goal: { type: 'inspect', kinds: ['testTube', 'reagentBottle'] },
    }),
    step({
      id: 'colour',
      title: t('1-belgi: rang o‘zgarishi', 'Признак 1: изменение окраски', 'Sign 1: colour change'),
      instruction: t('Fenolftalein tomizgichi bilan 1-probirkaga (NaOH) 2–3 tomchi tomizing.', 'Пипеткой для фенолфталеина добавьте 2–3 капли в пробирку 1 (NaOH).', 'With the phenolphthalein dropper add 2–3 drops to tube 1 (NaOH).'),
      safety: [t('Tomizgich uchini eritmaga tekkizmang.', 'Не касайтесь кончиком пипетки раствора.', 'Do not touch the solution with the dropper tip.')],
      hint: t('Tomizgichni fenolftalein shishasi og‘zida bosing, keyin 1-probirka ustida bosing.', 'Нажмите пипеткой у склянки с фенолфталеином, затем над пробиркой 1.', 'Click the dropper at the phenolphthalein bottle, then over tube 1.'),
      observation: t('Rangsiz eritma malina rangga kirdi — rang o‘zgarishi reaksiya belgisi.', 'Бесцветный раствор стал малиновым — изменение окраски является признаком реакции.', 'The colourless solution turned magenta — a colour change is a sign of reaction.'),
      goal: { type: 'add', substance: 'phenolphthalein', to: 'testTube', minDrops: 2, target: 'tube1' },
    }),
    step({
      id: 'precipitate',
      title: t('2-belgi: cho‘kma tushishi', 'Признак 2: выпадение осадка', 'Sign 2: a precipitate'),
      instruction: t('NaOH tomizgichi bilan 2-probirkaga (CuSO₄) bir necha tomchi NaOH tomizing.', 'Пипеткой для NaOH добавьте несколько капель NaOH в пробирку 2 (CuSO₄).', 'With the NaOH dropper add a few drops of NaOH to tube 2 (CuSO₄).'),
      safety: [t('Albatta NaOH tomizgichini boshqa reaktivga botirmang.', 'Обязательно не опускайте пипетку для NaOH в другие реактивы.', 'Never dip the NaOH dropper into other reagents.')],
      hint: t('NaOH shishasi o‘rtada turibdi.', 'Склянка NaOH стоит посередине.', 'The NaOH bottle is in the middle.'),
      observation: t('Havorang cho‘kma Cu(OH)₂ tushdi — erimaydigan yangi modda hosil bo‘ldi.', 'Выпал голубой осадок Cu(OH)₂ — образовалось новое нерастворимое вещество.', 'A pale blue precipitate of Cu(OH)₂ formed — a new insoluble substance.'),
      goal: { type: 'reaction', reaction: 'cuso4-naoh-precipitation' },
    }),
    step({
      id: 'gas',
      title: t('3-belgi: gaz ajralishi', 'Признак 3: выделение газа', 'Sign 3: a gas'),
      instruction: t('Soda tomizgichi bilan 3-probirkaga (HCl) bir necha tomchi Na₂CO₃ eritmasi tomizing.', 'Пипеткой для соды добавьте несколько капель раствора Na₂CO₃ в пробирку 3 (HCl).', 'With the soda dropper add a few drops of Na₂CO₃ solution to tube 3 (HCl).'),
      safety: [t('Probirkaga yuqoridan qaramang — ko‘pik sachrashi mumkin.', 'Не заглядывайте в пробирку сверху — пена может брызнуть.', 'Do not look down into the tube — the froth may splash.')],
      hint: t('Soda shishasi o‘ng tomonda.', 'Склянка с содой справа.', 'The soda bottle is on the right.'),
      observation: t('Eritma ko‘piradi — karbonat angidrid (CO₂) gazi pufakchalari ajralmoqda.', 'Раствор вскипает — выделяются пузырьки углекислого газа (CO₂).', 'The solution fizzes — bubbles of carbon dioxide (CO₂) are given off.'),
      goal: { type: 'reaction', reaction: 'na2co3-hcl-gas' },
    }),
    quizStep(t('Ajoyib! Siz kimyoviy reaksiyaning uchta asosiy belgisini kuzatdingiz.', 'Отлично! Вы увидели три главных признака химической реакции.', 'Great! You have seen three main signs of a chemical reaction.')),
  ],
  quiz: [
    q('q1', t('Qaysi biri kimyoviy reaksiya belgisi emas?', 'Что НЕ является признаком реакции?', 'Which is NOT a sign of a chemical reaction?'),
      [t('Gaz ajralishi', 'Выделение газа', 'A gas given off'), t('Cho‘kma tushishi', 'Выпадение осадка', 'A precipitate'), t('Idishning boshqa joyga qo‘yilishi', 'Перестановка сосуда', 'Moving the vessel'), t('Rang o‘zgarishi', 'Изменение окраски', 'A colour change')],
      2, t('Idishni ko‘chirish moddani o‘zgartirmaydi.', 'Перестановка сосуда не меняет вещество.', 'Moving a vessel does not change any substance.')),
    q('q2', t('Soda va xlorid kislota reaksiyasida qanday gaz ajraladi?', 'Какой газ выделяется при реакции соды с соляной кислотой?', 'Which gas is given off when soda reacts with hydrochloric acid?'),
      [t('Vodorod', 'Водород', 'Hydrogen'), t('Kislorod', 'Кислород', 'Oxygen'), t('Karbonat angidrid', 'Углекислый газ', 'Carbon dioxide'), t('Xlor', 'Хлор', 'Chlorine')],
      2, t('Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑.', 'Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑.', 'Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑.')),
    q('q3', t('Cu(OH)₂ cho‘kmasining rangi qanday?', 'Какого цвета осадок Cu(OH)₂?', 'What colour is the Cu(OH)₂ precipitate?'),
      [t('Oq', 'Белый', 'White'), t('Havorang', 'Голубой', 'Pale blue'), t('Qora', 'Чёрный', 'Black'), t('Sariq', 'Жёлтый', 'Yellow')],
      1, t('Mis(II) gidroksid havorang iviqsimon cho‘kma.', 'Гидроксид меди(II) — голубой студенистый осадок.', 'Copper(II) hydroxide is a pale blue, jelly-like precipitate.')),
    q('q4', t('Fenolftalein NaOH eritmasida qanday rangga kiradi?', 'Какую окраску имеет фенолфталеин в растворе NaOH?', 'What colour does phenolphthalein turn in NaOH solution?'),
      [t('Malina', 'Малиновую', 'Magenta'), t('Ko‘k', 'Синюю', 'Blue'), t('Rangsiz qoladi', 'Остаётся бесцветным', 'It stays colourless'), t('Yashil', 'Зелёную', 'Green')],
      0, t('Ishqoriy muhitda (pH > 8,2) fenolftalein malina rangda.', 'В щелочной среде (pH > 8,2) фенолфталеин малиновый.', 'In alkali (pH > 8.2) phenolphthalein is magenta.')),
  ],
}
