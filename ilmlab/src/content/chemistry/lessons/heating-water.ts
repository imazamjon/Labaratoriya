/**
 * Lesson 2 — Heating water. TZ: docs/content/lesson-2-heating-water.md
 * Bench: stage 1600×900, bench top y = 760 (resting item: y = 760 − h). Items use x 0–1100.
 * The burner stands under the tripod on purpose. No gloves in this lesson: nitrile gloves are not heat
 * protection — the hot beaker must be moved with tongs.
 * Physics check: 100 g water 22→100 °C = 32.6 kJ (+ 6.5 kJ glass) ≈ 2.6 min at 250 W (≈8 s at 20×).
 */
import type { Lesson } from '../../../contracts/types'

export const heatingWater: Lesson = {
  id: 'heating-water',
  order: 12,
  grade: 7,
  title: { uz: 'Suvni isitish', ru: 'Нагревание воды', en: 'Heating water' },
  summary: {
    uz: '100 ml suvni gaz gorelkada qaynaguncha isitasiz, haroratni termometr bilan kuzatasiz va qaynash harorati nima ekanini bilib olasiz.',
    ru: 'Нагреете 100 мл воды на газовой горелке до кипения, проследите за температурой по термометру и узнаете, что такое температура кипения.',
    en: 'Heat 100 mL of water to boiling on a Bunsen burner, follow the temperature with a thermometer and find out what the boiling point is.',
  },
  goals: [
    { uz: 'Termometr bilan haroratni to‘g‘ri o‘lchash', ru: 'Правильно измерять температуру термометром', en: 'Measure temperature correctly with a thermometer' },
    { uz: 'Issiqlik va harorat farqini tushunish', ru: 'Понимать разницу между теплотой и температурой', en: 'Understand the difference between heat and temperature' },
    { uz: 'Qaynash vaqtida harorat nega o‘zgarmasligini tushuntirish', ru: 'Объяснять, почему при кипении температура не меняется', en: 'Explain why the temperature stays constant while water boils' },
    { uz: 'Issiq idishni qisqich bilan xavfsiz ko‘chirish', ru: 'Безопасно переносить горячую посуду щипцами', en: 'Move hot glassware safely with tongs' },
  ],
  durationMin: 15,
  level: 'basic',
  theory: [
    {
      uz: '**Issiqlik va harorat.** Harorat moddaning qanchalik issiq ekanini ko‘rsatadi (°C). Issiqlik esa issiq jismdan sovuq jismga o‘tadigan energiya (J). Alanga suvga issiqlik beradi, shuning uchun suvning harorati ko‘tariladi.',
      ru: '**Теплота и температура.** Температура показывает, насколько нагрето вещество (°C). Теплота — это энергия, переходящая от горячего тела к холодному (Дж). Пламя передаёт воде теплоту, поэтому её температура растёт.',
      en: '**Heat and temperature.** Temperature shows how hot a substance is (°C). Heat is the energy that flows from a hotter body to a colder one (J). The flame gives heat to the water, so its temperature rises.',
    },
    {
      uz: '**Qancha issiqlik kerak?** 1 g suvni 1 °C ga isitish uchun 4,18 J kerak (solishtirma issiqlik sig‘imi). 100 g suvni 22 °C dan 100 °C gacha isitish uchun Q = 100 × 4,18 × 78 ≈ 32 600 J ≈ 33 kJ kerak. Ko‘k alangali gorelka stakanga soniyasiga ≈250 J beradi, demak bu ≈2–3 daqiqa davom etadi.',
      ru: '**Сколько нужно теплоты?** Чтобы нагреть 1 г воды на 1 °C, нужно 4,18 Дж (удельная теплоёмкость). Для нагревания 100 г воды от 22 °C до 100 °C нужно Q = 100 × 4,18 × 78 ≈ 32 600 Дж ≈ 33 кДж. Горелка с голубым пламенем передаёт стакану ≈250 Дж в секунду, значит, это займёт ≈2–3 минуты.',
      en: '**How much heat?** Heating 1 g of water by 1 °C takes 4.18 J (specific heat capacity). Heating 100 g of water from 22 °C to 100 °C takes Q = 100 × 4.18 × 78 ≈ 32,600 J ≈ 33 kJ. A blue-flame burner gives the beaker about 250 J per second, so this takes about 2–3 minutes.',
    },
    {
      uz: '**Qaynash.** 100 °C da (normal bosimda) suvning butun hajmida bug‘ pufakchalari hosil bo‘lib, yuzaga ko‘tariladi — bu qaynash. Qaynashdan oldin idish tagida mayda pufakchalar paydo bo‘ladi: bu suvda erigan havo.',
      ru: '**Кипение.** При 100 °C (при нормальном давлении) во всём объёме воды образуются пузырьки пара и поднимаются к поверхности — это кипение. Ещё до кипения на дне появляются мелкие пузырьки — это растворённый в воде воздух.',
      en: '**Boiling.** At 100 °C (at normal pressure) bubbles of vapour form throughout the water and rise to the surface — this is boiling. Before boiling starts, tiny bubbles appear on the bottom: this is air that was dissolved in the water.',
    },
    {
      uz: '**Nega harorat 100 °C da to‘xtaydi?** Qaynash vaqtida alanga bergan barcha issiqlik suvni bug‘ga aylantirishga sarflanadi (1 g suv uchun 2260 J). Shuning uchun gorelka yonib tursa ham, termometr 100 °C ni ko‘rsatib turadi, suv esa asta-sekin kamayadi.',
      ru: '**Почему температура останавливается на 100 °C?** При кипении вся теплота пламени тратится на превращение воды в пар (2260 Дж на 1 г воды). Поэтому, хотя горелка горит, термометр показывает 100 °C, а воды постепенно становится меньше.',
      en: '**Why does the temperature stop at 100 °C?** While water boils, all the heat from the flame is used to turn water into vapour (2260 J per gram). So although the burner is on, the thermometer stays at 100 °C and the amount of water slowly decreases.',
    },
    {
      uz: '**Bosim va qaynash.** Qaynash harorati havo bosimiga bog‘liq: tog‘da bosim past, suv 100 °C dan pastroqda qaynaydi. Toshkentda (dengiz sathidan ≈450 m balandda) suv taxminan 98,5 °C da qaynaydi. Simulyatsiyada normal bosim (101,3 kPa) olingan.',
      ru: '**Давление и кипение.** Температура кипения зависит от давления воздуха: в горах давление ниже, и вода кипит ниже 100 °C. В Ташкенте (≈450 м над уровнем моря) вода кипит примерно при 98,5 °C. В симуляции принято нормальное давление (101,3 кПа).',
      en: '**Pressure and boiling.** The boiling point depends on air pressure: in the mountains the pressure is lower and water boils below 100 °C. In Tashkent (≈450 m above sea level) water boils at about 98.5 °C. The simulation uses normal pressure (101.3 kPa).',
    },
  ],
  equations: ['Q = m · c · Δt', 'H₂O(l) → H₂O(g)  (100 °C)', 'CH₄ + 2O₂ → CO₂ + 2H₂O'],
  bench: [
    { id: 'coat', kind: 'labCoat', x: 20, y: 620 },
    { id: 'goggles', kind: 'goggles', x: 150, y: 700 },
    { id: 'tripod', kind: 'tripod', x: 320, y: 560 },
    { id: 'burner', kind: 'bunsenBurner', x: 340, y: 600 }, // under the tripod: flameTip (local x 70) at x 410 = tripod top
    { id: 'igniter', kind: 'igniter', x: 530, y: 570 },
    { id: 'beaker', kind: 'beaker', x: 610, y: 610, contents: [{ substance: 'water', ml: 100 }] },
    { id: 'thermo', kind: 'thermometer', x: 780, y: 460 },
    { id: 'tongs', kind: 'tongs', x: 850, y: 520 },
  ],
  reagents: ['water'],
  steps: [
    {
      id: 'ppe',
      title: { uz: 'Himoya vositalarini kiying', ru: 'Наденьте средства защиты', en: 'Put on protective equipment' },
      instruction: {
        uz: 'Laboratoriya xalati va himoya ko‘zoynagini kiying.',
        ru: 'Наденьте лабораторный халат и защитные очки.',
        en: 'Put on the lab coat and safety goggles.',
      },
      safety: [
        { uz: 'Albatta uzun sochni yig‘ib bog‘lang — u alangaga tegib ketishi mumkin.', ru: 'Обязательно соберите длинные волосы — они могут попасть в пламя.', en: 'Always tie back long hair — it could catch the flame.' },
        { uz: 'Bu darsda qo‘lqop kerak emas: nitril qo‘lqop issiqdan himoya qilmaydi.', ru: 'Перчатки на этом уроке не нужны: нитриловые перчатки не защищают от жара.', en: 'Gloves are not needed here: nitrile gloves do not protect from heat.' },
      ],
      hint: {
        uz: 'Xalat va ko‘zoynakni yon paneldagi SHHV joyiga sudrab olib boring.',
        ru: 'Перетащите халат и очки в ячейку СИЗ на боковой панели.',
        en: 'Drag the coat and goggles onto the PPE slot in the side panel.',
      },
      observation: {
        uz: 'Ko‘zoynak qaynoq suv sachrasa ko‘zni, xalat esa kiyim va terini himoya qiladi.',
        ru: 'Очки защитят глаза от брызг кипятка, а халат — одежду и кожу.',
        en: 'The goggles protect your eyes from splashes of boiling water, and the coat protects clothes and skin.',
      },
      goal: { type: 'wear', items: ['labCoat', 'goggles'] },
    },
    {
      id: 'beaker-on-tripod',
      title: { uz: 'Stakanni uchoyoqqa qo‘ying', ru: 'Поставьте стакан на треножник', en: 'Put the beaker on the tripod' },
      instruction: {
        uz: '100 ml suvli kimyoviy stakanni uchoyoqdagi sim to‘r ustiga qo‘ying.',
        ru: 'Поставьте химический стакан со 100 мл воды на металлическую сетку треножника.',
        en: 'Put the beaker with 100 mL of water on the wire gauze of the tripod.',
      },
      safety: [
        { uz: 'Albatta idishni gorelka yoqilmasidan oldin joylashtiring.', ru: 'Обязательно установите сосуд до того, как зажжёте горелку.', en: 'Always set up the vessel before you light the burner.' },
        { uz: 'Stakan sim to‘rning o‘rtasida tursin — chetda ag‘darilishi mumkin.', ru: 'Стакан должен стоять в центре сетки — на краю он может опрокинуться.', en: 'Keep the beaker in the centre of the gauze — at the edge it may tip over.' },
      ],
      hint: {
        uz: 'Stakanni uchoyoq tepasiga yaqinlashtiring — u o‘z joyiga o‘zi tushadi.',
        ru: 'Поднесите стакан к верху треножника — он сам встанет на место.',
        en: 'Bring the beaker close to the top of the tripod — it snaps into place.',
      },
      observation: {
        uz: 'Stakan alanga ustida, markazda turibdi — issiqlik uning tagiga bir tekis tushadi.',
        ru: 'Стакан стоит по центру над пламенем — тепло будет равномерно поступать к дну.',
        en: 'The beaker sits centred above the flame — heat will reach its bottom evenly.',
      },
      goal: { type: 'place', kind: 'beaker', on: 'tripod', anchor: 'top' },
    },
    {
      id: 'measure-start',
      title: { uz: 'Boshlang‘ich haroratni o‘lchang', ru: 'Измерьте начальную температуру', en: 'Measure the starting temperature' },
      instruction: {
        uz: 'Termometrni stakandagi suvga tushiring va boshlang‘ich haroratni o‘qing.',
        ru: 'Опустите термометр в воду в стакане и снимите начальную температуру.',
        en: 'Put the thermometer into the water in the beaker and read the starting temperature.',
      },
      safety: [
        { uz: 'Termometr kolbachasi suvda bo‘lsin, lekin stakan tagiga tegmasin.', ru: 'Шарик термометра должен быть в воде, но не касаться дна стакана.', en: 'Keep the thermometer bulb in the water but off the bottom of the beaker.' },
        { uz: 'Hech qachon termometr bilan aralashtirmang — u sinishi mumkin.', ru: 'Никогда не перемешивайте термометром — он может разбиться.', en: 'Never stir with the thermometer — it can break.' },
      ],
      hint: {
        uz: 'Termometrni stakan og‘ziga olib boring — u o‘z joyiga tushadi. Ko‘rsatkich bir necha soniyada barqarorlashadi.',
        ru: 'Поднесите термометр к горлу стакана — он встанет на место. Показание установится за несколько секунд.',
        en: 'Bring the thermometer to the mouth of the beaker — it snaps in. The reading settles in a few seconds.',
      },
      observation: {
        uz: 'Termometr ≈22 °C ni ko‘rsatmoqda — bu xona harorati. Suv atrofdagi havo bilan bir xil haroratda.',
        ru: 'Термометр показывает ≈22 °C — это комнатная температура. Вода имеет ту же температуру, что и воздух вокруг.',
        en: 'The thermometer reads ≈22 °C — room temperature. The water is at the same temperature as the air around it.',
      },
      goal: { type: 'measure', minTempC: 18, maxTempC: 26 },
    },
    {
      id: 'light',
      title: { uz: 'Gorelkani yoqing', ru: 'Зажгите горелку', en: 'Light the burner' },
      instruction: {
        uz: 'Gaz ventilini oching va gorelkani o‘t oldirgich bilan darhol yoqing.',
        ru: 'Откройте газовый вентиль и сразу зажгите горелку пьезозажигалкой.',
        en: 'Open the gas valve and light the burner with the igniter straight away.',
      },
      safety: [
        { uz: 'Gazni ochgach, 5 soniya ichida yoqing; yonmasa, ventilni yoping.', ru: 'Зажгите газ в течение 5 секунд; если не зажёгся, закройте вентиль.', en: 'Light the gas within 5 seconds; if it does not light, close the valve.' },
        { uz: 'Hech qachon yoqayotganda gorelka ustiga egilmang.', ru: 'Никогда не наклоняйтесь над горелкой при зажигании.', en: 'Never lean over the burner while lighting it.' },
      ],
      hint: {
        uz: 'Avval ventil dastagini bosing, so‘ng o‘t oldirgich uchini gorelka og‘ziga keltirib bosing.',
        ru: 'Сначала нажмите на ручку вентиля, затем поднесите кончик зажигалки к трубке горелки и нажмите.',
        en: 'First click the valve knob, then bring the igniter tip to the top of the barrel and click.',
      },
      observation: {
        uz: 'Sariq alanga yondi. U yaxshi ko‘rinadi, lekin unchalik issiq emas va idish tagini qurum bilan qoraytiradi.',
        ru: 'Загорелось жёлтое пламя. Оно хорошо видно, но не очень горячее и коптит дно сосуда.',
        en: 'A yellow flame appears. It is easy to see but not very hot, and it blackens the bottom of the vessel with soot.',
      },
      goal: { type: 'burner', state: 'lit' },
    },
    {
      id: 'blue-flame',
      title: { uz: 'Ko‘k alangaga o‘tkazing', ru: 'Сделайте пламя голубым', en: 'Switch to a blue flame' },
      instruction: {
        uz: 'Havo teshigini oching — alanga ko‘k bo‘lsin.',
        ru: 'Откройте воздушное отверстие, чтобы пламя стало голубым.',
        en: 'Open the air hole so that the flame turns blue.',
      },
      safety: [
        { uz: 'Stakan va uchoyoqqa tegmang — ular tez qiziydi.', ru: 'Не трогайте стакан и треножник — они быстро нагреваются.', en: 'Do not touch the beaker or the tripod — they heat up quickly.' },
      ],
      hint: {
        uz: 'Gorelka trubkasidagi havo halqasini bir necha marta bosing.',
        ru: 'Несколько раз нажмите на кольцо-регулятор на трубке горелки.',
        en: 'Click the collar on the burner barrel a few times.',
      },
      observation: {
        uz: 'Ko‘k alanga eng issiq va qurumsiz. Sovuq stakan tagi dastlab terlashi mumkin — bu metan yonganda hosil bo‘lgan suv bug‘i.',
        ru: 'Голубое пламя самое горячее и не коптит. Холодное дно стакана сначала может запотеть — это водяной пар, образовавшийся при горении метана.',
        en: 'The blue flame is the hottest and does not make soot. The cold bottom of the beaker may mist up at first — this is water vapour formed by the burning methane.',
      },
      goal: { type: 'burner', state: 'blueFlame' },
    },
    {
      id: 'measure-rise',
      title: { uz: 'Harorat ko‘tarilishini kuzating', ru: 'Следите за ростом температуры', en: 'Watch the temperature rise' },
      instruction: {
        uz: 'Termometrni kuzating va harorat 60 °C dan oshguncha kuting.',
        ru: 'Следите за термометром и дождитесь, пока температура превысит 60 °C.',
        en: 'Watch the thermometer and wait until the temperature goes above 60 °C.',
      },
      safety: [
        { uz: 'Hech qachon isitilayotgan idish ustiga egilmang.', ru: 'Никогда не наклоняйтесь над нагреваемым сосудом.', en: 'Never lean over a vessel that is being heated.' },
      ],
      hint: {
        uz: 'Vaqtni tezlashtirish uchun 5× yoki 20× tugmasini bosing.',
        ru: 'Чтобы ускорить время, нажмите 5× или 20×.',
        en: 'Press 5× or 20× to speed up time.',
      },
      observation: {
        uz: 'Harorat bir tekis ko‘tarilmoqda: har soniyada alanga suvga ≈250 J issiqlik beradi. Idish tagidagi mayda pufakchalar — suvdan ajralayotgan erigan havo.',
        ru: 'Температура растёт равномерно: каждую секунду пламя передаёт воде ≈250 Дж. Мелкие пузырьки на дне — выделяющийся растворённый воздух.',
        en: 'The temperature rises steadily: every second the flame gives the water about 250 J. The tiny bubbles on the bottom are dissolved air coming out of the water.',
      },
      goal: { type: 'measure', minTempC: 60 },
    },
    {
      id: 'boil',
      title: { uz: 'Suvni qaynating', ru: 'Доведите воду до кипения', en: 'Bring the water to the boil' },
      instruction: {
        uz: 'Suvni qaynaguncha isiting va termometr ko‘rsatkichini kuzating.',
        ru: 'Нагревайте воду до кипения и следите за показаниями термометра.',
        en: 'Heat the water until it boils and watch the thermometer reading.',
      },
      safety: [
        { uz: 'Bug‘ qaynoq suvdan ham qattiqroq kuydiradi — qo‘lingizni stakan ustida tutmang.', ru: 'Пар обжигает сильнее кипятка — не держите руку над стаканом.', en: 'Steam burns even worse than boiling water — keep your hand away from above the beaker.' },
        { uz: 'Albatta suv qaynab tugab qolmasligini kuzating — quruq stakanni qizdirmang.', ru: 'Обязательно следите, чтобы вода не выкипела, — не нагревайте пустой стакан.', en: 'Always make sure the water does not boil away — never heat a dry beaker.' },
      ],
      hint: {
        uz: 'Qaynash 100 °C da boshlanadi. Vaqtni 20× ga tezlashtiring.',
        ru: 'Кипение начинается при 100 °C. Ускорьте время до 20×.',
        en: 'Boiling starts at 100 °C. Speed time up to 20×.',
      },
      observation: {
        uz: 'Suv qaynadi: butun hajmda katta pufakchalar, ustida bug‘. Termometr 100 °C da to‘xtadi — issiqlik endi suvni bug‘ga aylantirishga sarflanmoqda.',
        ru: 'Вода закипела: крупные пузыри по всему объёму, над ней пар. Термометр остановился на 100 °C — теплота теперь тратится на превращение воды в пар.',
        en: 'The water is boiling: big bubbles all through it and steam above. The thermometer has stopped at 100 °C — the heat now goes into turning water into vapour.',
      },
      goal: { type: 'heat', kind: 'beaker', toC: 100 },
    },
    {
      id: 'off',
      title: { uz: 'Gorelkani o‘chiring', ru: 'Погасите горелку', en: 'Turn off the burner' },
      instruction: {
        uz: 'Gaz ventilini yopib, gorelkani o‘chiring.',
        ru: 'Закройте газовый вентиль и погасите горелку.',
        en: 'Close the gas valve to turn off the burner.',
      },
      safety: [
        { uz: 'Hech qachon qaynayotgan suvni qarovsiz qoldirmang.', ru: 'Никогда не оставляйте кипящую воду без присмотра.', en: 'Never leave boiling water unattended.' },
      ],
      hint: {
        uz: 'Gaz ventili dastagini yana bir marta bosing.',
        ru: 'Ещё раз нажмите на ручку газового вентиля.',
        en: 'Click the gas valve knob once more.',
      },
      observation: {
        uz: 'Qaynash to‘xtadi, harorat asta-sekin pasaymoqda. Stakan hali ham juda issiq — tashqi ko‘rinishidan buni bilib bo‘lmaydi!',
        ru: 'Кипение прекратилось, температура медленно снижается. Стакан всё ещё очень горячий — по виду этого не понять!',
        en: 'Boiling has stopped and the temperature is slowly falling. The beaker is still very hot — you cannot tell by looking at it!',
      },
      goal: { type: 'burner', state: 'off' },
    },
    {
      id: 'tongs',
      title: { uz: 'Issiq stakanni qisqich bilan oling', ru: 'Возьмите горячий стакан щипцами', en: 'Take the hot beaker with tongs' },
      instruction: {
        uz: 'Qisqichni stakanga olib boring va issiq stakanni u bilan ushlang.',
        ru: 'Поднесите щипцы к стакану и возьмите ими горячий стакан.',
        en: 'Bring the tongs to the beaker and grip the hot beaker with them.',
      },
      safety: [
        { uz: 'Issiq shisha sovuq shishadan farq qilmaydi — har doim qisqich bilan oling.', ru: 'Горячее стекло выглядит как холодное — всегда берите его щипцами.', en: 'Hot glass looks like cold glass — always pick it up with tongs.' },
        { uz: 'Hech qachon issiq stakanni sovuq yoki ho‘l yuzaga qo‘ymang — shisha yorilishi mumkin.', ru: 'Никогда не ставьте горячий стакан на холодную или мокрую поверхность — стекло может треснуть.', en: 'Never put a hot beaker on a cold or wet surface — the glass may crack.' },
      ],
      hint: {
        uz: 'Qisqichni sudrab, stakan ustiga tashlang — qisqich stakanni ushlab oladi.',
        ru: 'Перетащите щипцы и отпустите их на стакане — они его захватят.',
        en: 'Drag the tongs and drop them on the beaker — they will grip it.',
      },
      observation: {
        uz: 'Qisqich stakanni mahkam ushladi. Endi uni xavfsiz ko‘chirish mumkin: qo‘lingiz issiq shishaga tegmaydi.',
        ru: 'Щипцы надёжно держат стакан. Теперь его можно безопасно перенести: рука не касается горячего стекла.',
        en: 'The tongs hold the beaker firmly. Now it can be moved safely: your hand never touches the hot glass.',
      },
      goal: { type: 'hold', kind: 'beaker', with: 'tongs' },
    },
    {
      id: 'quiz',
      title: { uz: 'Testni topshiring', ru: 'Пройдите тест', en: 'Take the quiz' },
      instruction: {
        uz: '“Test” bo‘limini oching va savollarga javob bering.',
        ru: 'Откройте вкладку «Тест» и ответьте на вопросы.',
        en: 'Open the “Quiz” tab and answer the questions.',
      },
      safety: [
        { uz: 'Albatta stakan to‘liq sovigandan keyingina uni yuving.', ru: 'Обязательно мойте стакан только после того, как он полностью остынет.', en: 'Always wait until the beaker has cooled completely before washing it.' },
      ],
      hint: {
        uz: 'Ikkilansangiz, “Nazariya” bo‘limini qayta o‘qing.',
        ru: 'Если сомневаетесь, перечитайте вкладку «Теория».',
        en: 'If unsure, re-read the “Theory” tab.',
      },
      observation: {
        uz: 'Ajoyib! Siz haroratni o‘lchashni, suvni xavfsiz isitishni va issiq idish bilan ishlashni o‘rgandingiz.',
        ru: 'Отлично! Вы научились измерять температуру, безопасно нагревать воду и обращаться с горячей посудой.',
        en: 'Great! You have learned to measure temperature, heat water safely and handle hot glassware.',
      },
      goal: { type: 'quizPassed' },
    },
  ],
  quiz: [
    {
      id: 'q1',
      question: { uz: 'Normal bosimda suv necha gradusda qaynaydi?', ru: 'При какой температуре кипит вода при нормальном давлении?', en: 'At what temperature does water boil at normal pressure?' },
      options: [
        { uz: '50 °C', ru: '50 °C', en: '50 °C' },
        { uz: '90 °C', ru: '90 °C', en: '90 °C' },
        { uz: '100 °C', ru: '100 °C', en: '100 °C' },
        { uz: '120 °C', ru: '120 °C', en: '120 °C' },
      ],
      correct: 2,
      explanation: {
        uz: 'Normal atmosfera bosimida (101,3 kPa) suv 100 °C da qaynaydi. Bosim pasaysa (tog‘da), qaynash harorati ham pasayadi.',
        ru: 'При нормальном атмосферном давлении (101,3 кПа) вода кипит при 100 °C. При пониженном давлении (в горах) температура кипения ниже.',
        en: 'At normal atmospheric pressure (101.3 kPa) water boils at 100 °C. At lower pressure (in the mountains) the boiling point is lower.',
      },
    },
    {
      id: 'q2',
      question: { uz: 'Suv qaynayotganda gorelka yonib tursa ham harorat nega oshmaydi?', ru: 'Почему при кипении температура не растёт, хотя горелка горит?', en: 'Why does the temperature not rise while water boils, even though the burner is on?' },
      options: [
        { uz: 'Termometr buzilgan', ru: 'Термометр сломан', en: 'The thermometer is broken' },
        { uz: 'Issiqlik suvni bug‘ga aylantirishga sarflanadi', ru: 'Теплота тратится на превращение воды в пар', en: 'The heat is used to turn water into vapour' },
        { uz: 'Alanga sovib qoladi', ru: 'Пламя остывает', en: 'The flame cools down' },
        { uz: 'Suv issiqlikni o‘tkazmaydi', ru: 'Вода не проводит тепло', en: 'Water does not conduct heat' },
      ],
      correct: 1,
      explanation: {
        uz: 'Qaynash paytida har bir gramm suvni bug‘ga aylantirish uchun 2260 J kerak — alanga bergan barcha issiqlik shunga ketadi.',
        ru: 'При кипении на превращение каждого грамма воды в пар нужно 2260 Дж — на это уходит вся теплота пламени.',
        en: 'While boiling, each gram of water needs 2260 J to become vapour — all the heat from the flame goes into that.',
      },
    },
    {
      id: 'q3',
      question: { uz: 'Suv haroratini termometr bilan qanday to‘g‘ri o‘lchash kerak?', ru: 'Как правильно измерять температуру воды термометром?', en: 'How do you measure the temperature of water correctly?' },
      options: [
        { uz: 'Kolbachasini suvga botirib, idish tagiga tekkizmasdan', ru: 'Опустить шарик в воду, не касаясь дна', en: 'Put the bulb in the water without touching the bottom' },
        { uz: 'Termometrni stakan tagiga tirab qo‘yib', ru: 'Упереть термометр в дно стакана', en: 'Rest the thermometer on the bottom of the beaker' },
        { uz: 'Termometr bilan suvni aralashtirib', ru: 'Перемешивать воду термометром', en: 'Stir the water with the thermometer' },
        { uz: 'Termometrni bug‘ ustida ushlab', ru: 'Держать термометр над паром', en: 'Hold the thermometer above the steam' },
      ],
      correct: 0,
      explanation: {
        uz: 'Idish tagi alanga tomonidan qiziydi va suvdan issiqroq bo‘ladi. Kolbacha suv ichida bo‘lsa, termometr aynan suv haroratini ko‘rsatadi.',
        ru: 'Дно сосуда нагревается пламенем и горячее воды. Если шарик находится в воде, термометр показывает именно температуру воды.',
        en: 'The bottom of the vessel is heated by the flame and is hotter than the water. With the bulb in the water, the thermometer shows the water temperature.',
      },
    },
    {
      id: 'q4',
      question: { uz: '100 g suvni 20 °C dan 30 °C gacha isitish uchun qancha issiqlik kerak? (c = 4,18 J/(g·°C))', ru: 'Сколько теплоты нужно, чтобы нагреть 100 г воды от 20 °C до 30 °C? (c = 4,18 Дж/(г·°C))', en: 'How much heat is needed to warm 100 g of water from 20 °C to 30 °C? (c = 4.18 J/(g·°C))' },
      options: [
        { uz: '41,8 J', ru: '41,8 Дж', en: '41.8 J' },
        { uz: '418 J', ru: '418 Дж', en: '418 J' },
        { uz: '4180 J', ru: '4180 Дж', en: '4180 J' },
        { uz: '41 800 J', ru: '41 800 Дж', en: '41,800 J' },
      ],
      correct: 2,
      explanation: {
        uz: 'Q = m · c · Δt = 100 g × 4,18 J/(g·°C) × 10 °C = 4180 J.',
        ru: 'Q = m · c · Δt = 100 г × 4,18 Дж/(г·°C) × 10 °C = 4180 Дж.',
        en: 'Q = m · c · Δt = 100 g × 4.18 J/(g·°C) × 10 °C = 4180 J.',
      },
    },
    {
      id: 'q5',
      question: { uz: 'Qaynab turgan suvli stakanni qanday olib qo‘yish kerak?', ru: 'Как правильно снять стакан с кипящей водой?', en: 'How should you remove a beaker of boiling water?' },
      options: [
        { uz: 'Qo‘lqopdagi qo‘l bilan tezda', ru: 'Быстро, рукой в перчатке', en: 'Quickly, with a gloved hand' },
        { uz: 'Gorelkani o‘chirib, qisqich bilan', ru: 'Погасить горелку и взять щипцами', en: 'Turn off the burner and use tongs' },
        { uz: 'Ho‘l latta bilan', ru: 'Мокрой тряпкой', en: 'With a wet cloth' },
        { uz: 'Stakanni sim to‘r ustida surib', ru: 'Сдвинуть стакан по сетке', en: 'Slide the beaker along the gauze' },
      ],
      correct: 1,
      explanation: {
        uz: 'Avval issiqlik manbaini o‘chiring, keyin issiq idishni qisqich bilan oling. Nitril qo‘lqop issiqdan himoya qilmaydi, ho‘l latta esa bug‘ bilan kuydiradi.',
        ru: 'Сначала выключите источник тепла, затем возьмите горячий сосуд щипцами. Нитриловые перчатки не защищают от жара, а мокрая тряпка обжигает паром.',
        en: 'First turn off the heat source, then take the hot vessel with tongs. Nitrile gloves do not protect from heat, and a wet cloth scalds with steam.',
      },
    },
  ],
  formulas: [
    {
      formula: 'Q = m · c · Δt',
      meaning: {
        uz: 'Q — issiqlik miqdori (J), m — massa (g), c — solishtirma issiqlik sig‘imi (suv uchun 4,18 J/(g·°C)), Δt — haroratning o‘zgarishi (°C). 100 g suv 22 °C dan 100 °C gacha: Q = 100 · 4,18 · 78 ≈ 32 600 J.',
        ru: 'Q — количество теплоты (Дж), m — масса (г), c — удельная теплоёмкость (для воды 4,18 Дж/(г·°C)), Δt — изменение температуры (°C). 100 г воды от 22 °C до 100 °C: Q = 100 · 4,18 · 78 ≈ 32 600 Дж.',
        en: 'Q — heat (J), m — mass (g), c — specific heat capacity (for water 4.18 J/(g·°C)), Δt — change in temperature (°C). 100 g of water from 22 °C to 100 °C: Q = 100 · 4.18 · 78 ≈ 32,600 J.',
      },
    },
    {
      formula: 'Q = m · L',
      meaning: {
        uz: 'L — solishtirma bug‘lanish issiqligi: suv uchun 2260 J/g. Qaynash paytida 1 g suvni bug‘ga aylantirish uchun 2260 J kerak. Masalan, 10 g suv uchun Q = 10 · 2260 = 22 600 J.',
        ru: 'L — удельная теплота парообразования: для воды 2260 Дж/г. При кипении на превращение 1 г воды в пар нужно 2260 Дж. Например, для 10 г воды Q = 10 · 2260 = 22 600 Дж.',
        en: 'L — specific heat of vaporisation: for water 2260 J/g. While boiling, 2260 J is needed to turn 1 g of water into vapour. For example, for 10 g of water Q = 10 · 2260 = 22,600 J.',
      },
    },
    {
      formula: 't = Q / P',
      meaning: {
        uz: 't — vaqt (s), Q — issiqlik (J), P — gorelka quvvati (J/s). Alanga stakanga ≈250 J/s beradi, shuning uchun 32 600 J ≈ 130 s ≈ 2 daqiqa.',
        ru: 't — время (с), Q — теплота (Дж), P — мощность (Дж/с). Пламя передаёт стакану ≈250 Дж/с, поэтому 32 600 Дж нагреют воду примерно за 130 с ≈ 2 мин.',
        en: 't — time (s), Q — heat (J), P — power (J/s). The flame gives the beaker about 250 J/s, so 32,600 J takes about 130 s ≈ 2 min.',
      },
    },
  ],
  homework: [
    {
      id: 'hw1',
      kind: 'choice',
      question: {
        uz: 'Tog‘da suv qanday haroratda qaynaydi?',
        ru: 'При какой температуре кипит вода в горах?',
        en: 'At what temperature does water boil in the mountains?',
      },
      options: [
        { uz: '100 °C dan yuqori', ru: 'Выше 100 °C', en: 'Above 100 °C' },
        { uz: '100 °C dan past', ru: 'Ниже 100 °C', en: 'Below 100 °C' },
        { uz: 'Aniq 100 °C', ru: 'Ровно 100 °C', en: 'Exactly 100 °C' },
        { uz: 'Har doim 50 °C', ru: 'Всегда 50 °C', en: 'Always 50 °C' },
      ],
      correct: 1,
      explanation: {
        uz: 'Tog‘da havo bosimi past, shuning uchun suv pastroq haroratda qaynaydi. Masalan, Toshkentda suv ≈98,5 °C da qaynaydi.',
        ru: 'В горах давление воздуха ниже, поэтому вода кипит при более низкой температуре. Например, в Ташкенте вода кипит при ≈98,5 °C.',
        en: 'In the mountains the air pressure is lower, so water boils at a lower temperature. For example, in Tashkent water boils at about 98.5 °C.',
      },
    },
    {
      id: 'hw2',
      kind: 'choice',
      question: {
        uz: 'Issiqlik miqdori (Q) qaysi birlikda o‘lchanadi?',
        ru: 'В каких единицах измеряют количество теплоты Q?',
        en: 'In which unit is the amount of heat Q measured?',
      },
      options: [
        { uz: '°C', ru: '°C', en: '°C' },
        { uz: 'J', ru: 'Дж', en: 'J' },
        { uz: 'g', ru: 'г', en: 'g' },
        { uz: 'ml', ru: 'мл', en: 'ml' },
      ],
      correct: 1,
      explanation: {
        uz: 'Issiqlik energiya bo‘lgani uchun u joulda (J) o‘lchanadi. Harorat °C da, massa g da, hajm ml da o‘lchanadi.',
        ru: 'Теплота — это энергия, её измеряют в джоулях (Дж). Температуру — в °C, массу — в г, объём — в мл.',
        en: 'Heat is energy, so it is measured in joules (J). Temperature is in °C, mass in g and volume in ml.',
      },
    },
    {
      id: 'hw3',
      kind: 'number',
      question: {
        uz: '200 g suvni 20 °C dan 80 °C gacha isitish uchun necha kilojoul issiqlik kerak? (c = 4,18 J/(g·°C))',
        ru: 'Сколько килоджоулей теплоты нужно, чтобы нагреть 200 г воды от 20 °C до 80 °C? (c = 4,18 Дж/(г·°C))',
        en: 'How many kilojoules of heat are needed to heat 200 g of water from 20 °C to 80 °C? (c = 4.18 J/(g·°C))',
      },
      answer: 50.16,
      tolerance: 0.05,
      unit: 'kJ',
      explanation: {
        uz: 'Q = m · c · Δt = 200 · 4,18 · 60 = 50 160 J = 50,16 kJ.',
        ru: 'Q = m · c · Δt = 200 · 4,18 · 60 = 50 160 Дж = 50,16 кДж.',
        en: 'Q = m · c · Δt = 200 · 4.18 · 60 = 50,160 J = 50.16 kJ.',
      },
    },
    {
      id: 'hw4',
      kind: 'number',
      question: {
        uz: 'Gorelka stakanga ≈250 J/s beradi. 100 g suvni 22 °C dan 100 °C gacha isitish uchun necha sekund kerak? (Issiqlik yo‘qolmaydi deb hisoblang, c = 4,18)',
        ru: 'Горелка передаёт стакану ≈250 Дж/с. Сколько секунд нужно, чтобы нагреть 100 г воды от 22 °C до 100 °C? (Потерями теплоты пренебречь, c = 4,18)',
        en: 'The burner gives the beaker about 250 J/s. How many seconds does it take to heat 100 g of water from 22 °C to 100 °C? (Ignore heat losses, c = 4.18)',
      },
      answer: 130.4,
      tolerance: 1,
      unit: 's',
      explanation: {
        uz: 'Q = 100 · 4,18 · 78 = 32 604 J; t = Q / P = 32 604 / 250 ≈ 130,4 s (≈2 daqiqa).',
        ru: 'Q = 100 · 4,18 · 78 = 32 604 Дж; t = Q / P = 32 604 / 250 ≈ 130,4 с (≈2 мин).',
        en: 'Q = 100 · 4.18 · 78 = 32,604 J; t = Q / P = 32,604 / 250 ≈ 130.4 s (≈2 min).',
      },
    },
    {
      id: 'hw5',
      kind: 'open',
      question: {
        uz: 'Nega 100 g suvni 100 °C gacha isitish (≈33 kJ) va xuddi shu suvni bug‘ga aylantirish (≈226 kJ) uchun turlicha issiqlik kerak? Tushuntiring.',
        ru: 'Почему для нагревания 100 г воды до 100 °C (≈33 кДж) и для превращения той же воды в пар (≈226 кДж) требуется разное количество теплоты? Объясните.',
        en: 'Why does heating 100 g of water to 100 °C (≈33 kJ) need a different amount of heat from turning the same water into vapour (≈226 kJ)? Explain.',
      },
      sample: {
        uz: 'Isitishda issiqlik suv haroratini 22 °C dan 100 °C gacha oshiradi (≈33 kJ). Qaynashda harorat 100 °C da o‘zgarmaydi, issiqlik esa molekulalarni suyuqlikdan bug‘ holatiga o‘tkazishga sarflanadi: 100 g · 2260 J/g ≈ 226 kJ. Shuning uchun bug‘lash isitishdan ancha ko‘p issiqlik talab qiladi.',
        ru: 'При нагревании теплота повышает температуру воды с 22 °C до 100 °C (≈33 кДж). При кипении температура не меняется, а теплота уходит на переход молекул из жидкости в пар: 100 г · 2260 Дж/г ≈ 226 кДж. Поэтому испарение требует гораздо больше теплоты, чем нагревание.',
        en: 'Heating raises the water temperature from 22 °C to 100 °C (≈33 kJ). While boiling the temperature stays at 100 °C, and the heat goes into moving the molecules from liquid to vapour: 100 g · 2260 J/g ≈ 226 kJ. So vaporising needs much more heat than heating.',
      },
    },
  ],
}
