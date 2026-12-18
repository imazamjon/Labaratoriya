/**
 * Lesson 5 — Making water: burning hydrogen. TZ: docs/content/lesson-5-water-synthesis.md
 * Bench: stage 1600×900, bench top y = 760 (resting item: y = 760 − h). Items use x 0–1100.
 * Cylinders on the left, burner on the far right (no flame near hydrogen). Tube capacity 25 mL:
 * 2/3 H₂ ≈ 16.7 mL + 1/3 O₂ ≈ 8.3 mL (goals: ≥ 12 mL H₂, ≥ 5 mL O₂ — tolerant to imprecise filling).
 * 16.7 mL H₂ at 22 °C = 0.69 mmol → 0.69 mmol H₂O ≈ 0.012 g; heat released ≈ 0.17 kJ.
 */
import type { Lesson } from '../../../contracts/types'

export const waterSynthesis: Lesson = {
  id: 'water-synthesis',
  order: 15,
  grade: 7,
  title: { uz: 'Suv hosil bo‘lishi: vodorodning yonishi', ru: 'Образование воды: горение водорода', en: 'Making water: burning hydrogen' },
  summary: {
    uz: 'Probirkani vodorod va kislorod aralashmasi (2 : 1) bilan to‘ldirib, yonayotgan cho‘p bilan yondirasiz: “paq” ovozi chiqadi va suv tomchilari hosil bo‘ladi.',
    ru: 'Заполните пробирку смесью водорода и кислорода (2 : 1) и подожгите горящей лучиной: раздастся хлопок и появятся капли воды.',
    en: 'Fill a test tube with a 2 : 1 mixture of hydrogen and oxygen and ignite it with a burning splint: you hear a pop and see droplets of water.',
  },
  goals: [
    { uz: 'Vodorod va kislorod xossalarini bilish', ru: 'Знать свойства водорода и кислорода', en: 'Know the properties of hydrogen and oxygen' },
    { uz: 'Vodorodning yonishini kuzatish va tenglamasini yozish', ru: 'Наблюдать горение водорода и записывать уравнение', en: 'Observe hydrogen burning and write the equation' },
    { uz: 'Reaksiya mahsuloti suv ekanini isbotlash', ru: 'Доказать, что продукт реакции — вода', en: 'Show that the product of the reaction is water' },
    { uz: 'Qaldiroq gaz bilan xavfsiz ishlash qoidalarini bilish', ru: 'Знать правила безопасной работы с гремучим газом', en: 'Know the rules for handling oxyhydrogen safely' },
  ],
  durationMin: 20,
  level: 'advanced',
  theory: [
    {
      uz: '**Vodorod (H₂)** — eng yengil gaz (havodan ≈14 marta yengil), rangsiz va hidsiz. U kislorodda yonib, faqat suv hosil qiladi — shuning uchun uni “ekologik toza yoqilg‘i” deyishadi.',
      ru: '**Водород (H₂)** — самый лёгкий газ (в ≈14 раз легче воздуха), без цвета и запаха. Он сгорает в кислороде, образуя только воду, — поэтому его называют «экологически чистым топливом».',
      en: '**Hydrogen (H₂)** is the lightest gas (about 14 times lighter than air), colourless and odourless. It burns in oxygen to form only water — that is why it is called a “clean fuel”.',
    },
    {
      uz: '**Qaldiroq gaz.** Vodorod va kislorodning 2 : 1 hajmiy nisbatdagi aralashmasi yondirilganda bir zumda portlab yonadi: 2H₂ + O₂ → 2H₂O. Bu eng xavfli nisbat — kichik probirkada ham qattiq “paq” ovozi chiqaradi. Havoda vodorod ulushi 4 % dan 75 % gacha bo‘lsa, aralashma yonganda portlaydi.',
      ru: '**Гремучий газ.** Смесь водорода и кислорода в объёмном соотношении 2 : 1 при поджигании мгновенно сгорает со взрывом: 2H₂ + O₂ → 2H₂O. Это самое опасное соотношение — даже в маленькой пробирке слышен громкий хлопок. Смесь водорода с воздухом взрывоопасна при содержании водорода от 4 % до 75 %.',
      en: '**Oxyhydrogen.** A 2 : 1 mixture (by volume) of hydrogen and oxygen burns explosively in an instant when ignited: 2H₂ + O₂ → 2H₂O. This is the most dangerous ratio — even a small tube gives a loud pop. Hydrogen mixed with air is explosive at 4% to 75% hydrogen.',
    },
    {
      uz: '**Nega 2 : 1?** Tenglama bo‘yicha 2 molekula H₂ ga 1 molekula O₂ kerak. Bir xil sharoitda gazlar hajmlari ularning mollari kabi nisbatda bo‘ladi (Avogadro qonuni). Shuning uchun probirkaning 2/3 qismi vodorod, 1/3 qismi kislorod bilan to‘ldiriladi.',
      ru: '**Почему 2 : 1?** По уравнению на 2 молекулы H₂ нужна 1 молекула O₂. При одинаковых условиях объёмы газов относятся как их количества (закон Авогадро). Поэтому пробирку на 2/3 заполняют водородом и на 1/3 — кислородом.',
      en: '**Why 2 : 1?** The equation needs 2 molecules of H₂ for every 1 molecule of O₂. Under the same conditions gas volumes are in the same ratio as their amounts in moles (Avogadro’s law). So the tube is filled two thirds with hydrogen and one third with oxygen.',
    },
    {
      uz: '**Qancha suv hosil bo‘ladi?** 25 ml probirkada ≈16,7 ml H₂ bor; 22 °C da bu 16,7 / 24 200 ≈ 0,00069 mol. Shuncha mol suv hosil bo‘ladi: 0,00069 × 18 ≈ 0,012 g, ya’ni atigi ≈0,012 ml — devorlardagi mayda tomchilar. Ammo issiqlik bir lahzada ajraladi (≈0,17 kJ), shuning uchun “paq” qattiq eshitiladi.',
      ru: '**Сколько получится воды?** В пробирке на 25 мл ≈16,7 мл H₂; при 22 °C это 16,7 / 24 200 ≈ 0,00069 моль. Столько же моль воды и образуется: 0,00069 × 18 ≈ 0,012 г, то есть всего ≈0,012 мл — мелкие капли на стенках. Но теплота выделяется мгновенно (≈0,17 кДж), поэтому хлопок громкий.',
      en: '**How much water forms?** A 25 mL tube holds about 16.7 mL of H₂; at 22 °C that is 16.7 / 24,200 ≈ 0.00069 mol. The same number of moles of water forms: 0.00069 × 18 ≈ 0.012 g, only about 0.012 mL — tiny droplets on the walls. But the heat is released in an instant (≈0.17 kJ), so the pop is loud.',
    },
    {
      uz: '**Xavfsizlik.** Qaldiroq gaz bilan faqat kichik hajmda (bitta probirka) ishlanadi, hech qachon kolba yoki shishada emas. Ko‘zoynak shart, probirka qisqich bilan yuzdan uzoqda tutiladi. Vodorod bilan ishlaganda yaqinda alanga bo‘lmasligi kerak; ballon ventillari ishdan keyin darhol yopiladi. Kislorod ballonga yog‘ tekkizilmaydi — yog‘ kislorodda o‘z-o‘zidan yonib ketishi mumkin.',
      ru: '**Безопасность.** С гремучим газом работают только в малом объёме (одна пробирка), никогда в колбе или бутылке. Очки обязательны, пробирку держат щипцами подальше от лица. При работе с водородом рядом не должно быть огня; вентили баллонов закрывают сразу после работы. Баллон с кислородом нельзя трогать жирными руками — масло в кислороде может самовоспламениться.',
      en: '**Safety.** Work with oxyhydrogen only in small volumes (one test tube), never in a flask or bottle. Goggles are compulsory and the tube is held with tongs away from your face. No flames may be near while you handle hydrogen; close the cylinder valves straight after use. Keep oil and grease away from the oxygen cylinder — they can catch fire by themselves in oxygen.',
    },
  ],
  equations: ['2H₂ + O₂ → 2H₂O', 'V(H₂) : V(O₂) = 2 : 1'],
  bench: [
    { id: 'coat', kind: 'labCoat', x: 10, y: 620 },
    { id: 'goggles', kind: 'goggles', x: 138, y: 700 },
    // Nozzles are on the right side of each cylinder (local x 104): ≥ 30 units free to the right for the tube.
    { id: 'cylH2', kind: 'gasCylinderH2', x: 266, y: 340 }, // gas source by kind (H₂), valve closed; nozzle at x 370
    { id: 'cylO2', kind: 'gasCylinderO2', x: 410, y: 340 }, // gas source by kind (O₂), valve closed; nozzle at x 514
    { id: 'rack', kind: 'testTubeRack', x: 555, y: 610 },
    { id: 'tube', kind: 'testTube', x: 563, y: 505, attachedTo: { id: 'rack', anchor: 'slot1' } },
    { id: 'tongs', kind: 'tongs', x: 825, y: 520 },
    { id: 'splint', kind: 'splint', x: 893, y: 560 },
    { id: 'burner', kind: 'bunsenBurner', x: 917, y: 600 }, // far from the cylinders
    { id: 'igniter', kind: 'igniter', x: 1047, y: 570 },
  ],
  reagents: ['h2', 'o2'],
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
        { uz: 'Albatta ko‘zoynak taqing: portlashda probirka sinsa, ko‘zni himoya qiladi.', ru: 'Обязательно наденьте очки: если пробирка разобьётся при взрыве, они защитят глаза.', en: 'Always wear goggles: if the tube breaks in the explosion, they protect your eyes.' },
        { uz: 'Ish joyida ortiqcha yonuvchi narsalar (qog‘oz, spirt) bo‘lmasin.', ru: 'На рабочем месте не должно быть лишних горючих предметов (бумага, спирт).', en: 'Keep the workplace clear of anything flammable (paper, alcohol).' },
      ],
      hint: {
        uz: 'Xalat va ko‘zoynakni yon paneldagi SHHV joyiga sudrab olib boring.',
        ru: 'Перетащите халат и очки в ячейку СИЗ на боковой панели.',
        en: 'Drag the coat and goggles onto the PPE slot in the side panel.',
      },
      observation: {
        uz: 'Siz himoyalandingiz. Bu darsdagi tajriba portlash bilan boradi — barcha qoidalarga qat’iy amal qiling.',
        ru: 'Вы защищены. Опыт на этом уроке идёт со взрывом — строго соблюдайте все правила.',
        en: 'You are protected. Today’s experiment involves an explosion — follow every rule strictly.',
      },
      goal: { type: 'wear', items: ['labCoat', 'goggles'] },
    },
    {
      id: 'inspect',
      title: { uz: 'Ballonlar bilan tanishing', ru: 'Познакомьтесь с баллонами', en: 'Get to know the cylinders' },
      instruction: {
        uz: 'Vodorod ballon, kislorod ballon va cho‘p ustida kursorni ushlab, ma’lumotni o‘qing.',
        ru: 'Наведите курсор на баллон с водородом, баллон с кислородом и лучину и прочитайте карточки.',
        en: 'Hover over the hydrogen cylinder, the oxygen cylinder and the splint and read their cards.',
      },
      safety: [
        { uz: 'Hech qachon ballon ventilini yog‘li qo‘l bilan ushlamang — kislorodda yog‘ yonib ketadi.', ru: 'Никогда не трогайте вентиль баллона жирными руками — масло в кислороде воспламеняется.', en: 'Never touch a cylinder valve with greasy hands — oil catches fire in oxygen.' },
      ],
      hint: {
        uz: 'Ballonlar stolning chap tomonida, cho‘p gorelka yonida.',
        ru: 'Баллоны стоят слева, лучина — рядом с горелкой.',
        en: 'The cylinders are on the left; the splint is next to the burner.',
      },
      observation: {
        uz: 'H₂ ballonda — yonuvchi gaz, O₂ ballonda — yonishni quvvatlovchi gaz. Ular alohida saqlanadi va faqat probirkada oz miqdorda aralashtiriladi.',
        ru: 'В баллоне H₂ — горючий газ, в баллоне O₂ — газ, поддерживающий горение. Их хранят отдельно и смешивают только в пробирке в малом количестве.',
        en: 'The H₂ cylinder holds a flammable gas, the O₂ cylinder a gas that supports burning. They are stored apart and mixed only in a test tube, in a small amount.',
      },
      goal: { type: 'inspect', kinds: ['gasCylinderH2', 'gasCylinderO2', 'splint'] },
    },
    {
      id: 'fill-h2',
      title: { uz: 'Vodorod bilan to‘ldiring', ru: 'Наполните водородом', en: 'Fill with hydrogen' },
      instruction: {
        uz: 'Probirka og‘zini H₂ ballon naychasi ostiga keltiring va ventilni qisqa oching. Probirkaning ≈2/3 qismi (≈17 ml) to‘lgach, ventilni yoping.',
        ru: 'Подведите отверстие пробирки под наконечник баллона H₂ и ненадолго откройте вентиль. Когда пробирка заполнится на ≈2/3 (≈17 мл), закройте вентиль.',
        en: 'Bring the mouth of the tube under the nozzle of the H₂ cylinder and open the valve briefly. When the tube is ≈2/3 full (≈17 mL), close the valve.',
      },
      safety: [
        { uz: 'Vodorod bilan ishlaganda yaqinda alanga bo‘lmasin — gorelka o‘chiq turishi shart.', ru: 'При работе с водородом рядом не должно быть огня — горелка должна быть погашена.', en: 'No flame may be near while you work with hydrogen — the burner must be off.' },
        { uz: 'Albatta ventilni ishdan keyin darhol yoping.', ru: 'Обязательно закрывайте вентиль сразу после работы.', en: 'Always close the valve straight after use.' },
      ],
      hint: {
        uz: 'Ventil g‘ildiragini bosing — gaz oqa boshlaydi. Probirka ustiga kursorni olib borib, H₂ hajmini kuzating.',
        ru: 'Нажмите на маховик вентиля — газ пойдёт. Наведите курсор на пробирку, чтобы видеть объём H₂.',
        en: 'Click the valve wheel — the gas starts to flow. Hover over the tube to watch the volume of H₂.',
      },
      observation: {
        uz: 'Probirkada ≈17 ml vodorod. Gaz ko‘rinmaydi — uning miqdorini faqat ma’lumot oynasida ko‘rish mumkin.',
        ru: 'В пробирке ≈17 мл водорода. Газ не виден — его количество можно узнать только по карточке.',
        en: 'The tube holds about 17 mL of hydrogen. The gas is invisible — you can see its amount only in the inspector card.',
      },
      goal: { type: 'add', substance: 'h2', to: 'testTube', minMl: 12 },
    },
    {
      id: 'fill-o2',
      title: { uz: 'Kislorod qo‘shing', ru: 'Добавьте кислород', en: 'Add oxygen' },
      instruction: {
        uz: 'Probirkani O₂ ballon naychasi ostiga keltiring va qolgan ≈1/3 qismini (≈8 ml) kislorod bilan to‘ldiring. So‘ng ventilni yoping.',
        ru: 'Подведите пробирку под наконечник баллона O₂ и заполните оставшуюся ≈1/3 (≈8 мл) кислородом. Затем закройте вентиль.',
        en: 'Bring the tube under the nozzle of the O₂ cylinder and fill the remaining ≈1/3 (≈8 mL) with oxygen. Then close the valve.',
      },
      safety: [
        { uz: 'Albatta ikkala ballon ventili yopiqligini tekshiring — gaz sizib chiqmasin.', ru: 'Обязательно проверьте, что вентили обоих баллонов закрыты, — газ не должен утекать.', en: 'Always check that both cylinder valves are closed — no gas must leak.' },
        { uz: 'Hosil bo‘lgan qaldiroq gazni ko‘rsatma berilmaguncha olovga yaqinlashtirmang.', ru: 'Не подносите полученный гремучий газ к огню до следующего указания.', en: 'Keep the oxyhydrogen you have made away from any flame until told to ignite it.' },
      ],
      hint: {
        uz: 'Kislorod ballonining ventil g‘ildiragini bosing, 1/3 to‘lgach yana bosing.',
        ru: 'Нажмите на маховик вентиля кислородного баллона, а когда пробирка заполнится на 1/3, нажмите снова.',
        en: 'Click the valve wheel of the oxygen cylinder, and click again when the last third is filled.',
      },
      observation: {
        uz: 'Probirkada H₂ va O₂ 2 : 1 nisbatda — qaldiroq gaz. U rangsiz va tashqaridan havodan farq qilmaydi, ammo juda portlovchi.',
        ru: 'В пробирке H₂ и O₂ в соотношении 2 : 1 — гремучий газ. Он бесцветен и выглядит как воздух, но очень взрывоопасен.',
        en: 'The tube now holds H₂ and O₂ in a 2 : 1 ratio — oxyhydrogen. It is colourless and looks just like air, but it is highly explosive.',
      },
      goal: { type: 'add', substance: 'o2', to: 'testTube', minMl: 5 },
    },
    {
      id: 'tongs',
      title: { uz: 'Probirkani qisqich bilan oling', ru: 'Возьмите пробирку щипцами', en: 'Take the tube with tongs' },
      instruction: {
        uz: 'Qisqichni probirkaga olib borib qo‘ying — u probirkani ushlaydi.',
        ru: 'Поднесите щипцы к пробирке и отпустите — они захватят её.',
        en: 'Bring the tongs to the test tube and drop them on it — they grip it.',
      },
      safety: [
        { uz: 'Probirkani qisqich bilan qo‘l uzunligida, yuzingizdan uzoqda tuting.', ru: 'Держите пробирку щипцами на вытянутой руке, подальше от лица.', en: 'Hold the tube with the tongs at arm’s length, away from your face.' },
      ],
      hint: {
        uz: 'Qisqichni probirkaning yuqori qismiga tashlang.',
        ru: 'Отпустите щипцы у верхней части пробирки.',
        en: 'Drop the tongs near the top of the tube.',
      },
      observation: {
        uz: 'Qisqich qo‘lingizni probirkadan uzoqlashtiradi — “paq” paytida bu xavfsizroq.',
        ru: 'Щипцы удерживают руку подальше от пробирки — во время хлопка так безопаснее.',
        en: 'The tongs keep your hand away from the tube — safer when it pops.',
      },
      goal: { type: 'hold', kind: 'testTube', with: 'tongs' },
    },
    {
      id: 'light',
      title: { uz: 'Gorelkani yoqing', ru: 'Зажгите горелку', en: 'Light the burner' },
      instruction: {
        uz: 'Ballonlardan uzoqda turgan gorelkani o‘t oldirgich bilan yoqing.',
        ru: 'Зажгите пьезозажигалкой горелку, стоящую вдали от баллонов.',
        en: 'Light the burner, which stands far from the cylinders, with the igniter.',
      },
      safety: [
        { uz: 'Gorelkani faqat ikkala ballon ventili yopilgandan keyin yoqing.', ru: 'Зажигайте горелку только после того, как вентили обоих баллонов закрыты.', en: 'Light the burner only after both cylinder valves are closed.' },
        { uz: 'Hech qachon yoqayotganda gorelka ustiga egilmang.', ru: 'Никогда не наклоняйтесь над горелкой при зажигании.', en: 'Never lean over the burner while lighting it.' },
      ],
      hint: {
        uz: 'Gaz ventilini oching va 5 soniya ichida o‘t oldirgichni gorelka og‘ziga keltirib bosing.',
        ru: 'Откройте газовый вентиль и в течение 5 секунд поднесите зажигалку к трубке и нажмите.',
        en: 'Open the gas valve and within 5 seconds bring the igniter to the barrel and click.',
      },
      observation: {
        uz: 'Gorelka yondi. Ballonlar yopiq va undan uzoqda — xavfsiz.',
        ru: 'Горелка горит. Баллоны закрыты и находятся далеко — это безопасно.',
        en: 'The burner is lit. The cylinders are closed and far away — it is safe.',
      },
      goal: { type: 'burner', state: 'lit' },
    },
    {
      id: 'pop',
      title: { uz: '“Paq” sinovi', ru: 'Проба на хлопок', en: 'The pop test' },
      instruction: {
        uz: 'Cho‘pni gorelka alangasida yoqing va yonib turgan cho‘pni probirka og‘ziga yaqinlashtiring.',
        ru: 'Зажгите лучину в пламени горелки и поднесите горящую лучину к отверстию пробирки.',
        en: 'Light the splint in the burner flame and bring the burning splint to the mouth of the tube.',
      },
      safety: [
        { uz: 'Probirka og‘zini o‘zingizdan va boshqalardan uzoqqa qarating.', ru: 'Направьте отверстие пробирки от себя и от других.', en: 'Point the mouth of the tube away from yourself and others.' },
        { uz: 'Hech qachon qaldiroq gazni katta idishda (kolba, shisha) yondirmang — faqat bitta probirkada.', ru: 'Никогда не поджигайте гремучий газ в большом сосуде (колба, бутылка) — только в одной пробирке.', en: 'Never ignite oxyhydrogen in a large vessel (flask, bottle) — only in a single test tube.' },
      ],
      hint: {
        uz: 'Cho‘p uchini alangaga tekkizing — u yonadi. Keyin uni probirka og‘ziga yaqin olib boring.',
        ru: 'Коснитесь кончиком лучины пламени — она загорится. Затем поднесите её к отверстию пробирки.',
        en: 'Touch the flame with the tip of the splint — it catches fire. Then bring it close to the mouth of the tube.',
      },
      observation: {
        uz: 'Qattiq “paq!” — aralashma bir zumda yonib ketdi: 2H₂ + O₂ → 2H₂O. Probirka ichi xiralashdi — bu hosil bo‘lgan suv bug‘ining kondensatsiyasi.',
        ru: 'Громкий хлопок — смесь мгновенно сгорела: 2H₂ + O₂ → 2H₂O. Пробирка изнутри запотела — это конденсируется образовавшийся водяной пар.',
        en: 'A loud “pop!” — the mixture burned in an instant: 2H₂ + O₂ → 2H₂O. The inside of the tube misted up — the water vapour formed is condensing.',
      },
      goal: { type: 'reaction', reaction: 'h2-o2-combustion' },
    },
    {
      id: 'water',
      title: { uz: 'Hosil bo‘lgan suvni o‘lchang', ru: 'Оцените количество воды', en: 'Measure the water formed' },
      instruction: {
        uz: 'Probirka ustida kursorni ushlab, hosil bo‘lgan suv miqdorini o‘qing.',
        ru: 'Наведите курсор на пробирку и прочитайте, сколько образовалось воды.',
        en: 'Hover over the test tube and read how much water has formed.',
      },
      safety: [
        { uz: 'Probirka biroz isigan — uni qisqichdan chiqarmasdan taglikka qo‘ying.', ru: 'Пробирка немного нагрелась — поставьте её в штатив, не вынимая из щипцов.', en: 'The tube has warmed a little — put it in the rack without taking it out of the tongs.' },
      ],
      hint: {
        uz: 'Ma’lumot oynasida H₂O qatorini toping.',
        ru: 'Найдите строку H₂O в карточке пробирки.',
        en: 'Find the H₂O line in the inspector card.',
      },
      observation: {
        uz: 'Suv ≈0,012 g (≈0,012 ml) — devorlardagi mayda tomchilar. Gaz hajmi katta bo‘lsa ham, suv juda oz: 1 mol gaz ≈24,2 l, 1 mol suv esa atigi 18 ml.',
        ru: 'Воды ≈0,012 г (≈0,012 мл) — мелкие капли на стенках. Хотя объём газа большой, воды очень мало: 1 моль газа ≈24,2 л, а 1 моль воды — всего 18 мл.',
        en: 'There is about 0.012 g (≈0.012 mL) of water — tiny droplets on the walls. The gas volume was large but the water is tiny: 1 mol of gas is ≈24.2 L, while 1 mol of water is only 18 mL.',
      },
      goal: { type: 'inspect', kinds: ['testTube'] },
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
        { uz: 'Albatta ballon ventillari yopiqligini yana bir bor tekshiring.', ru: 'Обязательно ещё раз проверьте, что вентили баллонов закрыты.', en: 'Always check once more that the cylinder valves are closed.' },
        { uz: 'Cho‘p to‘liq o‘chganiga ishonch hosil qiling.', ru: 'Убедитесь, что лучина полностью погасла.', en: 'Make sure the splint is completely out.' },
      ],
      hint: {
        uz: 'Gaz ventili dastagini bosing.',
        ru: 'Нажмите на ручку газового вентиля.',
        en: 'Click the gas valve knob.',
      },
      observation: {
        uz: 'Gorelka o‘chdi, ballonlar yopiq. Tajriba xavfsiz yakunlandi.',
        ru: 'Горелка погашена, баллоны закрыты. Опыт безопасно завершён.',
        en: 'The burner is off and the cylinders are closed. The experiment ended safely.',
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
        uz: 'Tabriklaymiz! Siz vodorod yonganda suv hosil bo‘lishini isbotladingiz va barcha 5 darsni yakunladingiz.',
        ru: 'Поздравляем! Вы доказали, что при горении водорода образуется вода, и прошли все 5 уроков.',
        en: 'Congratulations! You have shown that burning hydrogen makes water and completed all 5 lessons.',
      },
      goal: { type: 'quizPassed' },
    },
  ],
  quiz: [
    {
      id: 'q1',
      question: { uz: 'Vodorod kislorodda yonganda qanday modda hosil bo‘ladi?', ru: 'Какое вещество образуется при горении водорода в кислороде?', en: 'What substance forms when hydrogen burns in oxygen?' },
      options: [
        { uz: 'Suv', ru: 'Вода', en: 'Water' },
        { uz: 'Karbonat angidrid', ru: 'Углекислый газ', en: 'Carbon dioxide' },
        { uz: 'Vodorod peroksid', ru: 'Пероксид водорода', en: 'Hydrogen peroxide' },
        { uz: 'Ozon', ru: 'Озон', en: 'Ozone' },
      ],
      correct: 0,
      explanation: {
        uz: '2H₂ + O₂ → 2H₂O: vodorod kislorod bilan birikib, faqat suv hosil qiladi. Uglerod yo‘q — demak CO₂ ham hosil bo‘lmaydi.',
        ru: '2H₂ + O₂ → 2H₂O: водород соединяется с кислородом и образует только воду. Углерода нет — значит, CO₂ не образуется.',
        en: '2H₂ + O₂ → 2H₂O: hydrogen combines with oxygen to form only water. There is no carbon, so no CO₂ can form.',
      },
    },
    {
      id: 'q2',
      question: { uz: 'Qaldiroq gazda vodorod va kislorod hajmlari nisbati qanday?', ru: 'Каково соотношение объёмов водорода и кислорода в гремучем газе?', en: 'What is the volume ratio of hydrogen to oxygen in oxyhydrogen?' },
      options: [
        { uz: '1 : 1', ru: '1 : 1', en: '1 : 1' },
        { uz: '2 : 1', ru: '2 : 1', en: '2 : 1' },
        { uz: '1 : 2', ru: '1 : 2', en: '1 : 2' },
        { uz: '3 : 1', ru: '3 : 1', en: '3 : 1' },
      ],
      correct: 1,
      explanation: {
        uz: 'Tenglamada 2H₂ ga 1O₂ to‘g‘ri keladi; Avogadro qonuniga ko‘ra hajmlar ham 2 : 1 nisbatda.',
        ru: 'В уравнении на 2H₂ приходится 1O₂; по закону Авогадро объёмы относятся так же — 2 : 1.',
        en: 'The equation has 2H₂ for every 1O₂; by Avogadro’s law the volumes are in the same 2 : 1 ratio.',
      },
    },
    {
      id: 'q3',
      question: { uz: 'Nega qaldiroq gazni faqat kichik probirkada yondirish mumkin?', ru: 'Почему гремучий газ можно поджигать только в маленькой пробирке?', en: 'Why may oxyhydrogen be ignited only in a small test tube?' },
      options: [
        { uz: 'Katta idishda reaksiya bormaydi', ru: 'В большом сосуде реакция не идёт', en: 'The reaction does not happen in a large vessel' },
        { uz: 'Katta hajmda portlash kuchli bo‘lib, idishni parchalaydi', ru: 'В большом объёме взрыв сильный и разрушает сосуд', en: 'A large volume explodes violently and shatters the vessel' },
        { uz: 'Kichik probirkada suv ko‘proq hosil bo‘ladi', ru: 'В маленькой пробирке образуется больше воды', en: 'A small tube makes more water' },
        { uz: 'Kislorod katta idishda yonmaydi', ru: 'Кислород не горит в большом сосуде', en: 'Oxygen does not burn in a large vessel' },
      ],
      correct: 1,
      explanation: {
        uz: 'Ajraladigan issiqlik gaz miqdoriga mutanosib. Kolba yoki shishada portlash shishani parchalab, odamlarni jarohatlashi mumkin.',
        ru: 'Выделяющаяся теплота пропорциональна количеству газа. В колбе или бутылке взрыв может разорвать стекло и ранить людей.',
        en: 'The heat released is proportional to the amount of gas. In a flask or bottle the explosion can shatter the glass and injure people.',
      },
    },
    {
      id: 'q4',
      question: { uz: 'Yondirishdan keyin probirka devorlarida nima paydo bo‘ladi?', ru: 'Что появляется на стенках пробирки после поджигания?', en: 'What appears on the walls of the tube after ignition?' },
      options: [
        { uz: 'Qurum', ru: 'Сажа', en: 'Soot' },
        { uz: 'Suv tomchilari', ru: 'Капли воды', en: 'Droplets of water' },
        { uz: 'Oq kukun', ru: 'Белый порошок', en: 'A white powder' },
        { uz: 'Hech narsa', ru: 'Ничего', en: 'Nothing' },
      ],
      correct: 1,
      explanation: {
        uz: 'Reaksiyada hosil bo‘lgan suv bug‘i sovuq shisha devorda kondensatsiyalanib, mayda tomchilarga aylanadi.',
        ru: 'Образовавшийся водяной пар конденсируется на холодном стекле в мелкие капли.',
        en: 'The water vapour formed condenses on the cold glass as tiny droplets.',
      },
    },
    {
      id: 'q5',
      question: { uz: '25 ml probirkadagi qaldiroq gazdan taxminan qancha suv hosil bo‘ladi?', ru: 'Сколько примерно воды получится из гремучего газа в пробирке на 25 мл?', en: 'Roughly how much water forms from the oxyhydrogen in a 25 mL tube?' },
      options: [
        { uz: '≈0,012 g', ru: '≈0,012 г', en: '≈0.012 g' },
        { uz: '≈1,2 g', ru: '≈1,2 г', en: '≈1.2 g' },
        { uz: '≈12 g', ru: '≈12 г', en: '≈12 g' },
        { uz: '≈25 g', ru: '≈25 г', en: '≈25 g' },
      ],
      correct: 0,
      explanation: {
        uz: '16,7 ml H₂ ≈ 0,00069 mol → shuncha mol suv: 0,00069 × 18 ≈ 0,012 g. Gaz hajmi katta, lekin modda miqdori juda oz.',
        ru: '16,7 мл H₂ ≈ 0,00069 моль → столько же моль воды: 0,00069 × 18 ≈ 0,012 г. Объём газа большой, но количество вещества очень мало.',
        en: '16.7 mL of H₂ ≈ 0.00069 mol → the same number of moles of water: 0.00069 × 18 ≈ 0.012 g. The gas volume is large but the amount of substance is tiny.',
      },
    },
  ],
  formulas: [
    {
      formula: 'n = V / Vm',
      meaning: {
        uz: 'n — modda miqdori (mol), V — gaz hajmi (l), Vm — molyar hajm: 22 °C da Vm ≈ 24,2 l/mol. Masalan, 16,7 ml H₂ (0,0167 l): n = 0,0167 / 24,2 ≈ 0,00069 mol.',
        ru: 'n — количество вещества (моль), V — объём газа (л), Vm — молярный объём: при 22 °C Vm ≈ 24,2 л/моль. Например, 16,7 мл H₂ (0,0167 л): n = 0,0167 / 24,2 ≈ 0,00069 моль.',
        en: 'n — amount of substance (mol), V — gas volume (L), Vm — molar volume: at 22 °C Vm ≈ 24.2 L/mol. For example, 16.7 mL of H₂ (0.0167 L): n = 0.0167 / 24.2 ≈ 0.00069 mol.',
      },
    },
    {
      formula: 'V(H₂) = 2 · V(O₂)',
      meaning: {
        uz: 'Qaldiroq gazda vodorod hajmi kislorod hajmidan 2 marta katta (2 : 1 nisbat). 25 ml probirkada: V(O₂) = 25 / 3 ≈ 8,3 ml, V(H₂) ≈ 16,7 ml.',
        ru: 'В гремучем газе объём водорода в 2 раза больше объёма кислорода (2 : 1). В пробирке на 25 мл: V(O₂) = 25 / 3 ≈ 8,3 мл, V(H₂) ≈ 16,7 мл.',
        en: 'In oxyhydrogen the volume of hydrogen is twice the volume of oxygen (2 : 1). In a 25 mL tube: V(O₂) = 25 / 3 ≈ 8.3 mL, V(H₂) ≈ 16.7 mL.',
      },
    },
    {
      formula: 'm(H₂O) = n · M',
      meaning: {
        uz: 'm — massa (g), n — modda miqdori (mol), M(H₂O) = 2 · 1 + 16 = 18 g/mol. 0,00069 mol suv ≈ 0,00069 · 18 ≈ 0,012 g.',
        ru: 'm — масса (г), n — количество вещества (моль), M(H₂O) = 2 · 1 + 16 = 18 г/моль. 0,00069 моль воды ≈ 0,00069 · 18 ≈ 0,012 г.',
        en: 'm — mass (g), n — amount of substance (mol), M(H₂O) = 2 · 1 + 16 = 18 g/mol. 0.00069 mol of water ≈ 0.00069 · 18 ≈ 0.012 g.',
      },
    },
  ],
  homework: [
    {
      id: 'hw1',
      kind: 'choice',
      question: {
        uz: 'Probirkada 2 ml H₂ va 2 ml O₂ bor. Yonishdan keyin qaysi gaz ortib qoladi?',
        ru: 'В пробирке 2 мл H₂ и 2 мл O₂. Какой газ останется после реакции?',
        en: 'A tube holds 2 mL of H₂ and 2 mL of O₂. Which gas is left over after burning?',
      },
      options: [
        { uz: 'H₂ ortib qoladi', ru: 'Останется H₂', en: 'H₂ is left over' },
        { uz: 'O₂ 1 ml ortib qoladi', ru: 'Останется 1 мл O₂', en: '1 mL of O₂ is left over' },
        { uz: 'Hech qanday gaz qolmaydi', ru: 'Ни один газ не останется', en: 'No gas is left over' },
        { uz: 'Ikkala gaz ham 2 ml qoladi', ru: 'Останется по 2 мл каждого газа', en: '2 mL of each gas is left over' },
      ],
      correct: 1,
      explanation: {
        uz: '2H₂ + O₂ → 2H₂O: 2 ml H₂ uchun 1 ml O₂ kerak. 2 − 1 = 1 ml O₂ ortib qoladi.',
        ru: '2H₂ + O₂ → 2H₂O: на 2 мл H₂ нужно 1 мл O₂. 2 − 1 = 1 мл O₂ останется.',
        en: '2H₂ + O₂ → 2H₂O: 2 mL of H₂ needs 1 mL of O₂. 2 − 1 = 1 mL of O₂ is left over.',
      },
    },
    {
      id: 'hw2',
      kind: 'number',
      question: {
        uz: '25 ml probirkada 2/3 qism H₂, 1/3 qism O₂ bo‘lsa, kislorodning hajmi necha ml?',
        ru: 'В пробирке на 25 мл 2/3 объёма занимает H₂, 1/3 — O₂. Каков объём кислорода в мл?',
        en: 'A 25 mL tube holds 2/3 H₂ and 1/3 O₂. What is the volume of oxygen in mL?',
      },
      answer: 8.3,
      tolerance: 0.1,
      unit: 'ml',
      explanation: {
        uz: 'V(O₂) = 25 / 3 ≈ 8,3 ml; V(H₂) = 25 − 8,3 ≈ 16,7 ml.',
        ru: 'V(O₂) = 25 / 3 ≈ 8,3 мл; V(H₂) = 25 − 8,3 ≈ 16,7 мл.',
        en: 'V(O₂) = 25 / 3 ≈ 8.3 mL; V(H₂) = 25 − 8.3 ≈ 16.7 mL.',
      },
    },
    {
      id: 'hw3',
      kind: 'number',
      question: {
        uz: '0,00069 mol vodorod (22 °C) to‘liq yonsa, necha gramm suv hosil bo‘ladi? (M(H₂O) = 18 g/mol)',
        ru: 'Если сгорит 0,00069 моль водорода (22 °C), сколько граммов воды образуется? (M(H₂O) = 18 г/моль)',
        en: 'If 0.00069 mol of hydrogen (22 °C) burns completely, how many grams of water form? (M(H₂O) = 18 g/mol)',
      },
      answer: 0.012,
      tolerance: 0.001,
      unit: 'g',
      explanation: {
        uz: 'n(H₂O) = n(H₂) = 0,00069 mol; m = n · M = 0,00069 · 18 ≈ 0,012 g.',
        ru: 'n(H₂O) = n(H₂) = 0,00069 моль; m = n · M = 0,00069 · 18 ≈ 0,012 г.',
        en: 'n(H₂O) = n(H₂) = 0.00069 mol; m = n · M = 0.00069 · 18 ≈ 0.012 g.',
      },
    },
    {
      id: 'hw4',
      kind: 'number',
      question: {
        uz: '9 g suv hosil qilish uchun necha gramm vodorod kerak? (2H₂ + O₂ → 2H₂O, Ar(H) = 1, Ar(O) = 16)',
        ru: 'Сколько граммов водорода нужно, чтобы получить 9 г воды? (2H₂ + O₂ → 2H₂O, Ar(H) = 1, Ar(O) = 16)',
        en: 'How many grams of hydrogen are needed to make 9 g of water? (2H₂ + O₂ → 2H₂O, Ar(H) = 1, Ar(O) = 16)',
      },
      answer: 1,
      tolerance: 0.01,
      unit: 'g',
      explanation: {
        uz: 'n(H₂O) = 9 / 18 = 0,5 mol; n(H₂) = n(H₂O) = 0,5 mol; m(H₂) = 0,5 · 2 = 1 g.',
        ru: 'n(H₂O) = 9 / 18 = 0,5 моль; n(H₂) = n(H₂O) = 0,5 моль; m(H₂) = 0,5 · 2 = 1 г.',
        en: 'n(H₂O) = 9 / 18 = 0.5 mol; n(H₂) = n(H₂O) = 0.5 mol; m(H₂) = 0.5 · 2 = 1 g.',
      },
    },
    {
      id: 'hw5',
      kind: 'open',
      question: {
        uz: 'Nega qaldiroq gaz bilan faqat kichik probirkada ishlanadi? Probirka devoridagi tomchilar nima va nega ularning miqdori kam?',
        ru: 'Почему с гремучим газом работают только в маленькой пробирке? Что такое капли на стенках пробирки и почему их мало?',
        en: 'Why is oxyhydrogen handled only in a small test tube? What are the droplets on the tube walls, and why are there so few?',
      },
      sample: {
        uz: 'Katta hajmda qaldiroq gaz portlasa, issiqlik va bosim idishni parchalab, odamni jarohatlashi mumkin. Kichik probirkada portlash kuchsizroq, ko‘zoynak esa ko‘zni himoya qiladi. Devordagi tomchilar — hosil bo‘lgan suv bug‘ining kondensatsiyasi. Ularning miqdori kam, chunki yonadigan gaz miqdori kam: 0,00069 mol suv ≈ 0,012 g.',
        ru: 'Если гремучий газ взрывается в большом объёме, теплота и давление могут разрушить сосуд и ранить людей. В маленькой пробирке взрыв слабее, а очки защищают глаза. Капли на стенках — конденсат образовавшегося водяного пара. Их мало, потому что газа мало: 0,00069 моль воды ≈ 0,012 г.',
        en: 'If oxyhydrogen explodes in a large volume, the heat and pressure can shatter the vessel and injure people. In a small test tube the explosion is weaker, and goggles protect the eyes. The droplets on the walls are condensed water vapour. There are few of them because there is little gas: 0.00069 mol of water ≈ 0.012 g.',
      },
    },
  ],
}
