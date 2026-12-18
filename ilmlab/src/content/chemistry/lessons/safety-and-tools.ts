/**
 * Lesson 1 — Lab safety and equipment. TZ: docs/content/lesson-1-safety-and-tools.md
 * Bench: stage 1600×900, bench top y = 760 (item resting on the bench: y = 760 − h). Items use x 0–1100.
 * The burner stands under the tripod on purpose (tripod legs are open). Attached items: x/y are approximate,
 * the engine recomputes them from the parent anchor.
 */
import type { Lesson } from '../../../contracts/types'

export const safetyAndTools: Lesson = {
  id: 'safety-and-tools',
  order: 11,
  grade: 7,
  title: { uz: 'Laboratoriya xavfsizligi va asboblar', ru: 'Техника безопасности и оборудование', en: 'Lab safety and equipment' },
  summary: {
    uz: 'Himoya vositalarini kiyasiz, asosiy asboblar bilan tanishasiz va gaz gorelkani to‘g‘ri yoqish, sozlash va o‘chirishni o‘rganasiz.',
    ru: 'Наденете средства защиты, познакомитесь с основным оборудованием и научитесь зажигать, регулировать и гасить газовую горелку.',
    en: 'Put on protective equipment, get to know the main tools and learn to light, adjust and turn off a Bunsen burner.',
  },
  goals: [
    { uz: 'Laboratoriyada xavfsiz ishlash qoidalarini bilish', ru: 'Знать правила безопасной работы в лаборатории', en: 'Know the rules for working safely in the lab' },
    { uz: 'Shaxsiy himoya vositalarini to‘g‘ri kiyish', ru: 'Правильно надевать средства индивидуальной защиты', en: 'Put on personal protective equipment correctly' },
    { uz: 'Asosiy asboblarni nomi va vazifasi bo‘yicha tanish', ru: 'Узнавать основное оборудование и его назначение', en: 'Recognise the main equipment and what it is for' },
    { uz: 'Gaz gorelkani yoqish, alangani sozlash va o‘chirish', ru: 'Зажигать газовую горелку, регулировать пламя и гасить её', en: 'Light a Bunsen burner, adjust the flame and turn it off' },
  ],
  durationMin: 15,
  level: 'basic',
  theory: [
    {
      uz: '**Laboratoriya qoidalari.** Laboratoriyada ovqatlanish, ichish va moddalarni tatib ko‘rish qat’iyan man etiladi. Uzun sochni yig‘ib bog‘lang, sumkalarni stoldan olib qo‘ying. Tajribani faqat o‘qituvchi ruxsati bilan va ko‘rsatmani oxirigacha o‘qib boshlang.',
      ru: '**Правила лаборатории.** В лаборатории запрещено есть, пить и пробовать вещества на вкус. Длинные волосы соберите, сумки уберите со стола. Начинайте опыт только с разрешения учителя, прочитав инструкцию до конца.',
      en: '**Lab rules.** Never eat, drink or taste anything in the lab. Tie back long hair and keep bags off the bench. Start an experiment only with your teacher’s permission and after reading the instructions to the end.',
    },
    {
      uz: '**Shaxsiy himoya vositalari (SHHV).** Himoya ko‘zoynagi ko‘zni sachrashdan, laboratoriya xalati esa kiyim va terini, qo‘lqop esa qo‘lni kimyoviy moddalardan saqlaydi. Oddiy nitril qo‘lqop issiqdan himoya qilmaydi — issiq idishni faqat qisqich bilan oling.',
      ru: '**Средства индивидуальной защиты (СИЗ).** Защитные очки берегут глаза от брызг, лабораторный халат — одежду и кожу, перчатки — руки от химических веществ. Обычные нитриловые перчатки не защищают от жара — горячую посуду берите только щипцами.',
      en: '**Personal protective equipment (PPE).** Safety goggles protect the eyes from splashes, a lab coat protects clothes and skin, and gloves protect hands from chemicals. Ordinary nitrile gloves do not protect from heat — pick up hot glassware only with tongs.',
    },
    {
      uz: '**Favqulodda vaziyatlar.** O‘t o‘chirgich, yong‘inga qarshi adyol, ko‘z yuvish moslamasi va birinchi yordam qutisi qayerda ekanini oldindan biling. Ko‘zga modda tushsa, kamida 15 daqiqa toza suv bilan yuving. Har qanday hodisa haqida o‘qituvchiga darhol xabar bering.',
      ru: '**Аварийные ситуации.** Заранее узнайте, где огнетушитель, противопожарное покрывало, фонтанчик для промывания глаз и аптечка. Если вещество попало в глаз, промывайте его чистой водой не менее 15 минут. О любом происшествии немедленно сообщите учителю.',
      en: '**Emergencies.** Know in advance where the fire extinguisher, fire blanket, eyewash station and first-aid kit are. If a chemical gets into an eye, rinse it with clean water for at least 15 minutes. Tell your teacher at once about any accident.',
    },
    {
      uz: '**Gaz gorelka** tabiiy gaz (metan) va havo aralashmasini yoqadi. Havo teshigi yopiq bo‘lsa, alanga sariq, nurli (≈1000 °C) va qurumli bo‘ladi; u yaxshi ko‘rinadi, shuning uchun “kutish alangasi” sifatida ishlatiladi. Havo teshigi ochilsa, yonish to‘liq bo‘ladi: alanga ko‘k, shovqinli va eng issiq (ichki konus uchidan sal yuqorida ≈1500 °C).',
      ru: '**Газовая горелка** сжигает смесь природного газа (метана) с воздухом. При закрытом воздушном отверстии пламя жёлтое, светящееся (≈1000 °C) и коптит; его хорошо видно, поэтому оно служит «дежурным». При открытом отверстии горение полное: пламя голубое, гудящее и самое горячее (≈1500 °C чуть выше вершины внутреннего конуса).',
      en: '**A Bunsen burner** burns a mixture of natural gas (methane) and air. With the air hole closed the flame is yellow, luminous (≈1000 °C) and sooty; it is easy to see, so it is used as the “safety flame”. With the air hole open, burning is complete: the flame is blue, roaring and hottest (≈1500 °C just above the tip of the inner cone).',
    },
    {
      uz: '**Gorelkani yoqish tartibi:** havo teshigini yoping → gaz ventilini oching → darhol (5 soniya ichida) o‘t oldirgichni gorelka og‘ziga keltirib yoqing → havo teshigini ochib, alangani ko‘k qiling. O‘chirish uchun gaz ventilini to‘liq yoping. Yonib turgan gorelkani hech qachon qarovsiz qoldirmang.',
      ru: '**Порядок зажигания:** закройте воздушное отверстие → откройте газовый вентиль → сразу (в течение 5 секунд) поднесите пьезозажигалку к трубке горелки и зажгите → откройте воздушное отверстие, чтобы пламя стало голубым. Чтобы погасить горелку, полностью закройте вентиль. Никогда не оставляйте горящую горелку без присмотра.',
      en: '**Lighting order:** close the air hole → open the gas valve → at once (within 5 seconds) bring the igniter to the top of the barrel and spark it → open the air hole to get a blue flame. To turn the burner off, close the gas valve fully. Never leave a lit burner unattended.',
    },
  ],
  equations: ['CH₄ + 2O₂ → CO₂ + 2H₂O'],
  bench: [
    { id: 'coat', kind: 'labCoat', x: 20, y: 620 },
    { id: 'goggles', kind: 'goggles', x: 150, y: 700 },
    { id: 'gloves', kind: 'gloves', x: 280, y: 670 },
    { id: 'tripod', kind: 'tripod', x: 400, y: 560 },
    { id: 'burner', kind: 'bunsenBurner', x: 420, y: 600 }, // under the tripod: flameTip (local x 70) at x 490 = tripod top
    { id: 'igniter', kind: 'igniter', x: 590, y: 570 },
    { id: 'beaker', kind: 'beaker', x: 640, y: 610, contents: [{ substance: 'water', ml: 50 }] },
    { id: 'thermo', kind: 'thermometer', x: 688, y: 447, attachedTo: { id: 'beaker', anchor: 'mouth' } },
    { id: 'tongs', kind: 'tongs', x: 770, y: 520 },
    { id: 'rack', kind: 'testTubeRack', x: 840, y: 610 },
    { id: 'tube1', kind: 'testTube', x: 848, y: 505, attachedTo: { id: 'rack', anchor: 'slot1' } },
    { id: 'dropper', kind: 'dropper', x: 855, y: 350, attachedTo: { id: 'tube1', anchor: 'mouth' } },
  ],
  reagents: ['water'],
  steps: [
    {
      id: 'ppe',
      title: { uz: 'Himoya vositalarini kiying', ru: 'Наденьте средства защиты', en: 'Put on protective equipment' },
      instruction: {
        uz: 'Laboratoriya xalati, himoya ko‘zoynagi va qo‘lqopni kiying — ularni yon paneldagi SHHV joyiga sudrab olib boring.',
        ru: 'Наденьте лабораторный халат, защитные очки и перчатки — перетащите их в ячейку СИЗ на боковой панели.',
        en: 'Put on the lab coat, safety goggles and gloves — drag them onto the PPE slot in the side panel.',
      },
      safety: [
        { uz: 'Albatta xalat tugmalarini qadang va uzun sochni yig‘ib bog‘lang.', ru: 'Обязательно застегните халат и соберите длинные волосы.', en: 'Always button up the lab coat and tie back long hair.' },
        { uz: 'Hech qachon laboratoriyada ovqatlanmang va ichimlik ichmang.', ru: 'Никогда не ешьте и не пейте в лаборатории.', en: 'Never eat or drink in the lab.' },
      ],
      hint: {
        uz: 'Buyumlarni bittadan SHHV joyiga olib boring yoki “Kiyish” tugmasini bosing. Kiyilgan buyum xira ko‘rinadi.',
        ru: 'Перетаскивайте предметы по одному в ячейку СИЗ или нажмите «Надеть». Надетый предмет становится бледным.',
        en: 'Drag the items one by one onto the PPE slot or press “Put on”. A worn item looks faded.',
      },
      observation: {
        uz: 'Siz himoyalandingiz: ko‘zoynak ko‘zni sachrashdan, xalat kiyimni, qo‘lqop qo‘lni kimyoviy moddalardan saqlaydi.',
        ru: 'Вы защищены: очки берегут глаза от брызг, халат — одежду, перчатки — руки от химических веществ.',
        en: 'You are protected: the goggles guard your eyes from splashes, the coat your clothes and the gloves your hands from chemicals.',
      },
      goal: { type: 'wear', items: ['labCoat', 'goggles', 'gloves'] },
    },
    {
      id: 'inspect-main',
      title: { uz: 'Asosiy asboblar bilan tanishing', ru: 'Познакомьтесь с основным оборудованием', en: 'Get to know the main tools' },
      instruction: {
        uz: 'Gaz gorelka, o‘t oldirgich, uchoyoq, kimyoviy stakan, termometr va qisqich ustida kursorni ushlab turing va ma’lumot oynasini o‘qing.',
        ru: 'Наведите курсор на газовую горелку, пьезозажигалку, треножник, химический стакан, термометр и щипцы и прочитайте карточку каждого.',
        en: 'Hover over the Bunsen burner, igniter, tripod, beaker, thermometer and tongs and read the inspector card for each.',
      },
      safety: [
        { uz: 'Hech qachon notanish asbobni ishlatmang — avval uning vazifasini bilib oling.', ru: 'Никогда не пользуйтесь незнакомым прибором — сначала узнайте, для чего он.', en: 'Never use an unfamiliar tool — first find out what it is for.' },
        { uz: 'Albatta shisha idishni ehtiyot bilan ushlang; darz ketgan idishni ishlatmang.', ru: 'Обращайтесь со стеклом осторожно; не пользуйтесь посудой с трещинами.', en: 'Always handle glassware with care; never use cracked glassware.' },
      ],
      hint: {
        uz: 'Sensorli ekranda buyumni bosib turing. Klaviaturada buyumlar orasida Tab tugmasi bilan o‘ting.',
        ru: 'На сенсорном экране нажмите и удерживайте предмет. С клавиатуры переходите между предметами клавишей Tab.',
        en: 'On a touch screen, press and hold an item. With a keyboard, move between items with Tab.',
      },
      observation: {
        uz: 'Gorelka issiqlik beradi, o‘t oldirgich uni yoqadi, uchoyoq idishni alanga ustida tutadi, termometr haroratni o‘lchaydi, qisqich esa issiq idishni olish uchun kerak.',
        ru: 'Горелка даёт тепло, пьезозажигалка её зажигает, треножник держит сосуд над пламенем, термометр измеряет температуру, а щипцы нужны, чтобы брать горячую посуду.',
        en: 'The burner gives heat, the igniter lights it, the tripod holds a vessel above the flame, the thermometer measures temperature and the tongs are for picking up hot glassware.',
      },
      goal: { type: 'inspect', kinds: ['bunsenBurner', 'igniter', 'tripod', 'beaker', 'thermometer', 'tongs'] },
    },
    {
      id: 'inspect-small',
      title: { uz: 'Probirka va tomizgich bilan tanishing', ru: 'Познакомьтесь с пробиркой и пипеткой', en: 'Get to know the test tube and dropper' },
      instruction: {
        uz: 'Probirka, probirka tagligi va tomizgich ustida kursorni ushlab turing.',
        ru: 'Наведите курсор на пробирку, штатив для пробирок и пипетку.',
        en: 'Hover over the test tube, the test-tube rack and the dropper.',
      },
      safety: [
        { uz: 'Probirkani faqat taglikda yoki qisqichda saqlang — stolga yotqizsangiz, dumalab tushib sinadi.', ru: 'Держите пробирку только в штативе или в держателе — на столе она скатится и разобьётся.', en: 'Keep a test tube only in the rack or in a holder — on the bench it rolls off and breaks.' },
      ],
      hint: {
        uz: 'Tomizgich probirka ichida turibdi, probirka esa taglikning birinchi uyasida.',
        ru: 'Пипетка стоит в пробирке, а пробирка — в первом гнезде штатива.',
        en: 'The dropper stands in the test tube, and the tube sits in the first hole of the rack.',
      },
      observation: {
        uz: 'Probirkada oz miqdordagi moddalar bilan tajriba qilinadi, taglik probirkalarni tik ushlaydi, tomizgich esa suyuqlikni tomchilab qo‘shadi (1 tomchi ≈ 0,05 ml).',
        ru: 'В пробирке проводят опыты с малыми количествами веществ, штатив держит пробирки вертикально, а пипетка добавляет жидкость по каплям (1 капля ≈ 0,05 мл).',
        en: 'Test tubes are for experiments with small amounts, the rack holds them upright and the dropper adds liquid drop by drop (1 drop ≈ 0.05 mL).',
      },
      goal: { type: 'inspect', kinds: ['testTube', 'testTubeRack', 'dropper'] },
    },
    {
      id: 'beaker-on-tripod',
      title: { uz: 'Stakanni uchoyoqqa qo‘ying', ru: 'Поставьте стакан на треножник', en: 'Put the beaker on the tripod' },
      instruction: {
        uz: 'Suvli kimyoviy stakanni sudrab, uchoyoqdagi sim to‘r ustiga qo‘ying.',
        ru: 'Перетащите химический стакан с водой на металлическую сетку треножника.',
        en: 'Drag the beaker of water onto the wire gauze on the tripod.',
      },
      safety: [
        { uz: 'Bo‘sh shisha idishni hech qachon qizdirmang — stakanda suv bo‘lishi kerak.', ru: 'Никогда не нагревайте пустую стеклянную посуду — поэтому в стакане есть вода.', en: 'Never heat empty glassware — that is why the beaker contains water.' },
        { uz: 'Albatta idishni sim to‘rning o‘rtasiga qo‘ying, aks holda u ag‘darilishi mumkin.', ru: 'Обязательно ставьте сосуд в центр сетки, иначе он может опрокинуться.', en: 'Always put the vessel in the centre of the gauze, otherwise it may tip over.' },
      ],
      hint: {
        uz: 'Stakanni uchoyoqning yuqori qismiga yaqinlashtiring — u o‘z joyiga o‘zi tushadi. Termometr stakan bilan birga ko‘chadi.',
        ru: 'Поднесите стакан к верху треножника — он сам встанет на место. Термометр переместится вместе со стаканом.',
        en: 'Bring the beaker close to the top of the tripod — it snaps into place. The thermometer moves together with the beaker.',
      },
      observation: {
        uz: 'Stakan sim to‘r ustida barqaror turibdi. Sim to‘r alanga issiqligini idish tagiga bir tekis taqsimlaydi va shishani yorilishdan saqlaydi.',
        ru: 'Стакан устойчиво стоит на сетке. Сетка равномерно распределяет тепло пламени по дну и защищает стекло от растрескивания.',
        en: 'The beaker stands firmly on the gauze. The gauze spreads the heat of the flame evenly over the bottom and protects the glass from cracking.',
      },
      goal: { type: 'place', kind: 'beaker', on: 'tripod', anchor: 'top' },
    },
    {
      id: 'gas-on',
      title: { uz: 'Gazni oching', ru: 'Откройте газ', en: 'Turn on the gas' },
      instruction: {
        uz: 'Havo teshigi yopiqligini tekshiring, so‘ng gorelkaning gaz ventilini oching.',
        ru: 'Проверьте, что воздушное отверстие закрыто, затем откройте газовый вентиль горелки.',
        en: 'Check that the air hole is closed, then open the gas valve of the burner.',
      },
      safety: [
        { uz: 'Gazni ochgach, 5 soniya ichida yoqing; yonmasa, ventilni yoping va xonani shamollating.', ru: 'Зажгите газ в течение 5 секунд; если он не зажёгся, закройте вентиль и проветрите помещение.', en: 'Light the gas within 5 seconds; if it does not light, close the valve and air the room.' },
        { uz: 'Gaz hidini sezsangiz, darhol ventilni yoping va o‘qituvchiga xabar bering.', ru: 'Почувствовали запах газа — сразу закройте вентиль и сообщите учителю.', en: 'If you smell gas, close the valve at once and tell your teacher.' },
      ],
      hint: {
        uz: 'Gorelka asosidagi ventil dastagini bosing. Gaz ochilganda shivillagan ovoz eshitiladi.',
        ru: 'Нажмите на ручку вентиля у основания горелки. Открытый газ шипит.',
        en: 'Click the valve knob at the base of the burner. You will hear the gas hiss.',
      },
      observation: {
        uz: 'Gaz shlang orqali gorelkaga oqmoqda. Metan rangsiz, uni ko‘rib bo‘lmaydi — uni darhol yoqish kerak.',
        ru: 'Газ поступает по шлангу в горелку. Метан бесцветен и невидим — его нужно сразу зажечь.',
        en: 'Gas is flowing through the hose into the burner. Methane is colourless and invisible — light it straight away.',
      },
      goal: { type: 'burner', state: 'gasOn' },
    },
    {
      id: 'light',
      title: { uz: 'Gorelkani yoqing', ru: 'Зажгите горелку', en: 'Light the burner' },
      instruction: {
        uz: 'O‘t oldirgichni gorelka og‘ziga yaqinlashtiring va uchqun chiqarish uchun bosing.',
        ru: 'Поднесите пьезозажигалку к верху трубки горелки и нажмите, чтобы высечь искру.',
        en: 'Bring the igniter to the top of the burner barrel and click to make a spark.',
      },
      safety: [
        { uz: 'Hech qachon gorelka ustiga egilmang; yoqayotganda boshingizni chetda tuting.', ru: 'Никогда не наклоняйтесь над горелкой; при зажигании держите голову в стороне.', en: 'Never lean over the burner; keep your head to one side when lighting it.' },
        { uz: 'Albatta himoya ko‘zoynagida yoqing.', ru: 'Зажигайте горелку только в защитных очках.', en: 'Always wear safety goggles when lighting the burner.' },
      ],
      hint: {
        uz: 'O‘t oldirgich uchini gorelka og‘ziga deyarli tekkizing, so‘ng bosing. Gaz ochiq bo‘lishi kerak.',
        ru: 'Поднесите кончик зажигалки почти вплотную к трубке горелки и нажмите. Газ должен быть открыт.',
        en: 'Hold the igniter tip right next to the top of the barrel, then click. The gas must be on.',
      },
      observation: {
        uz: 'Sariq, nurli alanga yondi. Havo teshigi yopiq — gazga havo kam aralashadi, yonish to‘liq emas, cho‘g‘langan qurum zarralari sariq nur sochadi.',
        ru: 'Загорелось жёлтое светящееся пламя. Воздушное отверстие закрыто — воздуха мало, горение неполное, и раскалённые частицы сажи светятся жёлтым.',
        en: 'A yellow, luminous flame appears. The air hole is closed — little air mixes with the gas, burning is incomplete and glowing soot particles give the yellow light.',
      },
      goal: { type: 'burner', state: 'lit' },
    },
    {
      id: 'blue-flame',
      title: { uz: 'Ko‘k alanga hosil qiling', ru: 'Получите голубое пламя', en: 'Make a blue flame' },
      instruction: {
        uz: 'Havo teshigini asta-sekin oching — alanga ko‘k va shovqinli bo‘lsin.',
        ru: 'Постепенно откройте воздушное отверстие, пока пламя не станет голубым и гудящим.',
        en: 'Slowly open the air hole until the flame turns blue and roars.',
      },
      safety: [
        { uz: 'Ko‘k alanga yaxshi ko‘rinmaydi — hech qachon qo‘lingizni gorelka ustidan o‘tkazmang.', ru: 'Голубое пламя плохо видно — никогда не проносите руку над горелкой.', en: 'The blue flame is hard to see — never pass your hand over the burner.' },
        { uz: 'Qizdirmayotgan paytda havo teshigini yopib qo‘ying — sariq alanga yaxshi ko‘rinadi.', ru: 'Когда не нагреваете, закройте отверстие — жёлтое пламя хорошо заметно.', en: 'When you are not heating, close the air hole — the yellow flame is easy to see.' },
      ],
      hint: {
        uz: 'Gorelka trubkasidagi havo halqasini bosing — har bosishda teshik kengroq ochiladi.',
        ru: 'Нажимайте на кольцо-регулятор на трубке горелки — с каждым нажатием отверстие открывается шире.',
        en: 'Click the collar on the burner barrel — each click opens the air hole wider.',
      },
      observation: {
        uz: 'Alanga ko‘k bo‘ldi, ichida och ko‘k konus ko‘rinmoqda. Havo yetarli — metan to‘liq yonadi; eng issiq joy ichki konus uchidan sal yuqorida (≈1500 °C).',
        ru: 'Пламя стало голубым, внутри виден светло-синий конус. Воздуха достаточно — метан сгорает полностью; самая горячая точка чуть выше вершины внутреннего конуса (≈1500 °C).',
        en: 'The flame is now blue with a pale blue inner cone. There is enough air, so methane burns completely; the hottest point is just above the tip of the inner cone (≈1500 °C).',
      },
      goal: { type: 'burner', state: 'blueFlame' },
    },
    {
      id: 'off',
      title: { uz: 'Gorelkani o‘chiring', ru: 'Погасите горелку', en: 'Turn off the burner' },
      instruction: {
        uz: 'Gaz ventilini to‘liq yopib, gorelkani o‘chiring.',
        ru: 'Полностью закройте газовый вентиль, чтобы погасить горелку.',
        en: 'Close the gas valve fully to turn off the burner.',
      },
      safety: [
        { uz: 'Hech qachon yonib turgan gorelkani qarovsiz qoldirmang.', ru: 'Никогда не оставляйте горящую горелку без присмотра.', en: 'Never leave a lit burner unattended.' },
        { uz: 'O‘chirilgan gorelka, uchoyoq va stakan hali issiq — ularni qo‘l bilan ushlamang.', ru: 'Погашенная горелка, треножник и стакан ещё горячие — не трогайте их руками.', en: 'The burner, tripod and beaker stay hot after the flame is out — do not touch them.' },
      ],
      hint: {
        uz: 'Gaz ventili dastagini yana bir marta bosing.',
        ru: 'Ещё раз нажмите на ручку газового вентиля.',
        en: 'Click the gas valve knob once more.',
      },
      observation: {
        uz: 'Gaz oqimi to‘xtadi va alanga o‘chdi. Yonish uchun yoqilg‘i, kislorod va issiqlik kerak — yoqilg‘ini to‘xtatish alangani o‘chirishning eng xavfsiz yo‘li.',
        ru: 'Подача газа прекратилась, и пламя погасло. Для горения нужны топливо, кислород и тепло — перекрыть топливо самый безопасный способ погасить пламя.',
        en: 'The gas flow stopped and the flame went out. Burning needs fuel, oxygen and heat — shutting off the fuel is the safest way to put a flame out.',
      },
      goal: { type: 'burner', state: 'off' },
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
        { uz: 'Albatta ish joyini tartibga keltiring va qo‘lingizni sovunlab yuving.', ru: 'Обязательно приведите рабочее место в порядок и вымойте руки с мылом.', en: 'Always tidy your workplace and wash your hands with soap.' },
      ],
      hint: {
        uz: 'Ikkilansangiz, “Nazariya” bo‘limini qayta o‘qing.',
        ru: 'Если сомневаетесь, перечитайте вкладку «Теория».',
        en: 'If unsure, re-read the “Theory” tab.',
      },
      observation: {
        uz: 'Tabriklaymiz! Siz laboratoriyada xavfsiz ishlash asoslarini o‘zlashtirdingiz.',
        ru: 'Поздравляем! Вы освоили основы безопасной работы в лаборатории.',
        en: 'Well done! You have learned the basics of working safely in the lab.',
      },
      goal: { type: 'quizPassed' },
    },
  ],
  quiz: [
    {
      id: 'q1',
      question: { uz: 'Tajribani boshlashdan oldin birinchi navbatda nima qilinadi?', ru: 'Что нужно сделать в первую очередь перед началом опыта?', en: 'What must you do first before starting an experiment?' },
      options: [
        { uz: 'Gorelkani yoqish', ru: 'Зажечь горелку', en: 'Light the burner' },
        { uz: 'Ko‘zoynak, xalat va qo‘lqopni kiyish', ru: 'Надеть очки, халат и перчатки', en: 'Put on goggles, a lab coat and gloves' },
        { uz: 'Reaktivlarni hidlab ko‘rish', ru: 'Понюхать реактивы', en: 'Smell the reagents' },
        { uz: 'Idishlarni yuvish', ru: 'Вымыть посуду', en: 'Wash the glassware' },
      ],
      correct: 1,
      explanation: {
        uz: 'SHHV tajriba boshlanishidan oldin kiyiladi: sachrash yoki alanga istalgan paytda bo‘lishi mumkin.',
        ru: 'СИЗ надевают до начала опыта: брызги или пламя возможны в любой момент.',
        en: 'PPE goes on before the experiment starts: a splash or a flame can happen at any moment.',
      },
    },
    {
      id: 'q2',
      question: { uz: 'Gaz gorelkaning qaysi alangasi eng issiq?', ru: 'Какое пламя газовой горелки самое горячее?', en: 'Which Bunsen burner flame is the hottest?' },
      options: [
        { uz: 'Sariq nurli alanga (havo teshigi yopiq)', ru: 'Жёлтое светящееся (отверстие закрыто)', en: 'Yellow luminous flame (air hole closed)' },
        { uz: 'Ko‘k alanga (havo teshigi ochiq)', ru: 'Голубое пламя (отверстие открыто)', en: 'Blue flame (air hole open)' },
        { uz: 'Ikkalasi bir xil', ru: 'Они одинаковые', en: 'Both are the same' },
        { uz: 'Qizil alanga', ru: 'Красное пламя', en: 'A red flame' },
      ],
      correct: 1,
      explanation: {
        uz: 'Havo teshigi ochiq bo‘lsa, gaz to‘liq yonadi: ko‘k alanga ≈1500 °C gacha qiziydi, sariq alanga esa ≈1000 °C atrofida va qurum chiqaradi.',
        ru: 'При открытом отверстии газ сгорает полностью: голубое пламя нагревается до ≈1500 °C, а жёлтое — около 1000 °C и коптит.',
        en: 'With the air hole open the gas burns completely: the blue flame reaches ≈1500 °C, while the yellow one is about 1000 °C and sooty.',
      },
    },
    {
      id: 'q3',
      question: { uz: 'Gaz gorelkani yoqishning to‘g‘ri tartibi qaysi?', ru: 'Каков правильный порядок зажигания горелки?', en: 'What is the correct order for lighting a Bunsen burner?' },
      options: [
        { uz: 'Havo teshigini yopish → gazni ochish → darhol yoqish', ru: 'Закрыть отверстие → открыть газ → сразу зажечь', en: 'Close the air hole → turn on the gas → light at once' },
        { uz: 'Gazni ochish → 1 daqiqa kutish → yoqish', ru: 'Открыть газ → подождать 1 минуту → зажечь', en: 'Turn on the gas → wait 1 minute → light' },
        { uz: 'Havo teshigini to‘liq ochish → gazni ochish → yoqish', ru: 'Полностью открыть отверстие → открыть газ → зажечь', en: 'Open the air hole fully → turn on the gas → light' },
        { uz: 'Gazni ochish → gorelka ustiga egilib tekshirish → yoqish', ru: 'Открыть газ → наклониться и проверить → зажечь', en: 'Turn on the gas → lean over to check → light' },
      ],
      correct: 0,
      explanation: {
        uz: 'Havo teshigi yopiq bo‘lsa, gorelka oson yonadi, alanga ko‘rinadi va trubka ichiga “sakrab” o‘tmaydi. Yonmagan gaz uzoq oqsa, portlovchi aralashma hosil bo‘ladi.',
        ru: 'С закрытым отверстием горелка легко зажигается, пламя видно и не «проскакивает» внутрь трубки. Если газ долго идёт незажжённым, образуется взрывоопасная смесь.',
        en: 'With the air hole closed the burner lights easily, the flame is visible and cannot strike back down the barrel. Unlit gas flowing for long forms an explosive mixture.',
      },
    },
    {
      id: 'q4',
      question: { uz: 'Qizdirilgan stakanni qanday olish kerak?', ru: 'Как нужно брать нагретый стакан?', en: 'How should you pick up a heated beaker?' },
      options: [
        { uz: 'Nitril qo‘lqopdagi qo‘l bilan', ru: 'Рукой в нитриловой перчатке', en: 'With a hand in a nitrile glove' },
        { uz: 'Qisqich bilan', ru: 'Щипцами', en: 'With tongs' },
        { uz: 'Ho‘l latta bilan', ru: 'Мокрой тряпкой', en: 'With a wet cloth' },
        { uz: 'Termometrdan ushlab', ru: 'Держась за термометр', en: 'By holding the thermometer' },
      ],
      correct: 1,
      explanation: {
        uz: 'Issiq shisha tashqi ko‘rinishidan sovuq shishadan farq qilmaydi, ammo qattiq kuydiradi. Nitril qo‘lqop issiqdan himoya qilmaydi, ho‘l latta esa bug‘ bilan kuydiradi.',
        ru: 'Горячее стекло выглядит так же, как холодное, но сильно обжигает. Нитриловые перчатки не защищают от жара, а мокрая тряпка обжигает паром.',
        en: 'Hot glass looks just like cold glass but burns badly. Nitrile gloves do not protect from heat, and a wet cloth scalds you with steam.',
      },
    },
    {
      id: 'q5',
      question: { uz: 'Ko‘zga kimyoviy modda sachrasa, nima qilish kerak?', ru: 'Что делать, если химическое вещество попало в глаз?', en: 'What should you do if a chemical splashes into your eye?' },
      options: [
        { uz: 'Ko‘zni ishqalash', ru: 'Потереть глаз', en: 'Rub the eye' },
        { uz: 'Kamida 15 daqiqa suv bilan yuvish va o‘qituvchiga aytish', ru: 'Промывать водой не менее 15 минут и сказать учителю', en: 'Rinse with water for at least 15 minutes and tell the teacher' },
        { uz: 'Hech narsa qilmaslik — o‘zi o‘tib ketadi', ru: 'Ничего не делать — само пройдёт', en: 'Do nothing — it will pass' },
        { uz: 'Ko‘zni yopib, ishni davom ettirish', ru: 'Закрыть глаз и продолжить работу', en: 'Close the eye and carry on working' },
      ],
      correct: 1,
      explanation: {
        uz: 'Ko‘p miqdordagi toza suv moddani yuvib, suyultiradi. Ishqalash zararni kuchaytiradi; o‘qituvchi birinchi yordam ko‘rsatadi.',
        ru: 'Большое количество чистой воды смывает и разбавляет вещество. Трение усиливает повреждение; учитель окажет первую помощь.',
        en: 'Plenty of clean water washes the chemical away and dilutes it. Rubbing makes the damage worse; the teacher will give first aid.',
      },
    },
  ],
  formulas: [
    {
      formula: 'CH₄',
      meaning: {
        uz: 'Metan — tabiiy gazning asosiy qismi. Molekulasida 1 ta uglerod (C) va 4 ta vodorod (H) atomi bor.',
        ru: 'Метан — основная часть природного газа. В его молекуле 1 атом углерода (C) и 4 атома водорода (H).',
        en: 'Methane is the main part of natural gas. Its molecule has 1 carbon (C) atom and 4 hydrogen (H) atoms.',
      },
    },
    {
      formula: 'Mr(CH₄) = 12 + 4 · 1 = 16',
      meaning: {
        uz: 'Mr — nisbiy molekulyar massa, atomlarning nisbiy atom massalari (Ar) yig‘indisi: Ar(C) = 12, Ar(H) = 1.',
        ru: 'Mr — относительная молекулярная масса, сумма относительных атомных масс (Ar) атомов: Ar(C) = 12, Ar(H) = 1.',
        en: 'Mr — relative molecular mass, the sum of the relative atomic masses (Ar) of the atoms: Ar(C) = 12, Ar(H) = 1.',
      },
    },
    {
      formula: 'n = m / M',
      meaning: {
        uz: 'n — modda miqdori (mol), m — massa (g), M — molyar massa (g/mol). CH₄ + 2O₂ → CO₂ + 2H₂O bo‘yicha 1 mol metan yonganda 1 mol CO₂ va 2 mol suv hosil bo‘ladi.',
        ru: 'n — количество вещества (моль), m — масса (г), M — молярная масса (г/моль). По уравнению CH₄ + 2O₂ → CO₂ + 2H₂O при сгорании 1 моль метана образуются 1 моль CO₂ и 2 моль воды.',
        en: 'n — amount of substance (mol), m — mass (g), M — molar mass (g/mol). By CH₄ + 2O₂ → CO₂ + 2H₂O, burning 1 mol of methane gives 1 mol of CO₂ and 2 mol of water.',
      },
    },
  ],
  homework: [
    {
      id: 'hw1',
      kind: 'choice',
      question: {
        uz: 'Gaz ventilini ochdingiz, lekin gorelka 5 soniya ichida yonmadi. Nima qilish kerak?',
        ru: 'Вы открыли газовый вентиль, но горелка не зажглась за 5 секунд. Что нужно сделать?',
        en: 'You opened the gas valve but the burner did not light within 5 seconds. What should you do?',
      },
      options: [
        { uz: 'Ventilni ochiq qoldirib, yoqishga urinishda davom etish', ru: 'Оставить вентиль открытым и продолжать попытки', en: 'Leave the valve open and keep trying' },
        { uz: 'Ventilni yopish, gaz tarqalguncha kutish va qaytadan tartib bilan yoqish', ru: 'Закрыть вентиль, подождать, пока газ рассеется, и зажечь заново по порядку', en: 'Close the valve, wait for the gas to clear and light it again in the right order' },
        { uz: 'Gorelka ustiga egilib, gaz chiqayotganini tekshirish', ru: 'Наклониться над горелкой и проверить, идёт ли газ', en: 'Lean over the burner to check whether gas is coming out' },
        { uz: 'Gorelkaga yonib turgan qog‘oz tashlash', ru: 'Бросить в горелку горящую бумагу', en: 'Drop a burning piece of paper onto the burner' },
      ],
      correct: 1,
      explanation: {
        uz: 'Ochiq ventildan chiqqan gaz havo bilan portlovchi aralashma hosil qiladi. Avval ventilni yoping, gaz tarqalsin, so‘ng havo teshigi yopiq holda qayta yoqing.',
        ru: 'Газ из открытого вентиля образует с воздухом взрывоопасную смесь. Сначала закройте вентиль, дайте газу рассеяться, затем зажгите снова при закрытом воздушном отверстии.',
        en: 'Gas from an open valve forms an explosive mixture with air. Close the valve first, let the gas clear, then light the burner again with the air hole closed.',
      },
    },
    {
      id: 'hw2',
      kind: 'choice',
      question: {
        uz: 'Havo teshigi yopiq bo‘lsa, nega gorelka alangasi sariq bo‘lib, idishni qurum bilan qoraytiradi?',
        ru: 'Почему при закрытом воздушном отверстии пламя горелки жёлтое и покрывает посуду сажей?',
        en: 'Why is the burner flame yellow and sooty when the air hole is closed?',
      },
      options: [
        { uz: 'Gazga kislorod juda ko‘p aralashgan', ru: 'К газу примешано слишком много кислорода', en: 'The gas is mixed with too much oxygen' },
        { uz: 'Havo yetishmaydi: metan to‘liq yonmaydi va qurum (uglerod) zarralari hosil bo‘ladi', ru: 'Не хватает воздуха: метан сгорает не полностью и образуются частицы сажи (углерода)', en: 'There is not enough air: the methane burns incompletely and soot (carbon) particles form' },
        { uz: 'Alanga juda issiq', ru: 'Пламя слишком горячее', en: 'The flame is too hot' },
        { uz: 'Gorelka ho‘l', ru: 'Горелка мокрая', en: 'The burner is wet' },
      ],
      correct: 1,
      explanation: {
        uz: 'To‘liq yonish uchun 1 mol CH₄ ga 2 mol O₂ kerak. Kislorod kam bo‘lsa, uglerodning bir qismi qurum bo‘lib qoladi; cho‘g‘langan qurum zarralari sariq nur sochadi.',
        ru: 'Для полного сгорания на 1 моль CH₄ нужно 2 моль O₂. Если кислорода мало, часть углерода остаётся в виде сажи; раскалённые частицы сажи светятся жёлтым.',
        en: 'Complete burning needs 2 mol of O₂ for every 1 mol of CH₄. With too little oxygen part of the carbon is left as soot, and the glowing soot particles shine yellow.',
      },
    },
    {
      id: 'hw3',
      kind: 'number',
      question: {
        uz: 'Metan CH₄ ning nisbiy molekulyar massasini hisoblang (Ar: C = 12, H = 1).',
        ru: 'Вычислите относительную молекулярную массу метана CH₄ (Ar: C = 12, H = 1).',
        en: 'Calculate the relative molecular mass of methane, CH₄ (Ar: C = 12, H = 1).',
      },
      answer: 16,
      tolerance: 0.5,
      explanation: {
        uz: 'Mr(CH₄) = 12 + 4 · 1 = 16',
        ru: 'Mr(CH₄) = 12 + 4 · 1 = 16',
        en: 'Mr(CH₄) = 12 + 4 · 1 = 16',
      },
    },
    {
      id: 'hw4',
      kind: 'number',
      question: {
        uz: 'Gorelkada 8 g metan to‘liq yondi. Necha gramm suv hosil bo‘ladi? (CH₄ + 2O₂ → CO₂ + 2H₂O; M(CH₄) = 16 g/mol, M(H₂O) = 18 g/mol)',
        ru: 'В горелке полностью сгорело 8 г метана. Сколько граммов воды образуется? (CH₄ + 2O₂ → CO₂ + 2H₂O; M(CH₄) = 16 г/моль, M(H₂O) = 18 г/моль)',
        en: '8 g of methane burned completely in the burner. How many grams of water form? (CH₄ + 2O₂ → CO₂ + 2H₂O; M(CH₄) = 16 g/mol, M(H₂O) = 18 g/mol)',
      },
      answer: 18,
      unit: 'g',
      tolerance: 0.2,
      explanation: {
        uz: 'n(CH₄) = 8 / 16 = 0,5 mol; tenglama bo‘yicha n(H₂O) = 2 · 0,5 = 1 mol; m(H₂O) = 1 · 18 = 18 g. Shu suv bug‘i sovuq stakan tagida tuman bo‘lib ko‘rinadi.',
        ru: 'n(CH₄) = 8 / 16 = 0,5 моль; по уравнению n(H₂O) = 2 · 0,5 = 1 моль; m(H₂O) = 1 · 18 = 18 г. Этот водяной пар и запотевает на холодном дне стакана.',
        en: 'n(CH₄) = 8 / 16 = 0.5 mol; by the equation n(H₂O) = 2 · 0.5 = 1 mol; m(H₂O) = 1 · 18 = 18 g. This water vapour is what mists up the cold bottom of a beaker.',
      },
    },
    {
      id: 'hw5',
      kind: 'open',
      question: {
        uz: 'Yonish uchun qanday uchta shart kerak? Nega gorelkani gaz ventilini yopib o‘chirish eng xavfsiz usul?',
        ru: 'Какие три условия нужны для горения? Почему гасить горелку, закрывая газовый вентиль, — самый безопасный способ?',
        en: 'What three things does burning need? Why is closing the gas valve the safest way to turn a burner off?',
      },
      sample: {
        uz: 'Yonish uchun yoqilg‘i (metan), kislorod (havo) va yetarli issiqlik kerak; bittasi yo‘qolsa, alanga o‘chadi. Ventil yopilganda yoqilg‘i kelishi to‘xtaydi va alanga darhol o‘chadi, gaz esa xonaga chiqmaydi. Puflash yoki alangani boshqa yo‘l bilan o‘chirish gazni ochiq qoldiradi — gaz to‘planib, portlash xavfi tug‘iladi.',
        ru: 'Для горения нужны горючее (метан), кислород (воздух) и достаточная температура; если убрать одно из них, пламя гаснет. При закрытии вентиля прекращается подача горючего, пламя сразу гаснет, а газ не выходит в помещение. Если задуть пламя или погасить его иначе, газ останется открытым — он накапливается, и возникает опасность взрыва.',
        en: 'Burning needs a fuel (methane), oxygen (air) and enough heat; take away any one and the flame goes out. Closing the valve stops the fuel, so the flame goes out at once and no gas escapes into the room. Blowing the flame out or putting it out another way leaves the gas on — it builds up and could explode.',
      },
    },
  ],
}
