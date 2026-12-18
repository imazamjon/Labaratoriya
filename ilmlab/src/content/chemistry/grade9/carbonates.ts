/**
 * Grade-9 lab 4 — Carbonates and carbon dioxide:
 * 1) control: limewater added to water stays clear;
 * 2) marble (CaCO₃) + 10 drops of 1 M HCl → CO₂ (core-style 'g9-caco3-hcl', instant, inSolution);
 * 3) limewater added to the SAME tube, where the CO₂ is still in the headspace → CaCO₃ turbidity ('g9-caoh2-co2').
 * Honest limit: the set-up has no delivery tube; the gas is not led into a separate limewater tube. The HCl is
 * used up fully (marble in excess), so no acid is left to neutralise the limewater.
 */
import type { Lesson } from '../../../contracts/types'
import { hwChoice, hwNumber, hwOpen, PPE_BENCH, ppeStep, q, quizStep, rackWithTubes, same, step, t } from '../lessons/intro-kit'
import { F_GAS, F_MASS, F_N_MASS } from './kit'

export const carbonates: Lesson = {
  id: 'g9-carbonates',
  order: 4,
  grade: 9,
  title: t('Karbonatlar va karbonat angidrid', 'Карбонаты и углекислый газ', 'Carbonates and carbon dioxide'),
  summary: t(
    'Marmarni kislota bilan parchalab CO₂ ajratasiz va uni ohakli suv bilan aniqlaysiz; nazorat probirkasi bilan solishtirasiz.',
    'Разлагая мрамор кислотой, получаете CO₂ и обнаруживаете его известковой водой; сравниваете с контрольной пробиркой.',
    'Break marble down with acid to get CO₂, detect it with limewater and compare with a control tube.',
  ),
  goals: [
    t('Karbonatlarga kislota ta’sirini kuzatish', 'Наблюдать действие кислоты на карбонат', 'Observe the action of an acid on a carbonate'),
    t('Karbonat angidridni ohakli suv bilan aniqlash', 'Обнаруживать углекислый газ известковой водой', 'Detect carbon dioxide with limewater'),
    t('Ca(OH)₂ + CO₂ → CaCO₃↓ + H₂O reaksiyasini yozish', 'Записывать реакцию Ca(OH)₂ + CO₂ → CaCO₃↓ + H₂O', 'Write the reaction Ca(OH)₂ + CO₂ → CaCO₃↓ + H₂O'),
  ],
  durationMin: 20,
  level: 'basic',
  theory: [
    t(
      '**Karbonatlar** — CO₃²⁻ ionini saqlaydigan tuzlar. Marmar, bo‘r va ohaktosh asosan CaCO₃ dan iborat. Kislotalar karbonatlarni parchalaydi va **karbonat angidrid** CO₂ gazini ajratadi: CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑. Pufakchalar chiqishi karbonat borligidan darak beradi.',
      '**Карбонаты** — соли, содержащие ион CO₃²⁻. Мрамор, мел и известняк состоят в основном из CaCO₃. Кислоты разлагают карбонаты с выделением **углекислого газа** CO₂: CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑. Выделение пузырьков говорит о наличии карбоната.',
      '**Carbonates** are salts that contain the CO₃²⁻ ion. Marble, chalk and limestone are mainly CaCO₃. Acids break carbonates down and give off **carbon dioxide** CO₂: CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑. Bubbles show that a carbonate is present.',
    ),
    t(
      '**Ohakli suv bilan aniqlash.** CO₂ — kislotali oksid: ishqor bilan reaksiyaga kirishadi. Ohakli suv Ca(OH)₂ CO₂ bilan erimaydigan CaCO₃ hosil qiladi: Ca(OH)₂ + CO₂ → CaCO₃↓ + H₂O. Mayda CaCO₃ zarrachalari suvni **loyqalantiradi** — shu hodisa CO₂ ning sifat belgisi.',
      '**Определение известковой водой.** CO₂ — кислотный оксид: он реагирует со щёлочью. Известковая вода Ca(OH)₂ с CO₂ даёт нерастворимый CaCO₃: Ca(OH)₂ + CO₂ → CaCO₃↓ + H₂O. Мелкие частицы CaCO₃ делают воду **мутной** — это качественный признак CO₂.',
      '**Detection with limewater.** CO₂ is an acidic oxide: it reacts with an alkali. Limewater Ca(OH)₂ gives insoluble CaCO₃ with CO₂: Ca(OH)₂ + CO₂ → CaCO₃↓ + H₂O. Tiny CaCO₃ particles make the water **cloudy** — this is the qualitative sign of CO₂.',
    ),
    t(
      '**Bu darsda.** Haqiqiy laboratoriyada CO₂ egiluvchan naycha orqali ohakli suvli probirkaga yuboriladi. Bu stendda naycha yo‘q: gaz hosil bo‘lgan o‘sha probirkaning o‘ziga ohakli suv tomiziladi. Ohakli suv probirkadagi CO₂ bilan reaksiyaga kirishadi va loyqa hosil bo‘ladi — natija o‘sha, usul soddalashtirilgan. Ko‘p CO₂ bo‘lsa, loyqa yo‘qolishi mumkin, bu darsda bunday holat yo‘q.',
      '**В этой работе.** В настоящей лаборатории CO₂ пропускают по гибкой трубке в пробирку с известковой водой. На этом стенде трубки нет: известковую воду добавляют в ту же пробирку, где выделился газ. Ca(OH)₂ реагирует с CO₂ в пробирке, и образуется муть — результат тот же, способ упрощён. При избытке CO₂ муть может исчезнуть, в этой работе такого не будет.',
      '**In this lab.** In a real lab CO₂ is led through a flexible tube into a tube of limewater. This bench has no tube: the limewater is added to the very tube where the gas formed. Ca(OH)₂ reacts with the CO₂ inside the tube and cloudiness appears — the result is the same, the method is simplified. With a large excess of CO₂ the cloudiness can disappear, which does not happen here.',
    ),
    t(
      '**Nazorat.** Ohakli suvning o‘zi loyqalanmaydi: loyqa faqat CO₂ borligida hosil bo‘ladi. Shuning uchun distillangan suvga qo‘shilgan ohakli suv tiniq qolishi kerak.',
      '**Контроль.** Сама известковая вода не мутнеет: муть появляется только при наличии CO₂. Поэтому известковая вода, добавленная к дистиллированной воде, должна остаться прозрачной.',
      '**Control.** Limewater on its own does not turn cloudy: cloudiness appears only when CO₂ is present. So limewater added to distilled water must stay clear.',
    ),
  ],
  equations: [
    'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑',
    'Ca(OH)₂ + CO₂ → CaCO₃↓ + H₂O',
    'Ca²⁺ + CO₃²⁻ → CaCO₃↓',
  ],
  bench: [
    ...PPE_BENCH,
    ...rackWithTubes(420, [
      { id: 'tube1', label: 'CaCO₃ (marmar)', contents: [{ substance: 'caco3', g: 0.1 }] },
      { id: 'tube2', label: 'H₂O (nazorat)', contents: [{ substance: 'water', ml: 2 }] },
    ]),
    { id: 'bottleHcl', kind: 'reagentBottle', x: 700, y: 610, label: 'HCl 1 M', contents: [{ substance: 'hcl', ml: 50, molL: 1 }] },
    { id: 'dropperHcl', kind: 'dropper', x: 790, y: 600 },
    { id: 'bottleCaoh2', kind: 'reagentBottle', x: 840, y: 610, label: 'Ohakli suv', contents: [{ substance: 'caoh2', ml: 50, molL: 0.02 }] },
    { id: 'dropperCaoh2', kind: 'dropper', x: 930, y: 600 },
  ],
  reagents: ['hcl', 'caoh2', 'caco3'],
  steps: [
    ppeStep(t(
      'HCl o‘yuvchi, ohakli suv ko‘zni tirnaydi: ko‘zoynak va qo‘lqop shart. Kislota sachrasa, darhol suv bilan yuving.',
      'HCl едкая, известковая вода раздражает глаза: очки и перчатки обязательны. При брызгах кислоты сразу промойте водой.',
      'HCl is corrosive and limewater irritates the eyes: goggles and gloves are essential. If acid splashes, rinse at once with water.',
    )),
    step({
      id: 'inspect',
      title: t('Probirkalar va reaktivlarni ko‘zdan kechiring', 'Осмотрите пробирки и реактивы', 'Look at the tubes and reagents'),
      instruction: t('Kursorni probirkalar va shishalar ustiga olib boring va yorliqlarni o‘qing.', 'Наведите курсор на пробирки и склянки и прочитайте надписи.', 'Hover over the tubes and bottles and read the labels.'),
      safety: [t('Reaktivlarni tatib ko‘rmang; HCl shishasini ochiq qoldirmang.', 'Не пробуйте реактивы на вкус; не оставляйте склянку с HCl открытой.', 'Do not taste the reagents; do not leave the HCl bottle open.')],
      hint: t('1-probirkada marmar bo‘lakchalari (qattiq), 2-da distillangan suv.', 'В 1-й пробирке кусочки мрамора (твёрдые), во 2-й дистиллированная вода.', 'Tube 1 holds marble chips (solid), tube 2 distilled water.'),
      observation: t(
        '1-probirkada marmar (CaCO₃) bo‘lakchalari, 2-da distillangan suv (nazorat). Shishalarda HCl 1 M va ohakli suv Ca(OH)₂ 0,02 M.',
        'В 1-й пробирке кусочки мрамора (CaCO₃), во 2-й дистиллированная вода (контроль). В склянках HCl 1 М и известковая вода Ca(OH)₂ 0,02 М.',
        'Tube 1 holds marble chips (CaCO₃), tube 2 distilled water (control). The bottles hold HCl 1 M and limewater Ca(OH)₂ 0.02 M.',
      ),
      goal: { type: 'inspect', kinds: ['testTube', 'reagentBottle'] },
    }),
    step({
      id: 'control',
      title: t('Nazorat: ohakli suvni suvga tomizing', 'Контроль: добавьте известковую воду в воду', 'Control: add limewater to water'),
      instruction: t('Ohakli suv tomizgichini to‘ldiring va 2-probirkadagi suvga 10 tomchi tomizing.', 'Наберите известковую воду в пипетку и добавьте 10 капель в 2-ю пробирку с водой.', 'Fill the limewater dropper and add 10 drops to the water in tube 2.'),
      safety: [t('Ohakli suv ko‘zga tushsa, ko‘p suv bilan 10 daqiqa yuving.', 'Если известковая вода попала в глаза, промывайте их большим количеством воды в течение 10 минут.', 'If limewater gets in your eyes, rinse with plenty of water for 10 minutes.')],
      hint: t('Tomizgichni ohakli suv shishasida to‘ldiring, so‘ng 2-probirka ustida bosing.', 'Наберите известковую воду из склянки, затем нажмите над 2-й пробиркой.', 'Fill the dropper from the limewater bottle, then click over tube 2.'),
      observation: t(
        'Suv tiniq qoldi: CO₂ bo‘lmasa, ohakli suv loyqalanmaydi. Bu nazorat — loyqa faqat karbonat angidrid bilan hosil bo‘ladi.',
        'Вода осталась прозрачной: без CO₂ известковая вода не мутнеет. Это контроль — муть появляется только от углекислого газа.',
        'The water stays clear: without CO₂ limewater does not turn cloudy. This is the control — cloudiness appears only with carbon dioxide.',
      ),
      goal: { type: 'add', substance: 'caoh2', to: 'testTube', minDrops: 10, target: 'tube2' },
    }),
    step({
      id: 'acid',
      title: t('Marmarga kislota quying', 'Прилейте кислоту к мрамору', 'Add acid to the marble'),
      instruction: t('HCl tomizgichini to‘ldiring va 1-probirkadagi marmarga 10 tomchi HCl tomizing. Pufakchalarni kuzating.', 'Наберите HCl в пипетку и добавьте 10 капель в 1-ю пробирку с мрамором. Наблюдайте пузырьки.', 'Fill the HCl dropper and add 10 drops of HCl to the marble in tube 1. Watch the bubbles.'),
      safety: [t('HCl tomizganda probirka og‘zini o‘zingizga qaratmang; sachrasa, darhol yuving.', 'Во время добавления HCl не направляйте отверстие пробирки на себя; при брызгах сразу промойте.', 'While adding HCl do not point the tube mouth at yourself; if it splashes, rinse at once.')],
      hint: t('Tomchilar marmar ustiga tushsin. Marmar ortiqcha qolishi kerak — shunda barcha kislota sarflanadi.', 'Капли должны падать на мрамор. Мрамора должно быть больше, чем кислоты, — тогда вся кислота расходуется.', 'Let the drops fall onto the marble. There must be more marble than acid, so all the acid is used up.'),
      observation: t(
        'Marmar eriydi, sirtida ko‘p pufakchalar chiqdi: CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑. Hosil bo‘lgan karbonat angidrid probirkaning yuqori qismida yig‘iladi.',
        'Мрамор растворяется, на его поверхности много пузырьков: CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑. Образовавшийся углекислый газ собирается в верхней части пробирки.',
        'The marble dissolves and many bubbles rise from it: CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑. The carbon dioxide formed collects in the upper part of the tube.',
      ),
      goal: { type: 'add', substance: 'hcl', to: 'testTube', minDrops: 10, target: 'tube1' },
    }),
    step({
      id: 'limewater',
      title: t('CO₂ ni ohakli suv bilan aniqlang', 'Обнаружьте CO₂ известковой водой', 'Detect CO₂ with limewater'),
      instruction: t('Ohakli suv tomizgichini to‘ldiring va 1-probirkaga (gaz bor joyga) 5 tomchi tomizing.', 'Наберите известковую воду в пипетку и добавьте 5 капель в 1-ю пробирку (туда, где есть газ).', 'Fill the limewater dropper and add 5 drops to tube 1 (where the gas is).'),
      safety: [t('Ohakli suvni ko‘zdan uzoqroq tuting; to‘kilsa, darhol artib oling.', 'Держите известковую воду подальше от глаз; если пролилась, сразу вытрите.', 'Keep the limewater away from your eyes; if it spills, wipe it up at once.')],
      hint: t('Naycha yo‘q, shuning uchun gaz probirkada qoladi. Ohakli suv shu probirkaga tomizilgani uchun reaksiya probirka ichida bo‘ladi.', 'Трубки нет, поэтому газ остаётся в пробирке. Известковая вода добавляется в ту же пробирку, и реакция идёт внутри неё.', 'There is no tube, so the gas stays in the test tube. The limewater goes into that same tube, so the reaction happens inside it.'),
      observation: t(
        'Eritma sutdek loyqalandi: Ca(OH)₂ + CO₂ → CaCO₃↓ + H₂O. Probirkada qolgan karbonat angidrid ohakli suv bilan reaksiyaga kirishib, erimaydigan CaCO₃ hosil qildi.',
        'Раствор помутнел, как молоко: Ca(OH)₂ + CO₂ → CaCO₃↓ + H₂O. Углекислый газ, оставшийся в пробирке, вступил в реакцию с известковой водой и дал нерастворимый CaCO₃.',
        'The solution turned milky: Ca(OH)₂ + CO₂ → CaCO₃↓ + H₂O. The carbon dioxide left in the tube reacted with the limewater and gave insoluble CaCO₃.',
      ),
      goal: { type: 'reaction', reaction: 'g9-caoh2-co2' },
    }),
    quizStep(t(
      'Ajoyib! Siz karbonatdan CO₂ ajratdingiz va uni ohakli suv bilan aniqladingiz, nazorat bilan solishtirdingiz.',
      'Отлично! Вы получили CO₂ из карбоната, обнаружили его известковой водой и сравнили с контролем.',
      'Great! You obtained CO₂ from a carbonate, detected it with limewater and compared with the control.',
    )),
  ],
  quiz: [
    q('q1', t('Karbonatga kislota ta’sir etganda qaysi gaz ajraladi?', 'Какой газ выделяется, когда кислота действует на карбонат?', 'Which gas is released when an acid acts on a carbonate?'),
      [same('CO₂'), same('H₂'), same('O₂'), same('SO₂')], 0,
      t('CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑: karbonat angidrid ajraladi.', 'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑: выделяется углекислый газ.', 'CaCO₃ + 2HCl → CaCl₂ + H₂O + CO₂↑: carbon dioxide is released.')),
    q('q2', t('CO₂ ohakli suv orqali o‘tganda suv nima bo‘ladi?', 'Что происходит с известковой водой, когда через неё проходит CO₂?', 'What happens to limewater when CO₂ passes through it?'),
      [t('Loyqalanadi (CaCO₃ cho‘kmasi)', 'Мутнеет (осадок CaCO₃)', 'It turns cloudy (CaCO₃ precipitate)'), t('Qizil rangga kiradi', 'Становится красной', 'It turns red'), t('Gaz ajratadi', 'Выделяет газ', 'It releases a gas'), t('Qotib qoladi', 'Затвердевает', 'It solidifies')], 0,
      t('Ca(OH)₂ + CO₂ → CaCO₃↓ + H₂O: erimaydigan kalsiy karbonat suvni loyqalantiradi.', 'Ca(OH)₂ + CO₂ → CaCO₃↓ + H₂O: нерастворимый карбонат кальция делает воду мутной.', 'Ca(OH)₂ + CO₂ → CaCO₃↓ + H₂O: insoluble calcium carbonate makes the water cloudy.')),
    q('q3', t('Ohakli suvni loyqalantirgan cho‘kma qaysi modda?', 'Какое вещество образует осадок, делающий известковую воду мутной?', 'Which substance forms the precipitate that makes limewater cloudy?'),
      [same('CaCO₃'), same('CaCl₂'), same('NaCl'), same('H₂O')], 0,
      t('CaCO₃ — erimaydigan kalsiy karbonat. CaCl₂ suvda eriydi, shuning uchun cho‘kma bermaydi.', 'CaCO₃ — нерастворимый карбонат кальция. CaCl₂ растворим и осадка не даёт.', 'CaCO₃ is insoluble calcium carbonate. CaCl₂ is soluble and gives no precipitate.')),
    q('q4', t('Nega nazorat probirkasi (suv + ohakli suv) kerak?', 'Зачем нужна контрольная пробирка (вода + известковая вода)?', 'Why is a control tube (water + limewater) needed?'),
      [t('Ohakli suvning o‘zi loyqalanmasligini ko‘rsatish uchun', 'Чтобы показать, что сама известковая вода не мутнеет', 'To show that limewater on its own does not turn cloudy'), t('Suvni isitish uchun', 'Чтобы нагреть воду', 'To heat the water'), t('Kislotani neytrallash uchun', 'Чтобы нейтрализовать кислоту', 'To neutralise the acid'), t('Gazni yig‘ish uchun', 'Чтобы собрать газ', 'To collect the gas')], 0,
      t('Loyqa faqat CO₂ borida hosil bo‘ladi. Nazorat bu farqni isbotlaydi.', 'Муть появляется только при наличии CO₂. Контроль доказывает эту разницу.', 'Cloudiness appears only when CO₂ is present. The control proves this difference.')),
    q('q5', t('Ushbu virtual stendda ohakli suv CO₂ bilan qanday uchrashtirildi?', 'Как на этом виртуальном стенде известковая вода встретилась с CO₂?', 'How was the limewater brought together with CO₂ on this virtual bench?'),
      [t('Ohakli suv gaz hosil bo‘lgan probirkaga bevosita tomizildi', 'Известковую воду добавили прямо в пробирку, где выделился газ', 'Limewater was dropped directly into the tube where the gas formed'), t('Gaz naycha orqali yuborildi', 'Газ пропустили по трубке', 'The gas was led through a tube'), t('Gaz balonidan olindi', 'Газ взяли из баллона', 'The gas was taken from a cylinder'), t('Gaz suvga bosim ostida yuborildi', 'Газ пропустили под давлением', 'The gas was pumped under pressure')], 0,
      t('Stendda gaz yo‘naltiruvchi naycha yo‘q, shuning uchun ohakli suv gaz bor probirkaning o‘ziga tomiziladi.', 'На стенде нет газоотводной трубки, поэтому известковую воду добавляют в ту же пробирку, где есть газ.', 'The bench has no gas delivery tube, so the limewater is added to the same tube that contains the gas.')),
  ],
  formulas: [F_GAS, F_N_MASS, F_MASS],
  homework: [
    hwChoice('hw1', t('Karbonatni aniqlash uchun qaysi sinov eng oddiy?', 'Какой опыт самый простой для обнаружения карбоната?', 'Which test is the simplest for detecting a carbonate?'),
      [t('Kislota qo‘shish: pufakchalar CO₂ ni ko‘rsatadi', 'Добавить кислоту: пузырьки показывают CO₂', 'Add acid: the bubbles show CO₂'), t('NaCl qo‘shish', 'Добавить NaCl', 'Add NaCl'), t('Qizil lakmus', 'Красный лакмус', 'Red litmus'), t('Fenolftalein', 'Фенолфталеин', 'Phenolphthalein')], 0,
      t('Karbonatlar kislota bilan parchalanib CO₂ ajratadi. Shu gaz pufakchalar hosil qiladi va ohakli suvni loyqalantiradi.', 'Карбонаты разлагаются кислотой с выделением CO₂. Газ даёт пузырьки и мутит известковую воду.', 'Carbonates break down with acid and release CO₂. The gas forms bubbles and makes limewater cloudy.')),
    hwChoice('hw2', t('CO₂ ning kislotali oksid ekanligi qaysi reaksiyada ko‘rinadi?', 'В какой реакции проявляются кислотные свойства CO₂?', 'In which reaction are the acidic properties of CO₂ shown?'),
      [same('Ca(OH)₂ + CO₂ → CaCO₃↓ + H₂O'), same('2Mg + O₂ → 2MgO'), same('Zn + 2HCl → ZnCl₂ + H₂↑'), same('CuO + H₂ → Cu + H₂O')], 0,
      t('Kislotali oksid ishqor bilan tuz va suv hosil qiladi: CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O.', 'Кислотный оксид с щёлочью даёт соль и воду: CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O.', 'An acidic oxide gives a salt and water with an alkali: CO₂ + Ca(OH)₂ → CaCO₃↓ + H₂O.')),
    hwNumber('hw3', t('5 g CaCO₃ (M = 100 g/mol) HCl bilan to‘liq reaksiyaga kirishsa, n.sh. da necha litr CO₂ ajraladi? Vm = 22,4 l/mol.', 'Сколько литров CO₂ (н.у.) выделится, если 5 г CaCO₃ (M = 100 г/моль) полностью прореагируют с HCl? Vm = 22,4 л/моль.', 'How many litres of CO₂ (at s.t.p.) are released when 5 g of CaCO₃ (M = 100 g/mol) reacts completely with HCl? Vm = 22.4 L/mol.'),
      1.12, 'L', 0.02, t('n(CaCO₃) = m / M = 5 / 100 = 0,05 mol = n(CO₂). V = n · Vm = 0,05 · 22,4 = 1,12 l.', 'n(CaCO₃) = m / M = 5 / 100 = 0,05 моль = n(CO₂). V = n · Vm = 0,05 · 22,4 = 1,12 л.', 'n(CaCO₃) = m / M = 5 / 100 = 0.05 mol = n(CO₂). V = n · Vm = 0.05 · 22.4 = 1.12 L.')),
    hwNumber('hw4', t('100 ml 0,02 mol/l ohakli suvda necha mol Ca(OH)₂ bor?', 'Сколько моль Ca(OH)₂ в 100 мл известковой воды с концентрацией 0,02 моль/л?', 'How many moles of Ca(OH)₂ are in 100 mL of 0.02 mol/L limewater?'),
      0.002, 'mol', 0.0001, t('n = c · V = 0,02 mol/l · 0,1 l = 0,002 mol.', 'n = c · V = 0,02 моль/л · 0,1 л = 0,002 моль.', 'n = c · V = 0.02 mol/L · 0.1 L = 0.002 mol.')),
    hwOpen('hw5', t('Probirkada CO₂ bor. Nega ohakli suv qo‘shilganda loyqa hosil bo‘ladi, lekin faqat ohakli suvning o‘zi loyqalanmaydi? Tushuntiring.', 'В пробирке есть CO₂. Почему после добавления известковой воды появляется муть, а сама известковая вода не мутнеет? Объясните.', 'The tube contains CO₂. Why does cloudiness appear after limewater is added, while limewater on its own does not turn cloudy? Explain.'),
      t(
        'Loyqalik CaCO₃ cho‘kmasidan kelib chiqadi. U faqat Ca²⁺ va CO₃²⁻ ionlari birikkanda hosil bo‘ladi. Ohakli suvda Ca²⁺ bor, lekin CO₃²⁻ yo‘q; CO₂ ohakli suv bilan reaksiyaga kirishib CO₃²⁻ beradi, shuning uchun CaCO₃ cho‘kib, suv loyqalanadi.',
        'Муть образуется из осадка CaCO₃. Он возникает, когда соединяются ионы Ca²⁺ и CO₃²⁻. В известковой воде есть Ca²⁺, но нет CO₃²⁻; CO₂ вступает в реакцию с известковой водой и даёт CO₃²⁻, поэтому CaCO₃ выпадает и вода мутнеет.',
        'The cloudiness comes from a CaCO₃ precipitate, which forms when Ca²⁺ and CO₃²⁻ ions combine. Limewater contains Ca²⁺ but no CO₃²⁻; CO₂ reacts with the limewater to give CO₃²⁻, so CaCO₃ precipitates and the water turns cloudy.',
      )),
  ],
}
