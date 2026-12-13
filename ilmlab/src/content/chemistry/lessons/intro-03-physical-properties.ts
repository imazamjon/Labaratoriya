/**
 * Intro lab 3 — Observing physical properties of substances: state, colour, transparency, dilution (colour intensity
 * depends on concentration, the substance stays the same), temperature. 2 mL 0,5 M CuSO₄ diluted to ≥ 16 mL → ≈0,06 M,
 * the blue becomes clearly paler. TZ: docs/content/intro-03-physical-properties.md
 */
import type { Lesson } from '../../../contracts/types'
import { PPE_BENCH, ppeStep, q, quizStep, rackWithTubes, step, t } from './intro-kit'

export const physicalProperties: Lesson = {
  id: 'physical-properties',
  order: 3,
  title: t('Moddalarning fizik xossalarini kuzatish', 'Наблюдение физических свойств веществ', 'Observing physical properties of substances'),
  summary: t(
    'Moddalarning agregat holati, rangi va tiniqligini kuzatasiz, eritmani suyultirib rang qanday o‘zgarishini ko‘rasiz va haroratni o‘lchaysiz.',
    'Понаблюдаете агрегатное состояние, цвет и прозрачность веществ, разбавите раствор и увидите, как меняется окраска, измерите температуру.',
    'Observe the state, colour and clarity of substances, dilute a solution to see its colour change and measure a temperature.',
  ),
  goals: [
    t('Fizik xossalarni sanab bera olish', 'Перечислять физические свойства веществ', 'List the physical properties of substances'),
    t('Moddalarni tashqi belgilari bo‘yicha taqqoslash', 'Сравнивать вещества по внешним признакам', 'Compare substances by how they look'),
    t('Suyultirishda modda o‘zgarmasligini tushunish', 'Понимать, что при разбавлении вещество не меняется', 'Understand that dilution does not change the substance'),
  ],
  durationMin: 12,
  level: 'basic',
  theory: [
    t(
      '**Fizik xossalar** — moddani boshqa moddaga aylantirmasdan kuzatish yoki o‘lchash mumkin bo‘lgan belgilar: agregat holati (qattiq, suyuq, gaz), rangi, hidi, tiniqligi, zichligi, suyuqlanish va qaynash harorati, suvda eruvchanligi, issiqlik va elektr o‘tkazuvchanligi.',
      '**Физические свойства** — признаки, которые можно наблюдать или измерить, не превращая вещество в другое: агрегатное состояние (твёрдое, жидкое, газ), цвет, запах, прозрачность, плотность, температуры плавления и кипения, растворимость в воде, тепло- и электропроводность.',
      '**Physical properties** can be observed or measured without turning a substance into another one: state (solid, liquid, gas), colour, smell, clarity, density, melting and boiling points, solubility in water, and heat and electrical conductivity.',
    ),
    t(
      '**Rang va tiniqlik.** Mis(II) sulfat eritmasi ko‘k va tiniq, osh tuzi eritmasi va suv rangsiz va tiniq. Rangsiz eritmalarni ko‘z bilan farqlab bo‘lmaydi — buning uchun boshqa xossalar yoki reaksiyalar kerak.',
      '**Цвет и прозрачность.** Раствор сульфата меди(II) синий и прозрачный, раствор поваренной соли и вода — бесцветные и прозрачные. Бесцветные растворы на глаз не различить — для этого нужны другие свойства или реакции.',
      '**Colour and clarity.** Copper(II) sulfate solution is blue and clear; salt solution and water are colourless and clear. Colourless solutions cannot be told apart by eye — other properties or reactions are needed.',
    ),
    t(
      '**Suyultirish** — eritmaga suv qo‘shish. Erigan modda o‘zgarmaydi, faqat konsentratsiyasi kamayadi, shuning uchun rang ochroq bo‘ladi. Bu fizik jarayon: yangi modda hosil bo‘lmaydi.',
      '**Разбавление** — добавление воды к раствору. Растворённое вещество не меняется, уменьшается только его концентрация, поэтому окраска бледнеет. Это физический процесс: новое вещество не образуется.',
      '**Dilution** means adding water to a solution. The dissolved substance does not change, only its concentration falls, so the colour gets paler. It is a physical process: no new substance forms.',
    ),
    t(
      '**Hidni aniqlash qoidasi.** Moddani hech qachon to‘g‘ridan-to‘g‘ri hidlamang: idishni yuzdan uzoqroq tutib, qo‘l harakati bilan bug‘ni o‘zingizga tomon yelpiting.',
      '**Правило определения запаха.** Никогда не нюхайте вещество прямо из сосуда: держите сосуд подальше от лица и движением руки направляйте пары к себе.',
      '**How to smell safely.** Never sniff a substance straight from the container: hold it away from your face and waft the vapour towards you with your hand.',
    ),
  ],
  equations: [],
  bench: [
    ...PPE_BENCH,
    ...rackWithTubes(420, [{ id: 'tube1', label: '1' }, { id: 'tube2', label: '2' }]),
    { id: 'bottleCu', kind: 'reagentBottle', x: 710, y: 610, label: 'CuSO₄ 0,5 M', contents: [{ substance: 'cuso4', ml: 60, molL: 0.5 }] },
    { id: 'bottleNacl', kind: 'reagentBottle', x: 810, y: 610, label: 'NaCl 0,5 M', contents: [{ substance: 'nacl', ml: 60, molL: 0.5 }] },
    { id: 'wash', kind: 'washBottle', x: 910, y: 592 },
    { id: 'beaker', kind: 'beaker', x: 1020, y: 610, contents: [{ substance: 'water', ml: 60 }] },
    { id: 'thermo', kind: 'thermometer', x: 1160, y: 460 },
  ],
  reagents: ['water', 'cuso4', 'nacl'],
  steps: [
    ppeStep(t('Hech qachon moddalarni to‘g‘ridan-to‘g‘ri hidlamang — bug‘ni qo‘l bilan yelpiting.', 'Никогда не нюхайте вещества прямо — направляйте пары рукой.', 'Never sniff substances directly — waft the vapour with your hand.')),
    step({
      id: 'inspect',
      title: t('Moddalarni ko‘zdan kechiring', 'Осмотрите вещества', 'Look at the substances'),
      instruction: t('Reagent shishalari va suvli stakan ustida kursorni ushlab, moddalarning holati va rangini o‘qing.', 'Наведите курсор на склянки и стакан с водой и прочитайте состояние и цвет веществ.', 'Hover over the reagent bottles and the beaker of water and read the state and colour of each substance.'),
      safety: [t('Albatta har bir shisha yorlig‘ini o‘qing.', 'Обязательно читайте этикетку каждой склянки.', 'Always read the label of every bottle.')],
      hint: t('Maʼlumot oynasida modda formulasi, holati va xavf belgilari ko‘rsatiladi.', 'В карточке указаны формула, состояние и знаки опасности.', 'The card shows the formula, state and hazard signs.'),
      observation: t('Uchala modda suyuq holatda (eritma va suv). CuSO₄ eritmasi ko‘k, NaCl eritmasi va suv rangsiz.', 'Все три вещества жидкие (растворы и вода). Раствор CuSO₄ синий, раствор NaCl и вода бесцветные.', 'All three are liquids (solutions and water). CuSO₄ solution is blue; NaCl solution and water are colourless.'),
      goal: { type: 'inspect', kinds: ['reagentBottle', 'beaker'] },
    }),
    step({
      id: 'pour-cu',
      title: t('Mis(II) sulfat eritmasini quying', 'Налейте раствор сульфата меди(II)', 'Pour copper(II) sulfate solution'),
      instruction: t('CuSO₄ shishasini 1-probirka ustiga olib borib, taxminan 2 ml quying.', 'Поднесите склянку CuSO₄ к пробирке 1 и налейте около 2 мл.', 'Bring the CuSO₄ bottle over tube 1 and pour about 2 mL.'),
      safety: [t('CuSO₄ zaharli — teriga tegsa, suv bilan yuving.', 'CuSO₄ ядовит — при попадании на кожу промойте водой.', 'CuSO₄ is toxic — rinse it off your skin with water.')],
      hint: t('Shishani probirka ustida ushlasangiz, u egilib quyiladi. 1–2 soniya yetarli.', 'Если держать склянку над пробиркой, она наклонится и польёт. Хватит 1–2 секунд.', 'Hold the bottle over the tube and it tilts and pours. 1–2 seconds is enough.'),
      observation: t('Probirkadagi eritma tiniq va to‘q ko‘k.', 'Раствор в пробирке прозрачный и насыщенно-синий.', 'The solution in the tube is clear and deep blue.'),
      goal: { type: 'add', substance: 'cuso4', to: 'testTube', minMl: 2, target: 'tube1' },
    }),
    step({
      id: 'pour-nacl',
      title: t('Osh tuzi eritmasini quying', 'Налейте раствор поваренной соли', 'Pour salt solution'),
      instruction: t('NaCl shishasidan 2-probirkaga taxminan 2 ml quying va uni suv bilan taqqoslang.', 'Налейте около 2 мл из склянки NaCl в пробирку 2 и сравните с водой.', 'Pour about 2 mL from the NaCl bottle into tube 2 and compare it with water.'),
      safety: [t('Albatta to‘kilgan eritmani darhol artib oling.', 'Обязательно сразу вытрите пролитый раствор.', 'Always wipe up spills at once.')],
      hint: t('NaCl shishasini 2-probirka ustiga olib boring.', 'Поднесите склянку NaCl к пробирке 2.', 'Bring the NaCl bottle over tube 2.'),
      observation: t('Tuz eritmasi suvdan farq qilmaydi: rangsiz va tiniq. Demak, rang va tiniqlik bo‘yicha bu moddalarni ajratib bo‘lmaydi.', 'Раствор соли не отличается от воды: бесцветный и прозрачный. Значит, по цвету и прозрачности эти вещества не различить.', 'The salt solution looks just like water: colourless and clear. So these two cannot be told apart by colour or clarity.'),
      goal: { type: 'add', substance: 'nacl', to: 'testTube', minMl: 2, target: 'tube2' },
    }),
    step({
      id: 'dilute',
      title: t('Eritmani suyultiring', 'Разбавьте раствор', 'Dilute the solution'),
      instruction: t('Yuvgich bilan 1-probirkaga suv qo‘shing, umumiy hajm ≈16 ml bo‘lguncha, va rangni kuzating.', 'Добавляйте воду из промывалки в пробирку 1 до общего объёма ≈16 мл и следите за цветом.', 'Add water from the wash bottle to tube 1 until it holds ≈16 mL and watch the colour.'),
      safety: [t('Probirkani og‘zigacha to‘ldirmang — ko‘pi bilan 20 ml.', 'Не наполняйте пробирку доверху — максимум 20 мл.', 'Do not fill the tube to the brim — 20 mL at most.')],
      hint: t('Yuvgichni probirka ustida bir necha marta bosing (har safar ≈2 ml).', 'Нажмите на промывалку над пробиркой несколько раз (≈2 мл за раз).', 'Click the wash bottle over the tube several times (≈2 mL each).'),
      observation: t('Rang ancha ochardi, lekin ko‘kligicha qoldi: CuSO₄ o‘zgarmadi, faqat konsentratsiyasi kamaydi. Bu fizik hodisa.', 'Окраска заметно побледнела, но осталась синей: CuSO₄ не изменился, уменьшилась только концентрация. Это физическое явление.', 'The colour became much paler but stayed blue: the CuSO₄ did not change, only its concentration fell. This is a physical change.'),
      goal: { type: 'add', substance: 'water', to: 'testTube', minMl: 16, target: 'tube1' },
    }),
    step({
      id: 'measure',
      title: t('Suv haroratini o‘lchang', 'Измерьте температуру воды', 'Measure the water temperature'),
      instruction: t('Termometrni stakandagi suvga tushiring va ko‘rsatkichni o‘qing.', 'Опустите термометр в воду в стакане и снимите показание.', 'Put the thermometer into the water in the beaker and read it.'),
      safety: [t('Termometrni ehtiyot bilan qo‘ying, stakan tagiga urmang.', 'Опускайте термометр осторожно, не ударяйте о дно.', 'Lower the thermometer gently; do not knock it on the bottom.')],
      hint: t('Termometrni stakan og‘ziga olib boring.', 'Поднесите термометр к горлу стакана.', 'Bring the thermometer to the beaker mouth.'),
      observation: t('Suv ≈22 °C da suyuq. Suv 0 °C da muzlaydi va 100 °C da qaynaydi — bular ham uning fizik xossalari.', 'Вода при ≈22 °C жидкая. Она замерзает при 0 °C и кипит при 100 °C — это тоже её физические свойства.', 'Water is liquid at ≈22 °C. It freezes at 0 °C and boils at 100 °C — these are physical properties too.'),
      goal: { type: 'measure', minTempC: 15, maxTempC: 30 },
    }),
    quizStep(t('Yaxshi! Siz moddalarni fizik xossalari bo‘yicha tavsiflay olasiz.', 'Хорошо! Вы умеете описывать вещества по физическим свойствам.', 'Well done! You can describe substances by their physical properties.')),
  ],
  quiz: [
    q('q1', t('Qaysi biri fizik xossa emas?', 'Что из этого не физическое свойство?', 'Which is NOT a physical property?'),
      [t('Rang', 'Цвет', 'Colour'), t('Qaynash harorati', 'Температура кипения', 'Boiling point'), t('Yonish qobiliyati', 'Способность гореть', 'Ability to burn'), t('Zichlik', 'Плотность', 'Density')],
      2, t('Yonish — moddaning boshqa moddalarga aylanishi, yaʼni kimyoviy xossa.', 'Горение — превращение вещества в другие вещества, то есть химическое свойство.', 'Burning turns a substance into other substances — it is a chemical property.')),
    q('q2', t('CuSO₄ eritmasi suyultirilganda nima o‘zgaradi?', 'Что меняется при разбавлении раствора CuSO₄?', 'What changes when CuSO₄ solution is diluted?'),
      [t('Modda boshqa moddaga aylanadi', 'Вещество превращается в другое', 'It becomes another substance'), t('Faqat konsentratsiya va rang jadalligi', 'Только концентрация и яркость цвета', 'Only the concentration and colour strength'), t('Cho‘kma tushadi', 'Выпадает осадок', 'A precipitate forms'), t('Gaz ajraladi', 'Выделяется газ', 'A gas is given off')],
      1, t('Suyultirishda yangi modda hosil bo‘lmaydi — bu fizik jarayon.', 'При разбавлении новое вещество не образуется — это физический процесс.', 'Dilution makes no new substance — it is a physical process.')),
    q('q3', t('NaCl eritmasini suvdan ko‘z bilan farqlash mumkinmi?', 'Можно ли на глаз отличить раствор NaCl от воды?', 'Can you tell NaCl solution from water by eye?'),
      [t('Ha, rangi bo‘yicha', 'Да, по цвету', 'Yes, by colour'), t('Ha, tiniqligi bo‘yicha', 'Да, по прозрачности', 'Yes, by clarity'), t('Yo‘q, ikkalasi rangsiz va tiniq', 'Нет, оба бесцветны и прозрачны', 'No, both are colourless and clear'), t('Ha, hidi bo‘yicha', 'Да, по запаху', 'Yes, by smell')],
      2, t('Rangsiz eritmalarni farqlash uchun boshqa xossalar yoki reaksiyalar kerak.', 'Чтобы различить бесцветные растворы, нужны другие свойства или реакции.', 'Other properties or reactions are needed to tell colourless solutions apart.')),
    q('q4', t('Moddaning hidi qanday aniqlanadi?', 'Как правильно определить запах вещества?', 'How should you smell a substance?'),
      [t('Idishga burunni yaqinlashtirib', 'Поднеся сосуд к носу', 'Put your nose to the container'), t('Bug‘ni qo‘l bilan o‘zingizga yelpitib', 'Направляя пары к себе рукой', 'Waft the vapour towards you with your hand'), t('Tatib ko‘rib', 'Попробовав на вкус', 'By tasting it'), t('Qizdirib', 'Нагрев его', 'By heating it')],
      1, t('Bug‘ni yelpitish xavfli moddalar bilan nafas yo‘llarini kuydirishdan saqlaydi.', 'Направление паров рукой защищает дыхательные пути от едких веществ.', 'Wafting protects your airways from harmful vapours.')),
  ],
}
