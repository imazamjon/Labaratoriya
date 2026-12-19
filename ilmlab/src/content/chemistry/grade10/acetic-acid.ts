/**
 * Grade-10 lab 1 — Acetic acid and soda:
 * 1) control: acetic acid added to distilled water gives no gas;
 * 2) acetic acid added to a sodium carbonate solution → CO₂ bubbles at once ('g10-acetic-soda-co2', inSolution).
 * Honest limit: the bench has no delivery tube; the bubbles escape from the tube mouth into the air.
 */
import type { Lesson } from '../../../contracts/types'
import { hwChoice, hwNumber, hwOpen, PPE_BENCH, ppeStep, q, quizStep, rackWithTubes, same, step, t } from '../lessons/intro-kit'
import { F_GAS, F_MASS, F_N_MASS } from './kit'

export const aceticAcid: Lesson = {
  id: 'g10-acetic-acid',
  order: 1,
  grade: 10,
  title: t('Sirka kislota va soda', 'Уксусная кислота и сода', 'Acetic acid and soda'),
  summary: t(
    'Sirka kislota sodadan karbonat angidridni siqib chiqaradi; nazorat probirkasi gazning faqat reaksiyadan kelishini ko‘rsatadi.',
    'Уксусная кислота вытесняет углекислый газ из соды; контрольная пробирка показывает, что газ возникает только в реакции.',
    'Acetic acid displaces carbon dioxide from soda; a control tube shows that the gas comes only from the reaction.',
  ),
  goals: [
    t('Sirka kislotaning karbonatlar bilan reaksiyasini kuzatish', 'Наблюдать реакцию уксусной кислоты с карбонатами', 'Observe the reaction of acetic acid with carbonates'),
    t('CH₃COOH ning –COOH guruhli kislota ekanini bilish', 'Знать, что CH₃COOH — кислота с группой –COOH', 'Know that CH₃COOH is an acid with a –COOH group'),
    t('2CH₃COOH + Na₂CO₃ → 2CH₃COONa + H₂O + CO₂↑ reaksiyasini yozish', 'Записывать реакцию 2CH₃COOH + Na₂CO₃ → 2CH₃COONa + H₂O + CO₂↑', 'Write the reaction 2CH₃COOH + Na₂CO₃ → 2CH₃COONa + H₂O + CO₂↑'),
  ],
  durationMin: 15,
  level: 'basic',
  theory: [
    t(
      '**Sirka kislota** CH₃COOH — karboksil guruhi –COOH bor karbon kislota. Suvdagi eritmasi kuchsiz kislota: H⁺ ionlari kam hosil bo‘ladi. Shunga qaramay u karbonat kislotadan kuchliroq, shuning uchun karbonatlardan CO₂ ni siqib chiqaradi.',
      '**Уксусная кислота** CH₃COOH — карбоновая кислота с группой –COOH. Её водный раствор — слабая кислота: ионов H⁺ образуется немного. Тем не менее она сильнее угольной кислоты и вытесняет из карбонатов CO₂.',
      '**Acetic acid** CH₃COOH is a carboxylic acid with a –COOH group. Its aqueous solution is a weak acid: few H⁺ ions form. Even so, it is stronger than carbonic acid and therefore displaces CO₂ from carbonates.',
    ),
    t(
      '**Reaksiya.** Soda eritmasiga sirka kislota qo‘shilganda CO₃²⁻ ionlari H⁺ ni qabul qiladi, natijada CO₂ va H₂O hosil bo‘ladi. Natriy atsetat CH₃COONa eritmada qoladi: CO₃²⁻ + 2CH₃COOH → 2CH₃COO⁻ + H₂O + CO₂↑.',
      '**Реакция.** При добавлении уксусной кислоты к раствору соды ионы CO₃²⁻ присоединяют H⁺, и образуются CO₂ и H₂O. Ацетат натрия CH₃COONa остаётся в растворе: CO₃²⁻ + 2CH₃COOH → 2CH₃COO⁻ + H₂O + CO₂↑.',
      '**Reaction.** When acetic acid is added to the soda solution, CO₃²⁻ ions accept H⁺, giving CO₂ and H₂O. Sodium acetate CH₃COONa stays in solution: CO₃²⁻ + 2CH₃COOH → 2CH₃COO⁻ + H₂O + CO₂↑.',
    ),
    t(
      '**Bu darsda.** Stendda gaz yo‘naltiruvchi naycha yo‘q: pufakchalar probirka og‘zidan havoga chiqadi. Nazorat sifatida sirka kislota distillangan suvga tomiziladi — pufakcha chiqmasligi kerak.',
      '**В этой работе.** На стенде нет газоотводной трубки: пузырьки выходят из устья пробирки в воздух. В качестве контроля уксусную кислоту добавляют к дистиллированной воде — пузырьков быть не должно.',
      '**In this lab.** This bench has no gas delivery tube: the bubbles leave the mouth of the tube into the air. As a control, acetic acid is added to distilled water — no bubbles should appear.',
    ),
  ],
  equations: [
    '2CH₃COOH + Na₂CO₃ → 2CH₃COONa + H₂O + CO₂↑',
    'CO₃²⁻ + 2CH₃COOH → 2CH₃COO⁻ + H₂O + CO₂↑',
  ],
  bench: [
    ...PPE_BENCH,
    ...rackWithTubes(420, [
      { id: 'tube1', label: 'Na₂CO₃ 0,5 M', contents: [{ substance: 'na2co3', ml: 2, molL: 0.5 }] },
      { id: 'tube2', label: 'H₂O (nazorat)', contents: [{ substance: 'water', ml: 2 }] },
    ]),
    { id: 'bottleAcid', kind: 'reagentBottle', x: 700, y: 610, label: 'CH₃COOH 0,5 M', contents: [{ substance: 'ch3cooh', ml: 50, molL: 0.5 }] },
    { id: 'dropperAcid', kind: 'dropper', x: 790, y: 600 },
  ],
  reagents: ['ch3cooh', 'na2co3', 'water'],
  steps: [
    ppeStep(t(
      'Sirka kislota ko‘zni tirnaydi, soda eritmasi ishqoriy. Ko‘zoynak va qo‘lqop shart. Sachrasa, darhol suv bilan yuving.',
      'Уксусная кислота раздражает глаза, раствор соды щелочной. Очки и перчатки обязательны. При попадании брызг сразу промойте водой.',
      'Acetic acid irritates the eyes and the soda solution is alkaline. Goggles and gloves are essential. If it splashes, rinse at once with water.',
    )),
    step({
      id: 'inspect',
      title: t('Probirkalar va reaktivlarni ko‘zdan kechiring', 'Осмотрите пробирки и реактивы', 'Look at the tubes and reagents'),
      instruction: t('Kursorni probirkalar va shisha ustiga olib boring va yorliqlarni o‘qing.', 'Наведите курсор на пробирки и склянку и прочитайте надписи.', 'Hover over the tubes and the bottle and read the labels.'),
      safety: [t('Reaktivlarni tatib ko‘rmang; sirka kislota shishasini ochiq qoldirmang.', 'Не пробуйте реактивы на вкус; не оставляйте склянку с уксусной кислотой открытой.', 'Do not taste the reagents; do not leave the acetic acid bottle open.')],
      hint: t('1-probirkada soda eritmasi, 2-da distillangan suv. Shishada sirka kislota 0,5 M.', 'В 1-й пробирке раствор соды, во 2-й дистиллированная вода. В склянке уксусная кислота 0,5 М.', 'Tube 1 holds soda solution, tube 2 distilled water. The bottle holds acetic acid 0.5 M.'),
      observation: t(
        '1-probirkada natriy karbonat (soda) eritmasi, 2-da distillangan suv (nazorat). Shishada CH₃COOH 0,5 M.',
        'В 1-й пробирке раствор карбоната натрия (соды), во 2-й дистиллированная вода (контроль). В склянке CH₃COOH 0,5 М.',
        'Tube 1 holds sodium carbonate (soda) solution, tube 2 distilled water (control). The bottle holds CH₃COOH 0.5 M.',
      ),
      goal: { type: 'inspect', kinds: ['testTube', 'reagentBottle'] },
    }),
    step({
      id: 'control',
      title: t('Nazorat: sirka kislotani suvga tomizing', 'Контроль: добавьте уксусную кислоту в воду', 'Control: add acetic acid to water'),
      instruction: t('Tomizgichni sirka kislota shishasida to‘ldiring va 2-probirkadagi suvga 10 tomchi tomizing.', 'Наберите уксусную кислоту в пипетку и добавьте 10 капель в 2-ю пробирку с водой.', 'Fill the dropper from the acetic acid bottle and add 10 drops to the water in tube 2.'),
      safety: [t('Kislota sachrasa, darhol suv bilan yuving.', 'При попадании кислоты на кожу сразу промойте водой.', 'If acid splashes on your skin, rinse at once with water.')],
      hint: t('Tomizgichni shisha ustida to‘ldiring, so‘ng 2-probirka ustida bosing.', 'Наберите кислоту из склянки, затем нажмите над 2-й пробиркой.', 'Fill the dropper over the bottle, then click over tube 2.'),
      observation: t(
        'Suvda pufakcha chiqmadi: sirka kislotaning o‘zi gaz bermaydi. Bu nazorat — pufakchalar faqat soda bilan reaksiyada paydo bo‘ladi.',
        'В воде пузырьки не появились: сама уксусная кислота газ не выделяет. Это контроль — пузырьки появляются только в реакции с содой.',
        'No bubbles appear in the water: acetic acid by itself gives no gas. This is the control — bubbles appear only in the reaction with soda.',
      ),
      goal: { type: 'add', substance: 'ch3cooh', to: 'testTube', minDrops: 10, target: 'tube2' },
    }),
    step({
      id: 'acid',
      title: t('Soda eritmasiga sirka kislota quying', 'Прилейте уксусную кислоту к раствору соды', 'Add acetic acid to the soda solution'),
      instruction: t('Tomizgichni sirka kislota bilan to‘ldiring va 1-probirkadagi soda eritmasiga 10 tomchi tomizing. Pufakchalarni kuzating.', 'Наберите уксусную кислоту в пипетку и добавьте 10 капель в 1-ю пробирку с раствором соды. Наблюдайте пузырьки.', 'Fill the dropper with acetic acid and add 10 drops to the soda solution in tube 1. Watch the bubbles.'),
      safety: [t('Tomizganda probirka og‘zini o‘zingizga qaratmang.', 'Во время добавления не направляйте отверстие пробирки на себя.', 'While adding, do not point the tube mouth at yourself.')],
      hint: t('Tomchilar eritma yuzasiga tushsin. Har bir tomchida pufakchalar kuchayganini kuzating.', 'Капли должны падать на поверхность раствора. Следите, как усиливаются пузырьки после каждой капли.', 'Let the drops fall onto the solution surface. Watch the bubbles grow with each drop.'),
      observation: t(
        'Eritmada darhol ko‘p pufakcha chiqdi: 2CH₃COOH + Na₂CO₃ → 2CH₃COONa + H₂O + CO₂↑. Karbonat angidrid pufakcha bo‘lib havoga chiqib ketdi.',
        'В растворе сразу появилось много пузырьков: 2CH₃COOH + Na₂CO₃ → 2CH₃COONa + H₂O + CO₂↑. Углекислый газ выходит пузырьками в воздух.',
        'Many bubbles appeared in the solution at once: 2CH₃COOH + Na₂CO₃ → 2CH₃COONa + H₂O + CO₂↑. The carbon dioxide escapes into the air as bubbles.',
      ),
      goal: { type: 'add', substance: 'ch3cooh', to: 'testTube', minDrops: 10, target: 'tube1' },
    }),
    quizStep(t(
      'Ajoyib! Siz sirka kislota bilan sodadan CO₂ ajratdingiz va nazorat bilan solishtirdingiz.',
      'Отлично! Вы получили CO₂ из соды с помощью уксусной кислоты и сравнили с контролем.',
      'Great! You obtained CO₂ from soda with acetic acid and compared it with the control.',
    )),
  ],
  quiz: [
    q('q1', t('Sirka kislota soda eritmasiga qo‘shilganda qaysi gaz ajraladi?', 'Какой газ выделяется, когда уксусную кислоту добавляют к раствору соды?', 'Which gas is released when acetic acid is added to a soda solution?'),
      [same('CO₂'), same('H₂'), same('O₂'), same('SO₂')], 0,
      t('2CH₃COOH + Na₂CO₃ → 2CH₃COONa + H₂O + CO₂↑: karbonat angidrid ajraladi.', '2CH₃COOH + Na₂CO₃ → 2CH₃COONa + H₂O + CO₂↑: выделяется углекислый газ.', '2CH₃COOH + Na₂CO₃ → 2CH₃COONa + H₂O + CO₂↑: carbon dioxide is released.')),
    q('q2', t('Sirka kislotaning qaysi guruhi kislotali xossani beradi?', 'Какая группа уксусной кислоты обусловливает её кислотные свойства?', 'Which group of acetic acid gives it its acidic properties?'),
      [same('–COOH'), same('–OH'), same('–CHO'), same('–NH₂')], 0,
      t('Karboksil guruhi –COOH dagi H atomi vodorod ioni sifatida ajrala oladi.', 'Атом H в карбоксильной группе –COOH может отщепляться в виде иона водорода.', 'The H atom in the carboxyl group –COOH can split off as a hydrogen ion.')),
    q('q3', t('Reaksiya tugagach eritmada qaysi tuz qoladi?', 'Какая соль остаётся в растворе после реакции?', 'Which salt remains in the solution after the reaction?'),
      [same('CH₃COONa'), same('CaCO₃'), same('NaCl'), same('CO₂')], 0,
      t('Natriy atsetat CH₃COONa suvda eriydi va eritmada qoladi.', 'Ацетат натрия CH₃COONa растворим в воде и остаётся в растворе.', 'Sodium acetate CH₃COONa dissolves in water and stays in solution.')),
    q('q4', t('Nega nazorat probirkasi (suv + sirka kislota) kerak?', 'Зачем нужна контрольная пробирка (вода + уксусная кислота)?', 'Why is a control tube (water + acetic acid) needed?'),
      [t('Sirka kislotaning o‘zi gaz bermasligini ko‘rsatish uchun', 'Чтобы показать, что сама уксусная кислота газ не выделяет', 'To show that acetic acid on its own gives no gas'), t('Suvni isitish uchun', 'Чтобы нагреть воду', 'To heat the water'), t('Soda eritmasini suyultirish uchun', 'Чтобы разбавить раствор соды', 'To dilute the soda solution'), t('Kislotani neytrallash uchun', 'Чтобы нейтрализовать кислоту', 'To neutralise the acid')],
      0,
      t('Pufakchalar faqat soda bilan reaksiyada paydo bo‘ladi. Nazorat bu farqni isbotlaydi.', 'Пузырьки появляются только в реакции с содой. Контроль доказывает эту разницу.', 'Bubbles appear only in the reaction with soda. The control proves this difference.')),
    q('q5', t('Sirka kislota bilan soda reaksiyasida CO₃²⁻ ionlari nima qiladi?', 'Что делают ионы CO₃²⁻ в реакции уксусной кислоты с содой?', 'What do the CO₃²⁻ ions do in the reaction of acetic acid with soda?'),
      [t('H⁺ ionlarini qabul qiladi', 'Принимают ионы H⁺', 'They accept H⁺ ions'), t('Gaz hosil qilmaydi, faqat suvda eriydi', 'Не образуют газ, только растворяются', 'They form no gas and only dissolve'), t('Kislotaning karboksil guruhini beradi', 'Отдают карбоксильную группу кислоте', 'They give the carboxyl group to the acid'), t('Elektron bermaydi, reaksiyaga kirmaydi', 'Не отдают электроны и не вступают в реакцию', 'They give no electrons and take no part in the reaction')],
      0,
      t('Karbonat ionlari H⁺ ni qabul qilib H₂CO₃ ga, so‘ng CO₂ va H₂O ga aylanadi.', 'Карбонат-ионы принимают H⁺, превращаясь в H₂CO₃, затем в CO₂ и H₂O.', 'Carbonate ions accept H⁺, turning into H₂CO₃, then CO₂ and H₂O.')),
  ],
  formulas: [F_GAS, F_N_MASS, F_MASS],
  homework: [
    hwChoice('hw1', t('Sirka kislotaning kislotali xossasini qaysi guruh beradi?', 'Какая группа придаёт уксусной кислоте кислотные свойства?', 'Which group gives acetic acid its acidic properties?'),
      [same('–COOH'), same('–CH₃'), same('–OH'), same('–H')], 0,
      t('Karboksil guruhi –COOH kislotali xossani belgilaydi.', 'Карбоксильная группа –COOH определяет кислотные свойства.', 'The carboxyl group –COOH determines the acidic properties.')),
    hwChoice('hw2', t('Sirka kislota bilan soda reaksiyasidan keyin eritmada qaysi modda qoladi?', 'Какое вещество остаётся в растворе после реакции уксусной кислоты с содой?', 'Which substance remains in the solution after acetic acid reacts with soda?'),
      [same('CH₃COONa'), same('CO₂'), same('H₂'), same('O₂')], 0,
      t('CH₃COONa — natriy atsetat; u eriydi va eritmada qoladi. CO₂ gaz sifatida chiqib ketadi.', 'CH₃COONa — ацетат натрия; он растворяется и остаётся в растворе. CO₂ уходит как газ.', 'CH₃COONa is sodium acetate; it dissolves and stays in solution. CO₂ escapes as a gas.')),
    hwNumber('hw3', t('5,3 g Na₂CO₃ (M = 106 g/mol) sirka kislota bilan to‘liq reaksiyaga kirishsa, n.sh. da necha litr CO₂ ajraladi? Vm = 22,4 l/mol.', 'Сколько литров CO₂ (н.у.) выделится, если 5,3 г Na₂CO₃ (M = 106 г/моль) полностью прореагируют с уксусной кислотой? Vm = 22,4 л/моль.', 'How many litres of CO₂ (STP) are released if 5.3 g of Na₂CO₃ (M = 106 g/mol) fully react with acetic acid? Vm = 22.4 L/mol.'),
      1.12, 'L', 0.02, t('n(Na₂CO₃) = 5,3 / 106 = 0,05 mol = n(CO₂). V = n · Vm = 0,05 · 22,4 = 1,12 l.', 'n(Na₂CO₃) = 5,3 / 106 = 0,05 моль = n(CO₂). V = n · Vm = 0,05 · 22,4 = 1,12 л.', 'n(Na₂CO₃) = 5.3 / 106 = 0.05 mol = n(CO₂). V = n · Vm = 0.05 · 22.4 = 1.12 L.')),
    hwNumber('hw4', t('0,05 mol Na₂CO₃ ni to‘liq sarflash uchun necha mol CH₃COOH kerak?', 'Сколько моль CH₃COOH нужно, чтобы полностью израсходовать 0,05 моль Na₂CO₃?', 'How many moles of CH₃COOH are needed to fully use up 0.05 mol of Na₂CO₃?'),
      0.1, 'mol', 0.001, t('Reaksiya tenglamasida 2 mol CH₃COOH ga 1 mol Na₂CO₃ to‘g‘ri keladi: n(CH₃COOH) = 2 · 0,05 = 0,1 mol.', 'По уравнению на 1 моль Na₂CO₃ приходится 2 моль CH₃COOH: n(CH₃COOH) = 2 · 0,05 = 0,1 моль.', 'The equation needs 2 mol of CH₃COOH for 1 mol of Na₂CO₃: n(CH₃COOH) = 2 · 0.05 = 0.1 mol.')),
    hwOpen('hw5', t('Sirka kislota kuchsiz kislota, lekin sodadan CO₂ ni siqib chiqaradi. Suv esa bunday qila olmaydi. Nega? Tushuntiring.', 'Уксусная кислота — слабая кислота, но она вытесняет CO₂ из соды, а вода этого не делает. Почему? Объясните.', 'Acetic acid is a weak acid, yet it displaces CO₂ from soda, while water cannot. Why? Explain.'),
      t(
        'Sirka kislota suvdan ko‘ra ko‘proq H⁺ beradi va karbonat kislotadan kuchliroq. Shuning uchun CO₃²⁻ ionlari unga H⁺ ni beradi va CO₂ ajraladi. Suvda H⁺ juda kam, shu sababli reaksiya bo‘lmaydi.',
        'Уксусная кислота отдаёт H⁺ сильнее воды и сильнее угольной кислоты. Поэтому ионы CO₃²⁻ принимают от неё H⁺ и выделяется CO₂. В воде ионов H⁺ почти нет, поэтому реакции не происходит.',
        'Acetic acid gives up H⁺ more readily than water and is stronger than carbonic acid. So the CO₃²⁻ ions accept H⁺ from it and CO₂ is released. Water has almost no H⁺, so no reaction occurs.',
      )),
  ],
}
