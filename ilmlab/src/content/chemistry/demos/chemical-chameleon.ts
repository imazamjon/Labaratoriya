/**
 * Demo 3 — "Kimyoviy xameleon": purple KMnO₄ with a pinch of sugar in a test tube. Adding KOH (strong alkali) makes sugar
 * reduce Mn(+7) → Mn(+6): the colour turns green (K₂MnO₄). In water the green manganate slowly decomposes to brown MnO₂.
 * Both reactions are gradual (minTempC 0) so the colours change over seconds. The potassium salt needs KOH, not NaOH.
 */
import type { Lesson, ReactionDef } from '../../../contracts/types'
import { fx, hwChoice, hwNumber, hwOpen, PPE_BENCH, ppeStep, q, quizStep, rackWithTubes, same, step, t } from '../lessons/intro-kit'

export const chameleonReactions: ReactionDef[] = [
  {
    // Estimate: 48 e⁻ per mol of sugar at E ≈ 0.6 V (MnO₄⁻/MnO₄²⁻ with sugar) → ΔG ≈ −2800 kJ per mol of sugar.
    id: 'demo-chameleon-green',
    equation: 'C₁₂H₂₂O₁₁ + 48KMnO₄ + 48KOH → 12CO₂↑ + 35H₂O + 48K₂MnO₄',
    reactants: [{ substance: 'sucrose', coef: 1 }, { substance: 'kmno4', coef: 48 }, { substance: 'koh', coef: 48 }],
    products: [{ substance: 'co2', coef: 12 }, { substance: 'water', coef: 35 }, { substance: 'k2mno4', coef: 48 }],
    conditions: { minTempC: 0, rate: 0.25 },
    deltaH_kJ: -2800,
    summary: t(
      'Shakar ishqoriy muhitda MnO₄⁻ ionini MnO₄²⁻ gacha qaytaradi: binafsha rang yashil rangga o‘tadi.',
      'Сахар в щелочной среде восстанавливает MnO₄⁻ до MnO₄²⁻: фиолетовый цвет переходит в зелёный.',
      'Sugar reduces MnO₄⁻ to MnO₄²⁻ in alkaline solution: the purple colour changes to green.',
    ),
    effects: ['colorChange'],
    observation: t(
      'Binafsha rang asta-sekin yashilga o‘zgardi: MnO₄⁻ ionlari MnO₄²⁻ ga qaytarildi.',
      'Фиолетовая окраска постепенно становится зелёной: ионы MnO₄⁻ восстановились до MnO₄²⁻.',
      'The purple colour gradually turned green: MnO₄⁻ ions were reduced to MnO₄²⁻.',
    ),
    explanation: t(
      'Shakar kuchli qaytaruvchi: 1 mol shakar 48 elektron beradi, shuning uchun 48 mol KMnO₄ (Mn +7) manganatga (Mn +6, yashil K₂MnO₄) aylanadi. Ishqor manganat-ionni barqaror saqlaydi, shakar esa CO₂ gacha oksidlanadi.',
      'Сахар — сильный восстановитель: 1 моль сахарозы отдаёт 48 электронов, поэтому 48 моль KMnO₄ (Mn +7) переходят в манганат (Mn +6, зелёный K₂MnO₄). Щёлочь удерживает манганат-ион, а сахар окисляется до CO₂.',
      'Sugar is a strong reducer: one mole of sucrose gives 48 electrons, so 48 mol of KMnO₄ (Mn +7) become manganate (Mn +6, green K₂MnO₄). Alkali keeps the manganate ion stable, while the sugar is oxidised to CO₂.',
    ),
  },
  {
    // Estimate from E° (MnO₄²⁻/MnO₂ ≈ 0.60 V, O₂/OH⁻ ≈ 0.40 V): E ≈ 0.20 V, n = 4 → ΔG ≈ −77 kJ.
    id: 'demo-chameleon-brown',
    equation: '2K₂MnO₄ + 2H₂O → 2MnO₂↓ + O₂↑ + 4KOH',
    reactants: [{ substance: 'k2mno4', coef: 2 }, { substance: 'water', coef: 2 }],
    products: [{ substance: 'mno2', coef: 2 }, { substance: 'o2', coef: 1 }, { substance: 'koh', coef: 4 }],
    conditions: { minTempC: 0, rate: 0.05 },
    deltaH_kJ: -77,
    summary: t(
      'Yashil manganat suvda parchalanadi: Mn(+6) qaytarilib qo‘ng‘ir MnO₂ bo‘ladi, suvdagi kislorod esa O₂ gazi bo‘lib ajraladi.',
      'Зелёный манганат распадается в воде: Mn(+6) восстанавливается до бурого MnO₂, кислород воды выделяется в виде O₂.',
      'Green manganate breaks down in water: Mn(+6) is reduced to brown MnO₂, and the oxygen from the water is released as O₂.',
    ),
    effects: ['colorChange', 'precipitate', 'gas'],
    observation: t(
      'Yashil rang sekin so‘ndi, eritma dibida qo‘ng‘ir MnO₂ cho‘kmasi to‘plandi va kislorod pufakchalari chiqdi.',
      'Зелёный цвет медленно гаснет, на дне собирается бурый осадок MnO₂, выделяются пузырьки кислорода.',
      'The green colour slowly fades, a brown MnO₂ precipitate collects at the bottom and oxygen bubbles are released.',
    ),
    explanation: t(
      'Manganat-ion (Mn +6) suvda MnO₂ (Mn +4) ga qaytariladi, suvdagi kislorod (−2) esa O₂ (0) ga oksidlanadi. Ishqoriylik kamaygani va suv ko‘paygani sari bu jarayon tezlashadi; natijada rang yashildan qo‘ng‘ir-qoraga o‘tadi.',
      'Манганат-ион (Mn +6) в воде восстанавливается до MnO₂ (Mn +4), а кислород воды (−2) окисляется до O₂ (0). По мере снижения щёлочности процесс идёт быстрее, и цвет меняется с зелёного на бурый.',
      'In water the manganate ion (Mn +6) is reduced to MnO₂ (Mn +4), while oxygen in the water (−2) is oxidised to O₂ (0). As the alkalinity drops the process speeds up, and the colour changes from green to brown.',
    ),
  },
]

