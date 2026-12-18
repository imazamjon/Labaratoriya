/**
 * Demo 2 — "Margansovka va vodorod peroksid": 3 % H₂O₂ poured into purple KMnO₄ solution. The purple colour vanishes
 * at once (Mn +7 → +4), a brown MnO₂ precipitate forms and O₂ bubbles out: 2KMnO₄ + 3H₂O₂ → 2MnO₂↓ + 3O₂↑ + 2KOH + 2H₂O.
 * One 1 mL pour is used on purpose: once MnO₂ exists, the core catalytic reaction 'h2o2-decomposition' takes the peroxide
 * first, so drop-by-drop additions would never clear the purple. Reaction 'demo-kmno4-h2o2' is instant.
 * The optional splint test uses the core reaction 'o2-splint-flare'.
 */
import type { Lesson, ReactionDef } from '../../../contracts/types'
import { fx, hwChoice, hwNumber, hwOpen, PPE_BENCH, ppeStep, q, quizStep, rackWithTubes, same, step, t } from '../lessons/intro-kit'
import { burnerOffStep, lightBurnerStep, splintHint } from '../lessons/grade7-burner'

export const peroxideReactions: ReactionDef[] = [
  {
    // Estimate from standard enthalpies of formation (solid KMnO₄ and KOH, liquid H₂O₂ and H₂O): ≈ −223 kJ.
    id: 'demo-kmno4-h2o2',
    equation: '2KMnO₄ + 3H₂O₂ → 2MnO₂↓ + 3O₂↑ + 2KOH + 2H₂O',
    reactants: [{ substance: 'kmno4', coef: 2 }, { substance: 'h2o2', coef: 3 }],
    products: [{ substance: 'mno2', coef: 2 }, { substance: 'o2', coef: 3 }, { substance: 'koh', coef: 2 }, { substance: 'water', coef: 2 }],
    conditions: { inSolution: true },
    deltaH_kJ: -223,
    summary: t(
      'Mn(+7) peroksid ta’sirida Mn(+4) gacha qaytariladi: binafsha rang yo‘qoladi, qo‘ng‘ir MnO₂ cho‘kadi, O₂ ajraladi.',
      'Mn(+7) восстанавливается пероксидом водорода до Mn(+4): фиолетовая окраска исчезает, выпадает бурый MnO₂, выделяется O₂.',
      'Mn(+7) is reduced by peroxide to Mn(+4): the purple colour disappears, brown MnO₂ precipitates and O₂ is released.',
    ),
    effects: ['colorChange', 'precipitate', 'gas'],
    observation: t(
      'Binafsha rang bir zumda yo‘qoldi, qo‘ng‘ir cho‘kma paydo bo‘ldi va suyuqlikda gaz pufakchalari ko‘tarildi.',
      'Фиолетовая окраска мгновенно исчезла, появился бурый осадок, в жидкости поднимаются пузырьки газа.',
      'The purple colour vanished at once, a brown precipitate appeared and gas bubbles rose through the liquid.',
    ),
    explanation: t(
      'Marganes +7 dan +4 gacha qaytariladi (MnO₂ hosil bo‘ladi), vodorod peroksiddagi kislorod (−1) esa oksidlanib erkin O₂ (0) hosil qiladi. KOH hosil bo‘lgani uchun eritma ishqoriy bo‘ladi.',
      'Марганец восстанавливается с +7 до +4 (образуется MnO₂), а кислород пероксида (−1) окисляется до свободного O₂ (0). Так как образуется KOH, раствор становится щелочным.',
      'Manganese is reduced from +7 to +4 (MnO₂ forms), while oxygen in the peroxide (−1) is oxidised to free O₂ (0). Because KOH forms, the solution becomes alkaline.',
    ),
  },
]

