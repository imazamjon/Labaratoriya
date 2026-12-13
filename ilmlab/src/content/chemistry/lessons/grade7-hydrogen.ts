/**
 * Grade-7 practical — Getting hydrogen and testing its properties: 2 M HCl dropped onto zinc granules → H₂;
 * a burning splint at the mouth of the tube gives a soft “pop”. 10 drops ≈ 12 mL of H₂ (reaction 'zn-hcl-gas').
 */
import type { Lesson } from '../../../contracts/types'
import { PPE_BENCH, ppeStep, q, quizStep, rackWithTubes, same, step, t } from './intro-kit'
import { burnerOffStep, lightBurnerStep, splintHint } from './grade7-burner'

export const hydrogenPreparation: Lesson = {
  id: 'hydrogen-preparation',
  order: 22,
  title: t('Vodorodning olinishi va uning xossalarini sinash', 'Получение водорода и проверка его свойств', 'Making hydrogen and testing its properties'),
  summary: t(
    'Rux donachalariga xlorid kislota tomizib vodorod olasiz va uni yonayotgan cho‘p bilan “paq” ovozi orqali aniqlaysiz.',
    'Получите водород, капая соляную кислоту на гранулы цинка, и распознаете его по хлопку горящей лучины.',
    'Make hydrogen by dripping hydrochloric acid onto zinc granules and identify it by the “pop” of a burning splint.',
  ),
  goals: [
    t('Laboratoriyada vodorod olish usulini bajarish', 'Получать водород лабораторным способом', 'Make hydrogen by a laboratory method'),
    t('Vodorodning tozaligini tekshirish', 'Проверять водород на чистоту', 'Test hydrogen for purity'),
    t('Vodorod bilan xavfsiz ishlash qoidalarini bilish', 'Знать правила безопасной работы с водородом', 'Know how to handle hydrogen safely'),
  ],
  durationMin: 15,
  level: 'intermediate',
  theory: [
    t(
      '**Vodorod (H₂)** — eng yengil gaz (havodan ≈14 marta yengil), rangsiz va hidsiz. U yonuvchi: havoda yonib, suv hosil qiladi.',
      '**Водород (H₂)** — самый лёгкий газ (в ≈14 раз легче воздуха), без цвета и запаха. Он горюч: сгорает на воздухе, образуя воду.',
      '**Hydrogen (H₂)** is the lightest gas (about 14 times lighter than air), colourless and odourless. It is flammable: it burns in air to form water.',
    ),
    t(
      '**Laboratoriyada olish.** Faol metall (rux) kislota bilan reaksiyaga kirib, undagi vodorodni siqib chiqaradi: Zn + 2HCl → ZnCl₂ + H₂↑. Rux sirtida gaz pufakchalari hosil bo‘ladi.',
      '**Получение в лаборатории.** Активный металл (цинк) реагирует с кислотой и вытесняет из неё водород: Zn + 2HCl → ZnCl₂ + H₂↑. На поверхности цинка появляются пузырьки газа.',
      '**Making it in the lab.** A reactive metal (zinc) reacts with an acid and displaces its hydrogen: Zn + 2HCl → ZnCl₂ + H₂↑. Gas bubbles form on the zinc.',
    ),
    t(
      '**Tozaligini tekshirish.** Probirka og‘ziga yonayotgan cho‘p yaqinlashtiriladi. Bo‘g‘iq “paq” — vodorod toza; qattiq, “vizillagan” ovoz — unda havo aralashgan, bunday aralashma portlashi mumkin.',
      '**Проверка на чистоту.** К отверстию пробирки подносят горящую лучину. Глухой хлопок — водород чистый; резкий «лающий» звук — в нём примесь воздуха, такая смесь может взорваться.',
      '**Purity test.** A burning splint is brought to the mouth of the tube. A soft pop means the hydrogen is pure; a sharp, barking bang means it is mixed with air, and such a mixture can explode.',
    ),
    t(
      '**Xavfsizlik.** Vodorod olinayotgan asbob yaqinida alanga bo‘lmasligi kerak. Yondirishdan oldin vodorod doim tozalikka tekshiriladi.',
      '**Безопасность.** Рядом с прибором, где получают водород, не должно быть огня. Перед поджиганием водород всегда проверяют на чистоту.',
      '**Safety.** No flame may be near the apparatus making hydrogen. Hydrogen is always tested for purity before it is lit.',
    ),
  ],
  equations: ['Zn + 2HCl → ZnCl₂ + H₂↑', '2H₂ + O₂ → 2H₂O'],
  bench: [
    ...PPE_BENCH,
    ...rackWithTubes(420, [{ id: 'tube1', label: 'Zn', contents: [{ substance: 'zn', g: 0.5 }] }]),
    { id: 'bottleHcl', kind: 'reagentBottle', x: 700, y: 610, label: 'HCl 2 M', contents: [{ substance: 'hcl', ml: 50, molL: 2 }] },
    { id: 'dropper', kind: 'dropper', x: 790, y: 600 },
    { id: 'splint', kind: 'splint', x: 850, y: 560 },
    { id: 'burner', kind: 'bunsenBurner', x: 900, y: 600 },
    { id: 'igniter', kind: 'igniter', x: 1030, y: 570 },
  ],
  reagents: ['zn', 'hcl'],
  steps: [
    ppeStep(t('Albatta ko‘zoynak taqing — kislota sachrasa, ko‘zni himoya qiladi.', 'Обязательно наденьте очки — они защитят глаза от брызг кислоты.', 'Always wear goggles — they protect your eyes from acid splashes.')),
    step({
      id: 'inspect',
      title: t('Reaktivlarni ko‘zdan kechiring', 'Осмотрите реактивы', 'Look at the reagents'),
      instruction: t('Probirka va shisha ustida kursorni ushlab, ularda nima borligini o‘qing.', 'Наведите курсор на пробирку и склянку и прочитайте, что в них.', 'Hover over the tube and the bottle and read what they hold.'),
      safety: [t('Xlorid kislota o‘yuvchi — teriga tegsa, ko‘p suv bilan yuving.', 'Соляная кислота едкая — при попадании на кожу промойте большим количеством воды.', 'Hydrochloric acid is corrosive — rinse skin with plenty of water if splashed.')],
      observation: t('Probirkada kulrang rux donachalari, shishada 2 M xlorid kislota.', 'В пробирке серые гранулы цинка, в склянке 2 М соляная кислота.', 'The tube holds grey zinc granules, the bottle 2 M hydrochloric acid.'),
      goal: { type: 'inspect', kinds: ['testTube', 'reagentBottle'] },
    }),
    step({
      id: 'start',
      title: t('Ruxga kislota tomizing', 'Капните кислоту на цинк', 'Drip acid onto the zinc'),
      instruction: t('Tomizgich bilan xlorid kislota oling va rux ustiga bir necha tomchi tomizing.', 'Наберите пипеткой соляную кислоту и капните несколько капель на цинк.', 'Draw up hydrochloric acid with the dropper and add a few drops onto the zinc.'),
      safety: [t('Gorelka hozircha o‘chiq tursin — vodorod yonuvchi.', 'Горелка пока должна быть погашена — водород горюч.', 'Keep the burner off for now — hydrogen is flammable.')],
      hint: t('Tomizgichni shisha og‘zida bosing (to‘ldiriladi), keyin probirka ustida bosing.', 'Нажмите пипеткой у горлышка склянки (наберётся), затем над пробиркой.', 'Click the dropper at the bottle neck (it fills), then over the tube.'),
      observation: t('Rux sirtida gaz pufakchalari paydo bo‘ldi — vodorod ajralmoqda: Zn + 2HCl → ZnCl₂ + H₂↑.', 'На цинке появились пузырьки газа — выделяется водород: Zn + 2HCl → ZnCl₂ + H₂↑.', 'Gas bubbles appeared on the zinc — hydrogen is forming: Zn + 2HCl → ZnCl₂ + H₂↑.'),
      goal: { type: 'reaction', reaction: 'zn-hcl-gas' },
    }),
    step({
      id: 'collect',
      title: t('Vodorod yig‘ing', 'Наберите водород', 'Collect hydrogen'),
      instruction: t('Yana kislota tomizib, jami kamida 10 tomchi qo‘shing — probirkada vodorod to‘planadi.', 'Добавьте ещё кислоты, всего не меньше 10 капель, — в пробирке соберётся водород.', 'Keep adding acid, at least 10 drops in all — hydrogen gathers in the tube.'),
      safety: [t('Probirkani ochiq alangaga yaqinlashtirmang.', 'Не подносите пробирку к открытому огню.', 'Keep the tube away from any flame.')],
      hint: t('Tomizgichni probirka ustida bosib turing. Probirka ustida kursorni ushlab, H₂ hajmini kuzating.', 'Удерживайте пипетку над пробиркой. Наведите курсор на пробирку, чтобы видеть объём H₂.', 'Hold the dropper over the tube. Hover over the tube to watch the volume of H₂.'),
      observation: t('Probirkada ≈12 ml vodorod to‘plandi. Rux hali ham bor — u ortiqcha olingan.', 'В пробирке собралось ≈12 мл водорода. Цинк ещё остался — его взяли с избытком.', 'About 12 mL of hydrogen has gathered. Some zinc is left — it was taken in excess.'),
      goal: { type: 'add', substance: 'hcl', to: 'testTube', minDrops: 10, target: 'tube1' },
    }),
    lightBurnerStep(),
    step({
      id: 'pop-test',
      title: t('Vodorodni tozalikka tekshiring', 'Проверьте водород на чистоту', 'Test the hydrogen for purity'),
      instruction: t('Cho‘pni gorelkada yondiring va yonayotgan uchini probirka og‘ziga yaqinlashtiring.', 'Зажгите лучину от горелки и поднесите горящий кончик к отверстию пробирки.', 'Light the splint at the burner and bring the burning tip to the mouth of the tube.'),
      safety: [t('Probirkani o‘zingizdan uzoqroqda tuting va og‘zini yuzingizga qaratmang.', 'Держите пробирку подальше от себя и не направляйте отверстие на лицо.', 'Hold the tube away from you and never point its mouth at your face.')],
      hint: splintHint,
      observation: t('Bo‘g‘iq “paq” ovozi eshitildi — probirkada toza vodorod bor edi; u havo kislorodi bilan yonib, suv hosil qildi.', 'Раздался глухой хлопок — в пробирке был чистый водород; он сгорел в кислороде воздуха, образовав воду.', 'A soft pop was heard — the tube held pure hydrogen; it burned with the oxygen of the air to form water.'),
      goal: { type: 'reaction', reaction: 'h2-air-pop' },
    }),
    burnerOffStep(),
    quizStep(t('Ajoyib! Siz vodorod olib, uni tozalikka tekshirdingiz.', 'Отлично! Вы получили водород и проверили его на чистоту.', 'Great! You made hydrogen and tested it for purity.')),
  ],
  quiz: [
    q('q1', t('Rux xlorid kislota bilan reaksiyaga kirganda qanday gaz ajraladi?', 'Какой газ выделяется при реакции цинка с соляной кислотой?', 'Which gas is given off when zinc reacts with hydrochloric acid?'),
      [t('Kislorod', 'Кислород', 'Oxygen'), t('Vodorod', 'Водород', 'Hydrogen'), t('Xlor', 'Хлор', 'Chlorine'), t('Karbonat angidrid', 'Углекислый газ', 'Carbon dioxide')],
      1, same('Zn + 2HCl → ZnCl₂ + H₂↑')),
    q('q2', t('Bo‘g‘iq “paq” ovozi nimani bildiradi?', 'Что означает глухой хлопок?', 'What does a soft “pop” mean?'),
      [t('Vodorod toza', 'Водород чистый', 'The hydrogen is pure'), t('Vodorodda havo ko‘p', 'В водороде много воздуха', 'The hydrogen has a lot of air in it'), t('Probirkada kislorod', 'В пробирке кислород', 'The tube holds oxygen'), t('Reaksiya tugamagan', 'Реакция не закончилась', 'The reaction has not finished')],
      0, t('Qattiq “vizillagan” ovoz esa vodorod havo bilan aralashganini bildiradi.', 'А резкий «лающий» звук говорит о примеси воздуха.', 'A sharp, barking bang means the hydrogen is mixed with air.')),
    q('q3', t('Vodorod yonganda nima hosil bo‘ladi?', 'Что образуется при горении водорода?', 'What forms when hydrogen burns?'),
      [t('Suv', 'Вода', 'Water'), t('Karbonat angidrid', 'Углекислый газ', 'Carbon dioxide'), t('Kislorod', 'Кислород', 'Oxygen'), t('Tuz', 'Соль', 'A salt')],
      0, same('2H₂ + O₂ → 2H₂O')),
    q('q4', t('Nega vodorod olinayotganda yaqinda alanga bo‘lmasligi kerak?', 'Почему рядом с получением водорода не должно быть огня?', 'Why must there be no flame near where hydrogen is being made?'),
      [t('Vodorod havo bilan portlovchi aralashma hosil qiladi', 'Водород с воздухом образует взрывчатую смесь', 'Hydrogen forms an explosive mixture with air'), t('Alanga ruxni eritadi', 'Пламя расплавит цинк', 'The flame would melt the zinc'), t('Kislota bug‘lanib ketadi', 'Кислота испарится', 'The acid would evaporate'), t('Vodorod rangini o‘zgartiradi', 'Водород изменит цвет', 'The hydrogen would change colour')],
      0, t('Havoda 4 % dan 75 % gacha vodorod bo‘lsa, aralashma portlaydi.', 'Смесь с воздухом при 4–75 % водорода взрывоопасна.', 'Hydrogen in air at 4–75% is explosive.')),
  ],
}