export const chemicalChameleon: Lesson = {
  id: 'demo-chemical-chameleon',
  track: 'demo',
  order: 3,
  title: t('Kimyoviy xameleon', 'Химический хамелеон', 'The chemical chameleon'),
  summary: t(
    'Margansovka eritmasiga bir chimdim shakar va ishqor qo‘shsangiz, binafsha rang avval yashilga, so‘ng qo‘ng‘ir cho‘kmaga o‘tadi.',
    'Если в раствор марганцовки с сахаром добавить щёлочь, фиолетовый цвет сначала станет зелёным, а затем бурым осадком.',
    'Add alkali to a permanganate solution with sugar: the purple first turns green, then brown precipitate forms.',
  ),
  goals: [
    t('Rang o‘zgarishini marganesning oksidlanish darajasi bilan bog‘lash', 'Связывать смену цвета со степенью окисления марганца', 'Link colour changes to the oxidation state of manganese'),
    t('Ishqoriy muhitning qaytarilish reaksiyasidagi rolini tushunish', 'Понимать роль щёлочи в реакции восстановления', 'Understand the role of alkali in the reduction reaction'),
    t('Kimyoviy reaksiyani bosqichma-bosqich kuzatish', 'Наблюдать реакцию по стадиям', 'Follow a reaction stage by stage'),
  ],
  durationMin: 9,
  level: 'intermediate',
  theory: [
    t(
      '**Marganes** birikmalarida oksidlanish darajasi rangni belgilaydi. Margansovkada u +7 — to‘q binafsha MnO₄⁻ ioni. Shakar kuchli qaytaruvchi: ishqoriy muhitda u marganesni +6 holatga, ya’ni yashil **manganat-ion MnO₄²⁻** ga qaytaradi.',
      '**Цвет** соединений марганца зависит от его степени окисления. В марганцовке марганец +7 — тёмно-фиолетовый ион MnO₄⁻. Сахар — сильный восстановитель: в щелочной среде он восстанавливает марганец до +6, образуя зелёный манганат-ион MnO₄²⁻.',
      '**The colour** of manganese compounds depends on its oxidation state. In permanganate manganese is +7: the dark purple MnO₄⁻ ion. Sugar is a strong reducer: in alkaline solution it reduces manganese to +6, forming the green manganate ion MnO₄²⁻.',
    ),
    t(
      '**Tenglamalar.** 1) C₁₂H₂₂O₁₁ + 48KMnO₄ + 48KOH → 12CO₂↑ + 35H₂O + 48K₂MnO₄ — binafsha rang yashil rangga o‘tadi; 2) 2K₂MnO₄ + 2H₂O → 2MnO₂↓ + O₂↑ + 4KOH — yashil rang qo‘ng‘ir cho‘kmaga o‘tadi. Birinchi tenglamadagi katta koeffitsiyentlar shakar 48 ta elektron berishi bilan bog‘liq.',
      '**Уравнения.** 1) C₁₂H₂₂O₁₁ + 48KMnO₄ + 48KOH → 12CO₂↑ + 35H₂O + 48K₂MnO₄ — фиолетовый переходит в зелёный; 2) 2K₂MnO₄ + 2H₂O → 2MnO₂↓ + O₂↑ + 4KOH — зелёный переходит в бурый осадок. Большие коэффициенты в первом уравнении связаны с тем, что сахар отдаёт 48 электронов.',
      '**Equations.** 1) C₁₂H₂₂O₁₁ + 48KMnO₄ + 48KOH → 12CO₂↑ + 35H₂O + 48K₂MnO₄ (purple to green); 2) 2K₂MnO₄ + 2H₂O → 2MnO₂↓ + O₂↑ + 4KOH (green to brown precipitate). The large coefficients in the first equation are needed because sugar gives up 48 electrons.',
    ),
    t(
      '**Nima uchun ishqor?** Yashil MnO₄²⁻ faqat kuchli ishqoriy muhitda barqaror. Suv ko‘paysa yoki eritma kamroq ishqoriy bo‘lsa, u parchalanib qo‘ng‘ir MnO₂ cho‘kmasini beradi. Shuning uchun rang bosqichma-bosqich o‘zgaradi.',
      '**Зачем щёлочь?** Зелёный MnO₄²⁻ устойчив только в сильно щелочной среде. При разбавлении водой или снижении щёлочности он разлагается с образованием бурого осадка MnO₂. Поэтому цвет меняется по стадиям.',
      '**Why alkali?** Green MnO₄²⁻ is stable only in strongly alkaline solution. When it is diluted with water or the alkalinity drops, it decomposes to a brown MnO₂ precipitate. That is why the colour changes in stages.',
    ),
  ],
  equations: ['C₁₂H₂₂O₁₁ + 48KMnO₄ + 48KOH → 12CO₂↑ + 35H₂O + 48K₂MnO₄', '2K₂MnO₄ + 2H₂O → 2MnO₂↓ + O₂↑ + 4KOH'],
  formulas: [
    fx('M(K₂MnO₄) = 2 · 39 + 55 + 4 · 16 = 197 g/mol', t(
      'Ar(K) = 39, Ar(Mn) = 55, Ar(O) = 16. Manganat tarkibida 2 ta kaliy, 1 ta marganes va 4 ta kislorod bor.',
      'Ar(K) = 39, Ar(Mn) = 55, Ar(O) = 16. В манганате 2 атома калия, 1 атом марганца и 4 атома кислорода.',
      'Ar(K) = 39, Ar(Mn) = 55, Ar(O) = 16. Manganate contains 2 potassium, 1 manganese and 4 oxygen atoms.',
    )),
    fx('n = c · V', t(
      'n — modda miqdori (mol), c — molyar konsentratsiya (mol/l), V — hajm (l). 2 ml 0,1 M KMnO₄ da n = 0,1 · 0,002 = 0,0002 mol.',
      'n — количество вещества (моль), c — молярная концентрация (моль/л), V — объём (л). В 2 мл 0,1 M KMnO₄: n = 0,1 · 0,002 = 0,0002 моль.',
      'n — amount (mol), c — molar concentration (mol/L), V — volume (L). In 2 mL of 0.1 M KMnO₄: n = 0.1 · 0.002 = 0.0002 mol.',
    )),
    fx('n(KMnO₄) = 48 · n(C₁₂H₂₂O₁₁)', t(
      'Tenglamadan: 1 mol shakar 48 mol KMnO₄ ni qaytaradi. Tajribada 0,02 g shakar (≈ 6 · 10⁻⁵ mol) bu uchun yetarli — ortiqcha.',
      'По уравнению: 1 моль сахарозы восстанавливает 48 моль KMnO₄. В опыте 0,02 г сахара (≈ 6 · 10⁻⁵ моль) достаточно — даже с запасом.',
      'From the equation: 1 mol of sucrose reduces 48 mol of KMnO₄. The 0.02 g of sugar used here (about 6 · 10⁻⁵ mol) is enough, with some to spare.',
    )),
  ],
  homework: [
    hwChoice('hw1', t('Rang ketma-ketligi (binafsha → yashil → qo‘ng‘ir) marganesning qaysi oksidlanish darajalariga mos keladi?', 'Каким степеням окисления марганца соответствует последовательность цветов (фиолетовый → зелёный → бурый)?', 'Which oxidation states of manganese match the colour sequence (purple → green → brown)?'),
      [same('Mn(+7) → Mn(+6) → Mn(+4)'), same('Mn(+2) → Mn(+4) → Mn(+7)'), same('Mn(+4) → Mn(+7) → Mn(+2)'), same('Mn(+7) → Mn(+2) → Mn(+6)')], 0,
      t('Margansovka Mn(+7) (binafsha), manganat Mn(+6) (yashil), MnO₂ Mn(+4) (qo‘ng‘ir).', 'Марганцовка Mn(+7) (фиолетовая), манганат Mn(+6) (зелёный), MnO₂ Mn(+4) (бурый).', 'Permanganate Mn(+7) (purple), manganate Mn(+6) (green), MnO₂ Mn(+4) (brown).')),
    hwNumber('hw2', t('0,01 mol shakar bilan to‘liq reaksiyaga kirishadigan KMnO₄ miqdori necha mol?', 'Сколько моль KMnO₄ вступает в полную реакцию с 0,01 моль сахарозы?', 'How many moles of KMnO₄ react completely with 0.01 mol of sucrose?'),
      0.48, 'mol', 0.001,
      t('n(KMnO₄) = 48 · 0,01 = 0,48 mol.', 'n(KMnO₄) = 48 · 0,01 = 0,48 моль.', 'n(KMnO₄) = 48 · 0.01 = 0.48 mol.')),
    hwNumber('hw3', t('K₂MnO₄ ning molyar massasini hisoblang (Ar: K = 39, Mn = 55, O = 16).', 'Вычислите молярную массу K₂MnO₄ (Ar: K = 39, Mn = 55, O = 16).', 'Calculate the molar mass of K₂MnO₄ (Ar: K = 39, Mn = 55, O = 16).'),
      197, 'g/mol', 0.5,
      t('M = 2 · 39 + 55 + 4 · 16 = 197 g/mol.', 'M = 2 · 39 + 55 + 4 · 16 = 197 г/моль.', 'M = 2 · 39 + 55 + 4 · 16 = 197 g/mol.')),
    hwOpen('hw4', t('Nega rang yashildan qo‘ng‘ir ranga o‘tadi? Qaysi moddalar hosil bo‘ladi?', 'Почему цвет меняется с зелёного на бурый? Какие вещества при этом образуются?', 'Why does the colour change from green to brown? Which substances form?'),
      t(
        'Yashil K₂MnO₄ da marganes +6. Suvda u qaytarilib (Mn +4 gacha) qo‘ng‘ir MnO₂ cho‘kmaga tushadi; suvdagi kislorod esa O₂ gaziga oksidlanadi. Eritmada KOH hosil bo‘ladi. Demak, hosil bo‘ladigan moddalar: MnO₂ (qo‘ng‘ir cho‘kma), O₂ (gaz) va KOH.',
        'В зелёном K₂MnO₄ марганец имеет степень окисления +6. В воде он восстанавливается до Mn +4 и выпадает бурым осадком MnO₂; кислород воды окисляется до O₂ и выделяется. В растворе образуется KOH. Значит, образуются MnO₂ (бурый осадок), O₂ (газ) и KOH.',
        'In green K₂MnO₄ manganese is +6. In water it is reduced to Mn +4 and falls out as brown MnO₂; oxygen from the water is oxidised to O₂ and released. KOH forms in the solution. So the products are MnO₂ (brown precipitate), O₂ (gas) and KOH.',
      )),
  ],
  bench: [
    ...PPE_BENCH,
    ...rackWithTubes(420, [{ id: 'tube1', label: 'KMnO₄ + C₁₂H₂₂O₁₁', contents: [{ substance: 'kmno4', ml: 2, molL: 0.1 }, { substance: 'sucrose', g: 0.02 }] }]),
    { id: 'bottleKoh', kind: 'reagentBottle', x: 700, y: 610, label: 'KOH 1 M', contents: [{ substance: 'koh', ml: 50, molL: 1 }] },
    { id: 'dropperKoh', kind: 'dropper', x: 790, y: 600 },
  ],
  reagents: ['kmno4', 'sucrose', 'koh'],
  steps: [
    ppeStep(t(
      'KOH kuchli ishqor: teriga yoki ko‘zga tegsa, darhol ko‘p suv bilan yuving. Qo‘lqop shart.',
      'KOH — сильная щёлочь: при попадании на кожу или в глаза сразу промойте большим количеством воды. Перчатки обязательны.',
      'KOH is a strong alkali: if it touches skin or eyes, rinse at once with plenty of water. Gloves are essential.',
    )),
    step({
      id: 'inspect',
      title: t('Reaktivlarni ko‘zdan kechiring', 'Осмотрите реактивы', 'Look at the reagents'),
      instruction: t('Probirka va KOH shishasi ustida kursorni ushlab, ularda nima borligini o‘qing.', 'Наведите курсор на пробирку и склянку с KOH и прочитайте, что в них.', 'Hover over the tube and the KOH bottle and read what they hold.'),
      safety: [t('Reaktivlarni hidlab yoki tatib ko‘rmang.', 'Не нюхайте и не пробуйте реактивы.', 'Do not smell or taste the reagents.')],
      observation: t('Probirkada binafsha margansovka eritmasi va bir chimdim shakar; shishada 1 M KOH.', 'В пробирке фиолетовый раствор марганцовки и щепотка сахара; в склянке 1 M KOH.', 'The tube holds purple permanganate solution and a pinch of sugar; the bottle holds 1 M KOH.'),
      goal: { type: 'inspect', kinds: ['testTube', 'reagentBottle'] },
    }),
    step({
      id: 'koh-drops',
      title: t('KOH tomchilarini qo‘shing', 'Добавьте капли KOH', 'Add drops of KOH'),
      instruction: t('Tomizgich bilan KOH oling va binafsha eritmaga 4 tomchi tomizing. Har tomchidan keyin rangni kuzating.', 'Наберите пипеткой KOH и добавьте 4 капли в фиолетовый раствор. После каждой капли следите за окраской.', 'Draw up KOH with the dropper and add 4 drops to the purple solution. Watch the colour after each drop.'),
      safety: [t('KOH tomizgichni probirka devoriga tekkizmang; qo‘lqop kiying.', 'Не касайтесь пипеткой стенок пробирки; работайте в перчатках.', 'Keep the dropper tip off the tube wall; work in gloves.')],
      hint: t('Tomizgichni shisha og‘zida bosing (to‘ldiriladi), so‘ng probirka ustida bosing. Har safar tomizgichni qayta to‘ldiring.', 'Нажмите пипеткой у горлышка склянки (наберётся), затем над пробиркой. Каждый раз набирайте пипетку заново.', 'Click the dropper at the bottle neck (it fills), then over the tube. Refill the dropper each time.'),
      observation: t('Binafsha rang asta-sekin yashilga o‘zgarmoqda: MnO₄⁻ ionlari MnO₄²⁻ ga qaytarilmoqda.', 'Фиолетовая окраска постепенно становится зелёной: ионы MnO₄⁻ восстанавливаются до MnO₄²⁻.', 'The purple colour is gradually turning green: MnO₄⁻ ions are being reduced to MnO₄²⁻.'),
      goal: { type: 'add', substance: 'koh', to: 'testTube', minDrops: 4, target: 'tube1' },
    }),
    step({
      id: 'brown',
      title: t('Kuting: qo‘ng‘ir cho‘kma paydo bo‘ladi', 'Подождите: появится бурый осадок', 'Wait: a brown precipitate appears'),
      instruction: t('40 soniya kuzating: yashil rang asta-sekin so‘nadi, probirka tubida qo‘ng‘ir cho‘kma to‘planadi.', 'Наблюдайте 40 секунд: зелёный цвет постепенно гаснет, на дне пробирки собирается бурый осадок.', 'Watch for 40 seconds: the green colour gradually fades and a brown precipitate collects at the bottom of the tube.'),
      safety: [t('Probirkani qizdirmang va og‘zini yuzingizga qaratmang.', 'Не нагревайте пробирку и не направляйте её отверстие на лицо.', 'Do not heat the tube and do not point its mouth at your face.')],
      hint: t('Probirkani kursor bilan tanlab, rangini oldingi holat bilan solishtiring.', 'Выделите пробирку курсором и сравните её окраску с предыдущей.', 'Select the tube with the cursor and compare its colour with the earlier state.'),
      observation: t('Yashil rang so‘ndi, eritmada qo‘ng‘ir MnO₂ cho‘kmasi paydo bo‘ldi va kislorod pufakchalari chiqdi.', 'Зелёный цвет погас, в растворе появился бурый осадок MnO₂ и выделились пузырьки кислорода.', 'The green colour has faded, a brown MnO₂ precipitate has formed in the solution and oxygen bubbles are released.'),
      goal: { type: 'settle', seconds: 40 },
    }),
    quizStep(t('Ajoyib! Siz rang o‘zgarishlarini ketma-ketlikda kuzatdingiz va marganesning oksidlanish darajasini tushundingiz.', 'Отлично! Вы проследили смену цветов по стадиям и поняли, как меняется степень окисления марганца.', 'Great! You followed the colour changes stage by stage and understood how the oxidation state of manganese changes.')),
  ],
  quiz: [
    q('q1', t('Margansovkadagi marganesning oksidlanish darajasi qanday?', 'Какова степень окисления марганца в марганцовке?', 'What is the oxidation state of manganese in permanganate?'),
      [same('+2'), same('+4'), same('+6'), same('+7')], 3,
      t('KMnO₄ tarkibida marganes +7 oksidlanish darajasida; binafsha rang shundan kelib chiqadi.', 'В KMnO₄ марганец имеет степень окисления +7; фиолетовый цвет связан с этим.', 'In KMnO₄ manganese has oxidation state +7; the purple colour comes from this.')),
    q('q2', t('Eritma yashil bo‘lganda qaysi ion bor?', 'Какой ион присутствует, когда раствор зелёный?', 'Which ion is present when the solution is green?'),
      [
        t('MnO₄⁻ (binafsha)', 'MnO₄⁻ (фиолетовый)', 'MnO₄⁻ (purple)'),
        t('MnO₄²⁻ (yashil)', 'MnO₄²⁻ (зелёный)', 'MnO₄²⁻ (green)'),
        t('MnO₂ (qo‘ng‘ir)', 'MnO₂ (бурый)', 'MnO₂ (brown)'),
        t('Mn²⁺ (rangsiz)', 'Mn²⁺ (бесцветный)', 'Mn²⁺ (colourless)'),
      ], 1,
      t('Yashil rang manganat-ion MnO₄²⁻ (marganes +6) ga tegishli.', 'Зелёный цвет принадлежит манганат-иону MnO₄²⁻ (марганец +6).', 'The green colour belongs to the manganate ion MnO₄²⁻ (manganese +6).')),
    q('q3', t('Tajribada shakar qanday vazifani bajaradi?', 'Какую роль играет сахар в этом опыте?', 'What role does the sugar play in this experiment?'),
      [t('Oksidlovchi', 'Окислитель', 'An oxidiser'), t('Qaytaruvchi', 'Восстановитель', 'A reducer'), t('Indikator', 'Индикатор', 'An indicator'), t('Erituvchi', 'Растворитель', 'A solvent')], 1,
      t('Shakar marganesni qaytaradi (oksidlanish darajasini kamaytiradi), o‘zi esa oksidlanadi.', 'Сахар восстанавливает марганец (понижает степень окисления), сам окисляясь.', 'The sugar reduces manganese (lowers its oxidation state) and is itself oxidised.')),
    q('q4', t('Rang o‘zgarishi nimaga bog‘liq?', 'От чего зависит смена цвета?', 'What does the colour change depend on?'),
      [t('Haroratga', 'От температуры', 'The temperature'), t('Marganesning oksidlanish darajasiga', 'От степени окисления марганца', 'The oxidation state of manganese'), t('Idish rangiga', 'От цвета сосуда', 'The colour of the vessel'), t('Yorug‘likka', 'От освещения', 'The light')], 1,
      t('Har bir rang marganesning aniq oksidlanish darajasiga (+7, +6, +4) mos keladi.', 'Каждый цвет соответствует определённой степени окисления марганца (+7, +6, +4).', 'Each colour corresponds to a particular oxidation state of manganese (+7, +6, +4).')),
  ],
}
