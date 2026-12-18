/**
 * Grade-8 lab 3 — Amphoteric hydroxide Zn(OH)₂:
 * 1) ZnCl₂ + NaOH (1 mol/L, drop by drop): 8 drops = 0,4 mmol NaOH = 2 × 0,2 mmol ZnCl₂ → white Zn(OH)₂ ('g8-zncl2-naoh');
 * 2) 8 more drops dissolve it in excess alkali → Na₂[Zn(OH)₄] ('g8-znoh2-naoh'), 16 drops in total;
 * 3) Zn(OH)₂ in tube 2 (prepared earlier, 0,02 g in water) dissolves in 8 drops of HCl 1 mol/L ('g8-znoh2-hcl').
 * Each drop of 1 mol/L reagent is 0,05 mmol.
 */
import type { Lesson } from '../../../contracts/types'
import { fx, hwChoice, hwNumber, hwOpen, PPE_BENCH, ppeStep, q, quizStep, rackWithTubes, same, step, t } from '../lessons/intro-kit'

export const amphotericZinc: Lesson = {
  id: 'g8-amphoteric-zinc',
  order: 3,
  grade: 8,
  title: t('Amfoter gidroksid: rux gidroksid Zn(OH)₂', 'Амфотерный гидроксид: гидроксид цинка Zn(OH)₂', 'An amphoteric hydroxide: zinc hydroxide Zn(OH)₂'),
  summary: t(
    'Rux xlorid eritmasiga ishqor tomchilatib oq Zn(OH)₂ cho‘ktirasiz, so‘ng uning ortiqcha ishqorda va kislotada erishini kuzatasiz.',
    'Добавляя по каплям щёлочь к раствору хлорида цинка, осадите белый Zn(OH)₂ и наблюдайте его растворение в избытке щёлочи и в кислоте.',
    'Add alkali drop by drop to zinc chloride solution to precipitate white Zn(OH)₂, then watch it dissolve in excess alkali and in acid.',
  ),
  goals: [
    t('Amfoter gidroksid tushunchasini bilish', 'Знать понятие амфотерного гидроксида', 'Know what an amphoteric hydroxide is'),
    t('Rux gidroksidning ishqor va kislota bilan reaksiyasini kuzatish', 'Наблюдать реакции гидроксида цинка со щёлочью и кислотой', 'Observe zinc hydroxide react with an alkali and with an acid'),
    t('Reaksiya tenglamalarini yozish', 'Записывать уравнения реакций', 'Write the reaction equations'),
  ],
  durationMin: 20,
  level: 'intermediate',
  theory: [
    t(
      '**Amfoterlik.** Ba’zi metall gidroksidlari ham kislota, ham ishqor bilan reaksiyaga kirishadi. Bunday gidroksidlar **amfoter** deyiladi. Rux gidroksid Zn(OH)₂ — shunday moddalardan biri.',
      '**Амфотерность.** Некоторые гидроксиды металлов реагируют и с кислотами, и со щёлочами. Такие гидроксиды называют **амфотерными**. Гидроксид цинка Zn(OH)₂ — один из них.',
      '**Amphoterism.** Some metal hydroxides react with both acids and alkalis. Such hydroxides are called **amphoteric**. Zinc hydroxide Zn(OH)₂ is one of them.',
    ),
    t(
      '**Cho‘kma hosil bo‘lishi.** Rux xlorid eritmasiga ishqor qo‘shilganda Zn(OH)₂ oq cho‘kma sifatida tushadi: ZnCl₂ + 2NaOH → Zn(OH)₂↓ + 2NaCl. 0,2 mmol ZnCl₂ ni to‘liq cho‘ktirish uchun 0,4 mmol NaOH, ya’ni 1 mol/l eritmadan 8 tomchi kerak.',
      '**Образование осадка.** При добавлении щёлочи к раствору хлорида цинка выпадает белый осадок Zn(OH)₂: ZnCl₂ + 2NaOH → Zn(OH)₂↓ + 2NaCl. Для полного осаждения 0,2 ммоль ZnCl₂ нужно 0,4 ммоль NaOH, то есть 8 капель раствора 1 моль/л.',
      '**Forming a precipitate.** When alkali is added to zinc chloride solution, white Zn(OH)₂ settles: ZnCl₂ + 2NaOH → Zn(OH)₂↓ + 2NaCl. To precipitate 0.2 mmol of ZnCl₂ completely, 0.4 mmol of NaOH is needed — 8 drops of the 1 mol/L solution.',
    ),
    t(
      '**Ortiqcha ishqorda.** Ortiqcha NaOH cho‘kmani eritadi: Zn(OH)₂ + 2NaOH → Na₂[Zn(OH)₄]. Hosil bo‘lgan natriy tetragidroksozinkat — rangsiz eritma. **Kislotada** esa Zn(OH)₂ tuz va suv hosil qilib eriydi: Zn(OH)₂ + 2HCl → ZnCl₂ + 2H₂O.',
      '**В избытке щёлочи.** Избыток NaOH растворяет осадок: Zn(OH)₂ + 2NaOH → Na₂[Zn(OH)₄]. Образующийся тетрагидроксоцинкат натрия — бесцветный раствор. **В кислоте** Zn(OH)₂ растворяется с образованием соли и воды: Zn(OH)₂ + 2HCl → ZnCl₂ + 2H₂O.',
      '**In excess alkali.** Excess NaOH dissolves the precipitate: Zn(OH)₂ + 2NaOH → Na₂[Zn(OH)₄]. The sodium tetrahydroxozincate formed is a colourless solution. **In acid**, Zn(OH)₂ dissolves to form a salt and water: Zn(OH)₂ + 2HCl → ZnCl₂ + 2H₂O.',
    ),
    t(
      '**Xulosa.** Zn(OH)₂ kislota bilan asos kabi, ishqor bilan esa kislotali oksid kabi reaksiyaga kirishadi — bu **amfoterlik**. Amfoter gidroksidlar: Zn(OH)₂, Al(OH)₃, Cr(OH)₃ (ular ikki yo‘nalishda ham eriydi).',
      '**Вывод.** Zn(OH)₂ реагирует с кислотой как основание, а со щёлочью — как кислотный оксид: это и есть **амфотерность**. Амфотерные гидроксиды: Zn(OH)₂, Al(OH)₃, Cr(OH)₃ — они растворяются в обоих направлениях.',
      '**Conclusion.** Zn(OH)₂ reacts with acid like a base, and with alkali like an acidic oxide: this is **amphoterism**. Amphoteric hydroxides: Zn(OH)₂, Al(OH)₃, Cr(OH)₃ — they dissolve in both directions.',
    ),
  ],
  equations: ['ZnCl₂ + 2NaOH → Zn(OH)₂↓ + 2NaCl', 'Zn(OH)₂ + 2NaOH → Na₂[Zn(OH)₄]', 'Zn(OH)₂ + 2HCl → ZnCl₂ + 2H₂O'],
  bench: [
    ...PPE_BENCH,
    ...rackWithTubes(420, [
      { id: 'tube1', label: 'ZnCl₂ 0,1 M', contents: [{ substance: 'zncl2', ml: 2, molL: 0.1 }] },
      { id: 'tube2', label: 'Zn(OH)₂ + H₂O', contents: [{ substance: 'water', ml: 2 }, { substance: 'znoh2', g: 0.02 }] },
    ]),
    { id: 'bottleNaoh', kind: 'reagentBottle', x: 700, y: 610, label: 'NaOH 1 M', contents: [{ substance: 'naoh', ml: 50, molL: 1 }] },
    { id: 'dropperNaoh', kind: 'dropper', x: 790, y: 600 },
    { id: 'bottleHcl', kind: 'reagentBottle', x: 840, y: 610, label: 'HCl 1 M', contents: [{ substance: 'hcl', ml: 50, molL: 1 }] },
    { id: 'dropperHcl', kind: 'dropper', x: 930, y: 600 },
  ],
  reagents: ['zncl2', 'naoh', 'hcl'],
  steps: [
    ppeStep(t('NaOH va HCl 1 mol/l bilan ishlashda ko‘zoynak va qo‘lqop majburiy.', 'При работе с NaOH и HCl 1 моль/л очки и перчатки обязательны.', 'Goggles and gloves are compulsory when working with 1 mol/L NaOH and HCl.')),
    step({
      id: 'inspect',
      title: t('Reaktivlarni ko‘zdan kechiring', 'Осмотрите реактивы', 'Look at the reagents'),
      instruction: t('Probirkalar va shishalar ustida kursorni ushlab, ularning tarkibini o‘qing.', 'Наведите курсор на пробирки и склянки и прочитайте их состав.', 'Hover over the test tubes and bottles and read their contents.'),
      safety: [t('Shishalarni ochiq qoldirmang, qopqoqlarni almashtirmang.', 'Не оставляйте склянки открытыми и не меняйте пробки местами.', 'Do not leave the bottles open or swap the caps.')],
      hint: t('Kursorni probirka ustiga olib boring — yorliq va tarkib ko‘rinadi.', 'Наведите курсор на пробирку — появятся надпись и состав.', 'Move the cursor over a test tube — its label and contents appear.'),
      observation: t(
        '1-probirkada 2 ml 0,1 mol/l ZnCl₂ — rangsiz eritma. 2-probirkada suv va oq Zn(OH)₂ cho‘kmasi. Shishalarda 1 mol/l NaOH va 1 mol/l HCl.',
        'В 1-й пробирке 2 мл ZnCl₂ 0,1 моль/л — бесцветный раствор. Во 2-й — вода и белый осадок Zn(OH)₂. В склянках — NaOH и HCl 1 моль/л.',
        'Tube 1 holds 2 mL of 0.1 mol/L ZnCl₂ — a colourless solution. Tube 2 holds water and a white Zn(OH)₂ precipitate. The bottles hold 1 mol/L NaOH and HCl.',
      ),
      goal: { type: 'inspect', kinds: ['testTube', 'reagentBottle'] },
    }),
    step({
      id: 'precipitate',
      title: t('Rux xloridga ishqor tomchilating', 'Добавляйте щёлочь к хлориду цинка по каплям', 'Add alkali to the zinc chloride drop by drop'),
      instruction: t('NaOH tomizgichini to‘ldiring va 1-probirkaga 8 tomchi NaOH tomizing.', 'Наберите пипетку NaOH и добавьте 8 капель в 1-ю пробирку.', 'Fill the NaOH dropper and add 8 drops of NaOH to tube 1.'),
      safety: [t('NaOH ko‘zga tushsa, darhol ko‘p suv bilan yuving.', 'Если NaOH попал в глаза, сразу промойте их большим количеством воды.', 'If NaOH gets in your eyes, rinse at once with plenty of water.')],
      hint: t('Tomizgichni NaOH shishasi ustida bosing, so‘ng probirka ustida bosing. 8 tomchi = 0,4 mmol NaOH.', 'Нажмите пипеткой над склянкой с NaOH, затем над пробиркой. 8 капель = 0,4 ммоль NaOH.', 'Click the dropper over the NaOH bottle, then over the tube. 8 drops = 0.4 mmol NaOH.'),
      observation: t('Oq iviqsimon cho‘kma Zn(OH)₂ hosil bo‘ldi: ZnCl₂ + 2NaOH → Zn(OH)₂↓ + 2NaCl. Rux xlorid to‘liq cho‘kdi.', 'Образовался белый студенистый осадок Zn(OH)₂: ZnCl₂ + 2NaOH → Zn(OH)₂↓ + 2NaCl. Хлорид цинка полностью осаждён.', 'A white, jelly-like precipitate of Zn(OH)₂ has formed: ZnCl₂ + 2NaOH → Zn(OH)₂↓ + 2NaCl. The zinc chloride is fully precipitated.'),
      goal: { type: 'add', substance: 'naoh', to: 'testTube', minDrops: 8, target: 'tube1' },
    }),
    step({
      id: 'excess',
      title: t('Ortiqcha ishqor qo‘shing', 'Добавьте избыток щёлочи', 'Add excess alkali'),
      instruction: t('Yana NaOH tomchilating — jami 16 tomchi bo‘lguncha. Cho‘kma erib ketishini kuzating.', 'Добавляйте NaOH по каплям — всего 16 капель. Следите, как осадок растворяется.', 'Keep adding NaOH drop by drop — 16 drops in total. Watch the precipitate dissolve.'),
      safety: [t('Ortiqcha ishqor ham o‘yuvchi — sachratmang.', 'Избыток щёлочи тоже едкий — не допускайте брызг.', 'Excess alkali is also corrosive — do not let it splash.')],
      hint: t('Ishqorning 9-tomchidan boshlab cho‘kma asta-sekin eriy boshlaydi.', 'Начиная с 9-й капли щёлочи осадок начинает растворяться.', 'From the 9th drop of alkali the precipitate starts to dissolve.'),
      observation: t('Cho‘kma to‘liq erib, eritma tiniq bo‘ldi: Zn(OH)₂ + 2NaOH → Na₂[Zn(OH)₄]. Rux gidroksid ortiqcha ishqorda eriydi — u amfoter.', 'Осадок полностью растворился, раствор стал прозрачным: Zn(OH)₂ + 2NaOH → Na₂[Zn(OH)₄]. Гидроксид цинка растворяется в избытке щёлочи — он амфотерен.', 'The precipitate has fully dissolved and the solution is clear: Zn(OH)₂ + 2NaOH → Na₂[Zn(OH)₄]. Zinc hydroxide dissolves in excess alkali — it is amphoteric.'),
      goal: { type: 'add', substance: 'naoh', to: 'testTube', minDrops: 16, target: 'tube1' },
    }),
    step({
      id: 'acid',
      title: t('Ikkinchi probirkadagi Zn(OH)₂ ga kislota qo‘shing', 'Добавьте кислоту к Zn(OH)₂ во 2-й пробирке', 'Add acid to the Zn(OH)₂ in tube 2'),
      instruction: t('HCl tomizgichini to‘ldiring va 2-probirkadagi oq Zn(OH)₂ suspenziyasiga 8 tomchi HCl tomizing.', 'Наберите пипетку HCl и добавьте 8 капель HCl в 2-ю пробирку с белой суспензией Zn(OH)₂.', 'Fill the HCl dropper and add 8 drops of HCl to the white Zn(OH)₂ suspension in tube 2.'),
      safety: [t('HCl sachrasa, darhol ko‘p suv bilan yuving.', 'При брызгах HCl сразу промойте большим количеством воды.', 'If HCl splashes, rinse at once with plenty of water.')],
      hint: t('Tomchilab qo‘shing va cho‘kma yo‘qolishini kuzating; 8 tomchi yetarli.', 'Добавляйте по каплям и следите, как исчезает осадок; 8 капель достаточно.', 'Add drop by drop and watch the precipitate disappear; 8 drops are enough.'),
      observation: t('Oq cho‘kma kislotada eridi, eritma tiniq bo‘ldi: Zn(OH)₂ + 2HCl → ZnCl₂ + 2H₂O. Rux gidroksid kislota bilan ham reaksiyaga kirishadi.', 'Белый осадок растворился в кислоте, раствор стал прозрачным: Zn(OH)₂ + 2HCl → ZnCl₂ + 2H₂O. Гидроксид цинка реагирует и с кислотой.', 'The white precipitate dissolved in the acid and the solution is clear: Zn(OH)₂ + 2HCl → ZnCl₂ + 2H₂O. Zinc hydroxide also reacts with acid.'),
      goal: { type: 'add', substance: 'hcl', to: 'testTube', minDrops: 8, target: 'tube2' },
    }),
    quizStep(t(
      'Ajoyib! Siz amfoter gidroksidning ham ishqor, ham kislota bilan reaksiyaga kirishishini ko‘rdingiz.',
      'Отлично! Вы увидели, что амфотерный гидроксид реагирует и со щёлочью, и с кислотой.',
      'Great! You saw that an amphoteric hydroxide reacts with both alkali and acid.',
    )),
  ],
  quiz: [
    q('q1', t('Quyidagi moddalardan qaysi biri amfoter gidroksid?', 'Какой из указанных гидроксидов амфотерный?', 'Which of these hydroxides is amphoteric?'),
      [same('Zn(OH)₂'), same('NaOH'), same('HCl'), same('CuSO₄')], 0,
      t('Zn(OH)₂ ham kislota, ham ishqor bilan reaksiyaga kirishadi. NaOH — ishqor, HCl — kislota, CuSO₄ — tuz.', 'Zn(OH)₂ реагирует и с кислотой, и со щёлочью. NaOH — щёлочь, HCl — кислота, CuSO₄ — соль.', 'Zn(OH)₂ reacts with both acid and alkali. NaOH is an alkali, HCl an acid, CuSO₄ a salt.')),
    q('q2', t('ZnCl₂ eritmasiga oz miqdorda NaOH qo‘shilganda nima hosil bo‘ladi?', 'Что образуется при добавлении небольшого количества NaOH к раствору ZnCl₂?', 'What forms when a small amount of NaOH is added to ZnCl₂ solution?'),
      [t('Zn(OH)₂ cho‘kmasi va NaCl', 'Осадок Zn(OH)₂ и NaCl', 'A Zn(OH)₂ precipitate and NaCl'), t('Rangsiz eritma va vodorod', 'Бесцветный раствор и водород', 'A colourless solution and hydrogen'), t('Zn metali va NaCl', 'Металлический Zn и NaCl', 'Zinc metal and NaCl'), t('CO₂ gazi', 'Газ CO₂', 'CO₂ gas')], 0,
      same('ZnCl₂ + 2NaOH → Zn(OH)₂↓ + 2NaCl'),
    ),
    q('q3', t('Ortiqcha NaOH da Zn(OH)₂ eriganda qaysi modda hosil bo‘ladi?', 'Какое вещество образуется при растворении Zn(OH)₂ в избытке NaOH?', 'Which substance forms when Zn(OH)₂ dissolves in excess NaOH?'),
      [same('Na₂[Zn(OH)₄]'), same('ZnO'), same('Zn'), same('ZnCl₂')], 0,
      t('Zn(OH)₂ + 2NaOH → Na₂[Zn(OH)₄] — natriy tetragidroksozinkat hosil bo‘ladi.', 'Zn(OH)₂ + 2NaOH → Na₂[Zn(OH)₄] — образуется тетрагидроксоцинкат натрия.', 'Zn(OH)₂ + 2NaOH → Na₂[Zn(OH)₄] — sodium tetrahydroxozincate forms.'),
    ),
    q('q4', t('Zn(OH)₂ kislota bilan qanday reaksiyaga kirishadi?', 'Как Zn(OH)₂ реагирует с кислотой?', 'How does Zn(OH)₂ react with an acid?'),
      [t('Tuz va suv hosil qiladi', 'Образует соль и воду', 'It forms a salt and water'), t('Vodorod ajratadi', 'Выделяет водород', 'It releases hydrogen'), t('CO₂ ajratadi', 'Выделяет CO₂', 'It releases CO₂'), t('Reaksiyaga kirmaydi', 'Не реагирует', 'It does not react')], 0,
      t('Zn(OH)₂ + 2HCl → ZnCl₂ + 2H₂O: asos kabi tuz va suv hosil qiladi.', 'Zn(OH)₂ + 2HCl → ZnCl₂ + 2H₂O: как основание, даёт соль и воду.', 'Zn(OH)₂ + 2HCl → ZnCl₂ + 2H₂O: as a base, it gives a salt and water.'),
    ),
    q('q5', t('0,2 mol ZnCl₂ ni to‘liq cho‘ktirish uchun necha mol NaOH kerak?', 'Сколько моль NaOH нужно для полного осаждения 0,2 моль ZnCl₂?', 'How many moles of NaOH are needed to precipitate 0.2 mol of ZnCl₂ completely?'),
      [same('0,1'), same('0,2'), same('0,4'), same('0,8')], 2,
      t('ZnCl₂ + 2NaOH: 1 mol ZnCl₂ uchun 2 mol NaOH. 0,2 · 2 = 0,4 mol.', 'ZnCl₂ + 2NaOH: на 1 моль ZnCl₂ нужно 2 моль NaOH. 0,2 · 2 = 0,4 моль.', 'ZnCl₂ + 2NaOH: 1 mol of ZnCl₂ needs 2 mol of NaOH. 0.2 · 2 = 0.4 mol.')),
  ],
  formulas: [
    fx('n = c · V', t(
      'n — modda miqdori (mol), c — molyar konsentratsiya (mol/l), V — hajm (l). 2 ml 0,1 mol/l ZnCl₂: 0,1 · 0,002 = 0,0002 mol = 0,2 mmol.',
      'n — количество вещества (моль), c — молярная концентрация (моль/л), V — объём (л). 2 мл ZnCl₂ 0,1 моль/л: 0,1 · 0,002 = 0,0002 моль = 0,2 ммоль.',
      'n — amount of substance (mol), c — molar concentration (mol/L), V — volume (L). 2 mL of 0.1 mol/L ZnCl₂: 0.1 · 0.002 = 0.0002 mol = 0.2 mmol.',
    )),
    fx('n(NaOH) = 2 · n(ZnCl₂)', t(
      'ZnCl₂ + 2NaOH → Zn(OH)₂↓ + 2NaCl: bir mol ZnCl₂ ni cho‘ktirish uchun ikki mol NaOH kerak.',
      'ZnCl₂ + 2NaOH → Zn(OH)₂↓ + 2NaCl: для осаждения 1 моль ZnCl₂ нужно 2 моль NaOH.',
      'ZnCl₂ + 2NaOH → Zn(OH)₂↓ + 2NaCl: two moles of NaOH are needed to precipitate one mole of ZnCl₂.',
    )),
    fx('n = m / M', t(
      'n — modda miqdori (mol), m — massa (g), M — molyar massa (g/mol). M(Zn(OH)₂) = 99 g/mol: 19,8 g — 0,2 mol.',
      'n — количество вещества (моль), m — масса (г), M — молярная масса (г/моль). M(Zn(OH)₂) = 99 г/моль: 19,8 г — это 0,2 моль.',
      'n — amount of substance (mol), m — mass (g), M — molar mass (g/mol). M(Zn(OH)₂) = 99 g/mol: 19.8 g is 0.2 mol.',
    )),
  ],
  homework: [
    hwChoice('hw1', t('Amfoter gidroksid nima?', 'Что такое амфотерный гидроксид?', 'What is an amphoteric hydroxide?'),
      [
        t('Ham kislota, ham ishqor bilan reaksiyaga kirishadigan gidroksid', 'Гидроксид, реагирующий и с кислотой, и со щёлочью', 'A hydroxide that reacts with both acid and alkali'),
        t('Faqat ishqor bilan reaksiyaga kirishadi', 'Реагирует только со щёлочью', 'It reacts only with alkali'),
        t('Faqat kislota bilan reaksiyaga kirishadi', 'Реагирует только с кислотой', 'It reacts only with acid'),
        t('Suvda yaxshi eriydigan ishqor', 'Хорошо растворимая в воде щёлочь', 'A well water-soluble alkali'),
      ], 0,
      t('Amfoter gidroksidlar ikki yo‘nalishda ham reaksiyaga kirishadi. Masalan, Zn(OH)₂.', 'Амфотерные гидроксиды реагируют в обоих направлениях, например Zn(OH)₂.', 'Amphoteric hydroxides react in both directions, for example Zn(OH)₂.')),
    hwChoice('hw2', t('Qaysi tenglama Zn(OH)₂ ning ishqor bilan reaksiyasini to‘g‘ri ifodalaydi?', 'Какое уравнение правильно описывает реакцию Zn(OH)₂ со щёлочью?', 'Which equation correctly describes the reaction of Zn(OH)₂ with alkali?'),
      [same('Zn(OH)₂ + 2NaOH → Na₂[Zn(OH)₄]'), same('Zn(OH)₂ + 2NaCl → ZnCl₂ + 2NaOH'), same('Zn(OH)₂ + H₂ → Zn + 2H₂O'), same('Zn(OH)₂ → Zn + O₂ + H₂')], 0,
      t('Ortiqcha ishqorda Zn(OH)₂ kompleks tuz — Na₂[Zn(OH)₄] — hosil qilib eriydi.', 'В избытке щёлочи Zn(OH)₂ растворяется с образованием комплексной соли Na₂[Zn(OH)₄].', 'In excess alkali Zn(OH)₂ dissolves to form the complex salt Na₂[Zn(OH)₄].')),
    hwNumber('hw3', t('0,2 mol ZnCl₂ ni to‘liq cho‘ktirish uchun necha gramm NaOH kerak? (M(NaOH) = 40 g/mol)', 'Сколько граммов NaOH нужно для полного осаждения 0,2 моль ZnCl₂? (M(NaOH) = 40 г/моль)', 'How many grams of NaOH are needed to precipitate 0.2 mol of ZnCl₂ completely? (M(NaOH) = 40 g/mol)'),
      16, 'g', 0.1, t('n(NaOH) = 2 · 0,2 = 0,4 mol; m(NaOH) = 0,4 · 40 = 16 g.', 'n(NaOH) = 2 · 0,2 = 0,4 моль; m(NaOH) = 0,4 · 40 = 16 г.', 'n(NaOH) = 2 · 0.2 = 0.4 mol; m(NaOH) = 0.4 · 40 = 16 g.')),
    hwNumber('hw4', t('19,8 g Zn(OH)₂ (M = 99 g/mol) to‘liq erishi uchun necha gramm HCl kerak? (M(HCl) = 36,5 g/mol)', 'Сколько граммов HCl нужно для полного растворения 19,8 г Zn(OH)₂ (M = 99 г/моль)? (M(HCl) = 36,5 г/моль)', 'How many grams of HCl are needed to dissolve 19.8 g of Zn(OH)₂ (M = 99 g/mol) completely? (M(HCl) = 36.5 g/mol)'),
      14.6, 'g', 0.05, t('n(Zn(OH)₂) = 19,8 / 99 = 0,2 mol; n(HCl) = 2 · 0,2 = 0,4 mol; m(HCl) = 0,4 · 36,5 = 14,6 g.', 'n(Zn(OH)₂) = 19,8 / 99 = 0,2 моль; n(HCl) = 2 · 0,2 = 0,4 моль; m(HCl) = 0,4 · 36,5 = 14,6 г.', 'n(Zn(OH)₂) = 19.8 / 99 = 0.2 mol; n(HCl) = 2 · 0.2 = 0.4 mol; m(HCl) = 0.4 · 36.5 = 14.6 g.')),
    hwOpen('hw5', t('Nega rux gidroksid amfoter deyiladi? Nega ZnCl₂ eritmasiga ko‘p NaOH qo‘shilsa, cho‘kma yana yo‘qoladi?', 'Почему гидроксид цинка называют амфотерным? Почему при избытке NaOH осадок в растворе ZnCl₂ снова исчезает?', 'Why is zinc hydroxide called amphoteric? Why does the precipitate disappear again when excess NaOH is added to ZnCl₂ solution?'),
      t(
        'Zn(OH)₂ kislota bilan tuz va suv hosil qiladi (asosli xossa), ishqor bilan esa Na₂[Zn(OH)₄] hosil qiladi (kislotali xossa), shuning uchun u amfoter. Ortiqcha NaOH cho‘kmani kompleks tuzga aylantirib eritadi.',
        'Zn(OH)₂ с кислотой даёт соль и воду (основные свойства), а со щёлочью — Na₂[Zn(OH)₄] (кислотные свойства), поэтому он амфотерен. Избыток NaOH переводит осадок в комплексную соль и растворяет его.',
        'Zn(OH)₂ gives a salt and water with acid (basic behaviour) and Na₂[Zn(OH)₄] with alkali (acidic behaviour), so it is amphoteric. Excess NaOH turns the precipitate into a complex salt and dissolves it.',
      )),
  ],
}
