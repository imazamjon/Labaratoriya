/**
 * Intro lab 2 — Structure of the spirit-lamp flame. Light the lamp with the igniter, probe the flame zones with a
 * splint, heat water in a test tube held with tongs in the upper (hottest) zone, put the tube back, cap the lamp.
 * Spirit lamp ≈80 W, a test tube takes ≈16 % of it → 2 mL water warms ≈0,8 °C/s. TZ: docs/content/intro-02-spirit-lamp.md
 */
import type { Lesson } from '../../../contracts/types'
import { PPE_BENCH, ppeStep, q, quizStep, rackWithTubes, step, t } from './intro-kit'

export const spiritLampFlame: Lesson = {
  id: 'spirit-lamp-flame',
  order: 2,
  title: t('Spirt lampa alangasining tuzilishini o‘rganish', 'Изучение строения пламени спиртовки', 'The structure of a spirit-lamp flame'),
  summary: t(
    'Spirt lampani xavfsiz yoqasiz, alanga qismlarini cho‘p bilan tekshirasiz va probirkadagi suvni alanganing eng issiq qismida isitasiz.',
    'Безопасно зажжёте спиртовку, исследуете зоны пламени лучиной и нагреете воду в пробирке в самой горячей части пламени.',
    'Light a spirit lamp safely, probe the flame zones with a splint and heat water in a test tube in the hottest part of the flame.',
  ),
  goals: [
    t('Spirt lampani yoqish va o‘chirish qoidalarini bilish', 'Знать правила зажигания и тушения спиртовки', 'Know how to light and put out a spirit lamp'),
    t('Alanganing uch qismini ajrata olish', 'Различать три зоны пламени', 'Tell the three zones of a flame apart'),
    t('Probirkani qisqich bilan to‘g‘ri isitish', 'Правильно нагревать пробирку в держателе', 'Heat a test tube held with tongs correctly'),
  ],
  durationMin: 12,
  level: 'basic',
  theory: [
    t(
      '**Spirt lampa** — idish, pilik va qalpoqdan iborat isitish asbobi. Unda etil spirti (C₂H₅OH) yonadi: C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O. Spirt pilik bo‘ylab ko‘tariladi va uning uchida bug‘lanib yonadi.',
      '**Спиртовка** — нагревательный прибор из резервуара, фитиля и колпачка. В ней горит этиловый спирт (C₂H₅OH): C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O. Спирт поднимается по фитилю и, испаряясь, горит у его конца.',
      'A **spirit lamp** is a heater made of a reservoir, a wick and a cap. It burns ethanol (C₂H₅OH): C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O. The alcohol rises up the wick, evaporates at its tip and burns.',
    ),
    t(
      '**Alanganing uch qismi.** Pastki qorong‘i qism (pilik atrofi) — yonmagan spirt bug‘i, eng sovuq. O‘rta yorqin qism — to‘liq yonmagan, ≈600–800 °C. Yuqori, deyarli ko‘rinmas tashqi qism havo kislorodi bilan to‘liq yonadi — **eng issiq qism**. Shuning uchun idish alanganing yuqori qismida isitiladi.',
      '**Три зоны пламени.** Нижняя тёмная зона (у фитиля) — несгоревшие пары спирта, самая холодная. Средняя светящаяся зона — неполное сгорание, ≈600–800 °C. Верхняя, почти невидимая наружная зона полностью сгорает в кислороде воздуха — **самая горячая**. Поэтому посуду нагревают в верхней части пламени.',
      '**Three flame zones.** The dark lower zone around the wick is unburned alcohol vapour — the coolest. The bright middle zone burns incompletely, ≈600–800 °C. The almost invisible outer upper zone burns completely in air — **the hottest**. That is why glassware is heated in the upper part of the flame.',
    ),
    t(
      '**Xavfsizlik.** Spirt lampani faqat o‘t oldirgich yoki gugurt bilan yoqing — hech qachon boshqa yonib turgan spirt lampadan yoqmang. Yonib turgan lampaga spirt quymang va uni ko‘chirmang. O‘chirish uchun qalpoq bilan yoping — puflamang.',
      '**Безопасность.** Зажигайте спиртовку только зажигалкой или спичкой — никогда от другой горящей спиртовки. Не доливайте спирт в горящую спиртовку и не переносите её. Гасите, накрывая колпачком, — не задувайте.',
      '**Safety.** Light a spirit lamp only with an igniter or a match — never from another burning lamp. Never refill or carry a lit lamp. Put it out by covering it with its cap — never blow it out.',
    ),
    t(
      '**Probirkani isitish.** Probirkani qisqich bilan og‘zidan uchdan bir qismida ushlang, avval butun probirkani bir tekis iliting, so‘ng alanganing yuqori qismida isiting. Probirka og‘zini o‘zingizga va boshqalarga qaratmang.',
      '**Нагревание пробирки.** Держите пробирку держателем на трети от отверстия, сначала прогрейте её целиком, затем нагревайте в верхней части пламени. Не направляйте отверстие на себя и других.',
      '**Heating a test tube.** Hold the tube with tongs a third of the way down from the mouth, warm it all over first, then heat it in the upper part of the flame. Never point the mouth at yourself or anyone else.',
    ),
  ],
  equations: ['C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O'],
  bench: [
    ...PPE_BENCH,
    { id: 'lamp', kind: 'spiritLamp', x: 450, y: 651 },
    { id: 'igniter', kind: 'igniter', x: 580, y: 570 },
    { id: 'splint', kind: 'splint', x: 640, y: 560 },
    ...rackWithTubes(700, [{ id: 'tube', label: 'H₂O', contents: [{ substance: 'water', ml: 2 }] }]),
    { id: 'tongs', kind: 'tongs', x: 990, y: 520 },
  ],
  reagents: [],
  steps: [
    ppeStep(t('Albatta yonuvchan narsalarni (daftar, sumka) alangadan uzoqqa oling.', 'Обязательно уберите горючие предметы (тетради, сумки) подальше от огня.', 'Always move flammable things (notebooks, bags) away from the flame.')),
    step({
      id: 'inspect',
      title: t('Spirt lampani ko‘zdan kechiring', 'Осмотрите спиртовку', 'Look at the spirit lamp'),
      instruction: t('Spirt lampa, o‘t oldirgich va cho‘p ustida kursorni ushlab, ularning vazifasini o‘qing.', 'Наведите курсор на спиртовку, зажигалку и лучину и прочитайте их назначение.', 'Hover over the spirit lamp, the igniter and the splint and read what they are for.'),
      safety: [t('Albatta spirt lampa idishi butun va pilik qalpog‘i joyida ekanini tekshiring.', 'Обязательно проверьте, что резервуар спиртовки цел, а колпачок на месте.', 'Always check that the lamp reservoir is intact and the cap is there.')],
      hint: t('Uchala buyum stolning o‘rtasida.', 'Все три предмета в центре стола.', 'All three items are in the middle of the bench.'),
      observation: t('Spirt lampa pilik orqali spirt bug‘ini yoqadi; o‘t oldirgich uni xavfsiz yoqadi; cho‘p alanga qismlarini tekshirish uchun.', 'Спиртовка сжигает пары спирта через фитиль; зажигалка безопасно её зажигает; лучина нужна для исследования зон пламени.', 'The lamp burns alcohol vapour from its wick; the igniter lights it safely; the splint is for probing the flame zones.'),
      goal: { type: 'inspect', kinds: ['spiritLamp', 'igniter', 'splint'] },
    }),
    step({
      id: 'light',
      title: t('Spirt lampani yoqing', 'Зажгите спиртовку', 'Light the spirit lamp'),
      instruction: t('O‘t oldirgich uchini pilikka olib boring va uni bosing.', 'Поднесите конец зажигалки к фитилю и нажмите на неё.', 'Bring the igniter tip to the wick and click it.'),
      safety: [t('Hech qachon spirt lampani boshqa yonib turgan lampadan yoqmang — spirt to‘kilib yong‘in chiqadi.', 'Никогда не зажигайте спиртовку от другой горящей спиртовки — спирт прольётся и вспыхнет.', 'Never light a spirit lamp from another lit lamp — alcohol spills and catches fire.')],
      hint: t('O‘t oldirgichni lampaning yuqorisiga sudrang, so‘ng bosing.', 'Перетащите зажигалку к верху спиртовки и нажмите.', 'Drag the igniter to the top of the lamp, then click it.'),
      observation: t('Pilikda tinch, deyarli tutunsiz alanga yonmoqda. Unda uch qism ko‘rinadi: pastda qorong‘i, o‘rtada yorqin, yuqorida och rangli.', 'На фитиле горит спокойное, почти бездымное пламя. В нём видны три зоны: тёмная внизу, светящаяся в середине, бледная сверху.', 'A calm, almost smokeless flame burns on the wick. Three zones are seen: dark at the bottom, bright in the middle, pale at the top.'),
      goal: { type: 'burner', state: 'lit' },
    }),
    step({
      id: 'splint',
      title: t('Alangani cho‘p bilan tekshiring', 'Исследуйте пламя лучиной', 'Probe the flame with a splint'),
      instruction: t('Cho‘p uchini alangaga bir necha soniya kiriting va qaysi joyda tezroq qorayishini kuzating.', 'Внесите конец лучины в пламя на несколько секунд и заметьте, где она обугливается быстрее.', 'Hold the end of the splint in the flame for a few seconds and see where it chars fastest.'),
      safety: [t('Albatta yonib qolgan cho‘pni darhol o‘chiring.', 'Обязательно сразу погасите загоревшуюся лучину.', 'Always put out a burning splint at once.')],
      hint: t('Cho‘pni ushlab spirt lampa ustiga olib boring.', 'Перенесите лучину к спиртовке.', 'Carry the splint over to the spirit lamp.'),
      observation: t('Cho‘p alanganing yuqori qismida tezroq qorayadi va yonib ketadi — bu qism eng issiq. Pilik yonidagi qorong‘i qismda cho‘p deyarli qoraymaydi.', 'Лучина быстрее обугливается и загорается в верхней части пламени — она самая горячая. В тёмной зоне у фитиля лучина почти не темнеет.', 'The splint chars and catches fire fastest in the upper part of the flame — it is the hottest. In the dark zone near the wick it hardly darkens.'),
      goal: { type: 'bring', tool: 'splint', target: 'lamp' },
    }),
    step({
      id: 'tongs',
      title: t('Probirkani qisqich bilan oling', 'Возьмите пробирку щипцами', 'Take the tube with tongs'),
      instruction: t('Qisqich bilan suvli probirkani og‘zidan uchdan bir qismida ushlang.', 'Возьмите щипцами пробирку с водой на трети от отверстия.', 'Grip the water tube with the tongs a third of the way down from its mouth.'),
      safety: [t('Hech qachon probirkani alangada qo‘l bilan ushlamang.', 'Никогда не держите пробирку в пламени рукой.', 'Never hold a test tube in a flame by hand.')],
      hint: t('Qisqich jag‘larini probirka bo‘yniga olib borib qo‘yib yuboring.', 'Поднесите губки щипцов к горлу пробирки и отпустите.', 'Bring the tong jaws to the neck of the tube and release.'),
      observation: t('Probirka qisqichda mahkam ushlandi.', 'Пробирка надёжно зажата щипцами.', 'The tube is held firmly in the tongs.'),
      goal: { type: 'hold', kind: 'testTube', with: 'tongs' },
    }),
    step({
      id: 'heat',
      title: t('Suvni isiting', 'Нагрейте воду', 'Heat the water'),
      instruction: t('Probirka tagini alanganing yuqori qismida ushlab, suvni kamida 60 °C gacha isiting.', 'Держите дно пробирки в верхней части пламени и нагрейте воду минимум до 60 °C.', 'Hold the bottom of the tube in the upper part of the flame and heat the water to at least 60 °C.'),
      safety: [t('Hech qachon probirka og‘zini o‘zingizga yoki boshqalarga qaratmang.', 'Никогда не направляйте отверстие пробирки на себя или других.', 'Never point the mouth of the tube at yourself or others.')],
      hint: t('Probirka tagi alanga uchidan sal yuqorida bo‘lsin. Vaqtni tezlashtirish (×5) mumkin.', 'Дно пробирки — чуть выше кончика пламени. Можно ускорить время (×5).', 'Keep the tube bottom just above the flame tip. You may speed up time (×5).'),
      observation: t('Suv tez qizidi: alanganing yuqori qismida spirt to‘liq yonadi va eng ko‘p issiqlik beradi.', 'Вода быстро нагрелась: в верхней части пламени спирт сгорает полностью и даёт больше всего теплоты.', 'The water warmed quickly: in the upper part of the flame the alcohol burns completely and gives the most heat.'),
      goal: { type: 'heat', kind: 'testTube', toC: 60 },
    }),
    step({
      id: 'back',
      title: t('Probirkani joyiga qo‘ying', 'Поставьте пробирку на место', 'Put the tube back'),
      instruction: t('Issiq probirkani qisqich bilan taglikka qaytaring.', 'Верните горячую пробирку щипцами в штатив.', 'Return the hot tube to the rack with the tongs.'),
      safety: [t('Issiq probirkaga qo‘l tekkizmang — u bir necha daqiqa issiq turadi.', 'Не трогайте горячую пробирку руками — она остаётся горячей несколько минут.', 'Do not touch the hot tube — it stays hot for several minutes.')],
      hint: t('Qisqichni taglik ustiga olib borib qo‘yib yuboring.', 'Перенесите щипцы к штативу и отпустите.', 'Carry the tongs over the rack and release.'),
      observation: t('Probirka taglikda soviydi.', 'Пробирка остывает в штативе.', 'The tube is cooling in the rack.'),
      goal: { type: 'place', kind: 'testTube', on: 'testTubeRack', anchor: 'slot1' },
    }),
    step({
      id: 'off',
      title: t('Spirt lampani o‘chiring', 'Погасите спиртовку', 'Put out the spirit lamp'),
      instruction: t('Spirt lampani bosing — u qalpoq bilan yopiladi.', 'Нажмите на спиртовку — она накроется колпачком.', 'Click the spirit lamp — it is covered with its cap.'),
      safety: [t('Hech qachon spirt lampani puflab o‘chirmang.', 'Никогда не задувайте спиртовку.', 'Never blow out a spirit lamp.')],
      hint: t('Spirt lampa ustida bosing.', 'Нажмите на спиртовку.', 'Click on the spirit lamp.'),
      observation: t('Qalpoq havo kirishini to‘xtatdi va alanga o‘chdi: yonish uchun kislorod kerak.', 'Колпачок перекрыл доступ воздуха, и пламя погасло: для горения нужен кислород.', 'The cap cut off the air and the flame went out: burning needs oxygen.'),
      goal: { type: 'burner', state: 'off' },
    }),
    quizStep(t('Zo‘r! Siz alanga tuzilishini bilasiz va spirt lampa bilan xavfsiz ishlay olasiz.', 'Отлично! Вы знаете строение пламени и умеете безопасно работать со спиртовкой.', 'Excellent! You know how a flame is built and can use a spirit lamp safely.')),
  ],
  quiz: [
    q('q1', t('Alanganing qaysi qismi eng issiq?', 'Какая зона пламени самая горячая?', 'Which zone of the flame is the hottest?'),
      [t('Pastki qorong‘i qism', 'Нижняя тёмная', 'The dark lower zone'), t('O‘rta yorqin qism', 'Средняя светящаяся', 'The bright middle zone'), t('Yuqori tashqi qism', 'Верхняя наружная', 'The outer upper zone'), t('Hammasi bir xil', 'Все одинаковы', 'All are the same')],
      2, t('Tashqi qismda spirt havo kislorodi bilan to‘liq yonadi.', 'В наружной зоне спирт полностью сгорает в кислороде воздуха.', 'In the outer zone the alcohol burns completely in the oxygen of the air.')),
    q('q2', t('Spirt lampa qanday o‘chiriladi?', 'Как гасят спиртовку?', 'How do you put out a spirit lamp?'),
      [t('Puflab', 'Задувают', 'Blow it out'), t('Qalpoq bilan yopib', 'Накрывают колпачком', 'Cover it with its cap'), t('Suv sepib', 'Заливают водой', 'Pour water on it'), t('Ag‘darib', 'Переворачивают', 'Turn it over')],
      1, t('Qalpoq havo kirishini to‘xtatadi; puflash alangani spirt idishiga urib yuborishi mumkin.', 'Колпачок прекращает доступ воздуха; при задувании пламя может уйти в резервуар.', 'The cap cuts off the air; blowing can push the flame into the reservoir.')),
    q('q3', t('Spirt lampada qaysi modda yonadi?', 'Какое вещество горит в спиртовке?', 'What burns in a spirit lamp?'),
      [t('Metan', 'Метан', 'Methane'), t('Etil spirti', 'Этиловый спирт', 'Ethanol'), t('Vodorod', 'Водород', 'Hydrogen'), t('Benzin', 'Бензин', 'Petrol')],
      1, t('Spirt lampada etil spirti yonadi: C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O.', 'В спиртовке горит этиловый спирт: C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O.', 'A spirit lamp burns ethanol: C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O.')),
    q('q4', t('Nega spirt lampani boshqa yonib turgan lampadan yoqib bo‘lmaydi?', 'Почему нельзя зажигать спиртовку от другой горящей?', 'Why must a spirit lamp never be lit from another lit lamp?'),
      [t('Alanga rangi o‘zgaradi', 'Изменится цвет пламени', 'The flame changes colour'), t('Spirt to‘kilib yong‘in chiqishi mumkin', 'Спирт может пролиться и вспыхнуть', 'Alcohol may spill and catch fire'), t('Pilik tez tugaydi', 'Фитиль быстро сгорит', 'The wick burns down fast'), t('Hech qanday sabab yo‘q', 'Причин нет', 'There is no reason')],
      1, t('Lampani egganda spirt to‘kiladi va alangalanib ketadi.', 'При наклоне спиртовки спирт проливается и вспыхивает.', 'When a lamp is tilted, alcohol spills and ignites.')),
  ],
}
