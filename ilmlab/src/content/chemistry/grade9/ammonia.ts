/**
 * Grade-9 lab 3 — Ammonia and ammonium salts:
 * 1) ammonia water NH₃·H₂O (weak base) turns phenolphthalein crimson (alkaline medium);
 * 2) NH₄Cl + NaOH at room temperature: no visible change (the reaction is endothermic and needs heating);
 * 3) heated in a blue flame, NH₄Cl + NaOH releases NH₃ gas ('g9-nh4cl-naoh', gradual from 40 °C).
 * Honest limit: there is no delivery tube and no litmus paper in the set-up, so the gas stays in the tube and is
 * detected by its smell (wafted, never sniffed directly); its loss from ammonia water is described in theory only.
 */
import type { Lesson } from '../../../contracts/types'
import { burnerOffStep, blueFlameStep, lightBurnerStep } from '../lessons/grade7-burner'
import { fx, hwChoice, hwNumber, hwOpen, PPE_BENCH, ppeStep, q, quizStep, rackWithTubes, same, step, t } from '../lessons/intro-kit'
import { F_GAS, F_MASS, F_N_MASS } from './kit'

export const ammonia: Lesson = {
  id: 'g9-ammonia',
  order: 3,
  grade: 9,
  title: t('Ammiak va ammoniy ionini aniqlash', 'Аммиак и обнаружение иона аммония', 'Ammonia and detecting the ammonium ion'),
  summary: t(
    'Ammiakli suvning ishqoriyligini fenolftalein bilan ko‘rasiz; so‘ng ammoniy xloridni ishqor bilan qizdirib, ammiak ajratasiz.',
    'Вы увидите щёлочность нашатырного спирта с фенолфталеином, а затем нагреете хлорид аммония со щёлочью и получите аммиак.',
    'See the alkalinity of ammonia water with phenolphthalein, then heat ammonium chloride with an alkali to release ammonia.',
  ),
  goals: [
    t('Ammiakli suvning ishqoriy muhitini indikator bilan ko‘rsatish', 'Показать щелочную среду нашатырного спирта индикатором', 'Show the alkaline medium of ammonia water with an indicator'),
    t('Ammoniy ionini ishqor bilan qizdirib aniqlash', 'Обнаруживать ион аммония щёлочью при нагревании', 'Detect the ammonium ion with an alkali on heating'),
    t('NH₄⁺ + OH⁻ → NH₃↑ + H₂O reaksiyasini tushuntirish', 'Объяснять реакцию NH₄⁺ + OH⁻ → NH₃↑ + H₂O', 'Explain the reaction NH₄⁺ + OH⁻ → NH₃↑ + H₂O'),
  ],
  durationMin: 20,
  level: 'basic',
  theory: [
    t(
      '**Ammoniy tuzlari** — NH₄⁺ ioni bo‘lgan tuzlar, masalan, ammoniy xlorid NH₄Cl (novshadil). Ularni ishqor bilan qizdirganda o‘tkir hidli **ammiak** NH₃ gazi ajraladi: NH₄⁺ + OH⁻ → NH₃↑ + H₂O. Shu reaksiya ammoniy ionini aniqlashga xizmat qiladi.',
      '**Соли аммония** — соли, содержащие ион NH₄⁺, например хлорид аммония NH₄Cl (нашатырь). При нагревании с щёлочью они выделяют **аммиак** NH₃ — газ с резким запахом: NH₄⁺ + OH⁻ → NH₃↑ + H₂O. Эта реакция служит для обнаружения иона аммония.',
      '**Ammonium salts** contain the NH₄⁺ ion, for example ammonium chloride NH₄Cl (sal ammoniac). When heated with an alkali they release **ammonia** NH₃, a gas with a sharp smell: NH₄⁺ + OH⁻ → NH₃↑ + H₂O. This reaction is used to detect the ammonium ion.',
    ),
    t(
      '**Ammiak** NH₃ — rangsiz, havodan yengil gaz. Suvda juda yaxshi eriydi va **ammiakli suv** (NH₃·H₂O) hosil qiladi. Bu kuchsiz asos: NH₃ + H₂O ⇌ NH₄⁺ + OH⁻. OH⁻ ionlari bor, shuning uchun ammiakli suv **fenolftaleinni** malina rangga bo‘yaydi — muhit ishqoriy.',
      '**Аммиак** NH₃ — бесцветный газ, легче воздуха. Очень хорошо растворяется в воде, образуя **нашатырный спирт** (NH₃·H₂O). Это слабое основание: NH₃ + H₂O ⇌ NH₄⁺ + OH⁻. Ионы OH⁻ окрашивают **фенолфталеин** в малиновый цвет — среда щелочная.',
      '**Ammonia** NH₃ is a colourless gas, lighter than air. It dissolves very well in water and forms **ammonia water** (NH₃·H₂O). It is a weak base: NH₃ + H₂O ⇌ NH₄⁺ + OH⁻. The OH⁻ ions turn **phenolphthalein** crimson — the medium is alkaline.',
    ),
    t(
      '**Qizdirish.** NH₄⁺ + OH⁻ reaksiyasi endotermik: xona haroratida ammiak deyarli ajralmaydi, shuning uchun probirkani isitish kerak. Ammiakning suvdagi eruvchanligi qizdirilganda keskin kamayadi, gaz eritmadan uchib chiqadi va eritma ishqorligini yo‘qotadi.',
      '**Нагревание.** Реакция NH₄⁺ + OH⁻ эндотермическая: при комнатной температуре аммиак почти не выделяется, поэтому пробирку нужно нагреть. При нагревании растворимость аммиака резко падает: газ уходит из раствора, и щёлочность раствора уменьшается.',
      '**Heating.** The reaction NH₄⁺ + OH⁻ is endothermic: at room temperature almost no ammonia is released, so the tube must be heated. On heating, the solubility of ammonia drops sharply: the gas leaves the solution and the alkalinity falls.',
    ),
    t(
      '**Bu darsda.** Haqiqiy laboratoriyada ammiak gazi naycha orqali nam lakmus qog‘ozi tomon yuboriladi. Bu virtual stendda naycha va lakmus qog‘ozi yo‘q: gaz probirka ichida yig‘iladi va faqat ehtiyotkorlik bilan hidlab aniqlanadi.',
      '**В этой работе.** В настоящей лаборатории газ аммиак направляют по трубке к влажной лакмусовой бумаге. На этом виртуальном стенде трубки и лакмусовой бумаги нет: газ собирается в пробирке и распознаётся только по запаху, осторожно.',
      '**In this lab.** In a real lab the ammonia gas is led through a tube to moist litmus paper. This virtual bench has no tube and no litmus paper: the gas stays in the test tube and is recognised only by its smell, carefully.',
    ),
  ],
  equations: [
    'NH₄Cl + NaOH → NaCl + NH₃↑ + H₂O',
    'NH₄⁺ + OH⁻ → NH₃↑ + H₂O',
    'NH₃ + H₂O ⇌ NH₄⁺ + OH⁻',
    'NH₃·H₂O → NH₃↑ + H₂O',
  ],
  bench: [
    ...PPE_BENCH,
    ...rackWithTubes(420, [
      { id: 'tube1', label: 'NH₃·H₂O 1 M', contents: [{ substance: 'nh4oh', ml: 2, molL: 1 }] },
      { id: 'tube2', label: 'NH₄Cl 1 M', contents: [{ substance: 'nh4cl', ml: 2, molL: 1 }] },
    ]),
    { id: 'bottleNaoh', kind: 'reagentBottle', x: 700, y: 610, label: 'NaOH 1 M', contents: [{ substance: 'naoh', ml: 50, molL: 1 }] },
    { id: 'dropperNaoh', kind: 'dropper', x: 790, y: 600 },
    { id: 'bottlePhph', kind: 'reagentBottle', x: 840, y: 610, label: 'Fenolftalein', contents: [{ substance: 'phenolphthalein', ml: 50, molL: 0.03 }] },
    { id: 'dropperPhph', kind: 'dropper', x: 930, y: 600 },
    { id: 'burner', kind: 'bunsenBurner', x: 1010, y: 600 },
    { id: 'igniter', kind: 'igniter', x: 1130, y: 570 },
    { id: 'tongs', kind: 'tongs', x: 1180, y: 520 },
  ],
  reagents: ['naoh', 'phenolphthalein', 'nh4cl', 'nh4oh'],
  steps: [
    ppeStep(t(
      'NaOH va ammiak ko‘zni va nafas yo‘llarini tirnaydi: ko‘zoynak va qo‘lqop shart, gazni faqat qo‘l bilan yelpib hidlang.',
      'NaOH и аммиак раздражают глаза и дыхательные пути: очки и перчатки обязательны, запах аммиака — только рукой на себя.',
      'NaOH and ammonia irritate the eyes and airways: goggles and gloves are essential; smell ammonia only by fanning it toward you with your hand.',
    )),
    step({
      id: 'inspect',
      title: t('Probirkalar va reaktivlarni ko‘zdan kechiring', 'Осмотрите пробирки и реактивы', 'Look at the tubes and reagents'),
      instruction: t('Kursorni probirkalar va shishalar ustiga olib boring va yorliqlarni o‘qing.', 'Наведите курсор на пробирки и склянки и прочитайте надписи.', 'Hover over the tubes and bottles and read the labels.'),
      safety: [t('Ammiakli suvni hidlashga shoshilmang; reaktivlarni tatib ko‘rmang.', 'Не спешите нюхать нашатырный спирт; не пробуйте реактивы на вкус.', 'Do not rush to smell the ammonia water; do not taste the reagents.')],
      hint: t('1-probirkada ammiakli suv, 2-da ammoniy xlorid. Ikkalasi ham rangsiz.', 'В 1-й пробирке нашатырный спирт, во 2-й хлорид аммония. Оба раствора бесцветны.', 'Tube 1 holds ammonia water, tube 2 ammonium chloride. Both are colourless.'),
      observation: t(
        '1-probirkada NH₃·H₂O, 2-da NH₄Cl — ikkalasi rangsiz eritma, 2 ml. Shishalarda NaOH va fenolftalein; yonida gorelka.',
        'В 1-й пробирке NH₃·H₂O, во 2-й NH₄Cl — два бесцветных раствора по 2 мл. В склянках NaOH и фенолфталеин; рядом горелка.',
        'Tube 1 holds NH₃·H₂O and tube 2 NH₄Cl — two colourless solutions of 2 mL each. The bottles hold NaOH and phenolphthalein; the burner is beside them.',
      ),
      goal: { type: 'inspect', kinds: ['testTube', 'reagentBottle'] },
    }),
    step({
      id: 'alkaline',
      title: t('Ammiakli suvga fenolftalein qo‘shing', 'Добавьте фенолфталеин к нашатырному спирту', 'Add phenolphthalein to ammonia water'),
      instruction: t('Fenolftalein tomizgichini to‘ldiring va 1-probirkadagi ammiakli suvga 2 tomchi tomizing.', 'Наберите фенолфталеин в пипетку и добавьте 2 капли в 1-ю пробирку с нашатырным спиртом.', 'Fill the phenolphthalein dropper and add 2 drops to the ammonia water in tube 1.'),
      safety: [t('Fenolftalein spirtli eritma — alangadan uzoqda tuting.', 'Раствор фенолфталеина на спирту — держите вдали от огня.', 'Phenolphthalein is an alcohol solution — keep it away from flames.')],
      hint: t('Tomizgichni fenolftalein shishasida to‘ldiring, so‘ng 1-probirka ustida bosing.', 'Наберите фенолфталеин из склянки, затем нажмите над 1-й пробиркой.', 'Fill the dropper from the phenolphthalein bottle, then click over tube 1.'),
      observation: t(
        'Eritma to‘q malina rangga kirdi: ammiakli suv kuchsiz asos, muhit ishqoriy (pH ≈ 11).',
        'Раствор окрасился в малиновый цвет: нашатырный спирт — слабое основание, среда щелочная (pH ≈ 11).',
        'The solution turned crimson: ammonia water is a weak base, so the medium is alkaline (pH ≈ 11).',
      ),
      goal: { type: 'add', substance: 'phenolphthalein', to: 'testTube', minDrops: 2, target: 'tube1' },
    }),
    step({
      id: 'cold',
      title: t('Ammoniy xloridga ishqor qo‘shing (sovuq)', 'Добавьте щёлочь к хлориду аммония (холодному)', 'Add alkali to ammonium chloride (cold)'),
      instruction: t('NaOH tomizgichini to‘ldiring va 2-probirkadagi NH₄Cl ga 10 tomchi tomizing. Xona haroratida nima bo‘lishini kuzating.', 'Наберите NaOH в пипетку и добавьте 10 капель в 2-ю пробирку с NH₄Cl. Наблюдайте, что происходит при комнатной температуре.', 'Fill the NaOH dropper and add 10 drops to the NH₄Cl in tube 2. Watch what happens at room temperature.'),
      safety: [t('NaOH o‘yuvchi: tomizgichni probirka og‘zidan biroz yuqorida tuting.', 'NaOH едкая: держите пипетку чуть выше отверстия пробирки.', 'NaOH is corrosive: hold the dropper just above the mouth of the tube.')],
      hint: t('Xonada hech narsa sezilarli o‘zgarmaydi: bu nazorat. Isitish keyingi qadamda.', 'При комнатной температуре заметных изменений нет — это контроль. Нагревание будет на следующем шаге.', 'At room temperature nothing noticeable changes — this is the control. Heating comes in the next step.'),
      observation: t(
        'Sezilarli o‘zgarish yo‘q: NH₄⁺ + OH⁻ reaksiyasi xona haroratida deyarli bormaydi. Ammiak ajralishi uchun isitish kerak.',
        'Заметных изменений нет: реакция NH₄⁺ + OH⁻ при комнатной температуре почти не идёт. Чтобы выделился аммиак, нужно нагревание.',
        'No noticeable change: the reaction NH₄⁺ + OH⁻ barely goes at room temperature. Heating is needed to release the ammonia.',
      ),
      goal: { type: 'add', substance: 'naoh', to: 'testTube', minDrops: 10, target: 'tube2' },
    }),
    lightBurnerStep(),
    blueFlameStep(),
    step({
      id: 'tongs',
      title: t('Probirkani qisqich bilan oling', 'Возьмите пробирку щипцами', 'Take the tube with the tongs'),
      instruction: t('Qisqichni 2-probirkaga olib boring va tashlang — u probirkani ushlaydi.', 'Поднесите щипцы к 2-й пробирке и отпустите — они захватят её.', 'Bring the tongs to tube 2 and drop them on it — they grip it.'),
      safety: [t('Qizdiriladigan probirkani hech qachon qo‘l bilan ushlamang.', 'Нагреваемую пробирку никогда не держите рукой.', 'Never hold a test tube you are heating in your hand.')],
      hint: t('Qisqichni probirkaning yuqori qismiga tashlang.', 'Отпустите щипцы у верхней части пробирки.', 'Drop the tongs near the top of the tube.'),
      observation: t('Probirka qisqichda mahkam turibdi. Og‘zini o‘zingizga va boshqalarga qaratmang.', 'Пробирка надёжно держится в щипцах. Не направляйте её отверстие на себя и на других.', 'The tube is held firmly in the tongs. Do not point its mouth at yourself or others.'),
      goal: { type: 'hold', kind: 'testTube', with: 'tongs' },
    }),
    step({
      id: 'heat',
      title: t('Ammoniy xloridni qizdiring', 'Нагрейте хлорид аммония', 'Heat the ammonium chloride'),
      instruction: t('Probirkani qisqichda ushlab, gorelka alangasi uchiga yaqinlashtiring va qizdiring. Pufakchalar paydo bo‘lishini kuzating.', 'Держа пробирку щипцами, поднесите её к верхушке пламени и нагревайте. Следите за появлением пузырьков.', 'Holding the tube in the tongs, bring it to the tip of the flame and heat it. Watch for bubbles.'),
      safety: [
        t('Probirka og‘zini o‘zingizga va boshqalarga qaratmang. Ammiak hidini faqat qo‘l bilan o‘zingiz tomon yelpib seziladi.', 'Отверстие пробирки направляйте от себя и других. Запах аммиака — только рукой, на себя.', 'Point the mouth of the tube away from yourself and others. Smell ammonia only by fanning it toward you with your hand.'),
      ],
      hint: t('Probirka tagini alangaga yaqin tuting. Kerak bo‘lsa, vaqtni tezlashtiring: ammiak sekin ajraladi.', 'Держите дно пробирки ближе к пламени. При необходимости ускорьте время: аммиак выделяется постепенно.', 'Keep the bottom of the tube near the flame. If needed, speed up time: the ammonia is released gradually.'),
      observation: t(
        'Eritmadan pufakchalar chiqmoqda, probirkada o‘tkir ammiak hidi seziladi: NH₄Cl + NaOH → NaCl + NH₃↑ + H₂O. Ammoniy ioni aniqlandi.',
        'Из раствора выходят пузырьки, в пробирке чувствуется резкий запах аммиака: NH₄Cl + NaOH → NaCl + NH₃↑ + H₂O. Ион аммония обнаружен.',
        'Bubbles rise from the solution and a sharp smell of ammonia is noticeable: NH₄Cl + NaOH → NaCl + NH₃↑ + H₂O. The ammonium ion has been detected.',
      ),
      goal: { type: 'reaction', reaction: 'g9-nh4cl-naoh' },
    }),
    burnerOffStep(t(
      'Gorelka o‘chdi. Ammiakli probirkani qisqichda ushlab, sovishini kuting; uni hech qachon yuzingizga yaqin tutmang.',
      'Горелка погашена. Держите пробирку с аммиаком щипцами, дайте ей остыть и не подносите её близко к лицу.',
      'The burner is off. Keep the ammonia tube in the tongs, let it cool and never bring it close to your face.',
    )),
    quizStep(t(
      'Ajoyib! Siz ammiakli suvning ishqoriyligini ko‘rdingiz va ammoniy ionini ishqor bilan qizdirib aniqladingiz.',
      'Отлично! Вы увидели щёлочность нашатырного спирта и обнаружили ион аммония щёлочью при нагревании.',
      'Great! You saw the alkalinity of ammonia water and detected the ammonium ion with an alkali on heating.',
    )),
  ],
  quiz: [
    q('q1', t('Ammoniy xloridga qaysi reaktiv qo‘shilganda ammiak ajraladi?', 'Какой реактив добавляют к хлориду аммония, чтобы выделился аммиак?', 'Which reagent, added to ammonium chloride, releases ammonia?'),
      [t('Natriy gidroksid (qizdirilganda)', 'Гидроксид натрия (при нагревании)', 'Sodium hydroxide (on heating)'), t('Xlorid kislota', 'Соляная кислота', 'Hydrochloric acid'), t('Kumush nitrat', 'Нитрат серебра', 'Silver nitrate'), t('Bariy xlorid', 'Хлорид бария', 'Barium chloride')], 0,
      t('NH₄⁺ ionlari ishqor OH⁻ bilan reaksiyaga kirib, ammiak gazini ajratadi.', 'Ионы NH₄⁺ реагируют с OH⁻ щёлочи и выделяют газ аммиак.', 'NH₄⁺ ions react with the OH⁻ of the alkali and release ammonia gas.')),
    q('q2', t('Ammiakli suv fenolftalein bilan qanday rangga kiradi?', 'В какой цвет окрашивает нашатырный спирт фенолфталеин?', 'What colour does ammonia water turn phenolphthalein?'),
      [t('Malina (pushti)', 'Малиновый (розовый)', 'Crimson (pink)'), t('Sariq', 'Жёлтый', 'Yellow'), t('Ko‘k', 'Синий', 'Blue'), t('Yashil', 'Зелёный', 'Green')], 0,
      t('Ammiakli suv — kuchsiz asos: fenolftalein ishqoriy muhitda malina rangga kiradi.', 'Нашатырный спирт — слабое основание: в щелочной среде фенолфталеин становится малиновым.', 'Ammonia water is a weak base: in an alkaline medium phenolphthalein turns crimson.')),
    q('q3', t('NH₄Cl + NaOH reaksiyasi xona haroratida nega deyarli bormaydi?', 'Почему реакция NH₄Cl + NaOH при комнатной температуре почти не идёт?', 'Why does NH₄Cl + NaOH barely go at room temperature?'),
      [t('Ammiak ajralishi uchun reaksiya qizdirishni talab qiladi (endotermik)', 'Реакция эндотермическая, для выделения аммиака нужно нагревание', 'The reaction is endothermic and needs heating to release ammonia'), t('NaOH kislota bilan eriydi', 'NaOH растворяется в кислоте', 'NaOH dissolves in acid'), t('NH₄Cl suvda erimaydi', 'NH₄Cl не растворяется в воде', 'NH₄Cl does not dissolve in water'), t('Xona haroratida ammiak zaharli', 'При комнатной температуре аммиак ядовит', 'At room temperature ammonia is poisonous')], 0,
      t('NH₄⁺ + OH⁻ → NH₃↑ + H₂O endotermik: qizdirilganda ammiak uchib chiqadi.', 'NH₄⁺ + OH⁻ → NH₃↑ + H₂O эндотермична: при нагревании аммиак улетучивается.', 'NH₄⁺ + OH⁻ → NH₃↑ + H₂O is endothermic: on heating the ammonia escapes.')),
    q('q4', t('Ammiakning suvdagi eritmasi qanday muhit hosil qiladi?', 'Какую среду создаёт водный раствор аммиака?', 'What medium does an aqueous solution of ammonia create?'),
      [t('Kislotali', 'Кислую', 'Acidic'), t('Neytral', 'Нейтральную', 'Neutral'), t('Ishqoriy (pH > 7)', 'Щелочную (pH > 7)', 'Alkaline (pH > 7)')], 2,
      t('NH₃ + H₂O ⇌ NH₄⁺ + OH⁻: OH⁻ ionlari eritmani ishqoriy qiladi.', 'NH₃ + H₂O ⇌ NH₄⁺ + OH⁻: ионы OH⁻ делают раствор щелочным.', 'NH₃ + H₂O ⇌ NH₄⁺ + OH⁻: the OH⁻ ions make the solution alkaline.')),
    q('q5', t('Qizdirilgan ammiakli suv nima uchun fenolftalein rangini yo‘qotadi?', 'Почему нагретый нашатырный спирт обесцвечивает фенолфталеин?', 'Why does heated ammonia water lose the phenolphthalein colour?'),
      [t('NH₃ gaz bo‘lib uchib ketadi va ishqoriylik kamayadi', 'NH₃ улетучивается, и щёлочность падает', 'NH₃ escapes as a gas and the alkalinity falls'), t('Muhit kislotali bo‘ladi', 'Среда становится кислой', 'The medium becomes acidic'), t('Fenolftalein parchalanadi', 'Фенолфталеин разлагается', 'Phenolphthalein decomposes'), t('Suv muzlaydi', 'Вода замерзает', 'The water freezes')], 0,
      t('NH₃·H₂O → NH₃↑ + H₂O: qizdirilganda NH₃ chiqib ketadi, OH⁻ ionlari kamayadi.', 'NH₃·H₂O → NH₃↑ + H₂O: при нагревании NH₃ уходит, ионов OH⁻ становится меньше.', 'NH₃·H₂O → NH₃↑ + H₂O: on heating NH₃ leaves, and fewer OH⁻ ions remain.')),
  ],
  formulas: [F_N_MASS, F_GAS, F_MASS],
  homework: [
    hwChoice('hw1', t('Qaysi reaktiv bilan ammoniy ioni NH₄⁺ ni aniqlash mumkin?', 'Каким реактивом можно обнаружить ион аммония NH₄⁺?', 'Which reagent can be used to detect the ammonium ion NH₄⁺?'),
      [t('NaOH (qizdirib)', 'NaOH (при нагревании)', 'NaOH (on heating)'), t('NaCl', 'NaCl', 'NaCl'), t('Na₂SO₄', 'Na₂SO₄', 'Na₂SO₄'), t('KI', 'KI', 'KI')], 0,
      t('Ishqor ammoniy ionidan ammiak gazini siqib chiqaradi. NaCl, Na₂SO₄ va KI bu ionni aniqlamaydi.', 'Щёлочь вытесняет из иона аммония газ аммиак. NaCl, Na₂SO₄ и KI этот ион не обнаруживают.', 'An alkali drives ammonia gas out of the ammonium ion. NaCl, Na₂SO₄ and KI do not detect this ion.')),
    hwChoice('hw2', t('Ammiak gazining rangi va hidi qanday?', 'Каковы цвет и запах аммиака?', 'What are the colour and smell of ammonia?'),
      [t('Rangsiz, o‘tkir hidli', 'Бесцветный, с резким запахом', 'Colourless, with a sharp smell'), t('Rangli, hidsiz', 'Окрашенный, без запаха', 'Coloured, odourless'), t('Ko‘k, hidsiz', 'Синий, без запаха', 'Blue, odourless'), t('Sariq, shirin hidli', 'Жёлтый, со сладким запахом', 'Yellow, with a sweet smell')], 0,
      t('Ammiak rangsiz va o‘tkir hidli gaz. Uni hidlash ehtiyotkorlik talab qiladi.', 'Аммиак — бесцветный газ с резким запахом. Нюхать его нужно осторожно.', 'Ammonia is a colourless gas with a sharp smell. It must be smelled with care.')),
    hwNumber('hw3', t('0,1 mol NH₄Cl to‘liq reaksiyaga kirishsa, normal sharoitda (n.sh.) necha litr NH₃ ajraladi? Vm = 22,4 l/mol.', 'Сколько литров NH₃ (н.у.) выделится, если 0,1 моль NH₄Cl полностью прореагирует? Vm = 22,4 л/моль.', 'How many litres of NH₃ (at s.t.p.) are released when 0.1 mol of NH₄Cl reacts completely? Vm = 22.4 L/mol.'),
      2.24, 'L', 0.02, t('V = n · Vm = 0,1 mol · 22,4 l/mol = 2,24 l. n(NH₃) = n(NH₄Cl) = 0,1 mol.', 'V = n · Vm = 0,1 моль · 22,4 л/моль = 2,24 л. n(NH₃) = n(NH₄Cl) = 0,1 моль.', 'V = n · Vm = 0.1 mol · 22.4 L/mol = 2.24 L. n(NH₃) = n(NH₄Cl) = 0.1 mol.')),
    hwNumber('hw4', t('5,35 g NH₄Cl necha mol? M(NH₄Cl) = 53,5 g/mol.', 'Сколько моль содержится в 5,35 г NH₄Cl? M(NH₄Cl) = 53,5 г/моль.', 'How many moles are in 5.35 g of NH₄Cl? M(NH₄Cl) = 53.5 g/mol.'),
      0.1, 'mol', 0.001, t('n = m / M = 5,35 g / 53,5 g/mol = 0,1 mol.', 'n = m / M = 5,35 г / 53,5 г/моль = 0,1 моль.', 'n = m / M = 5.35 g / 53.5 g/mol = 0.1 mol.')),
    hwOpen('hw5', t('Nega ammiakli suv qizdirilganda fenolftalein rangsizlanadi? Tushuntiring.', 'Почему нашатырный спирт при нагревании обесцвечивает фенолфталеин? Объясните.', 'Why does ammonia water lose the phenolphthalein colour on heating? Explain.'),
      t(
        'Ammiakli suvning ishqoriyligi erigan NH₃ va undan hosil bo‘ladigan OH⁻ ionlariga bog‘liq. Qizdirilganda NH₃ gaz bo‘lib uchib ketadi, eritmada OH⁻ kamayadi, pH pasayadi va fenolftalein rangsizlanadi.',
        'Щёлочность нашатырного спирта зависит от растворённого NH₃ и образующихся из него ионов OH⁻. При нагревании NH₃ улетучивается, ионов OH⁻ в растворе становится меньше, pH снижается, и фенолфталеин обесцвечивается.',
        'The alkalinity of ammonia water depends on the dissolved NH₃ and the OH⁻ ions formed from it. On heating, NH₃ escapes as a gas, fewer OH⁻ ions remain, the pH falls and phenolphthalein loses its colour.',
      )),
  ],
}
