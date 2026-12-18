/**
 * Lesson 3 — Acids and alkalis with indicators. TZ: docs/content/lesson-3-indicators.md
 * Bench: stage 1600×900, bench top y = 760 (resting item: y = 760 − h). Items use x 0–1100.
 * Rack slots: tube1 HCl · tube2 NaOH · tube3 water (litmus set) · tube4 HCl · tube5 NaOH (phenolphthalein set) ·
 * tube6 water (free experiments). One dropper per reagent (no cross-contamination).
 * Neutralisation: 2 mL 0.1 M NaOH = 0.2 mmol → 2 mL 0.1 M HCl = 40 drops (1 drop = 0.05 mL).
 */
import type { Lesson } from '../../../contracts/types'

export const indicators: Lesson = {
  id: 'indicators',
  order: 13,
  grade: 7,
  title: { uz: 'Kislota va ishqorlarni indikatorlar bilan aniqlash', ru: 'Определение кислот и щелочей индикаторами', en: 'Identifying acids and alkalis with indicators' },
  summary: {
    uz: 'Lakmus va fenolftalein yordamida kislota, ishqor va suvni farqlaysiz, so‘ng ishqorni kislota bilan tomchilab neytrallaysiz.',
    ru: 'С помощью лакмуса и фенолфталеина отличите кислоту, щёлочь и воду, затем по каплям нейтрализуете щёлочь кислотой.',
    en: 'Use litmus and phenolphthalein to tell an acid, an alkali and water apart, then neutralise the alkali with acid drop by drop.',
  },
  goals: [
    { uz: 'Indikator nima ekanini tushuntirish', ru: 'Объяснять, что такое индикатор', en: 'Explain what an indicator is' },
    { uz: 'Lakmus va fenolftalein ranglarini turli muhitda bilish', ru: 'Знать окраску лакмуса и фенолфталеина в разных средах', en: 'Know the colours of litmus and phenolphthalein in different solutions' },
    { uz: 'Neytrallanish reaksiyasini o‘tkazish va tenglamasini yozish', ru: 'Проводить реакцию нейтрализации и записывать её уравнение', en: 'Carry out a neutralisation and write its equation' },
    { uz: 'Tomizgich bilan tomchilab ishlash', ru: 'Работать с пипеткой, добавляя жидкость по каплям', en: 'Add liquids drop by drop with a dropper' },
  ],
  durationMin: 20,
  level: 'intermediate',
  theory: [
    {
      uz: '**Kislota va ishqor.** Kislotalar suvda H⁺ ionlarini, ishqorlar (suvda eriydigan asoslar) esa OH⁻ ionlarini hosil qiladi: HCl → H⁺ + Cl⁻, NaOH → Na⁺ + OH⁻. Ikkalasining suyultirilgan eritmasi ham rangsiz va suvga o‘xshaydi — ularni ko‘z bilan farqlab bo‘lmaydi.',
      ru: '**Кислота и щёлочь.** Кислоты в воде образуют ионы H⁺, а щёлочи (растворимые основания) — ионы OH⁻: HCl → H⁺ + Cl⁻, NaOH → Na⁺ + OH⁻. Их разбавленные растворы бесцветны и похожи на воду — на глаз их не различить.',
      en: '**Acid and alkali.** Acids form H⁺ ions in water, and alkalis (soluble bases) form OH⁻ ions: HCl → H⁺ + Cl⁻, NaOH → Na⁺ + OH⁻. Their dilute solutions are colourless and look like water — you cannot tell them apart by eye.',
    },
    {
      uz: '**pH shkalasi** muhitni 0 dan 14 gacha ko‘rsatadi: pH < 7 — kislotali, pH = 7 — neytral, pH > 7 — ishqoriy. 0,1 mol/l HCl eritmasining pH i ≈1, 0,1 mol/l NaOH niki ≈13, toza suvniki 7.',
      ru: '**Шкала pH** показывает среду от 0 до 14: pH < 7 — кислая, pH = 7 — нейтральная, pH > 7 — щелочная. У раствора HCl 0,1 моль/л pH ≈1, у NaOH 0,1 моль/л ≈13, у чистой воды 7.',
      en: '**The pH scale** runs from 0 to 14: pH < 7 is acidic, pH = 7 is neutral, pH > 7 is alkaline. 0.1 mol/L HCl has pH ≈1, 0.1 mol/L NaOH has pH ≈13 and pure water has pH 7.',
    },
    {
      uz: '**Indikatorlar** — muhitga qarab rangini o‘zgartiradigan moddalar. **Lakmus** kislotada qizil, neytral muhitda binafsha, ishqorda ko‘k. **Fenolftalein** kislotali va neytral muhitda rangsiz, ishqoriy muhitda (pH > 8,2) pushti-malina rangga kiradi.',
      ru: '**Индикаторы** — вещества, меняющие окраску в зависимости от среды. **Лакмус** в кислоте красный, в нейтральной среде фиолетовый, в щёлочи синий. **Фенолфталеин** в кислой и нейтральной среде бесцветен, в щелочной (pH > 8,2) — малиновый.',
      en: '**Indicators** are substances that change colour depending on the solution. **Litmus** is red in acid, purple in neutral solution and blue in alkali. **Phenolphthalein** is colourless in acidic and neutral solutions and pink to magenta in alkaline ones (pH > 8.2).',
    },
    {
      uz: '**Neytrallanish** — kislota va ishqor o‘zaro ta’sirlashib tuz va suv hosil qilishi: HCl + NaOH → NaCl + H₂O. Asl mohiyati: H⁺ + OH⁻ → H₂O. Teng konsentratsiyali eritmalarning teng hajmlari bir-birini to‘liq neytrallaydi: 2 ml 0,1 mol/l NaOH ga 2 ml (40 tomchi) 0,1 mol/l HCl kerak.',
      ru: '**Нейтрализация** — взаимодействие кислоты и щёлочи с образованием соли и воды: HCl + NaOH → NaCl + H₂O. Суть процесса: H⁺ + OH⁻ → H₂O. Равные объёмы растворов одинаковой концентрации полностью нейтрализуют друг друга: на 2 мл NaOH 0,1 моль/л нужно 2 мл (40 капель) HCl 0,1 моль/л.',
      en: '**Neutralisation** is the reaction of an acid with an alkali to form a salt and water: HCl + NaOH → NaCl + H₂O. In essence: H⁺ + OH⁻ → H₂O. Equal volumes of solutions of equal concentration neutralise each other completely: 2 mL of 0.1 mol/L NaOH needs 2 mL (40 drops) of 0.1 mol/L HCl.',
    },
    {
      uz: '**Nega oxirgi tomchi muhim?** Neytrallanish nuqtasi yaqinida pH keskin o‘zgaradi: bitta tomchi oxirgi ishqorni neytrallaydi va fenolftalein rangsizlanadi. Shuning uchun oxirida kislotani bittadan tomchilab qo‘shing va har tomchidan keyin rangni kuzating.',
      ru: '**Почему важна последняя капля?** Вблизи точки нейтрализации pH меняется резко: одна капля нейтрализует остаток щёлочи, и фенолфталеин обесцвечивается. Поэтому в конце добавляйте кислоту по одной капле и после каждой следите за окраской.',
      en: '**Why does the last drop matter?** Near the neutral point the pH changes sharply: a single drop neutralises the last of the alkali and the phenolphthalein loses its colour. So at the end add the acid one drop at a time and watch the colour after each drop.',
    },
  ],
  equations: ['HCl → H⁺ + Cl⁻', 'NaOH → Na⁺ + OH⁻', 'HCl + NaOH → NaCl + H₂O', 'H⁺ + OH⁻ → H₂O'],
  bench: [
    { id: 'coat', kind: 'labCoat', x: 20, y: 620 },
    { id: 'goggles', kind: 'goggles', x: 150, y: 700 },
    { id: 'gloves', kind: 'gloves', x: 280, y: 670 },
    { id: 'rack', kind: 'testTubeRack', x: 410, y: 610 },
    { id: 'tube1', kind: 'testTube', x: 418, y: 505, attachedTo: { id: 'rack', anchor: 'slot1' }, label: 'HCl', contents: [{ substance: 'hcl', ml: 2, molL: 0.1 }] },
    { id: 'tube2', kind: 'testTube', x: 458, y: 505, attachedTo: { id: 'rack', anchor: 'slot2' }, label: 'NaOH', contents: [{ substance: 'naoh', ml: 2, molL: 0.1 }] },
    { id: 'tube3', kind: 'testTube', x: 498, y: 505, attachedTo: { id: 'rack', anchor: 'slot3' }, label: 'H₂O', contents: [{ substance: 'water', ml: 2 }] },
    { id: 'tube4', kind: 'testTube', x: 538, y: 505, attachedTo: { id: 'rack', anchor: 'slot4' }, label: 'HCl', contents: [{ substance: 'hcl', ml: 2, molL: 0.1 }] },
    { id: 'tube5', kind: 'testTube', x: 578, y: 505, attachedTo: { id: 'rack', anchor: 'slot5' }, label: 'NaOH', contents: [{ substance: 'naoh', ml: 2, molL: 0.1 }] },
    { id: 'tube6', kind: 'testTube', x: 618, y: 505, attachedTo: { id: 'rack', anchor: 'slot6' }, label: 'H₂O', contents: [{ substance: 'water', ml: 2 }] },
    { id: 'bottleLitmus', kind: 'reagentBottle', x: 690, y: 610, contents: [{ substance: 'litmus', ml: 50, molL: 0.01 }] },
    { id: 'dropperLitmus', kind: 'dropper', x: 780, y: 600 },
    { id: 'bottlePhph', kind: 'reagentBottle', x: 825, y: 610, contents: [{ substance: 'phenolphthalein', ml: 50, molL: 0.03 }] },
    { id: 'dropperPhph', kind: 'dropper', x: 915, y: 600 },
    { id: 'bottleHcl', kind: 'reagentBottle', x: 960, y: 610, label: 'HCl 0,1 M', contents: [{ substance: 'hcl', ml: 50, molL: 0.1 }] },
    { id: 'dropperHcl', kind: 'dropper', x: 1050, y: 600 },
  ],
  reagents: ['hcl', 'naoh', 'water', 'litmus', 'phenolphthalein', 'universal-indicator'],
  steps: [
    {
      id: 'ppe',
      title: { uz: 'Himoya vositalarini kiying', ru: 'Наденьте средства защиты', en: 'Put on protective equipment' },
      instruction: {
        uz: 'Laboratoriya xalati, himoya ko‘zoynagi va qo‘lqopni kiying.',
        ru: 'Наденьте лабораторный халат, защитные очки и перчатки.',
        en: 'Put on the lab coat, safety goggles and gloves.',
      },
      safety: [
        { uz: 'Albatta ko‘zoynak taqing: ishqor ko‘zga tushsa, ko‘rishga jiddiy zarar yetkazadi.', ru: 'Обязательно наденьте очки: щёлочь, попав в глаз, может серьёзно повредить зрение.', en: 'Always wear goggles: alkali in the eye can seriously damage your sight.' },
        { uz: 'Hech qachon reaktivlarni tatib yoki yaqindan hidlab ko‘rmang.', ru: 'Никогда не пробуйте реактивы на вкус и не нюхайте их вблизи.', en: 'Never taste reagents or sniff them closely.' },
      ],
      hint: {
        uz: 'Uchala buyumni yon paneldagi SHHV joyiga sudrab olib boring.',
        ru: 'Перетащите все три предмета в ячейку СИЗ на боковой панели.',
        en: 'Drag all three items onto the PPE slot in the side panel.',
      },
      observation: {
        uz: 'Siz himoyalandingiz. Kislota va ishqor eritmalari suyultirilgan bo‘lsa ham, ko‘z va teri uchun xavfli.',
        ru: 'Вы защищены. Растворы кислоты и щёлочи опасны для глаз и кожи, даже если они разбавлены.',
        en: 'You are protected. Acid and alkali solutions are dangerous to eyes and skin even when dilute.',
      },
      goal: { type: 'wear', items: ['labCoat', 'goggles', 'gloves'] },
    },
    {
      id: 'inspect',
      title: { uz: 'Eritmalarni ko‘zdan kechiring', ru: 'Осмотрите растворы', en: 'Look at the solutions' },
      instruction: {
        uz: 'Probirkalar va reaktiv shishalari ustida kursorni ushlab, ularning tarkibini o‘qing. Hamma eritmalar rangsiz ekaniga e’tibor bering.',
        ru: 'Наведите курсор на пробирки и склянки с реактивами и прочитайте их содержимое. Обратите внимание: все растворы бесцветны.',
        en: 'Hover over the test tubes and reagent bottles and read their contents. Notice that all the solutions are colourless.',
      },
      safety: [
        { uz: 'Albatta har bir idish yorlig‘ini o‘qing — yorliqsiz idishdagi moddani ishlatmang.', ru: 'Обязательно читайте этикетку каждого сосуда — не используйте вещество без этикетки.', en: 'Always read the label on every vessel — never use a substance from an unlabelled container.' },
      ],
      hint: {
        uz: 'Probirkalar taglikda: 1–3 lakmus uchun, 4–5 fenolftalein uchun, 6-probirka erkin tajriba uchun.',
        ru: 'Пробирки в штативе: 1–3 — для лакмуса, 4–5 — для фенолфталеина, 6-я — для свободного опыта.',
        en: 'The tubes are in the rack: 1–3 for litmus, 4–5 for phenolphthalein, tube 6 for your own experiment.',
      },
      observation: {
        uz: '1- va 4-probirkada HCl, 2- va 5-probirkada NaOH, 3- va 6-probirkada suv. Hammasi rangsiz — ularni faqat indikator yordamida farqlash mumkin.',
        ru: 'В 1-й и 4-й пробирках HCl, во 2-й и 5-й — NaOH, в 3-й и 6-й — вода. Все бесцветны — различить их можно только с помощью индикатора.',
        en: 'Tubes 1 and 4 hold HCl, tubes 2 and 5 NaOH, tubes 3 and 6 water. All are colourless — only an indicator can tell them apart.',
      },
      goal: { type: 'inspect', kinds: ['testTube', 'reagentBottle'] },
    },
    {
      id: 'litmus-acid',
      title: { uz: 'Lakmus kislotada', ru: 'Лакмус в кислоте', en: 'Litmus in acid' },
      instruction: {
        uz: 'Lakmus tomizgichi bilan lakmus eritmasidan oling va 1-probirkaga (HCl) 2–3 tomchi tomizing.',
        ru: 'Наберите пипеткой для лакмуса раствор лакмуса и добавьте 2–3 капли в 1-ю пробирку (HCl).',
        en: 'Fill the litmus dropper from the litmus bottle and add 2–3 drops to tube 1 (HCl).',
      },
      safety: [
        { uz: 'Tomizgich uchini probirka devoriga va eritmaga tekkizmang — reaktiv ifloslanadi.', ru: 'Не касайтесь кончиком пипетки стенок пробирки и раствора — реактив загрязнится.', en: 'Do not touch the tube wall or the solution with the dropper tip — the reagent gets contaminated.' },
        { uz: 'Albatta har bir reaktiv uchun alohida tomizgich ishlating.', ru: 'Обязательно используйте для каждого реактива отдельную пипетку.', en: 'Always use a separate dropper for each reagent.' },
      ],
      hint: {
        uz: 'Tomizgichni lakmus shishasi og‘ziga olib borib bosib turing — u to‘ladi. So‘ng 1-probirka og‘zida bosing — har bosishda 1 tomchi tushadi.',
        ru: 'Поднесите пипетку к горлу склянки с лакмусом и удерживайте — она наполнится. Затем нажимайте над 1-й пробиркой — каждое нажатие даёт 1 каплю.',
        en: 'Hold the dropper over the litmus bottle and press and hold — it fills. Then click over tube 1 — each click releases 1 drop.',
      },
      observation: {
        uz: 'Lakmus qizil rangga kirdi — muhit kislotali (pH ≈1). Kislotaning H⁺ ionlari lakmusni qizil shaklga o‘tkazadi.',
        ru: 'Лакмус покраснел — среда кислая (pH ≈1). Ионы H⁺ кислоты переводят лакмус в красную форму.',
        en: 'The litmus turned red — the solution is acidic (pH ≈1). The H⁺ ions of the acid turn litmus into its red form.',
      },
      goal: { type: 'add', substance: 'litmus', to: 'testTube', minDrops: 2, target: 'tube1' },
    },
    {
      id: 'litmus-base',
      title: { uz: 'Lakmus ishqorda', ru: 'Лакмус в щёлочи', en: 'Litmus in alkali' },
      instruction: {
        uz: 'Lakmusdan 2-probirkaga (NaOH) 2–3 tomchi tomizing.',
        ru: 'Добавьте 2–3 капли лакмуса во 2-ю пробирку (NaOH).',
        en: 'Add 2–3 drops of litmus to tube 2 (NaOH).',
      },
      safety: [
        { uz: 'NaOH o‘yuvchi: teriga tegsa, darhol ko‘p suv bilan yuving.', ru: 'NaOH едкий: при попадании на кожу сразу промойте большим количеством воды.', en: 'NaOH is corrosive: if it touches your skin, rinse at once with plenty of water.' },
      ],
      hint: {
        uz: 'Lakmus tomizgichida eritma qolgan bo‘lsa, uni qayta to‘ldirish shart emas.',
        ru: 'Если в пипетке для лакмуса ещё есть раствор, набирать заново не нужно.',
        en: 'If the litmus dropper still holds some solution, you do not need to refill it.',
      },
      observation: {
        uz: 'Lakmus ko‘k rangga kirdi — muhit ishqoriy (pH ≈13). OH⁻ ionlari lakmusni ko‘k shaklga o‘tkazadi.',
        ru: 'Лакмус посинел — среда щелочная (pH ≈13). Ионы OH⁻ переводят лакмус в синюю форму.',
        en: 'The litmus turned blue — the solution is alkaline (pH ≈13). OH⁻ ions turn litmus into its blue form.',
      },
      goal: { type: 'add', substance: 'litmus', to: 'testTube', minDrops: 2, target: 'tube2' },
    },
    {
      id: 'litmus-water',
      title: { uz: 'Lakmus suvda', ru: 'Лакмус в воде', en: 'Litmus in water' },
      instruction: {
        uz: 'Lakmusdan 3-probirkaga (suv) 2–3 tomchi tomizing.',
        ru: 'Добавьте 2–3 капли лакмуса в 3-ю пробирку (вода).',
        en: 'Add 2–3 drops of litmus to tube 3 (water).',
      },
      safety: [
        { uz: 'Probirkani yon tomondan, ko‘z darajasida kuzating — og‘ziga yuqoridan qaramang.', ru: 'Наблюдайте за пробиркой сбоку, на уровне глаз, — не заглядывайте в неё сверху.', en: 'Look at the tube from the side at eye level — never look down into it.' },
      ],
      hint: {
        uz: 'Rangni boshqa probirkalar bilan solishtiring.',
        ru: 'Сравните окраску с другими пробирками.',
        en: 'Compare the colour with the other tubes.',
      },
      observation: {
        uz: 'Lakmus binafsha rangda qoldi — muhit neytral (pH = 7). Demak, suv kislota ham, ishqor ham emas.',
        ru: 'Лакмус остался фиолетовым — среда нейтральная (pH = 7). Значит, вода не кислота и не щёлочь.',
        en: 'The litmus stayed purple — the solution is neutral (pH 7). So water is neither an acid nor an alkali.',
      },
      goal: { type: 'add', substance: 'litmus', to: 'testTube', minDrops: 2, target: 'tube3' },
    },
    {
      id: 'phph-acid',
      title: { uz: 'Fenolftalein kislotada', ru: 'Фенолфталеин в кислоте', en: 'Phenolphthalein in acid' },
      instruction: {
        uz: 'Fenolftalein tomizgichi bilan 4-probirkaga (HCl) 2–3 tomchi fenolftalein tomizing.',
        ru: 'Пипеткой для фенолфталеина добавьте 2–3 капли фенолфталеина в 4-ю пробирку (HCl).',
        en: 'With the phenolphthalein dropper, add 2–3 drops of phenolphthalein to tube 4 (HCl).',
      },
      safety: [
        { uz: 'Fenolftalein spirtli eritma — uni alangadan uzoqda saqlang va yutmang.', ru: 'Фенолфталеин — спиртовой раствор: держите его вдали от огня и не глотайте.', en: 'Phenolphthalein is an alcoholic solution — keep it away from flames and never swallow it.' },
      ],
      hint: {
        uz: 'Lakmus tomizgichini emas, fenolftalein tomizgichini oling.',
        ru: 'Возьмите пипетку для фенолфталеина, а не для лакмуса.',
        en: 'Use the phenolphthalein dropper, not the litmus one.',
      },
      observation: {
        uz: 'Fenolftalein rangsiz qoldi — kislotali muhitda u rangini o‘zgartirmaydi.',
        ru: 'Фенолфталеин остался бесцветным — в кислой среде его окраска не меняется.',
        en: 'The phenolphthalein stayed colourless — it does not change colour in acid.',
      },
      goal: { type: 'add', substance: 'phenolphthalein', to: 'testTube', minDrops: 2, target: 'tube4' },
    },
    {
      id: 'phph-base',
      title: { uz: 'Fenolftalein ishqorda', ru: 'Фенолфталеин в щёлочи', en: 'Phenolphthalein in alkali' },
      instruction: {
        uz: '5-probirkaga (NaOH) 2–3 tomchi fenolftalein tomizing.',
        ru: 'Добавьте 2–3 капли фенолфталеина в 5-ю пробирку (NaOH).',
        en: 'Add 2–3 drops of phenolphthalein to tube 5 (NaOH).',
      },
      safety: [
        { uz: 'Hech qachon probirka og‘zini barmoq bilan berkitib chayqatmang.', ru: 'Никогда не закрывайте пробирку пальцем, чтобы встряхнуть её.', en: 'Never close a test tube with your finger to shake it.' },
      ],
      hint: {
        uz: 'Fenolftalein tomizgichida eritma qolgan bo‘lsa, qayta to‘ldirmang.',
        ru: 'Если в пипетке остался фенолфталеин, набирать заново не нужно.',
        en: 'If the phenolphthalein dropper still holds some solution, do not refill it.',
      },
      observation: {
        uz: 'Eritma pushti-malina rangga kirdi — muhit ishqoriy. Fenolftalein ishqorni aniqlashning eng qulay indikatori.',
        ru: 'Раствор стал малиновым — среда щелочная. Фенолфталеин — самый удобный индикатор на щёлочь.',
        en: 'The solution turned pink to magenta — it is alkaline. Phenolphthalein is the handiest indicator for alkalis.',
      },
      goal: { type: 'add', substance: 'phenolphthalein', to: 'testTube', minDrops: 2, target: 'tube5' },
    },
    {
      id: 'neutralise',
      title: { uz: 'Ishqorni neytrallang', ru: 'Нейтрализуйте щёлочь', en: 'Neutralise the alkali' },
      instruction: {
        uz: 'HCl tomizgichi bilan 5-probirkaga xlorid kislotani tomchilab qo‘shing, pushti rang yo‘qolguncha (≈40 tomchi).',
        ru: 'Пипеткой для HCl добавляйте соляную кислоту в 5-ю пробирку по каплям, пока не исчезнет малиновая окраска (≈40 капель).',
        en: 'With the HCl dropper, add hydrochloric acid to tube 5 drop by drop until the pink colour disappears (≈40 drops).',
      },
      safety: [
        { uz: 'Oxirida kislotani bittadan tomchilang va har tomchidan keyin rangni kuzating.', ru: 'В конце добавляйте кислоту по одной капле и после каждой следите за окраской.', en: 'Near the end add the acid one drop at a time and watch the colour after each drop.' },
        { uz: 'Hech qachon kislota va ishqorni tez quymang — sachrashi mumkin.', ru: 'Никогда не приливайте кислоту и щёлочь быстро — возможно разбрызгивание.', en: 'Never pour acid and alkali together quickly — they may splash.' },
      ],
      hint: {
        uz: 'Tomizgichga 2 ml (40 tomchi) sig‘adi. Probirka og‘zida bosib tursangiz, tomchilar ketma-ket tushadi.',
        ru: 'В пипетку помещается 2 мл (40 капель). Если удерживать нажатие над пробиркой, капли падают одна за другой.',
        en: 'The dropper holds 2 mL (40 drops). If you press and hold over the tube, drops fall one after another.',
      },
      observation: {
        uz: 'Pushti rang yo‘qoldi — ishqor to‘liq neytrallandi: HCl + NaOH → NaCl + H₂O. Probirkada endi osh tuzining suvdagi eritmasi, pH ≈7.',
        ru: 'Малиновая окраска исчезла — щёлочь полностью нейтрализована: HCl + NaOH → NaCl + H₂O. Теперь в пробирке раствор поваренной соли, pH ≈7.',
        en: 'The pink colour has gone — the alkali is completely neutralised: HCl + NaOH → NaCl + H₂O. The tube now holds salt water, pH ≈7.',
      },
      goal: { type: 'add', substance: 'hcl', to: 'testTube', minDrops: 40, target: 'tube5' },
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
        { uz: 'Albatta ishlatilgan eritmalarni chiqindi idishiga to‘king, lavaboga emas.', ru: 'Обязательно сливайте использованные растворы в контейнер для отходов, а не в раковину.', en: 'Always pour used solutions into the waste container, not down the sink.' },
      ],
      hint: {
        uz: 'Ikkilansangiz, “Nazariya” bo‘limini qayta o‘qing.',
        ru: 'Если сомневаетесь, перечитайте вкладку «Теория».',
        en: 'If unsure, re-read the “Theory” tab.',
      },
      observation: {
        uz: 'Zo‘r! Endi siz kislota va ishqorni indikator yordamida aniqlay olasiz va neytrallanish nima ekanini bilasiz.',
        ru: 'Отлично! Теперь вы умеете определять кислоту и щёлочь индикатором и знаете, что такое нейтрализация.',
        en: 'Excellent! You can now identify acids and alkalis with indicators and you know what neutralisation is.',
      },
      goal: { type: 'quizPassed' },
    },
  ],
  quiz: [
    {
      id: 'q1',
      question: { uz: 'Fenolftalein ishqoriy eritmada qanday rangga kiradi?', ru: 'Какую окраску имеет фенолфталеин в щелочном растворе?', en: 'What colour is phenolphthalein in an alkaline solution?' },
      options: [
        { uz: 'Rangsiz', ru: 'Бесцветный', en: 'Colourless' },
        { uz: 'Pushti-malina', ru: 'Малиновый', en: 'Pink to magenta' },
        { uz: 'Ko‘k', ru: 'Синий', en: 'Blue' },
        { uz: 'Sariq', ru: 'Жёлтый', en: 'Yellow' },
      ],
      correct: 1,
      explanation: {
        uz: 'Fenolftalein pH > 8,2 bo‘lganda pushti-malina rangga kiradi; kislotali va neytral muhitda rangsiz.',
        ru: 'Фенолфталеин становится малиновым при pH > 8,2; в кислой и нейтральной среде он бесцветен.',
        en: 'Phenolphthalein turns pink to magenta at pH > 8.2; in acidic and neutral solutions it is colourless.',
      },
    },
    {
      id: 'q2',
      question: { uz: 'Lakmus kislotada qanday rangda bo‘ladi?', ru: 'Какого цвета лакмус в кислоте?', en: 'What colour is litmus in acid?' },
      options: [
        { uz: 'Qizil', ru: 'Красный', en: 'Red' },
        { uz: 'Ko‘k', ru: 'Синий', en: 'Blue' },
        { uz: 'Binafsha', ru: 'Фиолетовый', en: 'Purple' },
        { uz: 'Yashil', ru: 'Зелёный', en: 'Green' },
      ],
      correct: 0,
      explanation: {
        uz: 'Lakmus kislotada qizil, neytral muhitda binafsha, ishqorda ko‘k bo‘ladi.',
        ru: 'Лакмус в кислоте красный, в нейтральной среде фиолетовый, в щёлочи синий.',
        en: 'Litmus is red in acid, purple in neutral solution and blue in alkali.',
      },
    },
    {
      id: 'q3',
      question: { uz: 'Neytrallanish reaksiyasining to‘g‘ri tenglamasini tanlang.', ru: 'Выберите правильное уравнение реакции нейтрализации.', en: 'Choose the correct equation for the neutralisation.' },
      options: [
        { uz: 'HCl + NaOH → NaCl + H₂O', ru: 'HCl + NaOH → NaCl + H₂O', en: 'HCl + NaOH → NaCl + H₂O' },
        { uz: 'HCl + NaOH → NaClO + H₂', ru: 'HCl + NaOH → NaClO + H₂', en: 'HCl + NaOH → NaClO + H₂' },
        { uz: '2HCl + NaOH → NaCl₂ + H₂O', ru: '2HCl + NaOH → NaCl₂ + H₂O', en: '2HCl + NaOH → NaCl₂ + H₂O' },
        { uz: 'HCl + H₂O → NaOH + Cl₂', ru: 'HCl + H₂O → NaOH + Cl₂', en: 'HCl + H₂O → NaOH + Cl₂' },
      ],
      correct: 0,
      explanation: {
        uz: 'Kislota va ishqordan tuz (NaCl) va suv hosil bo‘ladi; tenglamada har bir element atomlari soni teng.',
        ru: 'Из кислоты и щёлочи образуются соль (NaCl) и вода; число атомов каждого элемента в обеих частях равно.',
        en: 'An acid and an alkali give a salt (NaCl) and water; the number of atoms of each element is the same on both sides.',
      },
    },
    {
      id: 'q4',
      question: { uz: 'Fenolftalein qo‘shilgan eritma rangsiz qoldi. Qaysi xulosa to‘g‘ri?', ru: 'Раствор с фенолфталеином остался бесцветным. Какой вывод верен?', en: 'A solution with phenolphthalein stayed colourless. Which conclusion is correct?' },
      options: [
        { uz: 'Eritma albatta kislota', ru: 'Раствор точно кислота', en: 'It is definitely an acid' },
        { uz: 'Eritma kislotali yoki neytral (pH < 8,2)', ru: 'Среда кислая или нейтральная (pH < 8,2)', en: 'It is acidic or neutral (pH < 8.2)' },
        { uz: 'Eritma albatta ishqor', ru: 'Раствор точно щёлочь', en: 'It is definitely an alkali' },
        { uz: 'Eritmada hech qanday modda yo‘q', ru: 'В растворе нет никаких веществ', en: 'There is nothing dissolved in it' },
      ],
      correct: 1,
      explanation: {
        uz: 'Fenolftalein faqat pH > 8,2 da rangli. Kislotani suvdan farqlash uchun lakmus yoki universal indikator kerak.',
        ru: 'Фенолфталеин окрашен только при pH > 8,2. Чтобы отличить кислоту от воды, нужен лакмус или универсальный индикатор.',
        en: 'Phenolphthalein is coloured only at pH > 8.2. To tell an acid from water you need litmus or universal indicator.',
      },
    },
    {
      id: 'q5',
      question: { uz: '2 ml 0,1 mol/l NaOH ni to‘liq neytrallash uchun 0,1 mol/l HCl dan qancha kerak?', ru: 'Сколько HCl 0,1 моль/л нужно, чтобы нейтрализовать 2 мл NaOH 0,1 моль/л?', en: 'How much 0.1 mol/L HCl is needed to neutralise 2 mL of 0.1 mol/L NaOH?' },
      options: [
        { uz: '1 ml', ru: '1 мл', en: '1 mL' },
        { uz: '2 ml', ru: '2 мл', en: '2 mL' },
        { uz: '4 ml', ru: '4 мл', en: '4 mL' },
        { uz: '20 ml', ru: '20 мл', en: '20 mL' },
      ],
      correct: 1,
      explanation: {
        uz: 'Reaksiya 1 : 1 nisbatda boradi: n(NaOH) = 0,002 l × 0,1 mol/l = 0,0002 mol. Shuncha HCl kerak — bu 2 ml (40 tomchi).',
        ru: 'Реакция идёт в соотношении 1 : 1: n(NaOH) = 0,002 л × 0,1 моль/л = 0,0002 моль. Столько же нужно HCl — это 2 мл (40 капель).',
        en: 'The reaction is 1 : 1: n(NaOH) = 0.002 L × 0.1 mol/L = 0.0002 mol. The same amount of HCl is needed — that is 2 mL (40 drops).',
      },
    },
  ],
  formulas: [
    {
      formula: 'n = c · V',
      meaning: {
        uz: 'n — modda miqdori (mol), c — molyar konsentratsiya (mol/l), V — eritma hajmi (l). Masalan, 2 ml (0,002 l) 0,1 mol/l NaOH: n = 0,1 · 0,002 = 0,0002 mol.',
        ru: 'n — количество вещества (моль), c — молярная концентрация (моль/л), V — объём раствора (л). Например, 2 мл (0,002 л) NaOH 0,1 моль/л: n = 0,1 · 0,002 = 0,0002 моль.',
        en: 'n — amount of substance (mol), c — molar concentration (mol/L), V — volume of solution (L). For example, 2 mL (0.002 L) of 0.1 mol/L NaOH: n = 0.1 · 0.002 = 0.0002 mol.',
      },
    },
    {
      formula: 'pH = −lg[H⁺]',
      meaning: {
        uz: 'pH — muhit kislotaliligining ko‘rsatkichi, [H⁺] — vodorod ionlari konsentratsiyasi (mol/l). Kuchli kislota 0,1 mol/l HCl uchun [H⁺] = 0,1, demak pH = −lg 0,1 = 1.',
        ru: 'pH — показатель кислотности среды, [H⁺] — концентрация ионов водорода (моль/л). Для сильной кислоты HCl 0,1 моль/л [H⁺] = 0,1, значит pH = −lg 0,1 = 1.',
        en: 'pH — acidity of the solution, [H⁺] — concentration of hydrogen ions (mol/L). For HCl at 0.1 mol/L, [H⁺] = 0.1, so pH = −lg 0.1 = 1.',
      },
    },
    {
      formula: 'n(HCl) = n(NaOH)',
      meaning: {
        uz: 'Neytrallanish reaksiyasi 1 : 1 nisbatda boradi (HCl + NaOH → NaCl + H₂O), shuning uchun kislota va ishqorning mol soni teng bo‘lishi kerak.',
        ru: 'Реакция нейтрализации идёт в соотношении 1 : 1 (HCl + NaOH → NaCl + H₂O), поэтому количества вещества кислоты и щёлочи должны быть равны.',
        en: 'The neutralisation reaction runs 1 : 1 (HCl + NaOH → NaCl + H₂O), so the amounts of acid and alkali in moles must be equal.',
      },
    },
  ],
  homework: [
    {
      id: 'hw1',
      kind: 'choice',
      question: {
        uz: 'Noma’lum rangsiz eritmaga lakmus tomizildi va u qizil rangga kirdi. Bu qanday eritma?',
        ru: 'В бесцветный неизвестный раствор добавили лакмус, и он покраснел. Что это за раствор?',
        en: 'Litmus was added to an unknown colourless solution and it turned red. What is the solution?',
      },
      options: [
        { uz: 'Ishqor (NaOH)', ru: 'Щёлочь (NaOH)', en: 'An alkali (NaOH)' },
        { uz: 'Neytral suv', ru: 'Нейтральная вода', en: 'Neutral water' },
        { uz: 'Kislota (HCl)', ru: 'Кислота (HCl)', en: 'An acid (HCl)' },
        { uz: 'Osh tuzi eritmasi', ru: 'Раствор поваренной соли', en: 'Salt solution' },
      ],
      correct: 2,
      explanation: {
        uz: 'Lakmus kislotali muhitda qizil bo‘ladi. Ishqorda ko‘k, neytral suvda esa binafsha rangda qoladi.',
        ru: 'Лакмус в кислой среде красный. В щёлочи он синий, в нейтральной воде остаётся фиолетовым.',
        en: 'Litmus is red in an acid. It is blue in alkali, and stays purple in neutral water.',
      },
    },
    {
      id: 'hw2',
      kind: 'choice',
      question: {
        uz: 'Neytrallanishning qisqa ionli tenglamasi qaysi?',
        ru: 'Какое сокращённое ионное уравнение нейтрализации?',
        en: 'Which is the short ionic equation of neutralisation?',
      },
      options: [
        { uz: 'Na⁺ + Cl⁻ → NaCl', ru: 'Na⁺ + Cl⁻ → NaCl', en: 'Na⁺ + Cl⁻ → NaCl' },
        { uz: 'H⁺ + OH⁻ → H₂O', ru: 'H⁺ + OH⁻ → H₂O', en: 'H⁺ + OH⁻ → H₂O' },
        { uz: 'H⁺ + Cl⁻ → HCl', ru: 'H⁺ + Cl⁻ → HCl', en: 'H⁺ + Cl⁻ → HCl' },
        { uz: 'H₂O → H⁺ + OH⁻', ru: 'H₂O → H⁺ + OH⁻', en: 'H₂O → H⁺ + OH⁻' },
      ],
      correct: 1,
      explanation: {
        uz: 'Neytrallanishda kislotadagi H⁺ va ishqordagi OH⁻ birikib suv (H₂O) hosil qiladi. Na⁺ va Cl⁻ ionlari reaksiyada o‘zgarmaydi, eritmada qoladi.',
        ru: 'В нейтрализации ионы H⁺ кислоты и OH⁻ щёлочи образуют воду H₂O. Ионы Na⁺ и Cl⁻ в реакции не меняются — остаются в растворе.',
        en: 'In neutralisation the H⁺ ions of the acid and the OH⁻ ions of the alkali combine to form water, H₂O. The Na⁺ and Cl⁻ ions do not change; they stay in solution.',
      },
    },
    {
      id: 'hw3',
      kind: 'number',
      question: {
        uz: 'Eritmada HCl konsentratsiyasi 0,01 mol/l. Uning pH ini toping.',
        ru: 'Концентрация HCl в растворе 0,01 моль/л. Найдите pH раствора.',
        en: 'The concentration of HCl in a solution is 0.01 mol/L. Find its pH.',
      },
      answer: 2,
      tolerance: 0.05,
      explanation: {
        uz: '[H⁺] = 0,01 mol/l; pH = −lg 0,01 = 2.',
        ru: '[H⁺] = 0,01 моль/л; pH = −lg 0,01 = 2.',
        en: '[H⁺] = 0.01 mol/L; pH = −lg 0.01 = 2.',
      },
    },
    {
      id: 'hw4',
      kind: 'number',
      question: {
        uz: '5 ml 0,2 mol/l NaOH ni to‘liq neytrallash uchun 0,1 mol/l HCl dan necha ml kerak?',
        ru: 'Сколько мл HCl 0,1 моль/л нужно, чтобы полностью нейтрализовать 5 мл NaOH 0,2 моль/л?',
        en: 'How many mL of 0.1 mol/L HCl are needed to neutralise 5 mL of 0.2 mol/L NaOH completely?',
      },
      answer: 10,
      tolerance: 0.5,
      unit: 'ml',
      explanation: {
        uz: 'n(NaOH) = 0,2 · 0,005 = 0,001 mol; n(HCl) = n(NaOH) = 0,001 mol; V(HCl) = n / c = 0,001 / 0,1 = 0,01 l = 10 ml.',
        ru: 'n(NaOH) = 0,2 · 0,005 = 0,001 моль; n(HCl) = n(NaOH) = 0,001 моль; V(HCl) = n / c = 0,001 / 0,1 = 0,01 л = 10 мл.',
        en: 'n(NaOH) = 0.2 · 0.005 = 0.001 mol; n(HCl) = n(NaOH) = 0.001 mol; V(HCl) = n / c = 0.001 / 0.1 = 0.01 l = 10 ml.',
      },
    },
    {
      id: 'hw5',
      kind: 'open',
      question: {
        uz: 'Nega neytrallash oxirida kislotani bittadan tomchilab qo‘shish kerak? Fenolftalein rangi qanday o‘zgaradi va nima uchun?',
        ru: 'Почему в конце нейтрализации кислоту нужно добавлять по одной капле? Как меняется окраска фенолфталеина и почему?',
        en: 'Why should acid be added one drop at a time near the end of neutralisation? How does the colour of phenolphthalein change, and why?',
      },
      sample: {
        uz: 'Neytrallash nuqtasi yaqinida pH keskin o‘zgaradi: bitta tomchi ham qolgan ishqorni neytrallashi mumkin. Fenolftalein malina rangdan rangsizga o‘tadi, chunki ishqor qolmaydi va pH 8,2 dan past bo‘ladi. Bittadan tomchilasak, rang o‘tishini aniq ushlab qolamiz va kislotaning ortig‘ini qo‘shib yubormaymiz.',
        ru: 'Вблизи точки нейтрализации pH резко меняется: одна капля может нейтрализовать остаток щёлочи. Фенолфталеин меняет малиновую окраску на бесцветную, когда щёлочи не остаётся и pH падает ниже 8,2. Добавляя по одной капле, мы точно поймаем момент перехода и не добавим лишнюю кислоту.',
        en: 'Near the neutral point the pH changes sharply: a single drop can neutralise the rest of the alkali. Phenolphthalein goes from magenta to colourless when no alkali is left and the pH drops below 8.2. Adding one drop at a time lets us catch the change exactly, without adding excess acid.',
      },
    },
  ],
}
