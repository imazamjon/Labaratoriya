/**
 * Grade-8 lab 1 — General properties of acids (sulfuric acid, 1 mol/L):
 * 1) universal indicator turns red in acid; 2) acid + zinc → H₂ ('g8-zn-h2so4');
 * 3) acid + CuO → blue CuSO₄ ('g8-cuo-h2so4'); 4) acid + Na₂CO₃ → CO₂ ('g8-na2co3-h2so4').
 * Bench: tube 2 holds dry zinc and tube 3 holds CuO with water, so no reaction starts before the student adds acid.
 */
import type { Lesson } from '../../../contracts/types'
import { fx, hwChoice, hwNumber, hwOpen, PPE_BENCH, ppeStep, q, quizStep, rackWithTubes, same, step, t } from '../lessons/intro-kit'

export const acids: Lesson = {
  id: 'g8-acids',
  order: 1,
  grade: 8,
  title: t('Kislotalarning umumiy xossalari', 'Общие свойства кислот', 'General properties of acids'),
  summary: t(
    'Sulfat kislota eritmasini indikator, rux, mis(II) oksid va soda bilan sinab, barcha kislotalarga xos xossalarni ko‘rasiz.',
    'Испытаете раствор серной кислоты индикатором, цинком, оксидом меди(II) и содой и увидите свойства, общие для всех кислот.',
    'Test a sulfuric acid solution with an indicator, zinc, copper(II) oxide and soda, and see the properties common to all acids.',
  ),
  goals: [
    t('Kislota eritmasida H⁺ ionlari borligini indikator orqali ko‘rsatish', 'Показать по индикатору наличие ионов H⁺ в растворе кислоты', 'Show from an indicator that acid solutions contain H⁺ ions'),
    t('Kislotaning metall, asosli oksid va karbonat bilan reaksiyasini kuzatish', 'Наблюдать реакции кислоты с металлом, основным оксидом и карбонатом', 'Observe an acid react with a metal, a basic oxide and a carbonate'),
    t('Kislotalarning umumiy xossalarini reaksiya tenglamalari bilan yozish', 'Записывать общие свойства кислот уравнениями реакций', 'Write the general properties of acids as reaction equations'),
  ],
  durationMin: 20,
  level: 'basic',
  theory: [
    t(
      '**Kislotalar** suvdagi eritmasida vodorod ionlari H⁺ hosil qiladigan moddalardir: H₂SO₄ → H⁺ + HSO₄⁻ (birinchi bosqich). Kislotalarning barcha umumiy xossalari shu H⁺ ionlariga bog‘liq. Laboratoriyada 1 mol/l sulfat kislota eritmasidan foydalanamiz.',
      '**Кислоты** — вещества, которые в водном растворе образуют ионы водорода H⁺: H₂SO₄ → H⁺ + HSO₄⁻ (первая ступень). Все общие свойства кислот связаны с ионами H⁺. В работе используем раствор серной кислоты 1 моль/л.',
      '**Acids** are substances that form hydrogen ions H⁺ in water: H₂SO₄ → H⁺ + HSO₄⁻ (first step). All the general properties of acids come from these H⁺ ions. In the lab we use a 1 mol/L sulfuric acid solution.',
    ),
    t(
      '**Indikator rangi.** Universal indikator neytral muhitda yashil (pH ≈ 7), kislotali muhitda qizil yoki to‘q sariq bo‘ladi. Kislota qo‘shilganda eritmadagi H⁺ ionlari ko‘payadi va indikator rangi shu bilan o‘zgaradi.',
      '**Цвет индикатора.** Универсальный индикатор в нейтральной среде зелёный (pH ≈ 7), в кислой — красный или оранжевый. При добавлении кислоты ионов H⁺ становится больше, и цвет индикатора меняется.',
      '**Indicator colour.** Universal indicator is green in a neutral medium (pH ≈ 7) and red or orange in an acidic one. When acid is added, the H⁺ ions increase and the indicator changes colour.',
    ),
    t(
      '**Kislotalarning reaksiyalari.** Kislota faol metall bilan vodorod ajratadi: Zn + H₂SO₄ → ZnSO₄ + H₂↑. Asosli oksid (CuO) kislota bilan tuz va suv hosil qiladi: CuO + H₂SO₄ → CuSO₄ + H₂O. Karbonat kislota bilan parchalanib, CO₂ gazini ajratadi: Na₂CO₃ + H₂SO₄ → Na₂SO₄ + H₂O + CO₂↑.',
      '**Реакции кислот.** Кислота с активным металлом выделяет водород: Zn + H₂SO₄ → ZnSO₄ + H₂↑. Основный оксид (CuO) с кислотой даёт соль и воду: CuO + H₂SO₄ → CuSO₄ + H₂O. Карбонат разлагается кислотой с выделением CO₂: Na₂CO₃ + H₂SO₄ → Na₂SO₄ + H₂O + CO₂↑.',
      '**Reactions of acids.** An acid gives off hydrogen with a reactive metal: Zn + H₂SO₄ → ZnSO₄ + H₂↑. A basic oxide (CuO) gives a salt and water with an acid: CuO + H₂SO₄ → CuSO₄ + H₂O. A carbonate is broken down by an acid, releasing CO₂: Na₂CO₃ + H₂SO₄ → Na₂SO₄ + H₂O + CO₂↑.',
    ),
    t(
      '**Miqdorlar va xavfsizlik.** 1 tomchi (0,05 ml) 1 mol/l H₂SO₄ tarkibida 0,05 mmol kislota bor. Kislota kuchli: teriga yoki ko‘zga tegsa, darhol ko‘p suv bilan yuviladi. Suyultirishda kislotani suvga sekin quying.',
      '**Количества и безопасность.** 1 капля (0,05 мл) 1 моль/л H₂SO₄ содержит 0,05 ммоль кислоты. Кислота сильная: при попадании на кожу или в глаза сразу промойте большим количеством воды. При разбавлении кислоту вливают в воду.',
      '**Amounts and safety.** One drop (0.05 mL) of 1 mol/L H₂SO₄ holds 0.05 mmol of acid. The acid is strong: if it touches skin or eyes, rinse at once with plenty of water. When diluting, pour the acid into water.',
    ),
  ],
  equations: ['H₂SO₄ → H⁺ + HSO₄⁻', 'Zn + H₂SO₄ → ZnSO₄ + H₂↑', 'CuO + H₂SO₄ → CuSO₄ + H₂O', 'Na₂CO₃ + H₂SO₄ → Na₂SO₄ + H₂O + CO₂↑'],
  bench: [
    ...PPE_BENCH,
    ...rackWithTubes(420, [
      { id: 'tube1', label: 'H₂O', contents: [{ substance: 'water', ml: 2 }] },
      { id: 'tube2', label: 'Zn', contents: [{ substance: 'zn', g: 0.03 }] },
      { id: 'tube3', label: 'CuO + H₂O', contents: [{ substance: 'water', ml: 2 }, { substance: 'cuo', g: 0.02 }] },
      { id: 'tube4', label: 'Na₂CO₃ 0,1 M', contents: [{ substance: 'na2co3', ml: 2, molL: 0.1 }] },
    ]),
    { id: 'bottleH2so4', kind: 'reagentBottle', x: 700, y: 610, label: 'H₂SO₄ 1 M', contents: [{ substance: 'h2so4', ml: 50, molL: 1 }] },
    { id: 'dropperH2so4', kind: 'dropper', x: 790, y: 600 },
    { id: 'bottleUi', kind: 'reagentBottle', x: 840, y: 610, label: 'Universal indikator', contents: [{ substance: 'universal-indicator', ml: 50, molL: 0.01 }] },
    { id: 'dropperUi', kind: 'dropper', x: 930, y: 600 },
  ],
  reagents: ['h2so4', 'universal-indicator', 'zn', 'cuo', 'na2co3'],
  steps: [
    ppeStep(t('Sulfat kislota kuchli: ishni faqat qo‘lqopda va ko‘zoynakda bajaring.', 'Серная кислота сильная: работайте только в перчатках и очках.', 'Sulfuric acid is strong: work only in gloves and goggles.')),
    step({
      id: 'inspect',
      title: t('Moddalarni ko‘zdan kechiring', 'Осмотрите вещества', 'Look at the substances'),
      instruction: t('Probirkalar va reaktiv shishalari ustida kursorni ushlab, ularning tarkibini o‘qing.', 'Наведите курсор на пробирки и склянки с реактивами и прочитайте их состав.', 'Hover over the test tubes and reagent bottles and read what they contain.'),
      safety: [t('Reaktivlarni tatib ko‘rmang va hidlamang.', 'Не пробуйте реактивы на вкус и не нюхайте их.', 'Do not taste or smell the reagents.')],
      hint: t('Kursorni probirka ustiga olib boring — yorliq va tarkib ko‘rinadi.', 'Наведите курсор на пробирку — появятся надпись и состав.', 'Move the cursor over a test tube — its label and contents appear.'),
      observation: t(
        'Rafda to‘rtta probirka: 1 — suv, 2 — rux donachalari, 3 — suv bilan mis(II) oksid, 4 — soda eritmasi. Shishalarda universal indikator va 1 mol/l sulfat kislota bor.',
        'В штативе четыре пробирки: 1 — вода, 2 — гранулы цинка, 3 — вода с оксидом меди(II), 4 — раствор соды. На склянках — универсальный индикатор и 1 моль/л серная кислота.',
        'The rack has four tubes: 1 — water, 2 — zinc granules, 3 — water with copper(II) oxide, 4 — soda solution. The bottles hold universal indicator and 1 mol/L sulfuric acid.',
      ),
      goal: { type: 'inspect', kinds: ['testTube', 'reagentBottle'] },
    }),
    step({
      id: 'indicator',
      title: t('Probirkaga indikator qo‘shing', 'Добавьте индикатор в пробирку', 'Add the indicator to the tube'),
      instruction: t('Universal indikator tomizgichini to‘ldiring va 1-probirkaga (H₂O) 2 tomchi tomizing.', 'Наберите пипетку универсальным индикатором и добавьте 2 капли в 1-ю пробирку (H₂O).', 'Fill the indicator dropper and add 2 drops to tube 1 (H₂O).'),
      safety: [
        t('Tomizgichni probirka og‘ziga tegizmang.', 'Не касайтесь пипеткой горлышка пробирки.', 'Do not let the dropper touch the mouth of the tube.'),
        t('Universal indikator teriga tegsa, suv bilan yuving.', 'Если универсальный индикатор попал на кожу, промойте водой.', 'If universal indicator gets on your skin, rinse it with water.'),
      ],
      hint: t('Indikator shishasi ustida tomizgichni bosing (u to‘ladi), so‘ng probirka ustida bosing.', 'Нажмите пипеткой над склянкой с индикатором (она наберётся), затем над пробиркой.', 'Click the dropper over the indicator bottle (it fills), then over the tube.'),
      observation: t('Eritma yashil — muhit neytral, pH ≈ 7.', 'Раствор зелёный — среда нейтральная, pH ≈ 7.', 'The solution is green — the medium is neutral, pH ≈ 7.'),
      goal: { type: 'add', substance: 'universal-indicator', to: 'testTube', minDrops: 2, target: 'tube1' },
    }),
    step({
      id: 'acid-colour',
      title: t('Probirkaga kislota qo‘shing', 'Добавьте кислоту в ту же пробирку', 'Add acid to the same tube'),
      instruction: t('H₂SO₄ tomizgichini to‘ldiring va o‘sha 1-probirkaga 2 tomchi sulfat kislota tomizing.', 'Наберите пипетку серной кислотой и добавьте 2 капли в ту же 1-ю пробирку.', 'Fill the sulfuric acid dropper and add 2 drops of acid to the same tube 1.'),
      safety: [
        t('Sulfat kislota sachrasa, darhol ko‘p suv bilan yuving.', 'Серная кислота при брызгах — сразу промойте большим количеством воды.', 'If sulfuric acid splashes, rinse at once with plenty of water.'),
        t('Kislotani faqat tomizgich bilan tomizing, quymang.', 'Кислоту добавляйте только пипеткой, не лейте.', 'Add the acid only with the dropper, do not pour it.'),
      ],
      hint: t('Tomizgichni H₂SO₄ shishasida to‘ldiring: unda sulfat kislota bo‘lishi kerak.', 'Наберите кислоту из склянки H₂SO₄: в пипетке должна быть серная кислота.', 'Fill the dropper at the H₂SO₄ bottle: it must hold sulfuric acid.'),
      observation: t('Eritma qizil rangga o‘tdi — muhit kislotali (pH ≈ 1). Kislota eritmadagi H⁺ ionlarini ko‘paytirdi.', 'Раствор стал красным — среда кислая (pH ≈ 1). Кислота увеличила число ионов H⁺.', 'The solution turned red — the medium is acidic (pH ≈ 1). The acid increased the number of H⁺ ions.'),
      goal: { type: 'add', substance: 'h2so4', to: 'testTube', minDrops: 2, target: 'tube1' },
    }),
    step({
      id: 'zinc',
      title: t('Ruxga kislota qo‘shing', 'Добавьте кислоту к цинку', 'Add acid to the zinc'),
      instruction: t('2-probirkadagi rux donachalariga H₂SO₄ tomizing (1–2 tomchi kifoya).', 'Добавьте во 2-ю пробирку с гранулами цинка 1–2 капли H₂SO₄.', 'Add 1–2 drops of H₂SO₄ to the zinc granules in tube 2.'),
      safety: [t('Reaksiya vodorod ajratadi: probirka og‘zini o‘zingizdan uzoqroq tuting.', 'Реакция выделяет водород: держите отверстие пробирки подальше от себя.', 'The reaction gives off hydrogen: keep the tube mouth away from yourself.')],
      hint: t('Rux probirka tubida — tomizgichni probirka og‘zi ustida bosing.', 'Цинк лежит на дне пробирки — капайте над её горлышком.', 'The zinc lies at the bottom of the tube — drop the acid in over its mouth.'),
      observation: t('Rux sirtida pufakchalar — vodorod ajralmoqda: Zn + H₂SO₄ → ZnSO₄ + H₂↑. Rux asta-sekin eriydi.', 'На цинке появляются пузырьки — выделяется водород: Zn + H₂SO₄ → ZnSO₄ + H₂↑. Цинк постепенно растворяется.', 'Bubbles form on the zinc — hydrogen is being released: Zn + H₂SO₄ → ZnSO₄ + H₂↑. The zinc slowly dissolves.'),
      goal: { type: 'reaction', reaction: 'g8-zn-h2so4' },
    }),
    step({
      id: 'copper-oxide',
      title: t('Mis(II) oksidga kislota qo‘shing', 'Добавьте кислоту к оксиду меди(II)', 'Add acid to copper(II) oxide'),
      instruction: t('3-probirkadagi qora CuO aralashmasiga H₂SO₄ tomizing — jami 5 tomchi.', 'В 3-ю пробирку с чёрным CuO добавьте H₂SO₄ — всего 5 капель.', 'Add H₂SO₄ to the black CuO in tube 3 — 5 drops in total.'),
      safety: [t('Kislota ko‘zga tushmasin: ko‘zoynak taqilganini tekshiring.', 'Кислота не должна попасть в глаза: проверьте, надеты ли очки.', 'Make sure the acid does not reach your eyes: check that your goggles are on.')],
      hint: t('Qora kukun pastda yotadi; aralashtirish shart emas — kislota o‘zi eritadi.', 'Чёрный порошок лежит на дне; мешать не нужно — кислота растворит его сама.', 'The black powder lies at the bottom; no stirring needed — the acid dissolves it.'),
      observation: t(
        'Qora CuO eridi, eritma ko‘k rangga kirdi: CuO + H₂SO₄ → CuSO₄ + H₂O. Asosli oksid kislota bilan tuz va suv hosil qildi.',
        'Чёрный CuO растворился, раствор стал голубым: CuO + H₂SO₄ → CuSO₄ + H₂O. Основный оксид с кислотой дал соль и воду.',
        'The black CuO dissolved and the solution turned blue: CuO + H₂SO₄ → CuSO₄ + H₂O. The basic oxide gave a salt and water with the acid.',
      ),
      goal: { type: 'add', substance: 'h2so4', to: 'testTube', minDrops: 5, target: 'tube3' },
    }),
    step({
      id: 'carbonate',
      title: t('Sodaga kislota qo‘shing', 'Добавьте кислоту к соде', 'Add acid to the soda'),
      instruction: t('4-probirkadagi natriy karbonat eritmasiga H₂SO₄ tomizing.', 'Добавьте H₂SO₄ в 4-ю пробирку с раствором карбоната натрия.', 'Add H₂SO₄ to the sodium carbonate solution in tube 4.'),
      safety: [t('Ko‘pik chiqib ketmasligi uchun kislotani tomchilab tomizing.', 'Чтобы пена не выплеснулась, добавляйте кислоту по каплям.', 'To stop the foam overflowing, add the acid drop by drop.')],
      hint: t('Tomchi tushishi bilanoq pufakchalar paydo bo‘ladi.', 'Пузырьки появляются сразу после капли.', 'Bubbles appear as soon as the drop lands.'),
      observation: t(
        'Kuchli pufakchalar — CO₂ ajralmoqda: Na₂CO₃ + H₂SO₄ → Na₂SO₄ + H₂O + CO₂↑. Karbonatlar kislota bilan xarakterli reaksiyaga kirishadi.',
        'Выделяются сильные пузырьки — CO₂: Na₂CO₃ + H₂SO₄ → Na₂SO₄ + H₂O + CO₂↑. Карбонаты дают характерную реакцию с кислотами.',
        'Strong bubbles — CO₂ is being released: Na₂CO₃ + H₂SO₄ → Na₂SO₄ + H₂O + CO₂↑. Carbonates give a characteristic reaction with acids.',
      ),
      goal: { type: 'reaction', reaction: 'g8-na2co3-h2so4' },
    }),
    quizStep(t(
      'Ajoyib! Siz kislotaning indikator, metall, oksid va karbonat bilan reaksiyalarini kuzatdingiz.',
      'Отлично! Вы наблюдали реакции кислоты с индикатором, металлом, оксидом и карбонатом.',
      'Great! You observed the reactions of an acid with an indicator, a metal, an oxide and a carbonate.',
    )),
  ],
  quiz: [
    q('q1', t('Kislota eritmasida qaysi ion ko‘p bo‘ladi?', 'Какой ион преобладает в растворе кислоты?', 'Which ion is present in an acid solution?'),
      [same('H⁺'), same('OH⁻'), same('Na⁺'), same('Ag⁺')], 0,
      t('Kislota suvda H⁺ ionlari hosil qiladi. OH⁻ ionlari ishqorlarga xos.', 'Кислота в воде образует ионы H⁺. Ионы OH⁻ характерны для щёлочей.', 'An acid forms H⁺ ions in water. OH⁻ ions are typical of alkalis.')),
    q('q2', t('Universal indikator kislota eritmasida qanday rang beradi?', 'Какой цвет даёт универсальный индикатор в растворе кислоты?', 'What colour does universal indicator give in an acid solution?'),
      [t('Yashil', 'Зелёный', 'Green'), t('Qizil', 'Красный', 'Red'), t('Binafsha', 'Фиолетовый', 'Violet'), t('Ko‘k', 'Синий', 'Blue')], 1,
      t('Kislotali muhitda (pH ≈ 1) universal indikator qizil rangga kiradi.', 'В кислой среде (pH ≈ 1) универсальный индикатор становится красным.', 'In an acidic medium (pH ≈ 1) universal indicator turns red.')),
    q('q3', t('Qaysi reaksiyada vodorod gazi ajraladi?', 'В какой реакции выделяется водород?', 'In which reaction is hydrogen released?'),
      [same('Zn + H₂SO₄ → ZnSO₄ + H₂↑'), same('CuO + H₂SO₄ → CuSO₄ + H₂O'), same('Na₂CO₃ + H₂SO₄ → Na₂SO₄ + H₂O + CO₂↑'), same('NaOH + HCl → NaCl + H₂O')], 0,
      t('Faol metall (rux) kislotadan vodorodni siqib chiqaradi.', 'Активный металл (цинк) вытесняет водород из кислоты.', 'A reactive metal (zinc) displaces hydrogen from the acid.')),
    q('q4', t('CuO + H₂SO₄ reaksiyasida nima hosil bo‘ladi?', 'Что образуется в реакции CuO с H₂SO₄?', 'What forms in the reaction of CuO with H₂SO₄?'),
      [same('CuSO₄ + H₂O'), same('Cu + H₂O₂'), same('CuSO₃ + H₂'), same('CuO₂ + H₂')], 0,
      t('CuO + H₂SO₄ → CuSO₄ + H₂O: mis(II) sulfat va suv hosil bo‘ladi.', 'CuO + H₂SO₄ → CuSO₄ + H₂O: образуются сульфат меди(II) и вода.', 'CuO + H₂SO₄ → CuSO₄ + H₂O: copper(II) sulfate and water form.')),
    q('q5', t('Soda (Na₂CO₃) kislota bilan reaksiyaga kirganda qaysi gaz ajraladi?', 'Какой газ выделяется, когда сода реагирует с кислотой?', 'Which gas is released when soda reacts with an acid?'),
      [t('Kislorod', 'Кислород', 'Oxygen'), t('Vodorod', 'Водород', 'Hydrogen'), t('Karbonat angidrid (CO₂)', 'Углекислый газ (CO₂)', 'Carbon dioxide (CO₂)'), t('Azot', 'Азот', 'Nitrogen')], 2,
      t('Karbonatlar kislota bilan parchalanib CO₂ ajratadi.', 'Карбонаты при действии кислоты разлагаются с выделением CO₂.', 'Carbonates break down with acid, releasing CO₂.')),
  ],
  formulas: [
    fx('pH = −lg[H⁺]', t(
      'pH — eritmaning kislotaliligi; [H⁺] — vodorod ionlari konsentratsiyasi (mol/l). [H⁺] = 0,1 mol/l bo‘lsa, pH = 1.',
      'pH — кислотность раствора; [H⁺] — концентрация ионов водорода (моль/л). При [H⁺] = 0,1 моль/л pH = 1.',
      'pH — acidity of the solution; [H⁺] — concentration of hydrogen ions (mol/L). For [H⁺] = 0.1 mol/L, pH = 1.',
    )),
    fx('n = m / M', t(
      'n — modda miqdori (mol), m — massa (g), M — molyar massa (g/mol). Masalan, 6,5 g rux (M = 65 g/mol) 0,1 mol.',
      'n — количество вещества (моль), m — масса (г), M — молярная масса (г/моль). Например, 6,5 г цинка (M = 65 г/моль) — это 0,1 моль.',
      'n — amount of substance (mol), m — mass (g), M — molar mass (g/mol). For example, 6.5 g of zinc (M = 65 g/mol) is 0.1 mol.',
    )),
    fx('V = n · Vm', t(
      'V — gaz hajmi (l), n — gaz miqdori (mol), Vm = 22,4 l/mol — normal sharoitda gazlarning molyar hajmi. 0,1 mol CO₂ — 2,24 l.',
      'V — объём газа (л), n — количество газа (моль), Vm = 22,4 л/моль — молярный объём газов при нормальных условиях. 0,1 моль CO₂ — 2,24 л.',
      'V — volume of gas (L), n — amount of gas (mol), Vm = 22.4 L/mol — molar volume of gases at standard conditions. 0.1 mol of CO₂ is 2.24 L.',
    )),
  ],
  homework: [
    hwChoice('hw1', t('Kislotalarning umumiy xossasini ko‘rsating.', 'Укажите общее свойство кислот.', 'Which property is common to all acids?'),
      [
        t('Eritmada OH⁻ ionlari ko‘p bo‘ladi', 'В растворе много ионов OH⁻', 'The solution has many OH⁻ ions'),
        t('Eritmada H⁺ ionlari bo‘ladi va indikator rangini o‘zgartiradi', 'В растворе есть ионы H⁺, и они меняют окраску индикатора', 'The solution contains H⁺ ions and changes the colour of indicators'),
        t('Ular ishqorlar bilan hech qachon reaksiyaga kirmaydi', 'Они никогда не реагируют со щёлочами', 'They never react with alkalis'),
        t('Ular faqat gazlar bilan reaksiyaga kirishadi', 'Они реагируют только с газами', 'They react only with gases'),
      ], 1,
      t('Kislota eritmasida H⁺ ionlari bo‘ladi: ular indikator rangini o‘zgartiradi. Kislotalar ishqorlar bilan neytrallanadi.', 'В растворе кислоты есть ионы H⁺: они меняют окраску индикаторов. Кислоты нейтрализуются щёлочами.', 'Acid solutions contain H⁺ ions: they change the colour of indicators. Acids are neutralised by alkalis.')),
    hwChoice('hw2', t('Qaysi metall suyultirilgan sulfat kislotadan vodorodni siqib chiqaradi?', 'Какой металл вытесняет водород из разбавленной серной кислоты?', 'Which metal displaces hydrogen from dilute sulfuric acid?'),
      [same('Zn'), same('Cu'), same('Ag'), same('Au')], 0,
      t('Rux faollik qatorida vodoroddan chapda turadi. Mis, kumush va oltin vodoroddan o‘ngda turadi, ular kislotadan vodorodni siqib chiqara olmaydi.', 'Цинк стоит в ряду активности левее водорода. Медь, серебро и золото стоят правее водорода и не вытесняют его из кислоты.', 'Zinc stands to the left of hydrogen in the activity series. Copper, silver and gold stand to the right of hydrogen and cannot displace it from acid.')),
    hwNumber('hw3', t('10,6 g Na₂CO₃ (M = 106 g/mol) sulfat kislota bilan to‘liq reaksiyaga kirsa, normal sharoitda necha litr CO₂ ajraladi? (V = n · Vm, Vm = 22,4 l/mol)', 'Сколько литров CO₂ выделится при н.у., если 10,6 г Na₂CO₃ (M = 106 г/моль) полностью прореагируют с серной кислотой? (V = n · Vm, Vm = 22,4 л/моль)', 'How many litres of CO₂ are released at standard conditions when 10.6 g of Na₂CO₃ (M = 106 g/mol) react completely with sulfuric acid? (V = n · Vm, Vm = 22.4 L/mol)'),
      2.24, 'l', 0.02, t('n(Na₂CO₃) = 10,6 / 106 = 0,1 mol; n(CO₂) = 0,1 mol; V = 0,1 · 22,4 = 2,24 l.', 'n(Na₂CO₃) = 10,6 / 106 = 0,1 моль; n(CO₂) = 0,1 моль; V = 0,1 · 22,4 = 2,24 л.', 'n(Na₂CO₃) = 10.6 / 106 = 0.1 mol; n(CO₂) = 0.1 mol; V = 0.1 · 22.4 = 2.24 L.')),
    hwNumber('hw4', t('6,5 g rux (M = 65 g/mol) sulfat kislota bilan to‘liq reaksiyaga kirsa, necha gramm ZnSO₄ hosil bo‘ladi? (M(ZnSO₄) = 161 g/mol)', 'Сколько граммов ZnSO₄ образуется, если 6,5 г цинка (M = 65 г/моль) полностью прореагируют с серной кислотой? (M(ZnSO₄) = 161 г/моль)', 'How many grams of ZnSO₄ form when 6.5 g of zinc (M = 65 g/mol) react completely with sulfuric acid? (M(ZnSO₄) = 161 g/mol)'),
      16.1, 'g', 0.05, t('n(Zn) = 6,5 / 65 = 0,1 mol; n(ZnSO₄) = 0,1 mol; m = 0,1 · 161 = 16,1 g.', 'n(Zn) = 6,5 / 65 = 0,1 моль; n(ZnSO₄) = 0,1 моль; m = 0,1 · 161 = 16,1 г.', 'n(Zn) = 6.5 / 65 = 0.1 mol; n(ZnSO₄) = 0.1 mol; m = 0.1 · 161 = 16.1 g.')),
    hwOpen('hw5', t('Nega CuO suyultirilgan sulfat kislotada eriydi, mis (Cu) esa erimaydi?', 'Почему CuO растворяется в разбавленной серной кислоте, а медь (Cu) — нет?', 'Why does CuO dissolve in dilute sulfuric acid while copper (Cu) does not?'),
      t(
        'CuO asosli oksid: u H⁺ ionlari bilan reaksiyaga kirib, Cu²⁺ ionlari va suv hosil qiladi, shuning uchun eriydi. Mis faollik qatorida vodoroddan keyin turadi, shuning uchun kislotadan vodorodni siqib chiqara olmaydi va erimaydi.',
        'CuO — основный оксид: он реагирует с ионами H⁺, образуя ионы Cu²⁺ и воду, поэтому растворяется. Медь стоит в ряду активности правее водорода, поэтому не может вытеснить водород из кислоты и не растворяется.',
        'CuO is a basic oxide: it reacts with H⁺ ions to form Cu²⁺ ions and water, so it dissolves. Copper stands to the right of hydrogen in the activity series, so it cannot displace hydrogen from the acid and does not dissolve.',
      )),
  ],
}
