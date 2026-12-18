/**
 * Intro lab 9 — Identifying acids and alkalis with indicators (beginner version): universal indicator in HCl / water /
 * NaOH (red / green / violet) and a natural indicator, red-cabbage juice (red in acid, yellow in 0,1 M NaOH, pH 13).
 * The intermediate lesson `indicators` covers litmus, phenolphthalein and titration. TZ: docs/content/intro-09-indicators-basic.md
 */
import type { Lesson } from '../../../contracts/types'
import { fx, hwChoice, hwNumber, hwOpen, PPE_BENCH, ppeStep, q, quizStep, rackWithTubes, same, step, t } from './intro-kit'

const hcl = [{ substance: 'hcl' as const, ml: 2, molL: 0.1 }]
const naoh = [{ substance: 'naoh' as const, ml: 2, molL: 0.1 }]
const water = [{ substance: 'water' as const, ml: 2 }]

export const indicatorsBasic: Lesson = {
  id: 'indicators-basic',
  order: 9,
  grade: 7,
  title: t('Indikatorlar yordamida kislota va ishqorlarni aniqlash', 'Определение кислот и щелочей с помощью индикаторов', 'Telling acids and alkalis apart with indicators'),
  summary: t(
    'Universal indikator va qizil karam sharbati bilan kislota, suv va ishqorning rangini solishtirasiz va pH shkalasi bilan tanishasiz.',
    'Сравните окраску кислоты, воды и щёлочи с универсальным индикатором и соком краснокочанной капусты и познакомитесь со шкалой pH.',
    'Compare the colours of an acid, water and an alkali with universal indicator and red-cabbage juice, and meet the pH scale.',
  ),
  goals: [
    t('Indikator nima ekanini tushuntirish', 'Объяснять, что такое индикатор', 'Explain what an indicator is'),
    t('pH shkalasidan foydalanish', 'Пользоваться шкалой pH', 'Use the pH scale'),
    t('Tabiiy indikator bilan ishlash', 'Работать с природным индикатором', 'Use a natural indicator'),
  ],
  durationMin: 15,
  level: 'basic',
  theory: [
    t(
      '**Kislotalar** (xlorid kislota, limon sharbati, sirka) nordon, **ishqorlar** (natriy gidroksid, sovun eritmasi) sovunsimon. Lekin laboratoriyada moddalarni hech qachon tatib ko‘rmaymiz — buning uchun **indikatorlar** bor: ular muhitga qarab rangini o‘zgartiradi.',
      '**Кислоты** (соляная кислота, лимонный сок, уксус) кислые, **щёлочи** (гидроксид натрия, мыльный раствор) мылкие. Но в лаборатории вещества никогда не пробуют — для этого есть **индикаторы**: они меняют окраску в зависимости от среды.',
      '**Acids** (hydrochloric acid, lemon juice, vinegar) taste sour and **alkalis** (sodium hydroxide, soapy water) feel soapy. But in the lab we never taste anything — we use **indicators**, which change colour depending on the solution.',
    ),
    t(
      '**pH shkalasi** 0 dan 14 gacha: pH < 7 — kislotali, pH = 7 — neytral, pH > 7 — ishqoriy. **Universal indikator** butun shkala bo‘yicha rang beradi: qizil (kuchli kislota) → sariq → yashil (neytral) → ko‘k → binafsha (kuchli ishqor).',
      '**Шкала pH** от 0 до 14: pH < 7 — кислая среда, pH = 7 — нейтральная, pH > 7 — щелочная. **Универсальный индикатор** окрашивается по всей шкале: красный (сильная кислота) → жёлтый → зелёный (нейтральная) → синий → фиолетовый (сильная щёлочь).',
      'The **pH scale** runs from 0 to 14: below 7 is acidic, 7 is neutral, above 7 is alkaline. **Universal indicator** changes colour along the whole scale: red (strong acid) → yellow → green (neutral) → blue → violet (strong alkali).',
    ),
    t(
      '**Tabiiy indikatorlar.** Qizil karam, lavlagi, qora smorodina tarkibidagi **antotsianlar** ham indikator: qizil karam sharbati kislotada qizil, neytral muhitda binafsha, kuchsiz ishqorda ko‘k-yashil, kuchli ishqorda sariq bo‘ladi.',
      '**Природные индикаторы.** **Антоцианы** краснокочанной капусты, свёклы, чёрной смородины — тоже индикаторы: сок красной капусты красный в кислоте, фиолетовый в нейтральной среде, сине-зелёный в слабой щёлочи и жёлтый в сильной.',
      '**Natural indicators.** The **anthocyanins** in red cabbage, beetroot and blackcurrants are indicators too: red-cabbage juice is red in acid, violet in neutral solution, blue-green in weak alkali and yellow in strong alkali.',
    ),
  ],
  equations: ['HCl → H⁺ + Cl⁻', 'NaOH → Na⁺ + OH⁻'],
  bench: [
    ...PPE_BENCH,
    ...rackWithTubes(420, [
      { id: 'tube1', label: 'HCl', contents: hcl },
      { id: 'tube2', label: 'H₂O', contents: water },
      { id: 'tube3', label: 'NaOH', contents: naoh },
      { id: 'tube4', label: 'HCl', contents: hcl },
      { id: 'tube5', label: 'H₂O', contents: water },
      { id: 'tube6', label: 'NaOH', contents: naoh },
    ]),
    { id: 'bottleUi', kind: 'reagentBottle', x: 700, y: 610, contents: [{ substance: 'universal-indicator', ml: 50, molL: 0.01 }] },
    { id: 'dropperUi', kind: 'dropper', x: 790, y: 600 },
    { id: 'bottleCabbage', kind: 'reagentBottle', x: 840, y: 610, contents: [{ substance: 'red-cabbage', ml: 50, molL: 0.002 }] },
    { id: 'dropperCabbage', kind: 'dropper', x: 930, y: 600 },
  ],
  reagents: ['universal-indicator', 'red-cabbage'],
  steps: [
    ppeStep(t('Hech qachon kislota yoki ishqorni tatib ko‘rmang — buning uchun indikator bor.', 'Никогда не пробуйте кислоту или щёлочь на вкус — для этого есть индикатор.', 'Never taste an acid or alkali — that is what indicators are for.')),
    step({
      id: 'ui-acid',
      title: t('Universal indikator kislotada', 'Универсальный индикатор в кислоте', 'Universal indicator in acid'),
      instruction: t('Universal indikatordan 1-probirkaga (HCl) 2 tomchi tomizing.', 'Добавьте 2 капли универсального индикатора в пробирку 1 (HCl).', 'Add 2 drops of universal indicator to tube 1 (HCl).'),
      safety: [t('Albatta tomizgich uchini probirka devoriga tekkizmang.', 'Обязательно не касайтесь пипеткой стенок пробирки.', 'Always keep the dropper tip off the tube wall.')],
      hint: t('Tomizgichni chap shisha og‘zida bosing, so‘ng 1-probirka ustida bosing.', 'Нажмите пипеткой у левой склянки, затем над пробиркой 1.', 'Click the dropper at the left bottle, then over tube 1.'),
      observation: t('Eritma qizil — pH ≈1, muhit kuchli kislotali.', 'Раствор красный — pH ≈1, среда сильнокислая.', 'The solution is red — pH ≈1, strongly acidic.'),
      goal: { type: 'add', substance: 'universal-indicator', to: 'testTube', minDrops: 2, target: 'tube1' },
    }),
    step({
      id: 'ui-water',
      title: t('Universal indikator suvda', 'Универсальный индикатор в воде', 'Universal indicator in water'),
      instruction: t('2-probirkaga (suv) 2 tomchi universal indikator tomizing.', 'Добавьте 2 капли универсального индикатора в пробирку 2 (вода).', 'Add 2 drops of universal indicator to tube 2 (water).'),
      safety: [t('Probirkani ko‘z darajasida, yon tomondan kuzating.', 'Наблюдайте за пробиркой сбоку, на уровне глаз.', 'Look at the tube from the side at eye level.')],
      hint: t('Xuddi shu tomizgichdan foydalaning.', 'Используйте ту же пипетку.', 'Use the same dropper.'),
      observation: t('Eritma yashil — pH = 7, muhit neytral.', 'Раствор зелёный — pH = 7, среда нейтральная.', 'The solution is green — pH 7, neutral.'),
      goal: { type: 'add', substance: 'universal-indicator', to: 'testTube', minDrops: 2, target: 'tube2' },
    }),
    step({
      id: 'ui-base',
      title: t('Universal indikator ishqorda', 'Универсальный индикатор в щёлочи', 'Universal indicator in alkali'),
      instruction: t('3-probirkaga (NaOH) 2 tomchi universal indikator tomizing.', 'Добавьте 2 капли универсального индикатора в пробирку 3 (NaOH).', 'Add 2 drops of universal indicator to tube 3 (NaOH).'),
      safety: [t('NaOH o‘yuvchi — teriga tegsa, ko‘p suv bilan yuving.', 'NaOH едкий — при попадании на кожу промойте большим количеством воды.', 'NaOH is corrosive — rinse with plenty of water if it touches skin.')],
      hint: t('Rangni pH shkalasi bilan solishtiring.', 'Сравните окраску со шкалой pH.', 'Compare the colour with the pH scale.'),
      observation: t('Eritma binafsha — pH ≈13, muhit kuchli ishqoriy.', 'Раствор фиолетовый — pH ≈13, среда сильнощелочная.', 'The solution is violet — pH ≈13, strongly alkaline.'),
      goal: { type: 'add', substance: 'universal-indicator', to: 'testTube', minDrops: 2, target: 'tube3' },
    }),
    step({
      id: 'cabbage-acid',
      title: t('Karam sharbati kislotada', 'Капустный сок в кислоте', 'Cabbage juice in acid'),
      instruction: t('Karam sharbati tomizgichi bilan 4-probirkaga (HCl) 3 tomchi tomizing.', 'Пипеткой для капустного сока добавьте 3 капли в пробирку 4 (HCl).', 'With the cabbage-juice dropper add 3 drops to tube 4 (HCl).'),
      safety: [t('Albatta har bir indikator uchun o‘z tomizgichidan foydalaning.', 'Обязательно используйте для каждого индикатора свою пипетку.', 'Always use each indicator’s own dropper.')],
      hint: t('Karam sharbati — o‘ngdagi binafsha shisha.', 'Капустный сок — фиолетовая склянка справа.', 'The cabbage juice is the violet bottle on the right.'),
      observation: t('Binafsha sharbat kislotada qizil rangga kirdi.', 'Фиолетовый сок в кислоте стал красным.', 'The violet juice turned red in the acid.'),
      goal: { type: 'add', substance: 'red-cabbage', to: 'testTube', minDrops: 3, target: 'tube4' },
    }),
    step({
      id: 'cabbage-base',
      title: t('Karam sharbati ishqorda', 'Капустный сок в щёлочи', 'Cabbage juice in alkali'),
      instruction: t('6-probirkaga (NaOH) 3 tomchi karam sharbati tomizing. Xohlasangiz, 5-probirkaga (suv) ham tomizib solishtiring.', 'Добавьте 3 капли капустного сока в пробирку 6 (NaOH). Можно добавить и в пробирку 5 (вода) для сравнения.', 'Add 3 drops of cabbage juice to tube 6 (NaOH). You may also add some to tube 5 (water) to compare.'),
      safety: [t('Ishlatilgan eritmalarni chiqindi idishiga to‘king.', 'Сливайте использованные растворы в контейнер для отходов.', 'Pour used solutions into the waste container.')],
      hint: t('6-probirka taglikning eng o‘ng uyasida.', 'Пробирка 6 — в крайнем правом гнезде.', 'Tube 6 is in the rightmost hole.'),
      observation: t('Ishqorda sharbat sariq-yashil rangga kirdi, suvda esa binafsha qoldi. Tabiiy indikator ham kislota va ishqorni farqlaydi.', 'В щёлочи сок стал жёлто-зелёным, в воде остался фиолетовым. Природный индикатор тоже различает кислоту и щёлочь.', 'In the alkali the juice turned yellow-green; in water it stayed violet. A natural indicator also tells acids from alkalis.'),
      goal: { type: 'add', substance: 'red-cabbage', to: 'testTube', minDrops: 3, target: 'tube6' },
    }),
    quizStep(t('Barakalla! Endi siz kislota va ishqorni indikator yordamida aniqlay olasiz.', 'Молодец! Теперь вы умеете определять кислоту и щёлочь индикатором.', 'Well done! You can now identify acids and alkalis with indicators.')),
  ],
  quiz: [
    q('q1', t('pH = 7 qanday muhit?', 'Какая среда при pH = 7?', 'What kind of solution has pH 7?'),
      [t('Kislotali', 'Кислая', 'Acidic'), t('Neytral', 'Нейтральная', 'Neutral'), t('Ishqoriy', 'Щелочная', 'Alkaline'), t('Bunday pH bo‘lmaydi', 'Такого pH нет', 'There is no such pH')],
      1, t('pH = 7 — neytral muhit (toza suv).', 'pH = 7 — нейтральная среда (чистая вода).', 'pH 7 is neutral (pure water).')),
    q('q2', t('Universal indikator NaOH eritmasida qanday rangda?', 'Какой цвет у универсального индикатора в растворе NaOH?', 'What colour is universal indicator in NaOH solution?'),
      [t('Qizil', 'Красный', 'Red'), t('Yashil', 'Зелёный', 'Green'), t('Binafsha', 'Фиолетовый', 'Violet'), t('Sariq', 'Жёлтый', 'Yellow')],
      2, t('Kuchli ishqorda (pH 12–14) universal indikator binafsha.', 'В сильной щёлочи (pH 12–14) универсальный индикатор фиолетовый.', 'In a strong alkali (pH 12–14) universal indicator is violet.')),
    q('q3', t('Qizil karam sharbati kislotada qanday rangga kiradi?', 'Какой цвет у сока красной капусты в кислоте?', 'What colour is red-cabbage juice in acid?'),
      [t('Qizil', 'Красный', 'Red'), t('Ko‘k', 'Синий', 'Blue'), t('Sariq', 'Жёлтый', 'Yellow'), t('Rangsiz', 'Бесцветный', 'Colourless')],
      0, t('Antotsianlar kislotali muhitda qizil.', 'Антоцианы в кислой среде красные.', 'Anthocyanins are red in acid.')),
    q('q4', t('Nega laboratoriyada kislotani tatib ko‘rib aniqlab bo‘lmaydi?', 'Почему в лаборатории кислоту нельзя определять на вкус?', 'Why must you never identify an acid by tasting it?'),
      [t('Taʼmi sezilmaydi', 'Вкус не чувствуется', 'It has no taste'), t('U zaharli va o‘yuvchi bo‘lishi mumkin', 'Она может быть ядовитой и едкой', 'It may be poisonous and corrosive'), t('Bu juda sekin', 'Это слишком долго', 'It takes too long'), t('Mumkin', 'Можно', 'You may')],
      1, t('Laboratoriya moddalari xavfli — ular faqat indikator bilan aniqlanadi.', 'Лабораторные вещества опасны — их определяют только индикатором.', 'Lab chemicals are dangerous — identify them only with indicators.')),
  ],
  formulas: [
    fx('pH < 7 · pH = 7 · pH > 7', t(
      'pH — muhit ko‘rsatkichi (0 dan 14 gacha): 7 dan kichik — kislotali, 7 ga teng — neytral, 7 dan katta — ishqoriy muhit.',
      'pH — показатель среды (от 0 до 14): меньше 7 — кислая, равен 7 — нейтральная, больше 7 — щелочная среда.',
      'pH shows how acidic or alkaline a solution is (0 to 14): below 7 — acidic, 7 — neutral, above 7 — alkaline.',
    )),
    fx('Mr(NaOH) = 23 + 16 + 1 = 40', t(
      'Natriy gidroksidning nisbiy molekulyar massasi: Ar(Na) = 23, Ar(O) = 16, Ar(H) = 1.',
      'Относительная молекулярная масса гидроксида натрия: Ar(Na) = 23, Ar(O) = 16, Ar(H) = 1.',
      'Relative molecular mass of sodium hydroxide: Ar(Na) = 23, Ar(O) = 16, Ar(H) = 1.',
    )),
    fx('ω = m(modda) / m(eritma) · 100 %', t(
      'ω — erigan moddaning massa ulushi (%), m(modda) — erigan modda massasi (g), m(eritma) — eritma massasi (g).',
      'ω — массовая доля растворённого вещества (%), m(вещества) — его масса (г), m(раствора) — масса раствора (г).',
      'ω — mass fraction of the dissolved substance (%), m(substance) — its mass (g), m(solution) — mass of the solution (g).',
    )),
  ],
  homework: [
    hwChoice('hw1', t('Universal indikator eritmada sariq rangga kirdi. Muhit qanday?', 'Универсальный индикатор в растворе стал жёлтым. Какая среда?', 'Universal indicator turned yellow in a solution. What kind of solution is it?'),
      [t('Kuchli ishqoriy', 'Сильнощелочная', 'Strongly alkaline'), t('Neytral', 'Нейтральная', 'Neutral'), t('Kuchsiz kislotali', 'Слабокислая', 'Weakly acidic'), t('Kuchsiz ishqoriy', 'Слабощелочная', 'Weakly alkaline')],
      2, t('Shkala: qizil (kuchli kislota) → sariq (kuchsiz kislota) → yashil (neytral) → ko‘k → binafsha (kuchli ishqor).', 'Шкала: красный (сильная кислота) → жёлтый (слабая кислота) → зелёный (нейтральная) → синий → фиолетовый (сильная щёлочь).', 'The scale: red (strong acid) → yellow (weak acid) → green (neutral) → blue → violet (strong alkali).')),
    hwChoice('hw2', t('Qaysi eritmaning pH qiymati 7 dan katta?', 'У какого раствора pH больше 7?', 'Which solution has a pH above 7?'),
      [t('Limon sharbati', 'Лимонный сок', 'Lemon juice'), t('Sirka', 'Уксус', 'Vinegar'), t('Sovunli suv', 'Мыльная вода', 'Soapy water'), t('Distillangan suv', 'Дистиллированная вода', 'Distilled water')],
      2, t('Sovun eritmasi ishqoriy (pH > 7). Limon sharbati va sirka — kislotali (pH < 7), distillangan suv — neytral (pH = 7).', 'Мыльный раствор щелочной (pH > 7). Лимонный сок и уксус — кислые (pH < 7), дистиллированная вода — нейтральная (pH = 7).', 'Soapy water is alkaline (pH > 7). Lemon juice and vinegar are acidic (pH < 7); distilled water is neutral (pH = 7).')),
    hwNumber('hw3', t('Xlorid kislota HCl ning nisbiy molekulyar massasini hisoblang (Ar: H = 1, Cl = 35,5).', 'Вычислите относительную молекулярную массу хлороводорода HCl (Ar: H = 1, Cl = 35,5).', 'Calculate the relative molecular mass of hydrogen chloride, HCl (Ar: H = 1, Cl = 35.5).'),
      36.5, null, 0.1, t('Mr(HCl) = 1 + 35,5 = 36,5', 'Mr(HCl) = 1 + 35,5 = 36,5', 'Mr(HCl) = 1 + 35.5 = 36.5')),
    hwNumber('hw4', t('NaOH ning 2 % li eritmasidan 200 g tayyorlash uchun necha gramm NaOH kerak?', 'Сколько граммов NaOH нужно, чтобы приготовить 200 г 2 %-ного раствора NaOH?', 'How many grams of NaOH are needed to make 200 g of a 2% NaOH solution?'),
      4, 'g', 0.05, t('m(NaOH) = m(eritma) · ω = 200 · 0,02 = 4 g; suv: 200 − 4 = 196 g.', 'm(NaOH) = m(раствора) · ω = 200 · 0,02 = 4 г; воды: 200 − 4 = 196 г.', 'm(NaOH) = m(solution) · ω = 200 · 0.02 = 4 g; water: 200 − 4 = 196 g.')),
    hwOpen('hw5', t('Uyda qizil karamdan indikator qanday tayyorlanadi? U bilan sirka va sovunli suvni qanday farqlaysiz?', 'Как приготовить индикатор из краснокочанной капусты дома? Как с его помощью отличить уксус от мыльной воды?', 'How can you make an indicator from red cabbage at home? How would you use it to tell vinegar from soapy water?'),
      t(
        'Qizil karam bargini maydalab, issiq suvda bir necha daqiqa ushlab turish va binafsha rangli sharbatni suzib olish kerak. Ikki stakanga sirka va sovunli suv quyib, har biriga bir necha tomchi sharbat qo‘shiladi. Sirkada sharbat qizil (kislotali muhit), sovunli suvda ko‘k-yashil (ishqoriy muhit) bo‘ladi. Rang o‘zgarishiga karamdagi antotsianlar sabab bo‘ladi.',
        'Нужно нарезать листья красной капусты, подержать их несколько минут в горячей воде и процедить фиолетовый сок. В два стакана наливают уксус и мыльную воду и добавляют в каждый несколько капель сока. В уксусе сок станет красным (кислая среда), в мыльной воде — сине-зелёным (щелочная среда). Цвет меняют антоцианы капусты.',
        'Chop red-cabbage leaves, leave them in hot water for a few minutes and strain off the violet juice. Pour vinegar and soapy water into two glasses and add a few drops of juice to each. In vinegar the juice turns red (acidic), in soapy water blue-green (alkaline). The colour change comes from the anthocyanins in the cabbage.',
      )),
  ],
}
