/**
 * Intro lab 5 — Recovering salt from salt water by evaporation (beginner version; `table-salt` adds filtration and
 * crystal collection). 10 mL of 1 M NaCl (5,8 %) in a beaker on the tripod; the `saltPhase: crystals` goal is met when
 * the solution is boiling and saturated (n(NaCl) > 0,125 · n(H₂O), i.e. ≈1,4 mL of water left). Engine goal uses the
 * item ids `beaker` and `burner`. ≈29 kJ at 250 W → ≈2 min at ×1. TZ: docs/content/intro-05-evaporating-salt.md
 */
import type { Lesson } from '../../../contracts/types'
import { PPE_BENCH, ppeStep, q, quizStep, step, t } from './intro-kit'

export const evaporatingSalt: Lesson = {
  id: 'evaporating-salt',
  order: 5,
  title: t('Bug‘latish orqali tuzni ajratib olish', 'Выделение соли выпариванием', 'Recovering salt by evaporation'),
  summary: t(
    'Osh tuzi eritmasini qizdirib suvni bug‘latasiz va kristallar paydo bo‘lishini kuzatasiz.',
    'Нагреете раствор поваренной соли, выпарите воду и увидите появление кристаллов.',
    'Heat a salt solution, evaporate the water and watch crystals appear.',
  ),
  goals: [
    t('Bug‘latish usulini tushuntirish', 'Объяснять метод выпаривания', 'Explain evaporation as a separation method'),
    t('Gaz gorelka bilan xavfsiz ishlash', 'Безопасно работать с газовой горелкой', 'Use a Bunsen burner safely'),
    t('Isitishni o‘z vaqtida to‘xtatish', 'Вовремя прекращать нагревание', 'Stop heating at the right moment'),
  ],
  durationMin: 15,
  level: 'basic',
  theory: [
    t(
      '**Bug‘latish** — eritmadagi erituvchini (suvni) qizdirib bug‘ga aylantirish. Erigan qattiq modda (tuz) bug‘lanmaydi va idishda qoladi. Shu yo‘l bilan dengiz va ko‘l suvidan osh tuzi olinadi.',
      '**Выпаривание** — превращение растворителя (воды) в пар при нагревании. Растворённое твёрдое вещество (соль) не испаряется и остаётся в сосуде. Так получают поваренную соль из морской и озёрной воды.',
      '**Evaporation** turns the solvent (water) of a solution into vapour by heating. The dissolved solid (salt) does not evaporate and stays behind. This is how table salt is obtained from sea and lake water.',
    ),
    t(
      '**To‘yingan eritma.** 20 °C da 100 g suvda ≈36 g NaCl eriydi. Suv kamayganda eritma to‘yinadi va ortiqcha tuz kristall holida ajraladi. Kristallar paydo bo‘lishi bilan isitishni to‘xtating — qolgan suv idish issiqligidan bug‘lanadi.',
      '**Насыщенный раствор.** При 20 °C в 100 г воды растворяется ≈36 г NaCl. Когда воды становится мало, раствор насыщается и избыток соли выделяется кристаллами. Как только появились кристаллы, прекратите нагрев — остаток воды испарится за счёт тепла посуды.',
      '**Saturated solution.** At 20 °C about 36 g of NaCl dissolves in 100 g of water. As water is lost the solution becomes saturated and the extra salt comes out as crystals. Stop heating as soon as crystals appear — the rest of the water evaporates from the heat of the glass.',
    ),
    t(
      '**Nega quruq holgacha qizdirilmaydi?** Suv tugaganda tuz kristallari “chirsillab” sachraydi, shisha esa ortiqcha qizib darz ketishi mumkin. Shuning uchun tubida ozgina eritma qolganda gorelka o‘chiriladi.',
      '**Почему не выпаривают досуха?** Когда вода заканчивается, кристаллы соли разбрызгиваются с треском, а стекло перегревается и может треснуть. Поэтому горелку выключают, пока на дне ещё есть немного раствора.',
      '**Why not heat to dryness?** When the water runs out, salt crystals spit and crackle and the glass overheats and may crack. So the burner is turned off while a little solution is still left.',
    ),
  ],
  equations: [],
  bench: [
    ...PPE_BENCH,
    { id: 'tripod', kind: 'tripod', x: 420, y: 560 },
    { id: 'burner', kind: 'bunsenBurner', x: 440, y: 600 },
    { id: 'igniter', kind: 'igniter', x: 640, y: 570 },
    { id: 'beaker', kind: 'beaker', x: 710, y: 610, label: 'NaCl 1 M', contents: [{ substance: 'nacl', ml: 10, molL: 1 }] },
    { id: 'tongs', kind: 'tongs', x: 870, y: 520 },
  ],
  reagents: [],
  steps: [
    ppeStep(t('Albatta uzun sochni yig‘ing — u alangaga tegib ketishi mumkin.', 'Обязательно соберите волосы — они могут попасть в пламя.', 'Always tie back hair — it could catch the flame.')),
    step({
      id: 'place',
      title: t('Stakanni uchoyoqqa qo‘ying', 'Поставьте стакан на треножник', 'Put the beaker on the tripod'),
      instruction: t('Tuz eritmasi solingan stakanni uchoyoqdagi sim to‘r ustiga qo‘ying.', 'Поставьте стакан с раствором соли на сетку треножника.', 'Put the beaker of salt solution on the wire gauze of the tripod.'),
      safety: [t('Albatta idishni gorelka yoqilmasidan oldin joylashtiring.', 'Обязательно ставьте сосуд до того, как зажжёте горелку.', 'Always set up the vessel before lighting the burner.')],
      hint: t('Stakanni uchoyoq tepasiga yaqinlashtiring.', 'Поднесите стакан к верху треножника.', 'Bring the beaker to the top of the tripod.'),
      observation: t('Stakan alanga ustida, markazda turibdi.', 'Стакан стоит по центру над горелкой.', 'The beaker sits centred above the burner.'),
      goal: { type: 'place', kind: 'beaker', on: 'tripod', anchor: 'top' },
    }),
    step({
      id: 'light',
      title: t('Gorelkani yoqing', 'Зажгите горелку', 'Light the burner'),
      instruction: t('Gaz ventilini oching va o‘t oldirgich bilan gorelkani darhol yoqing.', 'Откройте газовый вентиль и сразу зажгите горелку зажигалкой.', 'Open the gas valve and light the burner at once with the igniter.'),
      safety: [t('Hech qachon gazni yoqmasdan 5 soniyadan ko‘p ochiq qoldirmang.', 'Никогда не оставляйте газ открытым без пламени дольше 5 секунд.', 'Never leave the gas on without a flame for more than 5 seconds.')],
      hint: t('Gorelka asosini bosib ventilni oching, so‘ng o‘t oldirgichni gorelka og‘ziga olib borib bosing.', 'Нажмите на основание горелки (вентиль), затем поднесите зажигалку к трубке и нажмите.', 'Click the burner base to open the valve, then bring the igniter to the barrel top and click.'),
      observation: t('Gorelka yondi.', 'Горелка зажжена.', 'The burner is lit.'),
      goal: { type: 'burner', state: 'lit' },
    }),
    step({
      id: 'blue',
      title: t('Alangani ko‘k qiling', 'Сделайте пламя голубым', 'Make the flame blue'),
      instruction: t('Havo teshigini oching — alanga ko‘k va eng issiq bo‘lsin.', 'Откройте воздушное отверстие — пламя станет голубым и самым горячим.', 'Open the air hole so the flame becomes blue and hottest.'),
      safety: [t('Havo halqasini faqat gorelka pastidan buring, alanga ustidan qo‘l uzatmang.', 'Поворачивайте муфту только снизу, не тянитесь над пламенем.', 'Turn the collar from below; never reach over the flame.')],
      hint: t('Gorelka quvurining pastki halqasini bosing (bir-ikki marta).', 'Нажмите на муфту внизу трубки горелки (один-два раза).', 'Click the collar at the bottom of the barrel once or twice.'),
      observation: t('Ko‘k alanga to‘liq yonish alangasi — u tez va qurumsiz isitadi.', 'Голубое пламя — пламя полного сгорания: оно греет быстро и без копоти.', 'A blue flame burns completely — it heats fast and without soot.'),
      goal: { type: 'burner', state: 'blueFlame' },
    }),
    step({
      id: 'evaporate',
      title: t('Suvni bug‘lating', 'Выпарите воду', 'Evaporate the water'),
      instruction: t('Eritmani qaynatib, suvni bug‘lating. Tubida kristallar paydo bo‘lishini kuzating.', 'Кипятите раствор, выпаривая воду. Следите за появлением кристаллов на дне.', 'Boil the solution to evaporate the water. Watch for crystals on the bottom.'),
      safety: [t('Hech qachon qaynayotgan idish ustiga engashmang — bug‘ kuydiradi.', 'Никогда не наклоняйтесь над кипящим сосудом — пар обжигает.', 'Never lean over a boiling vessel — steam burns.')],
      hint: t('Bu bir necha daqiqa davom etadi. Vaqt tezligini ×5 yoki ×20 qiling.', 'Это займёт несколько минут. Включите скорость ×5 или ×20.', 'This takes a few minutes. Switch the time speed to ×5 or ×20.'),
      observation: t('Suv deyarli bug‘landi, eritma to‘yindi va tubida oq tuz kristallari paydo bo‘ldi. Endi darhol isitishni to‘xtating!', 'Вода почти выкипела, раствор насытился, и на дне появились белые кристаллы соли. Немедленно прекратите нагрев!', 'The water has nearly all evaporated, the solution is saturated and white salt crystals have appeared. Stop heating now!'),
      goal: { type: 'saltPhase', phase: 'crystals' },
    }),
    step({
      id: 'off',
      title: t('Gorelkani o‘chiring', 'Выключите горелку', 'Turn off the burner'),
      instruction: t('Gaz ventilini yoping.', 'Закройте газовый вентиль.', 'Close the gas valve.'),
      safety: [t('Albatta kristallar paydo bo‘lishi bilan isitishni to‘xtating — aks holda tuz sachraydi va stakan yoriladi.', 'Обязательно прекратите нагрев, как только появились кристаллы, — иначе соль разбрызгается и стакан треснет.', 'Always stop heating once crystals appear — otherwise salt spits and the beaker may crack.')],
      hint: t('Gorelka asosini bosing.', 'Нажмите на основание горелки.', 'Click the burner base.'),
      observation: t('Gorelka o‘chdi. Qolgan oz suv issiq shishadan bug‘lanadi, tuz kristallari qoladi.', 'Горелка выключена. Остаток воды испарится от горячего стекла, кристаллы соли останутся.', 'The burner is off. The last of the water evaporates from the hot glass, leaving salt crystals.'),
      goal: { type: 'burner', state: 'off' },
    }),
    step({
      id: 'tongs',
      title: t('Stakanni qisqich bilan oling', 'Снимите стакан щипцами', 'Lift the beaker with tongs'),
      instruction: t('Issiq stakanni qisqich bilan uchoyoqdan olib, stolga qo‘ying.', 'Снимите горячий стакан с треножника щипцами и поставьте на стол.', 'Lift the hot beaker off the tripod with the tongs and set it on the bench.'),
      safety: [t('Hech qachon issiq stakanni qo‘l bilan ushlamang — qo‘lqop issiqdan himoya qilmaydi.', 'Никогда не берите горячий стакан рукой — перчатки не защищают от жара.', 'Never pick up a hot beaker by hand — gloves do not protect from heat.')],
      hint: t('Qisqich jag‘larini stakan bo‘yniga olib boring.', 'Поднесите губки щипцов к стакану.', 'Bring the tong jaws to the beaker.'),
      observation: t('Stakan stolda soviydi. Tubida oq osh tuzi qoldi — suv bug‘ bo‘lib ketdi.', 'Стакан остывает на столе. На дне осталась белая поваренная соль — вода ушла в виде пара.', 'The beaker is cooling on the bench. White table salt is left on the bottom — the water left as vapour.'),
      goal: { type: 'hold', kind: 'beaker', with: 'tongs' },
    }),
    quizStep(t('Ajoyib! Siz bug‘latish orqali eritmadan tuz ajratib oldingiz.', 'Отлично! Вы выделили соль из раствора выпариванием.', 'Great! You recovered salt from a solution by evaporation.')),
  ],
  quiz: [
    q('q1', t('Tuzli suv qizdirilganda nima bug‘lanadi?', 'Что испаряется при нагревании солёной воды?', 'What evaporates when salt water is heated?'),
      [t('Tuz', 'Соль', 'The salt'), t('Suv', 'Вода', 'The water'), t('Ikkalasi', 'Оба', 'Both'), t('Hech narsa', 'Ничего', 'Nothing')],
      1, t('Suv 100 °C da qaynaydi, NaCl esa faqat 1465 °C da — tuz idishda qoladi.', 'Вода кипит при 100 °C, а NaCl — лишь при 1465 °C, поэтому соль остаётся.', 'Water boils at 100 °C but NaCl only at 1465 °C, so the salt stays behind.')),
    q('q2', t('Qachon isitishni to‘xtatish kerak?', 'Когда нужно прекратить нагрев?', 'When should you stop heating?'),
      [t('Eritma ilishi bilan', 'Как только раствор потеплеет', 'As soon as it is warm'), t('Kristallar paydo bo‘lishi bilan', 'Как только появятся кристаллы', 'As soon as crystals appear'), t('Stakan qizarguncha', 'Когда стакан раскалится', 'When the beaker glows'), t('Hech qachon', 'Никогда', 'Never')],
      1, t('Qolgan suv issiq shishadan bug‘lanadi; quruq tuzni qizdirish sachrash va yorilishga olib keladi.', 'Остаток воды испарится от горячего стекла; нагрев сухой соли приводит к разбрызгиванию и трещинам.', 'The rest of the water evaporates from the hot glass; heating dry salt makes it spit and the glass crack.')),
    q('q3', t('Bug‘latish qaysi aralashmani ajratadi?', 'Какую смесь разделяют выпариванием?', 'Which mixture is separated by evaporation?'),
      [t('Qum va suv', 'Песок и вода', 'Sand and water'), t('Tuz eritmasi', 'Раствор соли', 'Salt solution'), t('Temir va oltingugurt', 'Железо и сера', 'Iron and sulfur'), t('Havo', 'Воздух', 'Air')],
      1, t('Erigan qattiq moddani eritmadan ajratish uchun erituvchi bug‘latiladi.', 'Чтобы выделить растворённое твёрдое вещество, растворитель выпаривают.', 'To recover a dissolved solid, the solvent is evaporated.')),
    q('q4', t('Issiq stakan qanday olinadi?', 'Как берут горячий стакан?', 'How do you pick up a hot beaker?'),
      [t('Qo‘lqopli qo‘l bilan', 'Рукой в перчатке', 'With a gloved hand'), t('Qisqich bilan', 'Щипцами', 'With tongs'), t('Ho‘l latta bilan', 'Мокрой тряпкой', 'With a wet cloth'), t('Termometr bilan', 'Термометром', 'With the thermometer')],
      1, t('Nitril qo‘lqop issiqdan himoya qilmaydi — faqat qisqich.', 'Нитриловые перчатки не защищают от жара — только щипцы.', 'Nitrile gloves give no heat protection — use tongs.')),
  ],
}
