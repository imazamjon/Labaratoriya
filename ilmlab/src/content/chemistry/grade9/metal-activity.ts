/**
 * Grade-9 lab 5 — Activity of metals: Mg, Zn, Fe and Cu with 1 M HCl (Mg, Zn and Fe release H₂; Cu does not react),
 * then Fe + CuSO₄ → FeSO₄ + Cu↓ (a more active metal displaces a less active one from its salt).
 * Reactions: 'g9-mg-hcl', core 'zn-hcl-gas', 'g9-fe-hcl' (slow at room temperature), 'g9-fe-cuso4'.
 * Honest limit: the bench does not measure rate, so the "Mg fastest, Fe slower" comparison is stated from textbook data.
 */
import type { Lesson } from '../../../contracts/types'
import { hwChoice, hwNumber, hwOpen, PPE_BENCH, ppeStep, q, quizStep, rackWithTubes, same, step, t } from '../lessons/intro-kit'
import { F_MASS, F_N_MASS, F_GAS } from './kit'

export const metalActivity: Lesson = {
  id: 'g9-metal-activity',
  order: 5,
  grade: 9,
  title: t('Metallarning faolligi', 'Активность металлов', 'Activity of metals'),
  summary: t(
    'Magniy, rux, temir va misni xlorid kislota bilan sinab, ularni faollik qatoriga joylashtirasiz; so‘ng temirni mis(II) sulfat bilan sinaysiz.',
    'Испытывая магний, цинк, железо и медь соляной кислотой, располагаете их в ряд активности; затем испытываете железо сульфатом меди(II).',
    'Test magnesium, zinc, iron and copper with hydrochloric acid to place them in the activity series; then test iron with copper(II) sulfate.',
  ),
  goals: [
    t('Metallarning kislota bilan reaksiyasini kuzatish', 'Наблюдать реакции металлов с кислотой', 'Observe reactions of metals with acid'),
    t('Metallarni faollik qatoriga joylashtirish', 'Располагать металлы в ряд активности', 'Arrange metals in the activity series'),
    t('Faolroq metallning kam faol metallni tuz eritmasidan siqib chiqarishini tushuntirish', 'Объяснять, как более активный металл вытесняет менее активный из раствора соли', 'Explain how a more active metal displaces a less active one from a salt solution'),
  ],
  durationMin: 25,
  level: 'basic',
  theory: [
    t(
      '**Metallarning faolligi** turlicha. Faollik qatorida metallar vodorodga nisbatan joylashadi: Mg, Zn, Fe vodoroddan chapda (faolroq), Cu esa o‘ngda (kam faol). Vodoroddan chapda turgan metall kislotadagi vodorodni siqib chiqaradi: Mg + 2HCl → MgCl₂ + H₂↑.',
      '**Активность металлов** различна. В ряду активности металлы расположены относительно водорода: Mg, Zn, Fe стоят левее водорода (активнее), Cu — правее (менее активна). Металл, стоящий левее водорода, вытесняет его из кислоты: Mg + 2HCl → MgCl₂ + H₂↑.',
      '**The activity of metals** differs. In the activity series metals are placed relative to hydrogen: Mg, Zn and Fe stand to the left of hydrogen (more active), Cu to the right (less active). A metal to the left of hydrogen displaces it from acid: Mg + 2HCl → MgCl₂ + H₂↑.',
    ),
    t(
      '**Rux, temir va mis kislotada.** Zn + 2HCl → ZnCl₂ + H₂↑ va Fe + 2HCl → FeCl₂ + H₂↑ reaksiyalari ham vodorod ajratadi, lekin ruxning va temirning faolligi magniynikidan kam. Mis vodoroddan keyin turadi, shuning uchun u xlorid kislota bilan reaksiyaga kirishmaydi.',
      '**Цинк, железо и медь в кислоте.** Реакции Zn + 2HCl → ZnCl₂ + H₂↑ и Fe + 2HCl → FeCl₂ + H₂↑ тоже выделяют водород, но активность цинка и железа меньше, чем у магния. Медь стоит правее водорода, поэтому с соляной кислотой не реагирует.',
      '**Zinc, iron and copper in acid.** Zn + 2HCl → ZnCl₂ + H₂↑ and Fe + 2HCl → FeCl₂ + H₂↑ also release hydrogen, but zinc and iron are less active than magnesium. Copper stands to the right of hydrogen, so it does not react with hydrochloric acid.',
    ),
    t(
      '**Metall metallni siqib chiqaradi.** Faolroq metall tuz eritmasidagi kam faol metallni siqib chiqaradi: Fe + CuSO₄ → FeSO₄ + Cu↓. Temir mis(II) ionlarini metallga qaytaradi, o‘zi esa Fe²⁺ holida eritmaga o‘tadi (eritma och yashil bo‘ladi). Temir elektron beradi (oksidlanadi), mis ioni elektron oladi (qaytariladi).',
      '**Металл вытесняет металл.** Более активный металл вытесняет менее активный из раствора его соли: Fe + CuSO₄ → FeSO₄ + Cu↓. Железо восстанавливает ионы меди(II) до металла, само переходит в раствор как Fe²⁺ (раствор становится бледно-зелёным). Железо отдаёт электроны (окисляется), ион меди их принимает (восстанавливается).',
      '**A metal displaces a metal.** A more active metal displaces a less active one from its salt solution: Fe + CuSO₄ → FeSO₄ + Cu↓. Iron reduces copper(II) ions to metal and passes into solution as Fe²⁺ (the solution turns pale green). Iron gives up electrons (is oxidised) and the copper ion takes them (is reduced).',
    ),
    t(
      '**Bu darsda.** Stendda reaksiya tezligi aniq o‘lchanmaydi: magniy eng tez, temir sekinroq reaksiyaga kirishadi — bu darslikdagi ma’lumot. Mis esa kislotada umuman reaksiyaga kirishmaydi. Ammo mis(II) sulfat eritmasida temir mis qatlamini hosil qiladi.',
      '**В этой работе.** На стенде скорость реакции точно не измеряется: магний реагирует быстрее всех, железо — медленнее; это данные учебника. Медь с кислотой не реагирует совсем. Но в растворе сульфата меди(II) железо покрывается слоем меди.',
      '**In this lab.** The bench does not measure reaction speed exactly: magnesium reacts fastest, iron more slowly — this is textbook data. Copper does not react with the acid at all. But in copper(II) sulfate solution iron becomes coated with copper.',
    ),
  ],
  equations: [
    'Mg + 2HCl → MgCl₂ + H₂↑',
    'Zn + 2HCl → ZnCl₂ + H₂↑',
    'Fe + 2HCl → FeCl₂ + H₂↑',
    'Fe + CuSO₄ → FeSO₄ + Cu↓',
  ],
  bench: [
    ...PPE_BENCH,
    ...rackWithTubes(420, [
      { id: 'tube1', label: 'Mg', contents: [{ substance: 'mg', g: 0.02 }] },
      { id: 'tube2', label: 'Zn', contents: [{ substance: 'zn', g: 0.03 }] },
      { id: 'tube3', label: 'Fe', contents: [{ substance: 'fe', g: 0.03 }] },
      { id: 'tube4', label: 'Cu', contents: [{ substance: 'cu', g: 0.03 }] },
      { id: 'tube5', label: 'Fe (2)', contents: [{ substance: 'fe', g: 0.03 }] },
    ]),
    { id: 'bottleHcl', kind: 'reagentBottle', x: 700, y: 610, label: 'HCl 1 M', contents: [{ substance: 'hcl', ml: 50, molL: 1 }] },
    { id: 'dropperHcl', kind: 'dropper', x: 790, y: 600 },
    { id: 'bottleCuso4', kind: 'reagentBottle', x: 840, y: 610, label: 'CuSO₄ 0,1 M', contents: [{ substance: 'cuso4', ml: 50, molL: 0.1 }] },
    { id: 'dropperCuso4', kind: 'dropper', x: 930, y: 600 },
  ],
  reagents: ['hcl', 'cuso4', 'mg', 'zn', 'fe', 'cu'],
  steps: [
    ppeStep(t(
      'Magniy va HCl dan vodorod ajraladi — vodorod yonuvchan: alangadan uzoqda ishlang. HCl o‘yuvchi, qo‘lqop shart.',
      'Магний и HCl дают водород — он горюч: работайте вдали от огня. HCl едкая, перчатки обязательны.',
      'Magnesium and HCl give off hydrogen, which is flammable: work away from flames. HCl is corrosive, gloves are essential.',
    )),
    step({
      id: 'inspect',
      title: t('Metallar va reaktivlarni ko‘zdan kechiring', 'Осмотрите металлы и реактивы', 'Look at the metals and reagents'),
      instruction: t('Kursorni probirkalar va shishalar ustiga olib boring va ularning nomini o‘qing.', 'Наведите курсор на пробирки и склянки и прочитайте, что в них.', 'Hover over the tubes and bottles and read what is in them.'),
      safety: [t('Metallarni qo‘l bilan emas, faqat shpatel bilan oling.', 'Металлы берите не руками, а шпателем.', 'Take the metals with a spatula, not with your hands.')],
      hint: t('Probirkalarda quruq metall bo‘lakchalari (1–4) va 5-probirkada yana temir. Shishada HCl 1 M va CuSO₄ 0,1 M.', 'В пробирках сухие куски металлов (1–4) и ещё железо в 5-й. В склянках HCl 1 М и CuSO₄ 0,1 М.', 'The tubes 1–4 hold dry metal pieces, tube 5 another portion of iron. The bottles hold HCl 1 M and CuSO₄ 0.1 M.'),
      observation: t(
        'Probirkalarda: 1 — Mg, 2 — Zn, 3 — Fe, 4 — Cu, 5 — Fe (CuSO₄ uchun). Shishalarda HCl va CuSO₄.',
        'В пробирках: 1 — Mg, 2 — Zn, 3 — Fe, 4 — Cu, 5 — Fe (для CuSO₄). В склянках HCl и CuSO₄.',
        'The tubes hold: 1 — Mg, 2 — Zn, 3 — Fe, 4 — Cu, 5 — Fe (for CuSO₄). The bottles hold HCl and CuSO₄.',
      ),
      goal: { type: 'inspect', kinds: ['testTube', 'reagentBottle'] },
    }),
    step({
      id: 'magnesium',
      title: t('Magniyga kislota qo‘shing', 'Добавьте кислоту к магнию', 'Add acid to magnesium'),
      instruction: t('HCl tomizgichini to‘ldiring va 1-probirkadagi magniyga 2 tomchi HCl tomizing.', 'Наберите HCl в пипетку и добавьте 2 капли в 1-ю пробирку с магнием.', 'Fill the HCl dropper and add 2 drops of HCl to the magnesium in tube 1.'),
      safety: [t('Magniy bilan reaksiyada probirka qiziydi va sachrashi mumkin — og‘zini o‘zingizga qaratmang.', 'При реакции с магнием пробирка нагревается и может брызгать — не направляйте её отверстие на себя.', 'The tube warms up and may spit during the reaction — do not point its mouth at yourself.')],
      hint: t('Tomizgichni HCl shishasida to‘ldiring, so‘ng 1-probirka ustida bosing. Tomchini magniy ustiga tushiring.', 'Наберите HCl из склянки, затем нажмите над 1-й пробиркой. Капля должна упасть на магний.', 'Fill the dropper from the HCl bottle, then click over tube 1. Let the drop fall onto the magnesium.'),
      observation: t(
        'Magniy shiddat bilan ko‘pirdi, pufakchalar chiqdi, probirka isidi: Mg + 2HCl → MgCl₂ + H₂↑. Vodorod ajraldi.',
        'Магний бурно вспенился, пошли пузырьки, пробирка нагрелась: Mg + 2HCl → MgCl₂ + H₂↑. Выделился водород.',
        'The magnesium fizzed vigorously, bubbles rose and the tube warmed up: Mg + 2HCl → MgCl₂ + H₂↑. Hydrogen was released.',
      ),
      goal: { type: 'reaction', reaction: 'g9-mg-hcl' },
    }),
    step({
      id: 'zinc',
      title: t('Ruxga kislota qo‘shing', 'Добавьте кислоту к цинку', 'Add acid to zinc'),
      instruction: t('Tomizgichni HCl bilan to‘ldiring va 2-probirkadagi ruxga 2 tomchi HCl tomizing.', 'Наберите HCl в пипетку и добавьте 2 капли в 2-ю пробирку с цинком.', 'Fill the dropper with HCl and add 2 drops to the zinc in tube 2.'),
      safety: [t('Vodorod ajralayotgan probirka yaqinida alanga yoqmang.', 'Не зажигайте огонь рядом с пробиркой, где выделяется водород.', 'Do not light any flame near a tube where hydrogen is being released.')],
      hint: t('Ruxga kislota tomchilab qo‘shiladi; reaksiya darhol boshlanishi kerak.', 'Кислоту добавляют по каплям к цинку; реакция должна начаться сразу.', 'Add the acid drop by drop to the zinc; the reaction should start at once.'),
      observation: t(
        'Rux sirtida pufakchalar chiqdi: Zn + 2HCl → ZnCl₂ + H₂↑. Rux ham vodorodni siqib chiqardi, lekin magniy kabi shiddatli emas — ruxning faolligi magniynikidan kam.',
        'На цинке появились пузырьки: Zn + 2HCl → ZnCl₂ + H₂↑. Цинк тоже вытеснил водород, но не так бурно, как магний: его активность меньше.',
        'Bubbles appeared on the zinc: Zn + 2HCl → ZnCl₂ + H₂↑. Zinc also displaced hydrogen, but not as violently as magnesium: its activity is lower.',
      ),
      goal: { type: 'reaction', reaction: 'zn-hcl-gas' },
    }),
    step({
      id: 'iron',
      title: t('Temirga kislota qo‘shing', 'Добавьте кислоту к железу', 'Add acid to iron'),
      instruction: t('Tomizgichni HCl bilan to‘ldiring va 3-probirkadagi temirga 2 tomchi HCl tomizing. Pufakchalarni va eritmaning rangini kuzating.', 'Наберите HCl в пипетку и добавьте 2 капли в 3-ю пробирку с железом. Наблюдайте пузырьки и цвет раствора.', 'Fill the dropper with HCl and add 2 drops to the iron in tube 3. Watch the bubbles and the colour of the solution.'),
      safety: [t('HCl sachrasa, darhol ko‘p suv bilan yuving.', 'При брызгах HCl сразу промойте большим количеством воды.', 'If HCl splashes, rinse at once with plenty of water.')],
      hint: t('Temir sekin reaksiyaga kirishadi: bir necha daqiqa pufakchalar chiqishi mumkin. Vaqtni tezlatish mumkin.', 'Железо реагирует медленно: пузырьки могут выделяться несколько минут. Время можно ускорить.', 'Iron reacts slowly: bubbles may rise for several minutes. You can speed up time.'),
      observation: t(
        'Temir qipig‘ida sekin pufakchalar, eritma och yashil tusga kirdi: Fe + 2HCl → FeCl₂ + H₂↑. Temir magniy va ruxdan kam faol, shuning uchun reaksiya sekin boradi.',
        'На железных опилках медленно выделяются пузырьки, раствор приобретает бледно-зелёный оттенок: Fe + 2HCl → FeCl₂ + H₂↑. Железо менее активно, чем магний и цинк, поэтому реакция идёт медленно.',
        'Iron filings release bubbles slowly and the solution turns pale green: Fe + 2HCl → FeCl₂ + H₂↑. Iron is less active than magnesium and zinc, so the reaction is slow.',
      ),
      goal: { type: 'reaction', reaction: 'g9-fe-hcl' },
    }),
    step({
      id: 'copper',
      title: t('Misga kislota qo‘shing', 'Добавьте кислоту к меди', 'Add acid to copper'),
      instruction: t('Tomizgichni HCl bilan to‘ldiring va 4-probirkadagi misga 10 tomchi HCl tomizing. Nima bo‘lishini kuzating.', 'Наберите HCl в пипетку и добавьте 10 капель в 4-ю пробирку с медью. Наблюдайте.', 'Fill the dropper with HCl and add 10 drops to the copper in tube 4. Watch what happens.'),
      safety: [t('HCl o‘yuvchi: tomizgichni probirka og‘zidan biroz yuqorida tuting.', 'HCl едкая: держите пипетку чуть выше отверстия пробирки.', 'HCl is corrosive: hold the dropper just above the mouth of the tube.')],
      hint: t('Mis bo‘lagi o‘zgarmasligi kerak: bu nazorat. Reaksiya bormaydi.', 'Кусок меди не должен измениться: это контроль. Реакции нет.', 'The copper piece should not change: this is the control. No reaction takes place.'),
      observation: t(
        'Hech narsa o‘zgarmadi: mis HCl bilan reaksiyaga kirishmaydi. Mis faollik qatorida vodoroddan keyin turadi (kam faol).',
        'Ничего не изменилось: медь с HCl не реагирует. Медь стоит в ряду активности правее водорода (менее активна).',
        'Nothing changed: copper does not react with HCl. In the activity series copper stands to the right of hydrogen (less active).',
      ),
      goal: { type: 'add', substance: 'hcl', to: 'testTube', minDrops: 10, target: 'tube4' },
    }),
    step({
      id: 'displacement',
      title: t('Temirni mis(II) sulfat bilan sinang', 'Испытайте железо сульфатом меди(II)', 'Test iron with copper(II) sulfate'),
      instruction: t('CuSO₄ tomizgichini to‘ldiring va 5-probirkadagi temirga 5 tomchi CuSO₄ tomizing. Temir sirtini va eritma rangini kuzating.', 'Наберите CuSO₄ в пипетку и добавьте 5 капель в 5-ю пробирку с железом. Наблюдайте поверхность железа и цвет раствора.', 'Fill the CuSO₄ dropper and add 5 drops to the iron in tube 5. Watch the iron surface and the colour of the solution.'),
      safety: [t('Mis tuzi zaharli: teriga tegsa yuving, yutmang. Qoldiqlarni kumushli chiqindi emas, mis chiqindisi idishiga to‘king.', 'Соли меди ядовиты: при попадании на кожу промойте, не глотайте. Остатки сливайте в ёмкость для отходов меди.', 'Copper salts are poisonous: rinse if they touch your skin, do not swallow. Pour the residues into the copper-waste container.')],
      hint: t('Tomizgichni CuSO₄ shishasida to‘ldiring, so‘ng 5-probirka ustida bosing.', 'Наберите CuSO₄ из склянки, затем нажмите над 5-й пробиркой.', 'Fill the dropper from the CuSO₄ bottle, then click over tube 5.'),
      observation: t(
        'Temir sirtida qizg‘ish mis qatlami cho‘kdi, ko‘k eritma yashil rangga o‘tdi: Fe + CuSO₄ → FeSO₄ + Cu↓. Temir misdan faolroq, u mis ionlarini metallga qaytardi.',
        'На железе осел красноватый слой меди, синий раствор стал зелёным: Fe + CuSO₄ → FeSO₄ + Cu↓. Железо активнее меди, оно восстановило ионы меди до металла.',
        'A reddish layer of copper settled on the iron, and the blue solution turned green: Fe + CuSO₄ → FeSO₄ + Cu↓. Iron is more active than copper and reduced the copper ions to metal.',
      ),
      goal: { type: 'reaction', reaction: 'g9-fe-cuso4' },
    }),
    quizStep(t(
      'Ajoyib! Siz metallarni kislota bilan sinab, faollik qatorini tuzdingiz va faolroq metall kam faol metallni siqib chiqarishini ko‘rdingiz.',
      'Отлично! Вы испытали металлы кислотой, составили ряд активности и увидели, как более активный металл вытесняет менее активный.',
      'Great! You tested the metals with acid, built the activity series and saw a more active metal displace a less active one.',
    )),
  ],
  quiz: [
    q('q1', t('Qaysi metall xlorid kislota bilan reaksiyaga kirishmaydi?', 'Какой металл не реагирует с соляной кислотой?', 'Which metal does not react with hydrochloric acid?'),
      [same('Mg'), same('Zn'), same('Fe'), same('Cu')], 3,
      t('Mis faollik qatorida vodoroddan keyin turadi. Mg, Zn va Fe esa vodorodni siqib chiqaradi.', 'Медь стоит в ряду активности правее водорода. Mg, Zn и Fe вытесняют водород.', 'Copper stands to the right of hydrogen in the activity series. Mg, Zn and Fe displace hydrogen.')),
    q('q2', t('Ko‘rsatilgan metallardan qaysi biri eng faol?', 'Какой из перечисленных металлов самый активный?', 'Which of these metals is the most active?'),
      [same('Cu'), same('Fe'), same('Zn'), same('Mg')], 3,
      t('Faollik qatorida magniy ruxdan va temirdan chapda turadi: u eng faol.', 'В ряду активности магний стоит левее цинка и железа: он самый активный.', 'In the activity series magnesium stands to the left of zinc and iron: it is the most active.')),
    q('q3', t('Fe + CuSO₄ reaksiyasida qaysi modda cho‘kma sifatida ajraladi?', 'Какое вещество выделяется в осадок в реакции Fe + CuSO₄?', 'Which substance settles out as a precipitate in the reaction Fe + CuSO₄?'),
      [same('Cu'), same('FeSO₄'), same('Fe'), same('CuCl₂')], 0,
      t('Temir mis(II) ionlarini metallga qaytaradi: Fe + CuSO₄ → FeSO₄ + Cu↓. Mis qizg‘ish cho‘kma bo‘lib tushadi.', 'Железо восстанавливает ионы меди(II) до металла: Fe + CuSO₄ → FeSO₄ + Cu↓. Медь выпадает красноватым осадком.', 'Iron reduces copper(II) ions to metal: Fe + CuSO₄ → FeSO₄ + Cu↓. Copper settles as a reddish precipitate.')),
    q('q4', t('Faolroq metall nima qiladi?', 'Что делает более активный металл?', 'What does a more active metal do?'),
      [t('Kam faol metallni tuz eritmasidan siqib chiqaradi', 'Вытесняет менее активный металл из раствора его соли', 'Displaces a less active metal from its salt solution'), t('Har doim gaz ajratadi', 'Всегда выделяет газ', 'Always releases a gas'), t('Metall oksidiga aylanadi', 'Превращается в оксид металла', 'Turns into a metal oxide'), t('Erimaydigan tuz hosil qiladi', 'Образует нерастворимую соль', 'Forms an insoluble salt')], 0,
      t('Faollik qatoriga ko‘ra, chapdagi metall o‘ngdagi metallni uning tuzi eritmasidan siqib chiqaradi.', 'По ряду активности металл слева вытесняет металл справа из раствора его соли.', 'According to the activity series, a metal on the left displaces the one on the right from its salt solution.')),
    q('q5', t('Fe + CuSO₄ reaksiyasida temir qanday o‘zgaradi?', 'Что происходит с железом в реакции Fe + CuSO₄?', 'What happens to iron in the reaction Fe + CuSO₄?'),
      [t('Oksidlanadi (elektron beradi)', 'Окисляется (отдаёт электроны)', 'It is oxidised (gives up electrons)'), t('Qaytariladi (elektron oladi)', 'Восстанавливается (принимает электроны)', 'It is reduced (takes electrons)'), t('Erimaydi', 'Не растворяется', 'It does not dissolve'), t('Gaz bo‘lib chiqadi', 'Уходит в виде газа', 'It escapes as a gas')], 0,
      t('Fe → Fe²⁺ + 2e⁻: temir elektron beradi, shuning uchun u oksidlanadi.', 'Fe → Fe²⁺ + 2e⁻: железо отдаёт электроны, значит окисляется.', 'Fe → Fe²⁺ + 2e⁻: iron gives up electrons, so it is oxidised.')),
  ],
  formulas: [F_N_MASS, F_GAS, F_MASS],
  homework: [
    hwChoice('hw1', t('Qaysi metall kislotadan vodorodni siqib chiqaradi?', 'Какой металл вытесняет водород из кислоты?', 'Which metal displaces hydrogen from an acid?'),
      [same('Cu'), same('Ag'), same('Mg'), same('Au')], 2,
      t('Mg vodoroddan chapda turadi, shuning uchun kislotadan vodorodni siqib chiqaradi. Cu, Ag va Au vodoroddan keyin turadi.', 'Mg стоит левее водорода и вытесняет его из кислоты. Cu, Ag и Au стоят правее водорода.', 'Mg stands to the left of hydrogen and displaces it from acid. Cu, Ag and Au stand to the right of hydrogen.')),
    hwChoice('hw2', t('Nega mis xlorid kislota bilan reaksiyaga kirishmaydi?', 'Почему медь не реагирует с соляной кислотой?', 'Why does copper not react with hydrochloric acid?'),
      [t('Mis faollik qatorida vodoroddan keyin turadi', 'Медь стоит в ряду активности правее водорода', 'Copper stands to the right of hydrogen in the activity series'), t('Mis HCl bilan oson eriydi', 'Медь легко растворяется в HCl', 'Copper dissolves easily in HCl'), t('Mis gaz holatida', 'Медь — газ', 'Copper is a gas'), t('Mis HCl bilan erimaydigan tuz hosil qiladi', 'Медь образует с HCl нерастворимую соль', 'Copper forms an insoluble salt with HCl')], 0,
      t('Faollik qatorida mis vodoroddan keyin turadi, ya’ni u kislotadagi vodorodni siqib chiqara olmaydi.', 'В ряду активности медь стоит правее водорода, поэтому не может вытеснить водород из кислоты.', 'In the activity series copper stands to the right of hydrogen, so it cannot displace hydrogen from acid.')),
    hwNumber('hw3', t('0,24 g magniy (M = 24 g/mol) xlorid kislota bilan to‘liq reaksiyaga kirishsa, n.sh. da necha litr vodorod ajraladi? Vm = 22,4 l/mol.', 'Сколько литров водорода (н.у.) выделится, если 0,24 г магния (M = 24 г/моль) полностью прореагирует с соляной кислотой? Vm = 22,4 л/моль.', 'How many litres of hydrogen (at s.t.p.) are released when 0.24 g of magnesium (M = 24 g/mol) reacts completely with hydrochloric acid? Vm = 22.4 L/mol.'),
      0.224, 'L', 0.005, t('n(Mg) = 0,24 / 24 = 0,01 mol = n(H₂). V = n · Vm = 0,01 · 22,4 = 0,224 l.', 'n(Mg) = 0,24 / 24 = 0,01 моль = n(H₂). V = n · Vm = 0,01 · 22,4 = 0,224 л.', 'n(Mg) = 0.24 / 24 = 0.01 mol = n(H₂). V = n · Vm = 0.01 · 22.4 = 0.224 L.')),
    hwNumber('hw4', t('0,28 g temir (M = 56 g/mol) mis(II) sulfat bilan to‘liq reaksiyaga kirishsa, necha gramm mis cho‘kadi? M(Cu) = 64 g/mol.', 'Сколько граммов меди выделится, если 0,28 г железа (M = 56 г/моль) полностью прореагирует с сульфатом меди(II)? M(Cu) = 64 г/моль.', 'How many grams of copper are deposited when 0.28 g of iron (M = 56 g/mol) reacts completely with copper(II) sulfate? M(Cu) = 64 g/mol.'),
      0.32, 'g', 0.01, t('n(Fe) = 0,28 / 56 = 0,005 mol = n(Cu). m(Cu) = 0,005 · 64 = 0,32 g.', 'n(Fe) = 0,28 / 56 = 0,005 моль = n(Cu). m(Cu) = 0,005 · 64 = 0,32 г.', 'n(Fe) = 0.28 / 56 = 0.005 mol = n(Cu). m(Cu) = 0.005 · 64 = 0.32 g.')),
    hwOpen('hw5', t('Nega magniy ruxga qaraganda kislota bilan faolroq, lekin mis temirni tuz eritmasidan siqib chiqara olmaydi? Tushuntiring.', 'Почему магний активнее цинка в реакции с кислотой, а медь не может вытеснить железо из раствора его соли? Объясните.', 'Why is magnesium more active than zinc with acid, while copper cannot displace iron from its salt solution? Explain.'),
      t(
        'Magniy faollik qatorida ruxdan chapda turadi: elektron berish qobiliyati kuchliroq, shuning uchun kislotadagi vodorodni tezroq siqib chiqaradi. Mis esa temirdan o‘ngda turadi (kam faol), shuning uchun u Fe²⁺ ionlarini metallga qaytara olmaydi; metall faqat o‘zidan faolroq metallni siqib chiqaradi.',
        'Магний стоит в ряду активности левее цинка: он легче отдаёт электроны и быстрее вытесняет водород из кислоты. Медь стоит правее железа (менее активна), поэтому не может восстановить ионы Fe²⁺ до металла: металл вытесняет из раствора только менее активный металл.',
        'Magnesium stands to the left of zinc in the activity series: it gives up electrons more readily and displaces hydrogen from acid faster. Copper stands to the right of iron (less active), so it cannot reduce Fe²⁺ ions to metal: a metal displaces only a less active metal from solution.',
      )),
  ],
}
