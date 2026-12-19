/**
 * Grade-10 lab 2 — Polyhydric alcohol (glycerol) and copper(II) hydroxide:
 * 1) control: glycerol added to distilled water stays colourless;
 * 2) glycerol added to Cu(OH)₂ → the blue precipitate dissolves into a deep blue complex ('g10-glycerol-cuoh2', slow at room temperature).
 * The complex formula is schematic (school level): the copper is bound by neighbouring –OH groups of glycerol.
 */
import type { Lesson } from '../../../contracts/types'
import { hwChoice, hwNumber, hwOpen, PPE_BENCH, ppeStep, q, quizStep, rackWithTubes, same, step, t } from '../lessons/intro-kit'
import { F_DENSITY, F_MASS, F_N_MASS } from './kit'

export const polyols: Lesson = {
  id: 'g10-polyols',
  order: 2,
  grade: 10,
  title: t('Ko‘p atomli spirtlar va mis(II) gidroksid', 'Многоатомные спирты и гидроксид меди(II)', 'Polyhydric alcohols and copper(II) hydroxide'),
  summary: t(
    'Glitserin mis(II) gidroksid cho‘kmasini eritib, to‘q ko‘k eritma hosil qiladi; nazorat rang faqat glitserin bilan paydo bo‘lishini ko‘rsatadi.',
    'Глицерин растворяет осадок гидроксида меди(II) и даёт тёмно-синий раствор; контроль показывает, что окраска появляется только с глицерином.',
    'Glycerol dissolves the copper(II) hydroxide precipitate to give a deep blue solution; the control shows that the colour appears only with glycerol.',
  ),
  goals: [
    t('Ko‘p atomli spirtlarni sifat reaksiyasi bilan aniqlash', 'Распознавать многоатомные спирты качественной реакцией', 'Identify polyhydric alcohols with a qualitative reaction'),
    t('Glitserinda –OH guruhlar sonini aniqlash', 'Определять число групп –OH в глицерине', 'Determine the number of –OH groups in glycerol'),
    t('Mis(II) gidroksid bilan glitserin reaksiyasini yozish', 'Записывать реакцию гидроксида меди(II) с глицерином', 'Write the reaction of copper(II) hydroxide with glycerol'),
  ],
  durationMin: 20,
  level: 'basic',
  theory: [
    t(
      '**Ko‘p atomli spirtlar** — molekulasida bir nechta –OH guruhi bor spirtlar. Glitserin C₃H₈O₃ da uchta –OH bor. U rangsiz, quyuq suyuqlik va suvda yaxshi eriydi.',
      '**Многоатомные спирты** — спирты, в молекулах которых несколько групп –OH. Глицерин C₃H₈O₃ содержит три группы –OH. Это бесцветная вязкая жидкость, хорошо растворимая в воде.',
      '**Polyhydric alcohols** have several –OH groups in one molecule. Glycerol C₃H₈O₃ has three –OH groups. It is a colourless, viscous liquid that dissolves well in water.',
    ),
    t(
      '**Sifat reaksiyasi.** Mis(II) gidroksid Cu(OH)₂ — ko‘k cho‘kma. Glitserin molekulasidagi qo‘shni –OH guruhlari mis ioni bilan barqaror kompleks hosil qiladi. Cho‘kma eriydi va eritma to‘q ko‘k rangga kiradi.',
      '**Качественная реакция.** Гидроксид меди(II) Cu(OH)₂ — голубой осадок. Соседние группы –OH в молекуле глицерина образуют с ионом меди устойчивый комплекс. Осадок растворяется, раствор становится тёмно-синим.',
      '**Qualitative reaction.** Copper(II) hydroxide Cu(OH)₂ is a blue precipitate. Neighbouring –OH groups of glycerol form a stable complex with the copper ion. The precipitate dissolves and the solution turns deep blue.',
    ),
    t(
      '**Etil spirt bilan farqi.** Etil spirt CH₃CH₂OH da bitta –OH bor. Kompleks hosil qilish uchun bir-biriga yaqin bir nechta –OH kerak, shuning uchun etil spirt bunday rang bermaydi.',
      '**Отличие от этилового спирта.** В этиловом спирте CH₃CH₂OH одна группа –OH. Для комплекса нужны несколько близко расположенных групп –OH, поэтому этиловый спирт такой окраски не даёт.',
      '**Difference from ethanol.** Ethanol CH₃CH₂OH has one –OH group. A complex needs several –OH groups close together, so ethanol gives no such colour.',
    ),
    t(
      '**Bu darsda.** Nazorat sifatida glitserin distillangan suvga tomiziladi: suv rangsiz qoladi. Shunda to‘q ko‘k rang faqat mis(II) gidroksid bilan glitserin o‘rtasidagi reaksiyadan kelib chiqqanini isbotlaydi.',
      '**В этой работе.** В качестве контроля глицерин добавляют к дистиллированной воде: вода остаётся бесцветной. Тогда становится ясно, что тёмно-синяя окраска возникает только в реакции гидроксида меди(II) с глицерином.',
      '**In this lab.** As a control, glycerol is added to distilled water: the water stays colourless. This shows that the deep blue colour comes only from the reaction of copper(II) hydroxide with glycerol.',
    ),
  ],
  equations: [
    '2C₃H₈O₃ + Cu(OH)₂ → [Cu(C₃H₇O₃)₂] + 2H₂O',
  ],
  bench: [
    ...PPE_BENCH,
    ...rackWithTubes(420, [
      { id: 'tube1', label: 'Cu(OH)₂', contents: [{ substance: 'cuoh2', g: 0.1 }] },
      { id: 'tube2', label: 'H₂O (nazorat)', contents: [{ substance: 'water', ml: 2 }] },
    ]),
    { id: 'bottleGlycerol', kind: 'reagentBottle', x: 700, y: 610, label: 'Glitserin', contents: [{ substance: 'glycerol', ml: 50 }] },
    { id: 'dropperGlycerol', kind: 'dropper', x: 790, y: 600 },
  ],
  reagents: ['glycerol', 'cuoh2', 'water'],
  steps: [
    ppeStep(t(
      'Mis birikmalari zaharli, shuning uchun ko‘zoynak va qo‘lqop shart. Glitserin teriga zararsiz, lekin ko‘zga tushsa ko‘p suv bilan yuving.',
      'Соединения меди ядовиты, поэтому очки и перчатки обязательны. Глицерин безвреден для кожи, но при попадании в глаза промойте большим количеством воды.',
      'Copper compounds are toxic, so goggles and gloves are essential. Glycerol is harmless to skin, but if it gets in the eyes, rinse with plenty of water.',
    )),
    step({
      id: 'inspect',
      title: t('Probirkalar va reaktivlarni ko‘zdan kechiring', 'Осмотрите пробирки и реактивы', 'Look at the tubes and reagents'),
      instruction: t('Kursorni probirkalar va shisha ustiga olib boring va yorliqlarni o‘qing.', 'Наведите курсор на пробирки и склянку и прочитайте надписи.', 'Hover over the tubes and the bottle and read the labels.'),
      safety: [t('Reaktivlarni tatib ko‘rmang; mis birikmasini qo‘l bilan ushlamang.', 'Не пробуйте реактивы на вкус; не трогайте соединение меди руками.', 'Do not taste the reagents; do not touch the copper compound with your hands.')],
      hint: t('1-probirkada mis(II) gidroksid, 2-da distillangan suv. Shishada glitserin.', 'В 1-й пробирке гидроксид меди(II), во 2-й дистиллированная вода. В склянке глицерин.', 'Tube 1 holds copper(II) hydroxide, tube 2 distilled water. The bottle holds glycerol.'),
      observation: t(
        '1-probirkada mis(II) gidroksid Cu(OH)₂ — ko‘k cho‘kma, 2-da distillangan suv (nazorat). Shishada glitserin.',
        'В 1-й пробирке гидроксид меди(II) Cu(OH)₂ — голубой осадок, во 2-й дистиллированная вода (контроль). В склянке глицерин.',
        'Tube 1 holds copper(II) hydroxide Cu(OH)₂ — a blue precipitate, tube 2 distilled water (control). The bottle holds glycerol.',
      ),
      goal: { type: 'inspect', kinds: ['testTube', 'reagentBottle'] },
    }),
    step({
      id: 'control',
      title: t('Nazorat: glitserinni suvga tomizing', 'Контроль: добавьте глицерин в воду', 'Control: add glycerol to water'),
      instruction: t('Tomizgichni glitserin bilan to‘ldiring va 2-probirkadagi suvga 10 tomchi tomizing.', 'Наберите глицерин в пипетку и добавьте 10 капель во 2-ю пробирку с водой.', 'Fill the dropper with glycerol and add 10 drops to the water in tube 2.'),
      safety: [t('Glitserin to‘kilsa, darhol artib oling.', 'Если глицерин пролился, сразу вытрите.', 'If glycerol spills, wipe it up at once.')],
      hint: t('Tomizgichni shisha ustida to‘ldiring, so‘ng 2-probirka ustida bosing.', 'Наберите глицерин из склянки, затем нажмите над 2-й пробиркой.', 'Fill the dropper over the bottle, then click over tube 2.'),
      observation: t(
        'Suv tiniq qoldi: glitserinning o‘zi rang bermaydi. Bu nazorat — rang faqat mis(II) gidroksid bilan reaksiyada paydo bo‘ladi.',
        'Вода осталась прозрачной: сам глицерин окраски не даёт. Это контроль — окраска появляется только в реакции с гидроксидом меди(II).',
        'The water stays clear: glycerol by itself gives no colour. This is the control — the colour appears only in the reaction with copper(II) hydroxide.',
      ),
      goal: { type: 'add', substance: 'glycerol', to: 'testTube', minDrops: 10, target: 'tube2' },
    }),
    step({
      id: 'glycerol',
      title: t('Mis(II) gidroksidga glitserin quying', 'Прилейте глицерин к гидроксиду меди(II)', 'Add glycerol to copper(II) hydroxide'),
      instruction: t('Tomizgichni glitserin bilan to‘ldiring va 1-probirkadagi mis(II) gidroksidga 10 tomchi tomizing.', 'Наберите глицерин в пипетку и добавьте 10 капель в 1-ю пробирку с гидроксидом меди(II).', 'Fill the dropper with glycerol and add 10 drops to the copper(II) hydroxide in tube 1.'),
      safety: [t('Probirka og‘zini o‘zingizga qaratmang; sachrasa, darhol yuving.', 'Не направляйте отверстие пробирки на себя; при брызгах сразу промойте.', 'Do not point the tube mouth at yourself; if it splashes, rinse at once.')],
      hint: t('Tomchilar ko‘k cho‘kma ustiga tushsin, probirkani chayqamang.', 'Капли должны падать на голубой осадок; слегка встряхните пробирку.', 'Let the drops fall onto the blue precipitate and gently shake the tube.'),
      observation: t(
        'Glitserin qo‘shilgach ko‘k cho‘kma darhol eriy boshladi. Endi reaksiya davom etmoqda.',
        'После добавления глицерина голубой осадок сразу начал растворяться. Реакция продолжается.',
        'After the glycerol was added, the blue precipitate began to dissolve at once. The reaction is now under way.',
      ),
      goal: { type: 'add', substance: 'glycerol', to: 'testTube', minDrops: 10, target: 'tube1' },
    }),
    step({
      id: 'complex',
      title: t('Eritma rangini kuzating', 'Наблюдайте окраску раствора', 'Watch the colour of the solution'),
      instruction: t('Ko‘k cho‘kma erib, eritma to‘q ko‘k rangga kirguncha kuting.', 'Подождите, пока осадок растворится и раствор станет тёмно-синим.', 'Wait until the precipitate dissolves and the solution turns deep blue.'),
      safety: [t('Probirkani og‘zi bilan o‘zingizga qaratib qo‘ymang.', 'Не держите пробирку отверстием к себе.', 'Do not hold the tube with its mouth towards you.')],
      hint: t('Reaksiya sekin boradi: bir necha soniya kuting.', 'Реакция идёт медленно: подождите несколько секунд.', 'The reaction is slow: wait a few seconds.'),
      observation: t(
        'Cho‘kma to‘liq erib, eritma to‘q ko‘k tusga kirdi: 2C₃H₈O₃ + Cu(OH)₂ → [Cu(C₃H₇O₃)₂] + 2H₂O. Bu ko‘p atomli spirtning sifat belgisi.',
        'Осадок полностью растворился, раствор стал тёмно-синим: 2C₃H₈O₃ + Cu(OH)₂ → [Cu(C₃H₇O₃)₂] + 2H₂O. Это признак многоатомного спирта.',
        'The precipitate has fully dissolved and the solution is deep blue: 2C₃H₈O₃ + Cu(OH)₂ → [Cu(C₃H₇O₃)₂] + 2H₂O. This is the sign of a polyhydric alcohol.',
      ),
      goal: { type: 'reaction', reaction: 'g10-glycerol-cuoh2' },
    }),
    quizStep(t(
      'Ajoyib! Siz ko‘p atomli spirtni mis(II) gidroksid bilan aniqladingiz va nazorat bilan solishtirdingiz.',
      'Отлично! Вы распознали многоатомный спирт с помощью гидроксида меди(II) и сравнили с контролем.',
      'Great! You identified a polyhydric alcohol with copper(II) hydroxide and compared it with the control.',
    )),
  ],
  quiz: [
    q('q1', t('Glitserin molekulasida nechta –OH guruh bor?', 'Сколько групп –OH в молекуле глицерина?', 'How many –OH groups are in a glycerol molecule?'),
      [same('1'), same('2'), same('3'), same('4')], 2,
      t('C₃H₈O₃ da uchta uglerod atomiga bittadan –OH biriktirilgan: jami uchta –OH.', 'В C₃H₈O₃ к каждому из трёх атомов углерода присоединено по одной группе –OH: всего три группы –OH.', 'In C₃H₈O₃ each of the three carbon atoms carries one –OH group: three –OH groups in total.')),
    q('q2', t('Ko‘p atomli spirtlarni aniqlash uchun qaysi reagent ishlatiladi?', 'Каким реагентом распознают многоатомные спирты?', 'Which reagent is used to identify polyhydric alcohols?'),
      [same('Cu(OH)₂'), same('NaCl'), same('HCl'), same('AgNO₃')], 0,
      t('Mis(II) gidroksid glitserin bilan to‘q ko‘k kompleks hosil qiladi.', 'Гидроксид меди(II) с глицерином даёт тёмно-синий комплекс.', 'Copper(II) hydroxide gives a deep blue complex with glycerol.')),
    q('q3', t('Glitserin mis(II) gidroksid bilan qanday rang hosil qiladi?', 'Какую окраску глицерин даёт с гидроксидом меди(II)?', 'What colour does glycerol give with copper(II) hydroxide?'),
      [t('To‘q ko‘k', 'Тёмно-синюю', 'Deep blue'), t('Qizil', 'Красную', 'Red'), t('Yashil', 'Зелёную', 'Green'), t('Qora', 'Чёрную', 'Black')], 0,
      t('Glitserin bilan Cu(OH)₂ eriydi va eritma to‘q ko‘k rangga kiradi.', 'Глицерин растворяет Cu(OH)₂, и раствор становится тёмно-синим.', 'Glycerol dissolves Cu(OH)₂ and the solution turns deep blue.')),
    q('q4', t('Nega nazorat probirkasi (suv + glitserin) kerak?', 'Зачем нужна контрольная пробирка (вода + глицерин)?', 'Why is a control tube (water + glycerol) needed?'),
      [t('Glitserinning o‘zi rang bermasligini ko‘rsatish uchun', 'Чтобы показать, что сам глицерин окраски не даёт', 'To show that glycerol on its own gives no colour'), t('Suvni isitish uchun', 'Чтобы нагреть воду', 'To heat the water'), t('Kislotani neytrallash uchun', 'Чтобы нейтрализовать кислоту', 'To neutralise an acid'), t('Gaz hosil qilish uchun', 'Чтобы получить газ', 'To produce a gas')],
      0,
      t('To‘q ko‘k rang faqat mis(II) gidroksid bilan glitserin reaksiyasidan keladi. Nazorat bu farqni isbotlaydi.', 'Тёмно-синяя окраска возникает только в реакции гидроксида меди(II) с глицерином. Контроль доказывает эту разницу.', 'The deep blue colour comes only from the reaction of copper(II) hydroxide with glycerol. The control proves this difference.')),
    q('q5', t('Mis ionini kompleksda ushlab turish uchun molekulada nima kerak?', 'Что нужно молекуле, чтобы удерживать ион меди в комплексе?', 'What does a molecule need to hold a copper ion in a complex?'),
      [t('Bir-biriga yaqin bir nechta –OH guruh', 'Несколько близко расположенных групп –OH', 'Several –OH groups close together'), t('Faqat bitta –COOH guruh', 'Только одна группа –COOH', 'Only one –COOH group'), t('Erkin kislorod gazi', 'Свободный кислород', 'Free oxygen gas'), t('Boshqa metall atomi', 'Другой атом металла', 'Another metal atom')],
      0,
      t('Qo‘shni –OH guruhlari mis ionini ushlaydi. Etil spirtda bitta –OH bor, shuning uchun u kompleks hosil qilmaydi.', 'Соседние группы –OH удерживают ион меди. В этиловом спирте одна группа –OH, поэтому комплекс он не образует.', 'Neighbouring –OH groups hold the copper ion. Ethanol has one –OH group, so it forms no complex.')),
  ],
  formulas: [F_DENSITY, F_MASS, F_N_MASS],
  homework: [
    hwChoice('hw1', t('Glitserin nima uchun suvda yaxshi eriydi?', 'Почему глицерин хорошо растворяется в воде?', 'Why does glycerol dissolve well in water?'),
      [t('Ko‘p –OH guruhlari suv molekulalari bilan vodorod bog‘ hosil qiladi', 'Многие группы –OH образуют водородные связи с молекулами воды', 'Its many –OH groups form hydrogen bonds with water molecules'), t('U ionlarga ajraydi', 'Он распадается на ионы', 'It breaks down into ions'), t('U gaz hosil qiladi', 'Он образует газ', 'It forms a gas'), t('U kislotali oksid', 'Это кислотный оксид', 'It is an acidic oxide')], 0,
      t('–OH guruhlar suv bilan vodorod bog‘lari hosil qiladi, shuning uchun glitserin suvda yaxshi eriydi.', 'Группы –OH образуют с водой водородные связи, поэтому глицерин хорошо растворим.', 'The –OH groups form hydrogen bonds with water, so glycerol dissolves well.')),
    hwChoice('hw2', t('Quyidagilardan qaysi biri ko‘p atomli spirt?', 'Какое из веществ является многоатомным спиртом?', 'Which of these is a polyhydric alcohol?'),
      [same('C₂H₅OH'), same('C₃H₈O₃'), same('CH₃COOH'), same('C₂H₆')], 1,
      t('C₃H₈O₃ — glitserin, uchta –OH guruhli ko‘p atomli spirt. C₂H₅OH — bitta –OH guruhli etil spirt.', 'C₃H₈O₃ — глицерин, многоатомный спирт с тремя группами –OH. C₂H₅OH — этиловый спирт с одной группой –OH.', 'C₃H₈O₃ is glycerol, a polyhydric alcohol with three –OH groups. C₂H₅OH is ethanol with one –OH group.')),
    hwNumber('hw3', t('9,2 g glitserin (M = 92 g/mol) necha mol?', 'Сколько моль в 9,2 г глицерина (M = 92 г/моль)?', 'How many moles are in 9.2 g of glycerol (M = 92 g/mol)?'),
      0.1, 'mol', 0.001, t('n = m / M = 9,2 / 92 = 0,1 mol.', 'n = m / M = 9,2 / 92 = 0,1 моль.', 'n = m / M = 9.2 / 92 = 0.1 mol.')),
    hwNumber('hw4', t('Zichligi 1,26 g/ml bo‘lgan 50 ml glitserinning massasi necha gramm?', 'Какова масса 50 мл глицерина с плотностью 1,26 г/мл?', 'What is the mass, in grams, of 50 mL of glycerol with density 1.26 g/mL?'),
      63, 'g', 0.5, t('m = ρ · V = 1,26 · 50 = 63 g.', 'm = ρ · V = 1,26 · 50 = 63 г.', 'm = ρ · V = 1.26 · 50 = 63 g.')),
    hwOpen('hw5', t('Nega etil spirt glitserin bilan bir xil sifat reaksiyasini bermaydi? Tushuntiring.', 'Почему этиловый спирт не даёт такой же качественной реакции, как глицерин? Объясните.', 'Why does ethanol not give the same qualitative reaction as glycerol? Explain.'),
      t(
        'Mis ioni ikkita yoki undan ortiq qo‘shni –OH guruhi bilan kompleks hosil qiladi. Etil spirtda bitta –OH bor, shuning uchun barqaror kompleks hosil bo‘lmaydi va eritma to‘q ko‘k rangga kirmaydi.',
        'Ион меди образует комплекс с двумя и более соседними группами –OH. У этилового спирта одна группа –OH, поэтому устойчивый комплекс не образуется, и раствор не становится тёмно-синим.',
        'The copper ion forms a complex with two or more neighbouring –OH groups. Ethanol has one –OH group, so no stable complex forms and the solution does not turn deep blue.',
      )),
  ],
}
