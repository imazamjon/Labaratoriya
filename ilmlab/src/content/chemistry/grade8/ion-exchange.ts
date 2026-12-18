/**
 * Grade-8 lab 6 — Conditions for ion-exchange reactions. Three tubes show the three conditions:
 * 1) precipitate: CuSO₄ + NaOH → Cu(OH)₂↓ (core 'cuso4-naoh-precipitation', 8 drops of 1 mol/L NaOH);
 * 2) gas: Na₂CO₃ + HCl → NaCl + H₂O + CO₂↑ (core 'na2co3-hcl-gas');
 * 3) water: HCl + NaOH → NaCl + H₂O (core 'hcl-naoh-neutralization'), shown by phenolphthalein losing its colour
 *    after 20 drops of 0,1 mol/L HCl (0,1 mmol NaOH in tube 3).
 * Only core reactions and core substances are used here.
 */
import type { Lesson } from '../../../contracts/types'
import { fx, hwChoice, hwNumber, hwOpen, PPE_BENCH, ppeStep, q, quizStep, rackWithTubes, same, step, t } from '../lessons/intro-kit'

export const ionExchange: Lesson = {
  id: 'g8-ion-exchange',
  order: 6,
  grade: 8,
  title: t('Ion almashinish reaksiyalarining borish shartlari', 'Условия протекания реакций ионного обмена', 'Conditions for ion-exchange reactions'),
  summary: t(
    'Uchta probirkada reaksiyaning uchta shartini ko‘rasiz: cho‘kma, gaz yoki suv hosil bo‘lishi.',
    'В трёх пробирках вы увидите три условия протекания реакции: образование осадка, газа или воды.',
    'In three test tubes you will see the three conditions: formation of a precipitate, a gas, or water.',
  ),
  goals: [
    t('Ion almashinish reaksiyasi tushunchasini bilish', 'Знать понятие реакции ионного обмена', 'Know what an ion-exchange reaction is'),
    t('Reaksiya borishining uchta shartini (cho‘kma, gaz, suv) tajribada ko‘rsatish', 'Показать на опыте три условия протекания реакций (осадок, газ, вода)', 'Show on an experiment the three conditions for a reaction to occur (precipitate, gas, water)'),
    t('Ion almashinish reaksiyalarining tenglamalarini yozish', 'Записывать уравнения реакций ионного обмена', 'Write equations of ion-exchange reactions'),
  ],
  durationMin: 20,
  level: 'intermediate',
  theory: [
    t(
      '**Ion almashinish reaksiyasi** — eritmada reaksiyaga kirishuvchi moddalar ionlarining o‘zaro almashinishi bilan boradigan reaksiya. Hammasi ham almashinmaydi: reaksiya **faqat quyidagi shartlardan biri bajarilganda** sodir bo‘ladi — **cho‘kma**, **gaz** yoki **kam dissotsilanadigan modda** (masalan, suv) hosil bo‘lsa.',
      '**Реакция ионного обмена** — реакция в растворе, идущая за счёт обмена ионами между реагирующими веществами. Обмен происходит не всегда: реакция идёт **только если** образуется **осадок**, **газ** или **слабодиссоциирующее вещество** (например, вода).',
      '**Ion-exchange reaction** is a reaction in solution in which the reacting substances exchange ions. Not every pair reacts: the reaction goes **only if** a **precipitate**, a **gas** or a **weakly dissociating substance** (for example water) forms.',
    ),
    t(
      '**Cho‘kma:** CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄. Mis(II) ionlari va gidroksid ionlari erimaydigan Cu(OH)₂ hosil qiladi. **Gaz:** Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑. Karbonat ionlari vodorod ionlari bilan birikib, CO₂ gazini ajratadi.',
      '**Осадок:** CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄. Ионы меди(II) и гидроксид-ионы образуют нерастворимый Cu(OH)₂. **Газ:** Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑. Карбонат-ионы соединяются с ионами водорода и выделяют газ CO₂.',
      '**Precipitate:** CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄. Copper(II) and hydroxide ions form insoluble Cu(OH)₂. **Gas:** Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑. Carbonate ions combine with hydrogen ions and release CO₂ gas.',
    ),
    t(
      '**Suv:** HCl + NaOH → NaCl + H₂O. Vodorod ionlari va gidroksid ionlari birikib, kam dissotsilanadigan suv hosil qiladi (H⁺ + OH⁻ → H₂O). Bu neytrallanish reaksiyasi. Indikator (fenolftalein) rangining o‘zgarishi reaksiya tugaganini ko‘rsatadi.',
      '**Вода:** HCl + NaOH → NaCl + H₂O. Ионы водорода и гидроксид-ионы соединяются, образуя слабодиссоциирующую воду (H⁺ + OH⁻ → H₂O). Это реакция нейтрализации. Изменение цвета индикатора (фенолфталеина) показывает, что реакция завершилась.',
      '**Water:** HCl + NaOH → NaCl + H₂O. Hydrogen and hydroxide ions combine into weakly dissociating water (H⁺ + OH⁻ → H₂O). This is a neutralisation reaction. A change in the indicator colour (phenolphthalein) shows that the reaction is complete.',
    ),
    t(
      '**Shart bajarilmasa.** Agar hosil bo‘ladigan moddalar eriydigan tuz, gaz yoki suv bo‘lmasa (masalan, NaCl va NaNO₃ aralashtirilganda), eritmada hech qanday o‘zgarish bo‘lmaydi — ionlar erkin qoladi.',
      '**Если условие не выполняется.** Если образующиеся вещества — растворимая соль, без газа и воды (например, при смешивании NaCl и NaNO₃), в растворе не происходит никаких изменений: ионы остаются свободными.',
      '**If the condition is not met.** If the products are a soluble salt, with no gas and no water (for example when NaCl and NaNO₃ are mixed), nothing changes in the solution — the ions stay free.',
    ),
  ],
  equations: ['CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄', 'Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑', 'HCl + NaOH → NaCl + H₂O'],
  bench: [
    ...PPE_BENCH,
    ...rackWithTubes(420, [
      { id: 'tube1', label: 'CuSO₄ 0,1 M', contents: [{ substance: 'cuso4', ml: 2, molL: 0.1 }] },
      { id: 'tube2', label: 'Na₂CO₃ 0,1 M', contents: [{ substance: 'na2co3', ml: 2, molL: 0.1 }] },
      { id: 'tube3', label: 'NaOH 0,1 M + fenolftalein', contents: [{ substance: 'naoh', ml: 1, molL: 0.1 }, { substance: 'phenolphthalein', ml: 0.2, molL: 0.03 }] },
    ]),
    { id: 'bottleNaoh', kind: 'reagentBottle', x: 700, y: 610, label: 'NaOH 1 M', contents: [{ substance: 'naoh', ml: 50, molL: 1 }] },
    { id: 'dropperNaoh', kind: 'dropper', x: 790, y: 600 },
    { id: 'bottleHcl', kind: 'reagentBottle', x: 840, y: 610, label: 'HCl 0,1 M', contents: [{ substance: 'hcl', ml: 50, molL: 0.1 }] },
    { id: 'dropperHcl', kind: 'dropper', x: 930, y: 600 },
  ],
  reagents: ['cuso4', 'naoh', 'na2co3', 'hcl', 'phenolphthalein'],
  steps: [
    ppeStep(t('NaOH va HCl bilan ishlashda ko‘zoynak va qo‘lqop majburiy.', 'При работе с NaOH и HCl очки и перчатки обязательны.', 'Goggles and gloves are compulsory when working with NaOH and HCl.')),
    step({
      id: 'inspect',
      title: t('Probirkalar va reaktivlarni ko‘zdan kechiring', 'Осмотрите пробирки и реактивы', 'Look at the tubes and reagents'),
      instruction: t('Probirkalar va shishalar ustida kursorni ushlab, tarkibini o‘qing.', 'Наведите курсор на пробирки и склянки и прочитайте их состав.', 'Hover over the tubes and bottles and read their contents.'),
      safety: [t('Ishqor va kislota shishalarini ochiq qoldirmang.', 'Не оставляйте склянки со щёлочью и кислотой открытыми.', 'Do not leave the alkali and acid bottles open.')],
      hint: t('Probirka yorlig‘ida uning tarkibi yozilgan.', 'На надписи пробирки написан её состав.', 'The tube label shows its contents.'),
      observation: t(
        '1-probirka: CuSO₄ (ko‘k). 2-probirka: Na₂CO₃ (rangsiz). 3-probirka: NaOH va fenolftalein (pushti). Shishalarda NaOH 1 mol/l va HCl 0,1 mol/l.',
        'В 1-й пробирке CuSO₄ (синий). Во 2-й — Na₂CO₃ (бесцветный). В 3-й — NaOH и фенолфталеин (розовый). В склянках NaOH 1 моль/л и HCl 0,1 моль/л.',
        'Tube 1: CuSO₄ (blue). Tube 2: Na₂CO₃ (colourless). Tube 3: NaOH and phenolphthalein (pink). The bottles hold NaOH 1 mol/L and HCl 0.1 mol/L.',
      ),
      goal: { type: 'inspect', kinds: ['testTube', 'reagentBottle'] },
    }),
    step({
      id: 'precipitate',
      title: t('1-shart: cho‘kma hosil bo‘ladi', 'Условие 1: образуется осадок', 'Condition 1: a precipitate forms'),
      instruction: t('NaOH tomizgichini to‘ldiring va 1-probirkadagi CuSO₄ ga 8 tomchi NaOH tomizing.', 'Наберите пипетку NaOH и добавьте 8 капель NaOH в 1-ю пробирку с CuSO₄.', 'Fill the NaOH dropper and add 8 drops of NaOH to the CuSO₄ in tube 1.'),
      safety: [t('NaOH ko‘zga tushsa, darhol ko‘p suv bilan yuving.', 'Если NaOH попал в глаза, сразу промойте их большим количеством воды.', 'If NaOH gets in your eyes, rinse at once with plenty of water.')],
      hint: t('8 tomchi NaOH 1 mol/l = 0,4 mmol — CuSO₄ (0,2 mmol) ni to‘liq cho‘ktirish uchun yetarli.', '8 капель NaOH 1 моль/л = 0,4 ммоль — достаточно для полного осаждения CuSO₄ (0,2 ммоль).', '8 drops of 1 mol/L NaOH = 0.4 mmol — enough to precipitate all of the CuSO₄ (0.2 mmol).'),
      observation: t('Havorang cho‘kma Cu(OH)₂ hosil bo‘ldi: CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄. Cho‘kma hosil bo‘lishi — ion almashinish reaksiyasining birinchi sharti.', 'Образовался голубой осадок Cu(OH)₂: CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄. Образование осадка — первое условие протекания реакции ионного обмена.', 'A pale blue precipitate of Cu(OH)₂ has formed: CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄. Formation of a precipitate is the first condition for an ion-exchange reaction.'),
      goal: { type: 'add', substance: 'naoh', to: 'testTube', minDrops: 8, target: 'tube1' },
    }),
    step({
      id: 'gas',
      title: t('2-shart: gaz ajraladi', 'Условие 2: выделяется газ', 'Condition 2: a gas is released'),
      instruction: t('HCl tomizgichini to‘ldiring va 2-probirkadagi Na₂CO₃ ga tomchilab HCl tomizing (kamida 10 tomchi).', 'Наберите пипетку HCl и добавляйте по каплям HCl в 2-ю пробирку с Na₂CO₃ (не меньше 10 капель).', 'Fill the HCl dropper and add HCl drop by drop to the Na₂CO₃ in tube 2 (at least 10 drops).'),
      safety: [
        t('HCl sachrasa, darhol ko‘p suv bilan yuving. Gazni yuzingizga yaqin tutmang.', 'При брызгах HCl сразу промойте большим количеством воды. Не наклоняйтесь близко к пробирке.', 'If HCl splashes, rinse at once with plenty of water. Do not bend close to the tube.'),
      ],
      hint: t('Tomizgichni HCl 0,1 mol/l shishasi ustida bosing, so‘ng 2-probirka ustida bosing.', 'Нажмите пипеткой над склянкой HCl 0,1 моль/л, затем над 2-й пробиркой.', 'Click the dropper over the HCl 0.1 mol/L bottle, then over tube 2.'),
      observation: t('Probirkada pufakchalar paydo bo‘ldi — CO₂ gazi ajraldi: Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑. Gaz ajralishi — ikkinchi shart.', 'В пробирке появились пузырьки — выделился газ CO₂: Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑. Выделение газа — второе условие.', 'Bubbles have appeared in the tube — CO₂ gas is released: Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑. Release of a gas is the second condition.'),
      goal: { type: 'reaction', reaction: 'na2co3-hcl-gas' },
    }),
    step({
      id: 'water',
      title: t('3-shart: suv hosil bo‘ladi (neytrallanish)', 'Условие 3: образуется вода (нейтрализация)', 'Condition 3: water forms (neutralisation)'),
      instruction: t('HCl tomizgichidan 3-probirkadagi pushti eritmaga tomchilab HCl tomizing — jami 20 tomchi.', 'Добавляйте HCl по каплям в 3-ю пробирку с розовым раствором — всего 20 капель.', 'Add HCl drop by drop to the pink solution in tube 3 — 20 drops in total.'),
      safety: [t('Kislota sachrasa, darhol ko‘p suv bilan yuving.', 'При брызгах кислоты сразу промойте большим количеством воды.', 'If acid splashes, rinse at once with plenty of water.')],
      hint: t('20 tomchi 0,1 mol/l HCl = 0,1 mmol — 3-probirkadagi NaOH (0,1 mmol) ni to‘liq neytrallaydi.', '20 капель HCl 0,1 моль/л = 0,1 ммоль — полностью нейтрализует NaOH (0,1 ммоль) в 3-й пробирке.', '20 drops of 0.1 mol/L HCl = 0.1 mmol — completely neutralises the NaOH (0.1 mmol) in tube 3.'),
      observation: t('Pushti rang yo‘qoldi: HCl + NaOH → NaCl + H₂O. Suv hosil bo‘lishi — uchinchi shart, neytrallanish tugadi.', 'Розовая окраска исчезла: HCl + NaOH → NaCl + H₂O. Образование воды — третье условие, нейтрализация завершена.', 'The pink colour has gone: HCl + NaOH → NaCl + H₂O. Formation of water is the third condition, and the neutralisation is complete.'),
      goal: { type: 'add', substance: 'hcl', to: 'testTube', minDrops: 20, target: 'tube3' },
    }),
    quizStep(t(
      'Ajoyib! Siz ion almashinish reaksiyasining uchta sharti — cho‘kma, gaz va suv hosil bo‘lishini ko‘rdingiz.',
      'Отлично! Вы увидели три условия реакции ионного обмена: образование осадка, газа и воды.',
      'Great! You saw the three conditions for an ion-exchange reaction: formation of a precipitate, a gas and water.',
    )),
  ],
  quiz: [
    q('q1', t('Ion almashinish reaksiyasi qachon sodir bo‘ladi?', 'Когда происходит реакция ионного обмена?', 'When does an ion-exchange reaction occur?'),
      [t('Cho‘kma, gaz yoki suv hosil bo‘lganda', 'Когда образуется осадок, газ или вода', 'When a precipitate, a gas or water forms'), t('Har doim, eritmalar aralashganda', 'Всегда, когда смешиваются растворы', 'Always, whenever solutions are mixed'), t('Faqat eritma qiziganda', 'Только когда раствор нагревается', 'Only when the solution is heated'), t('Faqat metall ishtirokida', 'Только при участии металла', 'Only when a metal takes part')], 0,
      t('Ion almashinish reaksiyasi uchun cho‘kma, gaz yoki kam dissotsilanadigan modda (suv) hosil bo‘lishi shart.', 'Для реакции ионного обмена необходимо образование осадка, газа или слабодиссоциирующего вещества (воды).', 'An ion-exchange reaction requires the formation of a precipitate, a gas or a weakly dissociating substance (water).')),
    q('q2', t('Na₂CO₃ + 2HCl reaksiyasida qaysi gaz ajraladi?', 'Какой газ выделяется в реакции Na₂CO₃ + 2HCl?', 'Which gas is released in the reaction Na₂CO₃ + 2HCl?'),
      [same('CO₂'), same('H₂'), same('O₂'), same('Cl₂')], 0,
      t('Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑: karbonat angidrid ajraladi.', 'Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑: выделяется углекислый газ.', 'Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑: carbon dioxide is released.')),
    q('q3', t('HCl + NaOH reaksiyasida qanday modda hosil bo‘ladi?', 'Какое вещество образуется в реакции HCl + NaOH?', 'Which substance forms in the reaction HCl + NaOH?'),
      [t('NaCl va H₂O', 'NaCl и H₂O', 'NaCl and H₂O'), t('Na₂SO₄ va H₂', 'Na₂SO₄ и H₂', 'Na₂SO₄ and H₂'), t('CuO va H₂O', 'CuO и H₂O', 'CuO and H₂O'), t('NaCl va H₂', 'NaCl и H₂', 'NaCl and H₂')], 0,
      t('HCl + NaOH → NaCl + H₂O: neytrallanish reaksiyasi.', 'HCl + NaOH → NaCl + H₂O: реакция нейтрализации.', 'HCl + NaOH → NaCl + H₂O: a neutralisation reaction.')),
    q('q4', t('NaCl va NaNO₃ eritmalari aralashtirilganda nima bo‘ladi?', 'Что произойдёт при смешивании растворов NaCl и NaNO₃?', 'What happens when NaCl and NaNO₃ solutions are mixed?'),
      [t('Hech qanday reaksiya bo‘lmaydi (cho‘kma, gaz, suv hosil bo‘lmaydi)', 'Реакция не идёт (ни осадка, ни газа, ни воды не образуется)', 'No reaction occurs (no precipitate, gas or water forms)'), t('AgCl cho‘kmasi tushadi', 'Выпадает осадок AgCl', 'A precipitate of AgCl falls'), t('CO₂ gazi ajraladi', 'Выделяется газ CO₂', 'CO₂ gas is released'), t('Vodorod ajraladi', 'Выделяется водород', 'Hydrogen is released')], 0,
      t('Hosil bo‘ladigan moddalar eriydigan tuzlar bo‘lgani uchun ion almashinish sodir bo‘lmaydi.', 'Образующиеся вещества — растворимые соли, поэтому ионного обмена не происходит.', 'The possible products are soluble salts, so no ion exchange takes place.')),
    q('q5', t('Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑. 1 mol HCl bilan reaksiyaga kirishganda necha mol CO₂ hosil bo‘ladi?', 'Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑. Сколько моль CO₂ образуется при реакции 1 моль HCl?', 'Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑. How many moles of CO₂ form from 1 mol of HCl?'),
      [same('0,25'), same('0,5'), same('1'), same('2')], 1,
      t('2 mol HCl — 1 mol CO₂. Demak 1 mol HCl dan 0,5 mol CO₂ hosil bo‘ladi.', '2 моль HCl дают 1 моль CO₂. Значит, из 1 моль HCl получится 0,5 моль CO₂.', '2 mol of HCl give 1 mol of CO₂. So 1 mol of HCl gives 0.5 mol of CO₂.')),
  ],
  formulas: [
    fx('n = c · V', t(
      'n — modda miqdori (mol), c — molyar konsentratsiya (mol/l), V — hajm (l). 1 ml 0,1 mol/l NaOH: 0,1 · 0,001 = 0,0001 mol = 0,1 mmol.',
      'n — количество вещества (моль), c — молярная концентрация (моль/л), V — объём (л). 1 мл NaOH 0,1 моль/л: 0,1 · 0,001 = 0,0001 моль = 0,1 ммоль.',
      'n — amount of substance (mol), c — molar concentration (mol/L), V — volume (L). 1 mL of 0.1 mol/L NaOH: 0.1 · 0.001 = 0.0001 mol = 0.1 mmol.',
    )),
    fx('V = n · Vm', t(
      'Gaz hajmi (normal sharoitda): V — hajm (l), n — modda miqdori (mol), Vm = 22,4 l/mol.',
      'Объём газа (нормальные условия): V — объём (л), n — количество вещества (моль), Vm = 22,4 л/моль.',
      'Volume of a gas (normal conditions): V — volume (L), n — amount of substance (mol), Vm = 22.4 L/mol.',
    )),
    fx('n(CO₂) = ½ · n(HCl)', t(
      'Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑: 2 mol HCl dan 1 mol CO₂ hosil bo‘ladi.',
      'Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑: из 2 моль HCl получается 1 моль CO₂.',
      'Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑: 2 mol of HCl give 1 mol of CO₂.',
    )),
  ],
  homework: [
    hwNumber('hw1', t('0,2 mol CO₂ gazi normal sharoitda necha litr hajmni egallaydi? (Vm = 22,4 l/mol)', 'Какой объём (в литрах) займёт 0,2 моль CO₂ при нормальных условиях? (Vm = 22,4 л/моль)', 'What volume in litres does 0.2 mol of CO₂ occupy at normal conditions? (Vm = 22.4 L/mol)'),
      4.48, 'l', 0.05, t('V = n · Vm = 0,2 · 22,4 = 4,48 l.', 'V = n · Vm = 0,2 · 22,4 = 4,48 л.', 'V = n · Vm = 0.2 · 22.4 = 4.48 L.')),
    hwNumber('hw2', t('0,1 mol CuSO₄ to‘liq cho‘kkanda necha gramm Cu(OH)₂ hosil bo‘ladi? (M(Cu(OH)₂) = 98 g/mol)', 'Сколько граммов Cu(OH)₂ образуется при полном осаждении 0,1 моль CuSO₄? (M(Cu(OH)₂) = 98 г/моль)', 'How many grams of Cu(OH)₂ form when 0.1 mol of CuSO₄ is fully precipitated? (M(Cu(OH)₂) = 98 g/mol)'),
      9.8, 'g', 0.05, t('CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄: n(Cu(OH)₂) = n(CuSO₄) = 0,1 mol; m = 0,1 · 98 = 9,8 g.', 'CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄: n(Cu(OH)₂) = n(CuSO₄) = 0,1 моль; m = 0,1 · 98 = 9,8 г.', 'CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄: n(Cu(OH)₂) = n(CuSO₄) = 0.1 mol; m = 0.1 · 98 = 9.8 g.')),
    hwChoice('hw3', t('Qaysi juft moddalar aralashtirilganda gaz ajraladi?', 'Смешивание каких веществ приводит к выделению газа?', 'Which pair of substances gives off a gas when mixed?'),
      [t('Na₂CO₃ va HCl', 'Na₂CO₃ и HCl', 'Na₂CO₃ and HCl'), t('NaCl va NaNO₃', 'NaCl и NaNO₃', 'NaCl and NaNO₃'), t('CuSO₄ va NaOH', 'CuSO₄ и NaOH', 'CuSO₄ and NaOH'), t('HCl va NaOH', 'HCl и NaOH', 'HCl and NaOH')], 0,
      t('Karbonat va kislota reaksiyasida CO₂ gazi ajraladi. Qolgan juftliklarda gaz hosil bo‘lmaydi.', 'При реакции карбоната с кислотой выделяется CO₂. В остальных парах газ не образуется.', 'A carbonate reacting with an acid releases CO₂. The other pairs give no gas.')),
    hwChoice('hw4', t('Fenolftalein rangi nima sababdan 3-probirkada yo‘qoldi?', 'Почему пропала окраска фенолфталеина в 3-й пробирке?', 'Why did the phenolphthalein colour disappear in tube 3?'),
      [t('NaOH to‘liq neytrallanib, eritma neytral bo‘ldi', 'NaOH полностью нейтрализовался, и раствор стал нейтральным', 'The NaOH was fully neutralised and the solution became neutral'), t('Fenolftalein gaz bo‘lib uchib ketdi', 'Фенолфталеин улетучился в виде газа', 'The phenolphthalein evaporated as a gas'), t('Cho‘kma tushib indikatorni yutdi', 'Выпал осадок и поглотил индикатор', 'A precipitate fell and absorbed the indicator'), t('Eritma qizigani uchun', 'Потому что раствор нагрелся', 'Because the solution got warm')], 0,
      t('HCl + NaOH → NaCl + H₂O. Ishqor tugagach eritma neytral bo‘ladi va fenolftalein rangsiz bo‘ladi.', 'HCl + NaOH → NaCl + H₂O. Когда щёлочь заканчивается, раствор становится нейтральным, и фенолфталеин обесцвечивается.', 'HCl + NaOH → NaCl + H₂O. When the alkali runs out, the solution becomes neutral and phenolphthalein is colourless.')),
    hwOpen('hw5', t('NaCl va NaNO₃ eritmalari aralashtirilganda nega reaksiya bormaydi? Ion almashinish sharti asosida tushuntiring.', 'Почему реакция не идёт при смешивании растворов NaCl и NaNO₃? Объясните на основе условия ионного обмена.', 'Why is there no reaction when NaCl and NaNO₃ solutions are mixed? Explain using the condition for ion exchange.'),
      t(
        'Ion almashinishda hosil bo‘ladigan moddalar NaNO₃ va NaCl bo‘lib, ikkalasi ham suvda yaxshi eriydi. Cho‘kma, gaz yoki suv hosil bo‘lmaydi, shuning uchun ionlar eritmada erkin qoladi va reaksiya bormaydi.',
        'Продуктами обмена были бы NaNO₃ и NaCl — обе соли хорошо растворимы в воде. Ни осадка, ни газа, ни воды не образуется, поэтому ионы остаются свободными в растворе и реакция не идёт.',
        'The possible products of the exchange would be NaNO₃ and NaCl — both salts are well soluble in water. No precipitate, gas or water forms, so the ions stay free in solution and no reaction takes place.',
      )),
  ],
}
