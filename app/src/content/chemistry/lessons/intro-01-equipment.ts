/**
 * Intro lab 1 — Getting to know lab equipment and safety rules (7th grade, first practical).
 * Beginner version: names and purpose of glassware/tools, test tube into the rack, water from the wash bottle,
 * reading a thermometer. (The Bunsen burner is taught later in `safety-and-tools`.) TZ: docs/content/intro-01-equipment.md
 */
import type { Lesson } from '../../../contracts/types'
import { PPE_BENCH, ppeStep, q, quizStep, step, t } from './intro-kit'

export const introEquipment: Lesson = {
  id: 'intro-equipment',
  order: 1,
  title: t('Laboratoriya jihozlari va xavfsizlik qoidalari bilan tanishish', 'Знакомство с лабораторным оборудованием и правилами безопасности', 'Lab equipment and safety rules'),
  summary: t(
    'Kimyo xonasidagi asosiy idishlar va asboblarni taniysiz, probirkani taglikka qo‘yasiz, suv quyasiz va termometr ko‘rsatkichini o‘qiysiz.',
    'Узнаете основную посуду и приборы кабинета химии, поставите пробирку в штатив, нальёте воду и снимете показание термометра.',
    'Get to know the main glassware and tools, put a test tube in the rack, add water and read a thermometer.',
  ),
  goals: [
    t('Laboratoriyada xavfsiz ishlash qoidalarini bilish', 'Знать правила безопасной работы в лаборатории', 'Know the rules for working safely in the lab'),
    t('Kimyoviy idishlarni nomi va vazifasi bo‘yicha tanish', 'Узнавать химическую посуду по названию и назначению', 'Recognise glassware by name and purpose'),
    t('Yuvgich va termometr bilan to‘g‘ri ishlash', 'Правильно пользоваться промывалкой и термометром', 'Use a wash bottle and a thermometer correctly'),
  ],
  durationMin: 12,
  level: 'basic',
  theory: [
    t(
      '**Kimyo xonasi qoidalari.** Laboratoriyada ovqatlanish, ichish va moddalarni tatib ko‘rish qatʼiyan man etiladi. Tajribani faqat o‘qituvchi ruxsati bilan, ko‘rsatmani oxirigacha o‘qib boshlang. Har bir idish yorlig‘ini o‘qing — yorliqsiz idishdagi moddani ishlatmang.',
      '**Правила кабинета химии.** В лаборатории запрещено есть, пить и пробовать вещества на вкус. Начинайте опыт только с разрешения учителя, прочитав инструкцию до конца. Читайте этикетку каждого сосуда — не используйте вещество без этикетки.',
      '**Chemistry room rules.** Never eat, drink or taste anything in the lab. Start an experiment only with your teacher’s permission and after reading the instructions to the end. Read the label on every container — never use a substance without a label.',
    ),
    t(
      '**Shaxsiy himoya vositalari (SHHV):** himoya ko‘zoynagi ko‘zni sachrashdan, xalat kiyim va terini, qo‘lqop qo‘lni saqlaydi. Ular har bir tajribadan oldin kiyiladi va tajriba tugaguncha yechilmaydi.',
      '**Средства индивидуальной защиты (СИЗ):** защитные очки берегут глаза от брызг, халат — одежду и кожу, перчатки — руки. Их надевают перед каждым опытом и не снимают до его конца.',
      '**Personal protective equipment (PPE):** goggles protect the eyes from splashes, the lab coat protects clothes and skin, gloves protect the hands. Put them on before every experiment and keep them on until it ends.',
    ),
    t(
      '**Kimyoviy idishlar.** **Probirka** — oz miqdordagi moddalar bilan tajriba uchun; u faqat **probirka tagligida** tik turadi. **Kimyoviy stakan** va **konussimon kolba** kattaroq hajmdagi eritmalar uchun. Yupqa shisha idishlarni ehtiyot bilan ushlang; darz ketgan idishni ishlatmang.',
      '**Химическая посуда.** **Пробирка** — для опытов с малыми количествами веществ; она стоит вертикально только в **штативе для пробирок**. **Химический стакан** и **коническая колба** — для больших объёмов растворов. С тонким стеклом обращайтесь осторожно; посудой с трещинами не пользуйтесь.',
      '**Glassware.** A **test tube** is for experiments with small amounts; it stands upright only in a **test-tube rack**. A **beaker** and a **conical flask** hold larger volumes of solutions. Handle thin glass with care; never use cracked glassware.',
    ),
    t(
      '**Asboblar.** **Tomizgich** suyuqlikni tomchilab qo‘shadi (1 tomchi ≈ 0,05 ml). **Yuvgich** distillangan suv beradi. **Shpatel** qattiq moddalarni olish uchun. **Qisqich** issiq idishni ushlaydi. **Termometr** haroratni o‘lchaydi: kolbachasi suyuqlikda bo‘lsin, ko‘rsatkichni ko‘z darajasida o‘qing.',
      '**Приборы.** **Пипетка** добавляет жидкость по каплям (1 капля ≈ 0,05 мл). **Промывалка** подаёт дистиллированную воду. **Шпатель** — для твёрдых веществ. **Щипцы** держат горячую посуду. **Термометр** измеряет температуру: его шарик должен быть в жидкости, показание читают на уровне глаз.',
      '**Tools.** A **dropper** adds liquid drop by drop (1 drop ≈ 0.05 mL). A **wash bottle** gives distilled water. A **spatula** is for solids. **Tongs** hold hot glassware. A **thermometer** measures temperature: keep its bulb in the liquid and read it at eye level.',
    ),
  ],
  equations: [],
  bench: [
    ...PPE_BENCH,
    { id: 'rack', kind: 'testTubeRack', x: 420, y: 610 },
    { id: 'tube', kind: 'testTube', x: 720, y: 532 },
    { id: 'beaker', kind: 'beaker', x: 790, y: 610, contents: [{ substance: 'water', ml: 60 }] },
    { id: 'flask', kind: 'erlenmeyer', x: 930, y: 564 },
    { id: 'thermo', kind: 'thermometer', x: 1100, y: 460 },
    { id: 'wash', kind: 'washBottle', x: 1140, y: 592 },
    { id: 'dropper', kind: 'dropper', x: 1250, y: 600 },
    { id: 'spatula', kind: 'spatula', x: 1300, y: 580 },
    { id: 'tongs', kind: 'tongs', x: 1340, y: 520 },
  ],
  reagents: ['water'],
  steps: [
    ppeStep(),
    step({
      id: 'inspect-glass',
      title: t('Idishlar bilan tanishing', 'Познакомьтесь с посудой', 'Meet the glassware'),
      instruction: t(
        'Probirka, probirka tagligi, kimyoviy stakan va konussimon kolba ustida kursorni ushlab turing va maʼlumotni o‘qing.',
        'Наведите курсор на пробирку, штатив для пробирок, химический стакан и коническую колбу и прочитайте карточки.',
        'Hover over the test tube, the test-tube rack, the beaker and the conical flask and read their cards.',
      ),
      safety: [t('Albatta shisha idishni ikki qo‘llab, ehtiyot bilan ushlang.', 'Обязательно держите стеклянную посуду осторожно.', 'Always handle glassware gently.')],
      hint: t('Kursorni buyum ustida bir soniya ushlab turing yoki uni bosing — maʼlumot oynasi ochiladi.', 'Задержите курсор на предмете или нажмите на него — откроется карточка.', 'Rest the pointer on an item or click it — its card opens.'),
      observation: t(
        'Probirka — kichik tajribalar uchun, stakan va kolba — kattaroq hajmlar uchun. Kolbaning tor bo‘yni chayqatganda suyuqlik sachrashini kamaytiradi.',
        'Пробирка — для маленьких опытов, стакан и колба — для больших объёмов. Узкое горло колбы уменьшает разбрызгивание при перемешивании.',
        'A test tube is for small experiments; a beaker and a flask hold more. The narrow neck of the flask reduces splashing when you swirl it.',
      ),
      goal: { type: 'inspect', kinds: ['testTube', 'testTubeRack', 'beaker', 'erlenmeyer'] },
    }),
    step({
      id: 'inspect-tools',
      title: t('Asboblar bilan tanishing', 'Познакомьтесь с приборами', 'Meet the tools'),
      instruction: t(
        'Termometr, yuvgich, tomizgich, shpatel va qisqich ustida kursorni ushlab turing.',
        'Наведите курсор на термометр, промывалку, пипетку, шпатель и щипцы.',
        'Hover over the thermometer, wash bottle, dropper, spatula and tongs.',
      ),
      safety: [t('Hech qachon notanish asbobni ishlatmang — avval uning vazifasini bilib oling.', 'Никогда не пользуйтесь незнакомым прибором — сначала узнайте его назначение.', 'Never use an unfamiliar tool — first find out what it is for.')],
      hint: t('Asboblar stolning o‘ng tomonida.', 'Приборы лежат справа на столе.', 'The tools are on the right of the bench.'),
      observation: t(
        'Har bir asbobning o‘z vazifasi bor: termometr — harorat, yuvgich — toza suv, tomizgich — tomchilar, shpatel — kukunlar, qisqich — issiq idish uchun.',
        'У каждого прибора своя задача: термометр — температура, промывалка — чистая вода, пипетка — капли, шпатель — порошки, щипцы — горячая посуда.',
        'Each tool has its job: thermometer — temperature, wash bottle — clean water, dropper — drops, spatula — powders, tongs — hot glassware.',
      ),
      goal: { type: 'inspect', kinds: ['thermometer', 'washBottle', 'dropper', 'spatula', 'tongs'] },
    }),
    step({
      id: 'tube-in-rack',
      title: t('Probirkani taglikka qo‘ying', 'Поставьте пробирку в штатив', 'Put the tube in the rack'),
      instruction: t('Stolda turgan probirkani probirka tagligining bo‘sh uyasiga qo‘ying.', 'Поставьте пробирку со стола в свободное гнездо штатива.', 'Put the test tube from the bench into a free hole of the rack.'),
      safety: [t('Probirkani stolga yotqizmang — u dumalab tushib sinadi.', 'Не кладите пробирку на стол — она скатится и разобьётся.', 'Never lay a test tube on the bench — it rolls off and breaks.')],
      hint: t('Probirkani taglik ustiga olib boring — u uyaga o‘zi tushadi.', 'Поднесите пробирку к штативу — она сама встанет в гнездо.', 'Bring the tube over the rack — it drops into a hole.'),
      observation: t('Probirka tik va mahkam turibdi — endi unga suyuqlik quyish xavfsiz.', 'Пробирка стоит прямо и устойчиво — теперь в неё безопасно наливать жидкость.', 'The tube stands upright and steady — now it is safe to fill.'),
      goal: { type: 'place', kind: 'testTube', on: 'testTubeRack', anchor: 'slot1' },
    }),
    step({
      id: 'water',
      title: t('Yuvgichdan suv quying', 'Налейте воду из промывалки', 'Add water from the wash bottle'),
      instruction: t('Yuvgich uchini probirka og‘ziga olib boring va kamida 2 ml distillangan suv quying.', 'Поднесите носик промывалки к пробирке и налейте не менее 2 мл дистиллированной воды.', 'Bring the wash-bottle nozzle to the tube and add at least 2 mL of distilled water.'),
      safety: [t('Probirkani uchdan bir qismidan ortiq to‘ldirmang.', 'Не наполняйте пробирку больше чем на треть.', 'Do not fill a test tube more than one third full.')],
      hint: t('Yuvgichni probirka ustida bosing — har bosishda ≈2 ml suv chiqadi.', 'Нажмите на промывалку над пробиркой — каждое нажатие даёт ≈2 мл.', 'Click the wash bottle over the tube — each click gives ≈2 mL.'),
      observation: t('Probirkada toza suv bor. Yuvgich distillangan suvni aniq va tejamli quyish uchun qulay.', 'В пробирке чистая вода. Промывалкой удобно точно и экономно добавлять дистиллированную воду.', 'The tube now holds clean water. A wash bottle adds distilled water neatly and sparingly.'),
      goal: { type: 'add', substance: 'water', to: 'testTube', minMl: 2, target: 'tube' },
    }),
    step({
      id: 'measure',
      title: t('Haroratni o‘lchang', 'Измерьте температуру', 'Measure the temperature'),
      instruction: t('Termometrni stakandagi suvga tushiring va ko‘rsatkichni o‘qing.', 'Опустите термометр в воду в стакане и снимите показание.', 'Put the thermometer into the water in the beaker and read it.'),
      safety: [t('Hech qachon termometr bilan aralashtirmang — u sinishi mumkin.', 'Никогда не перемешивайте термометром — он может разбиться.', 'Never stir with a thermometer — it can break.')],
      hint: t('Termometrni stakan og‘ziga olib boring — u o‘z joyiga tushadi.', 'Поднесите термометр к стакану — он встанет на место.', 'Bring the thermometer to the beaker mouth — it snaps in.'),
      observation: t('Termometr ≈22 °C ni ko‘rsatadi — suv xona haroratida.', 'Термометр показывает ≈22 °C — вода комнатной температуры.', 'The thermometer reads ≈22 °C — the water is at room temperature.'),
      goal: { type: 'measure', minTempC: 15, maxTempC: 30 },
    }),
    quizStep(t('Ajoyib! Siz kimyo xonasining asosiy jihozlarini va xavfsizlik qoidalarini bilasiz.', 'Отлично! Вы знаете основное оборудование кабинета химии и правила безопасности.', 'Great! You know the main lab equipment and the safety rules.')),
  ],
  quiz: [
    q('q1', t('Qaysi biri laboratoriyada man etiladi?', 'Что запрещено в лаборатории?', 'Which of these is forbidden in the lab?'),
      [t('Ko‘zoynak taqish', 'Носить очки', 'Wearing goggles'), t('Moddalarni tatib ko‘rish', 'Пробовать вещества на вкус', 'Tasting substances'), t('Yorliqni o‘qish', 'Читать этикетку', 'Reading the label'), t('Xalat kiyish', 'Носить халат', 'Wearing a lab coat')],
      1, t('Hech qanday moddani tatib ko‘rish mumkin emas — ko‘plari zaharli yoki o‘yuvchi.', 'Никакое вещество нельзя пробовать на вкус — многие ядовиты или едки.', 'Never taste any substance — many are poisonous or corrosive.')),
    q('q2', t('Probirka qayerda saqlanadi?', 'Где должна стоять пробирка?', 'Where should a test tube stand?'),
      [t('Stol ustida yotgan holda', 'Лёжа на столе', 'Lying on the bench'), t('Probirka tagligida', 'В штативе для пробирок', 'In the test-tube rack'), t('Cho‘ntakda', 'В кармане', 'In a pocket'), t('Gorelka ustida', 'Над горелкой', 'Above the burner')],
      1, t('Taglik probirkani tik va mahkam ushlaydi.', 'Штатив держит пробирку вертикально и устойчиво.', 'The rack holds the tube upright and steady.')),
    q('q3', t('Suyuqlikni tomchilab qo‘shish uchun qaysi asbob kerak?', 'Какой прибор нужен, чтобы добавлять жидкость по каплям?', 'Which tool adds a liquid drop by drop?'),
      [t('Shpatel', 'Шпатель', 'Spatula'), t('Qisqich', 'Щипцы', 'Tongs'), t('Tomizgich', 'Пипетка', 'Dropper'), t('Termometr', 'Термометр', 'Thermometer')],
      2, t('Tomizgich (pipetka) suyuqlikni tomchilab beradi: 1 tomchi ≈ 0,05 ml.', 'Пипетка даёт жидкость по каплям: 1 капля ≈ 0,05 мл.', 'A dropper releases liquid in drops: 1 drop ≈ 0.05 mL.')),
    q('q4', t('Termometr ko‘rsatkichi qanday o‘qiladi?', 'Как правильно снимать показание термометра?', 'How do you read a thermometer correctly?'),
      [t('Kolbachasini suyuqlikdan chiqarib', 'Вынув шарик из жидкости', 'With the bulb out of the liquid'), t('Ko‘z darajasida, kolbachasi suyuqlikda', 'На уровне глаз, шарик в жидкости', 'At eye level, bulb in the liquid'), t('Termometrni chayqatib', 'Встряхивая термометр', 'While shaking it'), t('Yuqoridan qarab', 'Глядя сверху', 'Looking from above')],
      1, t('Kolbacha suyuqlikda bo‘lishi va shkala ko‘z darajasida o‘qilishi kerak.', 'Шарик должен быть в жидкости, а шкалу читают на уровне глаз.', 'The bulb must be in the liquid and the scale read at eye level.')),
    q('q5', t('Probirka ko‘pi bilan qanchaga to‘ldiriladi?', 'На сколько максимум наполняют пробирку?', 'How full may a test tube be filled at most?'),
      [t('To‘liq', 'Доверху', 'To the top'), t('Yarmigacha', 'Наполовину', 'Half full'), t('Uchdan bir qismigacha', 'На треть', 'One third full'), t('Farqi yo‘q', 'Неважно', 'It does not matter')],
      2, t('Uchdan birdan ko‘p to‘ldirilgan probirkada suyuqlik chayqatganda yoki isitganda sachraydi.', 'Из пробирки, заполненной больше чем на треть, жидкость выплёскивается при встряхивании и нагревании.', 'A tube more than one third full splashes when shaken or heated.')),
  ],
}
