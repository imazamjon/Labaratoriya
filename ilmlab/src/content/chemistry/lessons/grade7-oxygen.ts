/**
 * Grade-7 practical — Getting oxygen and studying its properties: 3 % H₂O₂ dropped onto MnO₂ (catalyst) → O₂;
 * a burning splint flares up at the mouth of the tube. 10 drops ≈ 5 mL of O₂ (see reactions 'h2o2-decomposition').
 */
import type { Lesson } from '../../../contracts/types'
import { PPE_BENCH, ppeStep, q, quizStep, rackWithTubes, same, step, t } from './intro-kit'
import { burnerOffStep, lightBurnerStep, splintHint } from './grade7-burner'

export const oxygenPreparation: Lesson = {
  id: 'oxygen-preparation',
  order: 21,
  title: t('Kislorod olish va uning xossalari bilan tanishish', 'Получение кислорода и изучение его свойств', 'Making oxygen and studying its properties'),
  summary: t(
    'Vodorod peroksidni marganes(IV) oksid ustiga tomizib kislorod olasiz va uni yonayotgan cho‘p bilan aniqlaysiz.',
    'Получите кислород, капая пероксид водорода на оксид марганца(IV), и распознаете его горящей лучиной.',
    'Make oxygen by dripping hydrogen peroxide onto manganese(IV) oxide and identify it with a burning splint.',
  ),
  goals: [
    t('Laboratoriyada kislorod olish usulini bajarish', 'Получать кислород лабораторным способом', 'Make oxygen by a laboratory method'),
    t('Katalizator nima ekanini tushunish', 'Понять, что такое катализатор', 'Understand what a catalyst is'),
    t('Kislorodni yonayotgan cho‘p bilan aniqlash', 'Распознавать кислород лучиной', 'Identify oxygen with a splint'),
  ],
  durationMin: 15,
  level: 'intermediate',
  theory: [
    t(
      '**Kislorod (O₂)** — rangsiz, hidsiz gaz, havoning ≈21 % ini tashkil qiladi. U o‘zi yonmaydi, lekin **yonishni quvvatlaydi**: toza kislorodda moddalar havodagidan ancha shiddatli yonadi.',
      '**Кислород (O₂)** — бесцветный газ без запаха, ≈21 % воздуха. Сам не горит, но **поддерживает горение**: в чистом кислороде вещества горят гораздо ярче, чем в воздухе.',
      '**Oxygen (O₂)** is a colourless, odourless gas, about 21% of air. It does not burn itself but **supports burning**: in pure oxygen things burn far more fiercely than in air.',
    ),
    t(
      '**Laboratoriyada olish.** Vodorod peroksid suv va kislorodga parchalanadi: 2H₂O₂ → 2H₂O + O₂↑. O‘z-o‘zidan bu juda sekin boradi, ammo ozgina **marganes(IV) oksid (MnO₂)** qo‘shilsa, eritma darhol ko‘piradi.',
      '**Получение в лаборатории.** Пероксид водорода разлагается на воду и кислород: 2H₂O₂ → 2H₂O + O₂↑. Сам по себе процесс очень медленный, но если добавить немного **оксида марганца(IV) (MnO₂)**, раствор сразу вспенивается.',
      '**Making it in the lab.** Hydrogen peroxide breaks down into water and oxygen: 2H₂O₂ → 2H₂O + O₂↑. On its own this is very slow, but add a little **manganese(IV) oxide (MnO₂)** and the solution froths at once.',
    ),
    t(
      '**Katalizator** — reaksiyani tezlashtiradigan, lekin o‘zi sarflanmaydigan modda. Tajriba oxirida MnO₂ probirkada o‘zgarmay qoladi.',
      '**Катализатор** — вещество, которое ускоряет реакцию, но само не расходуется. В конце опыта MnO₂ остаётся в пробирке неизменным.',
      'A **catalyst** speeds a reaction up without being used up. At the end of the experiment the MnO₂ is still in the tube, unchanged.',
    ),
    t(
      '**Kislorodni aniqlash.** Yonayotgan (yoki cho‘g‘langan) cho‘p kislorodli idishga tutilsa, u yorqin alanga bilan lovullab yonadi.',
      '**Как распознать кислород.** Горящая (или тлеющая) лучина в сосуде с кислородом ярко вспыхивает.',
      '**Testing for oxygen.** A burning (or glowing) splint held in a vessel of oxygen flares up brightly.',
    ),
  ],
  equations: ['2H₂O₂ → 2H₂O + O₂↑ (MnO₂)', 'C + O₂ → CO₂'],
  bench: [
    ...PPE_BENCH,
    ...rackWithTubes(420, [{ id: 'tube1', label: 'MnO₂', contents: [{ substance: 'mno2', g: 0.1 }] }]),
    { id: 'bottleH2o2', kind: 'reagentBottle', x: 700, y: 610, label: 'H₂O₂ 3 %', contents: [{ substance: 'h2o2', ml: 50, molL: 0.9 }] },
    { id: 'dropper', kind: 'dropper', x: 790, y: 600 },
    { id: 'splint', kind: 'splint', x: 850, y: 560 },
    { id: 'burner', kind: 'bunsenBurner', x: 900, y: 600 },
    { id: 'igniter', kind: 'igniter', x: 1030, y: 570 },
  ],
  reagents: ['h2o2', 'mno2'],
  steps: [
    ppeStep(t('Albatta vodorod peroksidni teriga tekkizmang — u terini oqartiradi va achishtiradi.', 'Обязательно не допускайте попадания пероксида на кожу — он отбеливает и жжёт её.', 'Always keep peroxide off your skin — it bleaches and stings.')),
    step({
      id: 'inspect',
      title: t('Reaktivlarni ko‘zdan kechiring', 'Осмотрите реактивы', 'Look at the reagents'),
      instruction: t('Probirka va shisha ustida kursorni ushlab, ularda nima borligini o‘qing.', 'Наведите курсор на пробирку и склянку и прочитайте, что в них.', 'Hover over the tube and the bottle and read what they hold.'),
      safety: [t('Reaktivlarni hidlab yoki tatib ko‘rmang.', 'Не нюхайте и не пробуйте реактивы.', 'Do not smell or taste the reagents.')],
      observation: t('Probirkada qora MnO₂ kukuni, shishada 3 % li vodorod peroksid eritmasi.', 'В пробирке чёрный порошок MnO₂, в склянке 3 % раствор пероксида водорода.', 'The tube holds black MnO₂ powder, the bottle 3% hydrogen peroxide solution.'),
      goal: { type: 'inspect', kinds: ['testTube', 'reagentBottle'] },
    }),
    step({
      id: 'start',
      title: t('Peroksidni katalizatorga tomizing', 'Капните пероксид на катализатор', 'Drip peroxide onto the catalyst'),
      instruction: t('Tomizgich bilan H₂O₂ oling va probirkadagi MnO₂ ustiga bir necha tomchi tomizing.', 'Наберите пипеткой H₂O₂ и капните несколько капель на MnO₂ в пробирке.', 'Draw up H₂O₂ with the dropper and add a few drops onto the MnO₂ in the tube.'),
      safety: [t('Probirka og‘zini yuzingizga qaratmang — ko‘pik sachrashi mumkin.', 'Не направляйте отверстие пробирки на лицо — пена может брызнуть.', 'Do not point the tube at your face — the froth can splash.')],
      hint: t('Tomizgichni shisha og‘zida bosing (to‘ldiriladi), keyin probirka ustida bosing.', 'Нажмите пипеткой у горлышка склянки (наберётся), затем над пробиркой.', 'Click the dropper at the bottle neck (it fills), then over the tube.'),
      observation: t('Eritma qora kukun ustida shiddat bilan ko‘pirdi — kislorod ajralmoqda. MnO₂ sarflanmaydi, u katalizator.', 'Раствор бурно вспенился над чёрным порошком — выделяется кислород. MnO₂ не расходуется — это катализатор.', 'The solution frothed up over the black powder — oxygen is forming. MnO₂ is not used up: it is a catalyst.'),
      goal: { type: 'reaction', reaction: 'h2o2-decomposition' },
    }),
    step({
      id: 'collect',
      title: t('Kislorod yig‘ing', 'Наберите кислород', 'Collect oxygen'),
      instruction: t('Yana H₂O₂ tomizib, jami kamida 10 tomchi qo‘shing — probirka kislorod bilan to‘ladi.', 'Добавьте ещё H₂O₂, всего не меньше 10 капель, — пробирка заполнится кислородом.', 'Keep adding H₂O₂, at least 10 drops in all — the tube fills with oxygen.'),
      safety: [t('Ko‘p peroksid quymang — kichik miqdor yetarli.', 'Не лейте много пероксида — достаточно малого количества.', 'Do not pour in lots of peroxide — a little is enough.')],
      hint: t('Tomizgichni probirka ustida bosib turing — tomchilar ketma-ket tushadi. Probirka ustida kursorni ushlab, O₂ hajmini kuzating.', 'Удерживайте пипетку над пробиркой — капли пойдут одна за другой. Наведите курсор на пробирку, чтобы видеть объём O₂.', 'Hold the dropper over the tube — drops fall one after another. Hover over the tube to watch the volume of O₂.'),
      observation: t('Probirka yuqori qismida ≈5 ml kislorod to‘plandi. Gaz rangsiz — uni ko‘z bilan ko‘rib bo‘lmaydi.', 'В верхней части пробирки собралось ≈5 мл кислорода. Газ бесцветный — глазом его не увидеть.', 'About 5 mL of oxygen has gathered at the top of the tube. The gas is colourless — you cannot see it.'),
      goal: { type: 'add', substance: 'h2o2', to: 'testTube', minDrops: 10, target: 'tube1' },
    }),
    lightBurnerStep(),
    step({
      id: 'splint-test',
      title: t('Kislorodni cho‘p bilan aniqlang', 'Распознайте кислород лучиной', 'Test for oxygen with a splint'),
      instruction: t('Cho‘pni gorelkada yondiring va yonayotgan uchini probirka og‘ziga yaqinlashtiring.', 'Зажгите лучину от горелки и поднесите горящий кончик к отверстию пробирки.', 'Light the splint at the burner and bring the burning tip to the mouth of the tube.'),
      safety: [t('Yonayotgan cho‘pni yuzdan va qog‘ozlardan uzoqda tuting.', 'Держите горящую лучину подальше от лица и бумаг.', 'Keep the burning splint away from your face and from paper.')],
      hint: splintHint,
      observation: t('Cho‘p probirka og‘zida yorqin alanga bilan lovullab yondi — bu kislorodning belgisi.', 'Лучина у отверстия пробирки ярко вспыхнула — это признак кислорода.', 'The splint flared up brightly at the mouth of the tube — the sign of oxygen.'),
      goal: { type: 'reaction', reaction: 'o2-splint-flare' },
    }),
    burnerOffStep(),
    quizStep(t('Ajoyib! Siz kislorod olib, uni yonayotgan cho‘p bilan aniqladingiz.', 'Отлично! Вы получили кислород и распознали его лучиной.', 'Great! You made oxygen and identified it with a splint.')),
  ],
  quiz: [
    q('q1', t('Vodorod peroksid parchalanganda qanday gaz ajraladi?', 'Какой газ выделяется при разложении пероксида водорода?', 'Which gas is given off when hydrogen peroxide breaks down?'),
      [t('Vodorod', 'Водород', 'Hydrogen'), t('Kislorod', 'Кислород', 'Oxygen'), t('Karbonat angidrid', 'Углекислый газ', 'Carbon dioxide'), t('Azot', 'Азот', 'Nitrogen')],
      1, same('2H₂O₂ → 2H₂O + O₂↑')),
    q('q2', t('Bu tajribada MnO₂ qanday vazifani bajaradi?', 'Какую роль играет MnO₂ в этом опыте?', 'What does MnO₂ do in this experiment?'),
      [t('Reaksiyada sarflanadi', 'Расходуется в реакции', 'It is used up in the reaction'), t('Katalizator — reaksiyani tezlashtiradi', 'Катализатор — ускоряет реакцию', 'A catalyst — it speeds the reaction up'), t('Eritmani bo‘yaydi', 'Окрашивает раствор', 'It colours the solution'), t('Kislorodni yutadi', 'Поглощает кислород', 'It absorbs oxygen')],
      1, t('Katalizator reaksiyani tezlashtiradi va o‘zi o‘zgarmay qoladi.', 'Катализатор ускоряет реакцию и остаётся неизменным.', 'A catalyst speeds the reaction up and stays unchanged.')),
    q('q3', t('Kislorodni qanday aniqlash mumkin?', 'Как распознать кислород?', 'How can you identify oxygen?'),
      [t('Yonayotgan cho‘p unda yorqin yonadi', 'Лучина в нём ярко вспыхивает', 'A splint flares up brightly in it'), t('U hidli', 'По запаху', 'By its smell'), t('U ko‘k rangda', 'По синему цвету', 'By its blue colour'), t('Cho‘p unda o‘chadi', 'Лучина в нём гаснет', 'A splint goes out in it')],
      0, t('Kislorod yonishni quvvatlaydi — cho‘p unda shiddatli yonadi.', 'Кислород поддерживает горение — лучина в нём горит ярко.', 'Oxygen supports burning — a splint burns fiercely in it.')),
    q('q4', t('Havoda kislorod qancha?', 'Сколько кислорода в воздухе?', 'How much of the air is oxygen?'),
      [same('≈ 1 %'), same('≈ 21 %'), same('≈ 50 %'), same('≈ 78 %')],
      1, t('Havoning ≈78 % i azot, ≈21 % i kislorod.', 'Воздух — это ≈78 % азота и ≈21 % кислорода.', 'Air is about 78% nitrogen and 21% oxygen.')),
  ],
}