export const permanganatePeroxide: Lesson = {
  id: 'demo-permanganate-peroxide',
  track: 'demo',
  order: 2,
  title: t('Margansovka va vodorod peroksid', 'Марганцовка и пероксид водорода', 'Permanganate and hydrogen peroxide'),
  summary: t(
    'Binafsha margansovka eritmasiga vodorod peroksid quysangiz, rang bir zumda yo‘qoladi, kislorod pufakchalari chiqadi va qo‘ng‘ir MnO₂ cho‘kmasi hosil bo‘ladi.',
    'Влив пероксид водорода в фиолетовый раствор марганцовки, вы увидите мгновенное исчезновение окраски, пузырьки кислорода и бурый осадок MnO₂.',
    'Pour hydrogen peroxide into purple permanganate: the colour vanishes at once, oxygen bubbles out and brown MnO₂ precipitates.',
  ),
  goals: [
    t('Oksidlanish-qaytarilish reaksiyasining belgilarini ko‘rish', 'Видеть признаки окислительно-восстановительной реакции', 'See the signs of a redox reaction'),
    t('Marganesning oksidlanish darajasi o‘zgarishini tushunish', 'Понимать изменение степени окисления марганца', 'Understand how the oxidation state of manganese changes'),
    t('Kislorodni yonayotgan cho‘p bilan aniqlash', 'Распознавать кислород лучиной', 'Identify oxygen with a splint'),
  ],
  durationMin: 9,
  level: 'intermediate',
  theory: [
    t(
      '**Oksidlanish-qaytarilish** reaksiyasida elektronlar almashinadi. **Oksidlovchi** elektronlarni oladi va qaytariladi, **qaytaruvchi** elektronlarni beradi va oksidlanadi. Margansovkada marganesning oksidlanish darajasi +7; vodorod peroksid uni +4 gacha qaytaradi.',
      '**Окислительно-восстановительная** реакция — это реакция с переходом электронов. **Окислитель** принимает электроны и восстанавливается, **восстановитель** отдаёт их и окисляется. В марганцовке марганец имеет степень окисления +7; пероксид водорода восстанавливает его до +4.',
      '**Redox reactions** involve the transfer of electrons. An **oxidiser** takes electrons and is reduced; a **reducer** gives them up and is oxidised. In permanganate manganese is +7; hydrogen peroxide reduces it to +4.',
    ),
    t(
      '**Tenglama.** 2KMnO₄ + 3H₂O₂ → 2MnO₂↓ + 3O₂↑ + 2KOH + 2H₂O. Peroksiddagi kislorod (−1) oksidlanib erkin O₂ (0) hosil qiladi — gaz pufakchalari shu sababli ko‘rinadi. Hosil bo‘lgan **MnO₂** qo‘ng‘ir-qora cho‘kma bo‘ladi.',
      '**Уравнение.** 2KMnO₄ + 3H₂O₂ → 2MnO₂↓ + 3O₂↑ + 2KOH + 2H₂O. Кислород пероксида (−1) окисляется до свободного O₂ (0), поэтому пузырьки газа видны. Образующийся **MnO₂** выпадает бурым осадком.',
      '**Equation.** 2KMnO₄ + 3H₂O₂ → 2MnO₂↓ + 3O₂↑ + 2KOH + 2H₂O. Oxygen in the peroxide (−1) is oxidised to free O₂ (0), which is why gas bubbles are visible. The **MnO₂** formed settles as a brown-black precipitate.',
    ),
    t(
      '**Belgilar.** Binafsha rangning yo‘qolishi, qo‘ng‘ir cho‘kma va gaz pufakchalari — kimyoviy reaksiyaning aniq belgilari. KOH hosil bo‘lgani uchun eritma oxirida ishqoriy bo‘ladi. Hosil bo‘lgan **MnO₂** **katalizator** sifatida H₂O₂ ning keyingi parchalanishini ham tezlashtiradi.',
      '**Признаки.** Исчезновение фиолетовой окраски, бурый осадок и пузырьки газа — явные признаки химической реакции. Так как образуется KOH, раствор в конце становится щелочным. Выделившийся **MnO₂** как **катализатор** ускоряет дальнейшее разложение H₂O₂.',
      '**Signs.** The disappearing purple colour, the brown precipitate and gas bubbles are clear signs of a chemical reaction. Because KOH forms, the solution becomes alkaline. The MnO₂ formed also acts as a **catalyst**, speeding up the further breakdown of H₂O₂.',
    ),
  ],
  equations: ['2KMnO₄ + 3H₂O₂ → 2MnO₂↓ + 3O₂↑ + 2KOH + 2H₂O', 'MnO₄⁻ + 2H₂O + 3e⁻ → MnO₂ + 4OH⁻'],
  formulas: [
    fx('n = c · V', t(
      'n — modda miqdori (mol), c — molyar konsentratsiya (mol/l), V — hajm (l). 2 ml 0,1 M KMnO₄ eritmasida n = 0,1 · 0,002 = 0,0002 mol.',
      'n — количество вещества (моль), c — молярная концентрация (моль/л), V — объём (л). В 2 мл раствора KMnO₄ с c = 0,1 моль/л: n = 0,1 · 0,002 = 0,0002 моль.',
      'n — amount (mol), c — molar concentration (mol/L), V — volume (L). In 2 mL of 0.1 M KMnO₄: n = 0.1 · 0.002 = 0.0002 mol.',
    )),
    fx('n(O₂) = 3/2 · n(KMnO₄)', t(
      'Tenglamadan: 2 mol KMnO₄ dan 3 mol O₂ hosil bo‘ladi. Demak, 0,0002 mol KMnO₄ dan 0,0003 mol O₂ ajraladi.',
      'По уравнению: из 2 моль KMnO₄ образуется 3 моль O₂. Значит, из 0,0002 моль KMnO₄ получится 0,0003 моль O₂.',
      'From the equation: 2 mol KMnO₄ give 3 mol O₂. So 0.0002 mol KMnO₄ gives 0.0003 mol O₂.',
    )),
    fx('V(O₂) = n(O₂) · Vₘ', t(
      'V — gaz hajmi (l), Vₘ = 24,2 l/mol (22 °C da). 0,0003 · 24,2 = 0,00726 l ≈ 7,3 ml.',
      'V — объём газа (л), Vₘ = 24,2 л/моль (при 22 °C). 0,0003 · 24,2 = 0,00726 л ≈ 7,3 мл.',
      'V — gas volume (L), Vₘ = 24.2 L/mol (at 22 °C). 0.0003 · 24.2 = 0.00726 L ≈ 7.3 mL.',
    )),
  ],
  homework: [
    hwChoice('hw1', t('Reaksiyada marganesning oksidlanish darajasi qanday o‘zgaradi?', 'Как меняется степень окисления марганца в реакции?', 'How does the oxidation state of manganese change in the reaction?'),
      [same('+7 → +4'), same('+2 → +7'), same('+4 → +7'), t('O‘zgarmaydi', 'Не меняется', 'It does not change')], 0,
      t('KMnO₄ da Mn(+7), MnO₂ da Mn(+4). Marganes elektron oladi — u qaytariladi, ya’ni oksidlovchi.', 'В KMnO₄ марганец +7, в MnO₂ +4. Марганец принимает электроны — он восстанавливается, то есть является окислителем.', 'Mn is +7 in KMnO₄ and +4 in MnO₂. Manganese takes electrons — it is reduced, so it is the oxidiser.')),
    hwNumber('hw2', t('2 mol KMnO₄ bilan reaksiyada necha mol O₂ hosil bo‘ladi?', 'Сколько моль O₂ образуется из 2 моль KMnO₄?', 'How many moles of O₂ form from 2 mol of KMnO₄?'),
      3, 'mol', 0.01,
      t('n(O₂) = 3/2 · 2 = 3 mol.', 'n(O₂) = 3/2 · 2 = 3 моль.', 'n(O₂) = 3/2 · 2 = 3 mol.')),
    hwNumber('hw3', t('2 ml 0,1 M KMnO₄ eritmasi to‘liq reaksiyaga kirishsa, necha ml O₂ ajraladi? (22 °C da Vₘ = 24,2 l/mol)', 'Сколько мл O₂ выделится при полной реакции 2 мл раствора KMnO₄ с c = 0,1 моль/л? (Vₘ = 24,2 л/моль)', 'How many mL of O₂ are released when 2 mL of 0.1 M KMnO₄ react completely? (Vₘ = 24.2 L/mol)'),
      7.3, 'ml', 0.1,
      t('n(KMnO₄) = 0,1 · 0,002 = 0,0002 mol; n(O₂) = 3/2 · 0,0002 = 0,0003 mol; V = 0,0003 · 24,2 l = 0,00726 l ≈ 7,3 ml.', 'n(KMnO₄) = 0,1 · 0,002 = 0,0002 моль; n(O₂) = 3/2 · 0,0002 = 0,0003 моль; V = 0,0003 · 24,2 л = 0,00726 л ≈ 7,3 мл.', 'n(KMnO₄) = 0.1 · 0.002 = 0.0002 mol; n(O₂) = 3/2 · 0.0002 = 0.0003 mol; V = 0.0003 · 24.2 L = 0.00726 L ≈ 7.3 mL.')),
    hwOpen('hw4', t('Tajriba oxirida probirkada qo‘ng‘ir cho‘kma qoldi. Bu qanday modda, u qanday hosil bo‘lgan va uni qanday tekshirish mumkin?', 'В конце опыта в пробирке остался бурый осадок. Что это за вещество, как он образовался и как его можно проверить?', 'At the end of the experiment a brown precipitate remains in the tube. What is this substance, how did it form and how could you check it?'),
      t(
        'Bu marganes(IV) oksid, MnO₂. U KMnO₄ dagi Mn(+7) ning H₂O₂ ta’sirida Mn(+4) gacha qaytarilishi natijasida hosil bo‘ladi. MnO₂ suvda erimaydi, shuning uchun uni filtrlab ajratish mumkin. Katalitik ta’sirini tekshirish uchun probirkaga yana H₂O₂ quyilsa, pufakchalar hosil bo‘ladi.',
        'Это оксид марганца(IV), MnO₂. Он образуется, когда Mn(+7) в KMnO₄ восстанавливается пероксидом водорода до Mn(+4). MnO₂ не растворяется в воде, его можно отфильтровать. Каталитическое действие видно по пузырькам, если добавить ещё H₂O₂.',
        'It is manganese(IV) oxide, MnO₂. It forms when Mn(+7) in KMnO₄ is reduced to Mn(+4) by hydrogen peroxide. MnO₂ does not dissolve in water, so it can be filtered off. Its catalytic action shows when more H₂O₂ is added and bubbles form.',
      )),
  ],
  bench: [
    ...PPE_BENCH,
    ...rackWithTubes(420, [{ id: 'tube1', label: 'KMnO₄ 0,1 M', contents: [{ substance: 'kmno4', ml: 2, molL: 0.1 }] }]),
    { id: 'bottleH2o2', kind: 'reagentBottle', x: 700, y: 610, label: 'H₂O₂ 3 %', contents: [{ substance: 'h2o2', ml: 50, molL: 0.9 }] },
    { id: 'splint', kind: 'splint', x: 850, y: 560 },
    { id: 'burner', kind: 'bunsenBurner', x: 900, y: 600 },
    { id: 'igniter', kind: 'igniter', x: 1030, y: 570 },
  ],
  reagents: ['kmno4', 'h2o2', 'mno2'],
  steps: [
    ppeStep(t(
      'Vodorod peroksid teriga yoki ko‘zga tegsa, darhol ko‘p suv bilan yuving.',
      'Если пероксид попал на кожу или в глаза, сразу промойте большим количеством воды.',
      'If peroxide gets on skin or in eyes, rinse at once with plenty of water.',
    )),
    step({
      id: 'inspect',
      title: t('Reaktivlarni ko‘zdan kechiring', 'Осмотрите реактивы', 'Look at the reagents'),
      instruction: t('Probirka va shisha ustida kursorni ushlab, ularda nima borligini o‘qing.', 'Наведите курсор на пробирку и склянку и прочитайте, что в них.', 'Hover over the tube and the bottle and read what they hold.'),
      safety: [t('Reaktivlarni hidlab yoki tatib ko‘rmang.', 'Не нюхайте и не пробуйте реактивы.', 'Do not smell or taste the reagents.')],
      observation: t('Probirkada binafsha margansovka eritmasi; shishada 3 % li vodorod peroksid bor.', 'В пробирке фиолетовый раствор марганцовки; в склянке 3 % пероксид водорода.', 'The tube holds purple permanganate solution; the bottle holds 3% hydrogen peroxide.'),
      goal: { type: 'inspect', kinds: ['testTube', 'reagentBottle'] },
    }),
    step({
      id: 'peroxide',
      title: t('Vodorod peroksidni quying', 'Влейте пероксид водорода', 'Pour in the hydrogen peroxide'),
      instruction: t('Vodorod peroksid shishasini probirka og‘zi ustiga olib boring, ko‘taring va qiyshaytirib, binafsha eritmaga taxminan 1 ml quying.', 'Поднесите склянку с H₂O₂ над отверстием пробирки, поднимите её и наклоните, чтобы влить примерно 1 мл в фиолетовый раствор.', 'Move the H₂O₂ bottle above the mouth of the tube, lift it, then tilt it to pour about 1 mL into the purple solution.'),
      safety: [
        t('Probirka og‘zini yuzingizga qaratmang — ko‘pik sachrashi mumkin.', 'Не направляйте отверстие пробирки на лицо — пена может брызнуть.', 'Do not point the tube at your face — the froth can splash.'),
        t('Vodorod peroksidni teriga tekkizmang.', 'Не допускайте попадания пероксида на кожу.', 'Keep peroxide off your skin.'),
      ],
      hint: t('Shishani probirka og‘zi ustiga olib boring, ko‘tarib qiyshaytiring. Shisha uzoq bo‘lsa, hech narsa quyilmaydi.', 'Поднесите склянку над отверстием пробирки, поднимите и наклоните. Если склянка далеко, ничего не польётся.', 'Bring the bottle over the mouth of the tube, lift it and tilt it. If the bottle is too far away, nothing pours.'),
      observation: t('Binafsha rang bir zumda yo‘qoldi, qo‘ng‘ir MnO₂ cho‘kmasi paydo bo‘ldi va pufakchalar ko‘tarilmoqda.', 'Фиолетовая окраска мгновенно исчезла, появился бурый осадок MnO₂, поднимаются пузырьки.', 'The purple colour vanished at once, a brown MnO₂ precipitate has formed and bubbles are rising.'),
      goal: { type: 'add', substance: 'h2o2', to: 'testTube', minMl: 0.5, target: 'tube1' },
    }),
    lightBurnerStep(),
    step({
      id: 'splint-test',
      title: t('Kislorodni cho‘p bilan tekshiring', 'Проверьте кислород лучиной', 'Test the oxygen with a splint'),
      instruction: t('Cho‘pni gorelkada yondiring va yonayotgan uchini probirka og‘ziga yaqinlashtiring.', 'Зажгите лучину на горелке и поднесите горящий кончик к отверстию пробирки.', 'Light the splint at the burner and bring the burning tip to the tube mouth.'),
      safety: [t('Yonayotgan cho‘pni yuzdan va qog‘ozlardan uzoqda tuting.', 'Держите горящую лучину подальше от лица и бумаг.', 'Keep the burning splint away from your face and from paper.')],
      hint: splintHint,
      observation: t('Cho‘p probirka og‘zida yorqin alanga bilan lovullab yondi — bu kislorodning belgisi.', 'Лучина у отверстия пробирки ярко вспыхнула — это признак кислорода.', 'The splint flared brightly at the tube mouth — the sign of oxygen.'),
      goal: { type: 'reaction', reaction: 'o2-splint-flare' },
    }),
    burnerOffStep(),
    quizStep(t('Ajoyib! Siz oksidlanish-qaytarilish reaksiyasini kuzatdingiz va kislorodni aniqladingiz.', 'Отлично! Вы наблюдали окислительно-восстановительную реакцию и распознали кислород.', 'Great! You watched a redox reaction and identified oxygen.')),
  ],
  quiz: [
    q('q1', t('Vodorod peroksid bu reaksiyada qanday rol o‘ynaydi?', 'Какую роль играет пероксид водорода в этой реакции?', 'What role does hydrogen peroxide play in this reaction?'),
      [t('Oksidlovchi', 'Окислитель', 'An oxidiser'), t('Qaytaruvchi', 'Восстановитель', 'A reducer'), t('Katalizator', 'Катализатор', 'A catalyst'), t('Erituvchi', 'Растворитель', 'A solvent')], 1,
      t('Peroksiddagi kislorod (−1) oksidlanib O₂ (0) ga aylanadi, ya’ni H₂O₂ qaytaruvchi.', 'Кислород пероксида (−1) окисляется до O₂ (0), значит H₂O₂ — восстановитель.', 'Oxygen in the peroxide (−1) is oxidised to O₂ (0), so H₂O₂ is a reducer.')),
    q('q2', t('Eritmadagi binafsha rang yo‘qolishi nimani anglatadi?', 'Что означает исчезновение фиолетовой окраски?', 'What does the disappearance of the purple colour mean?'),
      [
        t('Permanganat-ionlar (MnO₄⁻) reaksiyada sarflandi', 'Ионы MnO₄⁻ вступили в реакцию и израсходовались', 'The permanganate ions (MnO₄⁻) were used up in the reaction'),
        t('Eritma suyulib ketdi', 'Раствор разбавился', 'The solution became diluted'),
        t('Harorat pasaydi', 'Температура упала', 'The temperature dropped'),
        t('Kislorod yo‘qoldi', 'Кислород исчез', 'The oxygen disappeared'),
      ], 0,
      t('MnO₄⁻ — binafsha rang beruvchi ion; u qaytarilgach, rangsiz yoki qo‘ng‘ir MnO₂ hosil bo‘ladi.', 'MnO₄⁻ — ион, придающий фиолетовый цвет; после восстановления образуется MnO₂ или бесцветный раствор.', 'MnO₄⁻ is the ion that gives the purple colour; once reduced, it gives brown MnO₂ or a colourless solution.')),
    q('q3', t('Qo‘ng‘ir cho‘kma qanday modda?', 'Какое вещество образует бурый осадок?', 'What substance is the brown precipitate?'),
      [
        t('MnO₂ — marganes(IV) oksid', 'MnO₂ — оксид марганца(IV)', 'MnO₂ — manganese(IV) oxide'),
        t('KOH — kaliy gidroksid', 'KOH — гидроксид калия', 'KOH — potassium hydroxide'),
        t('O₂ — kislorod', 'O₂ — кислород', 'O₂ — oxygen'),
        t('H₂O — suv', 'H₂O — вода', 'H₂O — water'),
      ], 0,
      t('Qo‘ng‘ir cho‘kma — marganes(IV) oksid MnO₂. KOH va suv eritmada qoladi, kislorod esa gaz.', 'Бурый осадок — оксид марганца(IV) MnO₂. KOH и вода остаются в растворе, кислород — газ.', 'The brown precipitate is manganese(IV) oxide, MnO₂. KOH and water stay in solution, and oxygen is a gas.')),
    q('q4', t('3 mol O₂ hosil bo‘lishi uchun necha mol KMnO₄ kerak?', 'Сколько моль KMnO₄ нужно, чтобы получить 3 моль O₂?', 'How many moles of KMnO₄ are needed to form 3 mol of O₂?'),
      [t('1 mol', '1 моль', '1 mol'), t('2 mol', '2 моль', '2 mol'), t('3 mol', '3 моль', '3 mol'), t('6 mol', '6 моль', '6 mol')], 1,
      t('2 mol KMnO₄ → 3 mol O₂ (koeffitsiyentlar 2 : 3).', '2 моль KMnO₄ → 3 моль O₂ (коэффициенты 2 : 3).', '2 mol KMnO₄ → 3 mol O₂ (coefficients 2 : 3).')),
  ],
}
