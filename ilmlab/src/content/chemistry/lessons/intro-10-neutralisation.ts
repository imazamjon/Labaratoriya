/**
 * Intro lab 10 — Neutralisation (beginner version, followed with universal indicator).
 * 1 mL 0,1 M NaOH = 0,1 mmol → exactly 1 mL 0,1 M HCl = 20 drops (one dropper fill). Universal indicator:
 * violet (pH 13) stays violet up to 19 drops (pH ≈11,4), green at 20 drops (pH 7), orange after the 21st (pH ≈2,6).
 * The intermediate lesson `indicators` does the same with phenolphthalein. TZ: docs/content/intro-10-neutralisation.md
 */
import type { Lesson } from '../../../contracts/types'
import { fx, hwChoice, hwNumber, hwOpen, PPE_BENCH, ppeStep, q, quizStep, rackWithTubes, same, step, t } from './intro-kit'

export const neutralisationBasic: Lesson = {
  id: 'neutralisation-basic',
  order: 10,
  grade: 7,
  title: t('Neytrallanish reaksiyasi', 'Реакция нейтрализации', 'The neutralisation reaction'),
  summary: t(
    'Ishqor eritmasiga kislotani tomchilab qo‘shasiz va universal indikator rangi bo‘yicha neytrallanish nuqtasini topasiz.',
    'Будете по каплям добавлять кислоту к щёлочи и найдёте точку нейтрализации по окраске универсального индикатора.',
    'Add acid to an alkali drop by drop and find the neutral point from the colour of universal indicator.',
  ),
  goals: [
    t('Neytrallanish reaksiyasini ta’riflash', 'Давать определение реакции нейтрализации', 'Define neutralisation'),
    t('Neytrallanish nuqtasini indikator bilan aniqlash', 'Определять точку нейтрализации индикатором', 'Find the neutral point with an indicator'),
    t('Reaksiya tenglamasini yozish', 'Записывать уравнение реакции', 'Write the equation'),
  ],
  durationMin: 15,
  level: 'basic',
  theory: [
    t(
      '**Neytrallanish** — kislota va ishqor o‘zaro ta’sirlashib tuz va suv hosil qiladigan reaksiya: HCl + NaOH → NaCl + H₂O. Mohiyati: H⁺ + OH⁻ → H₂O. Natijada kislota ham, ishqor ham o‘z xossalarini yo‘qotadi.',
      '**Нейтрализация** — реакция кислоты со щёлочью с образованием соли и воды: HCl + NaOH → NaCl + H₂O. Суть: H⁺ + OH⁻ → H₂O. В итоге и кислота, и щёлочь теряют свои свойства.',
      '**Neutralisation** is the reaction of an acid with an alkali that forms a salt and water: HCl + NaOH → NaCl + H₂O. In essence: H⁺ + OH⁻ → H₂O. Both the acid and the alkali lose their properties.',
    ),
    t(
      '**Miqdorlar.** Reaksiya 1 : 1 nisbatda boradi. 1 ml 0,1 mol/l NaOH da 0,0001 mol ishqor bor — uni 1 ml (20 tomchi) 0,1 mol/l HCl to‘liq neytrallaydi. Oxirgi tomchilarda rang keskin o‘zgaradi, shuning uchun ularni bittadan qo‘shing.',
      '**Количества.** Реакция идёт в соотношении 1 : 1. В 1 мл NaOH 0,1 моль/л содержится 0,0001 моль щёлочи — её полностью нейтрализует 1 мл (20 капель) HCl 0,1 моль/л. На последних каплях окраска меняется резко, поэтому добавляйте их по одной.',
      '**Amounts.** The reaction is 1 : 1. 1 mL of 0.1 mol/L NaOH holds 0.0001 mol of alkali, which is neutralised exactly by 1 mL (20 drops) of 0.1 mol/L HCl. The colour changes sharply near the end, so add the last drops one at a time.',
    ),
    t(
      '**Hayotda.** Oshqozon kislotaligi oshganda ishqoriy dori ichiladi; nordon tuproqqa ohak solinadi; ari chaqqanda (kislota) sovunli suv bilan yuviladi — bularning hammasi neytrallanish.',
      '**В жизни.** При повышенной кислотности желудка принимают щелочные лекарства; кислую почву известкуют; место укуса пчелы (кислота) промывают мыльной водой — всё это нейтрализация.',
      '**In everyday life.** Antacids treat excess stomach acid, lime is spread on acidic soil, and a bee sting (acid) is washed with soapy water — all of these are neutralisation.',
    ),
  ],
  equations: ['HCl + NaOH → NaCl + H₂O', 'H⁺ + OH⁻ → H₂O'],
  bench: [
    ...PPE_BENCH,
    ...rackWithTubes(420, [{ id: 'tube', label: 'NaOH 0,1 M', contents: [{ substance: 'naoh', ml: 1, molL: 0.1 }] }]),
    { id: 'bottleUi', kind: 'reagentBottle', x: 700, y: 610, contents: [{ substance: 'universal-indicator', ml: 50, molL: 0.01 }] },
    { id: 'dropperUi', kind: 'dropper', x: 790, y: 600 },
    { id: 'bottleHcl', kind: 'reagentBottle', x: 840, y: 610, label: 'HCl 0,1 M', contents: [{ substance: 'hcl', ml: 50, molL: 0.1 }] },
    { id: 'dropperHcl', kind: 'dropper', x: 930, y: 600 },
    { id: 'syringeHcl', kind: 'syringe', x: 1010, y: 600 },
  ],
  reagents: ['naoh', 'hcl', 'universal-indicator'],
  steps: [
    ppeStep(t('Albatta kislota va ishqor bilan faqat qo‘lqopda ishlang.', 'Обязательно работайте с кислотой и щёлочью только в перчатках.', 'Always handle acids and alkalis with gloves on.')),
    step({
      id: 'indicator',
      title: t('Indikator qo‘shing', 'Добавьте индикатор', 'Add the indicator'),
      instruction: t('Universal indikatordan NaOH probirkasiga 2 tomchi tomizing.', 'Добавьте 2 капли универсального индикатора в пробирку с NaOH.', 'Add 2 drops of universal indicator to the NaOH tube.'),
      safety: [t('NaOH o‘yuvchi — teriga tegsa, ko‘p suv bilan yuving.', 'NaOH едкий — при попадании на кожу промойте большим количеством воды.', 'NaOH is corrosive — rinse with plenty of water if it touches skin.')],
      hint: t('Chap tomizgich — indikator uchun.', 'Левая пипетка — для индикатора.', 'The left dropper is for the indicator.'),
      observation: t('Eritma binafsha — pH ≈13, kuchli ishqoriy muhit.', 'Раствор фиолетовый — pH ≈13, сильнощелочная среда.', 'The solution is violet — pH ≈13, strongly alkaline.'),
      goal: { type: 'add', substance: 'universal-indicator', to: 'testTube', minDrops: 2, target: 'tube' },
    }),
    step({
      id: 'start',
      title: t('Kislota qo‘shishni boshlang', 'Начните добавлять кислоту', 'Start adding acid'),
      instruction: t('HCl tomizgichini to‘ldiring va probirkaga 10 tomchi xlorid kislota qo‘shing.', 'Наберите HCl в пипетку и добавьте в пробирку 10 капель соляной кислоты.', 'Fill the HCl dropper and add 10 drops of hydrochloric acid to the tube.'),
      safety: [t('Hech qachon kislotani tez quymang — sachrashi mumkin.', 'Никогда не приливайте кислоту быстро — возможны брызги.', 'Never add acid quickly — it may splash.')],
      hint: t('HCl tomizgichini HCl shishasi og‘zida bosing (1 ml = 20 tomchi oladi), so‘ng probirka ustida bosing.', 'Нажмите пипеткой у склянки HCl (наберётся 1 мл = 20 капель), затем над пробиркой.', 'Click the HCl dropper at the HCl bottle (it takes 1 mL = 20 drops), then over the tube.'),
      observation: t('Rang hali binafsha: kislota ishqorning yarmini neytrallandi, lekin ishqor hali ortiqcha.', 'Окраска ещё фиолетовая: кислота нейтрализовала половину щёлочи, но щёлочь всё ещё в избытке.', 'Still violet: the acid has neutralised half of the alkali, but alkali is still in excess.'),
      goal: { type: 'add', substance: 'hcl', to: 'testTube', minDrops: 10, target: 'tube' },
    }),
    step({
      id: 'neutral',
      title: t('Neytrallanish nuqtasini toping', 'Найдите точку нейтрализации', 'Find the neutral point'),
      instruction: t('Kislotani bittadan tomchilab, rang yashil bo‘lguncha qo‘shing (jami ≈20 tomchi).', 'Добавляйте кислоту по одной капле, пока окраска не станет зелёной (всего ≈20 капель).', 'Add the acid one drop at a time until the colour turns green (≈20 drops in total).'),
      safety: [t('Albatta har tomchidan keyin rangni kuzating.', 'Обязательно следите за окраской после каждой капли.', 'Always watch the colour after every drop.')],
      hint: t('20-tomchida rang birdan yashil bo‘ladi.', 'На 20-й капле окраска сразу станет зелёной.', 'At the 20th drop the colour suddenly turns green.'),
      observation: t('Eritma yashil — pH = 7. Ishqor to‘liq neytrallandi: probirkada osh tuzi eritmasi (NaCl) va suv.', 'Раствор зелёный — pH = 7. Щёлочь полностью нейтрализована: в пробирке раствор поваренной соли (NaCl) и вода.', 'The solution is green — pH 7. The alkali is completely neutralised: the tube holds salt (NaCl) solution and water.'),
      goal: { type: 'add', substance: 'hcl', to: 'testTube', minDrops: 20, target: 'tube' },
    }),
    step({
      id: 'excess',
      title: t('Ortiqcha kislota', 'Избыток кислоты', 'Excess acid'),
      instruction: t('Yana 1 tomchi HCl qo‘shing va rang qanday o‘zgarishini kuzating.', 'Добавьте ещё 1 каплю HCl и посмотрите, как изменится окраска.', 'Add one more drop of HCl and see how the colour changes.'),
      safety: [t('Albatta tajriba qoldiqlarini chiqindi idishiga to‘king.', 'Обязательно слейте остатки опыта в контейнер для отходов.', 'Always pour the leftovers into the waste container.')],
      hint: t('Tomizgich bo‘sh bo‘lsa, uni avval HCl shishasida to‘ldiring — bo‘sh tomizgich probirkadan suyuqlik tortib oladi.', 'Если пипетка пуста, сначала наберите HCl из склянки — пустая пипетка наберёт жидкость из пробирки.', 'If the dropper is empty, refill it at the HCl bottle first — an empty dropper would draw liquid out of the tube.'),
      observation: t('Bitta ortiqcha tomchidan eritma to‘q sariq rangga kirdi — endi muhit kislotali (pH ≈2,6). Neytrallanish nuqtasi juda aniq.', 'От одной лишней капли раствор стал оранжевым — среда теперь кислая (pH ≈2,6). Точка нейтрализации очень резкая.', 'One extra drop turned the solution orange — it is now acidic (pH ≈2.6). The neutral point is very sharp.'),
      goal: { type: 'add', substance: 'hcl', to: 'testTube', minDrops: 21, target: 'tube' },
    }),
    quizStep(t('Ajoyib! Siz neytrallanish reaksiyasini o‘tkazdingiz va uning nuqtasini aniq topdingiz.', 'Отлично! Вы провели реакцию нейтрализации и точно нашли её точку.', 'Great! You carried out a neutralisation and found its end point precisely.')),
  ],
  quiz: [
    q('q1', t('Neytrallanishda nima hosil bo‘ladi?', 'Что образуется при нейтрализации?', 'What forms in a neutralisation?'),
      [t('Gaz va cho‘kma', 'Газ и осадок', 'A gas and a precipitate'), t('Tuz va suv', 'Соль и вода', 'A salt and water'), t('Kislota va ishqor', 'Кислота и щёлочь', 'An acid and an alkali'), t('Faqat suv', 'Только вода', 'Only water')],
      1, t('HCl + NaOH → NaCl + H₂O: tuz va suv.', 'HCl + NaOH → NaCl + H₂O: соль и вода.', 'HCl + NaOH → NaCl + H₂O: a salt and water.')),
    q('q2', t('Neytrallanish nuqtasida universal indikator rangi qanday?', 'Какой цвет у универсального индикатора в точке нейтрализации?', 'What colour is universal indicator at the neutral point?'),
      [t('Qizil', 'Красный', 'Red'), t('Yashil', 'Зелёный', 'Green'), t('Binafsha', 'Фиолетовый', 'Violet'), t('Ko‘k', 'Синий', 'Blue')],
      1, t('pH = 7 da universal indikator yashil.', 'При pH = 7 универсальный индикатор зелёный.', 'At pH 7 universal indicator is green.')),
    q('q3', t('1 ml 0,1 mol/l NaOH uchun 0,1 mol/l HCl dan qancha kerak?', 'Сколько HCl 0,1 моль/л нужно на 1 мл NaOH 0,1 моль/л?', 'How much 0.1 mol/L HCl neutralises 1 mL of 0.1 mol/L NaOH?'),
      [same('0,5 ml'), same('1 ml'), same('2 ml'), same('10 ml')],
      1, t('Reaksiya 1 : 1, konsentratsiyalar teng — hajmlar ham teng: 1 ml (20 tomchi).', 'Реакция 1 : 1, концентрации равны — объёмы тоже: 1 мл (20 капель).', 'The reaction is 1 : 1 and the concentrations are equal, so the volumes are too: 1 mL (20 drops).')),
    q('q4', t('Neytrallanishning ionli mohiyati qaysi?', 'В чём ионная суть нейтрализации?', 'What is the ionic essence of neutralisation?'),
      [same('H⁺ + OH⁻ → H₂O'), same('Na⁺ + Cl⁻ → NaCl'), same('H₂ + O₂ → H₂O'), same('NaOH → Na + OH')],
      0, t('Kislotaning H⁺ va ishqorning OH⁻ ionlari suv molekulasini hosil qiladi.', 'Ионы H⁺ кислоты и OH⁻ щёлочи образуют молекулу воды.', 'The H⁺ of the acid and the OH⁻ of the alkali form water.')),
    q('q5', t('Ari chaqqan joy (kislota) nima bilan yuviladi?', 'Чем промывают место укуса пчелы (кислота)?', 'What is a bee sting (acidic) washed with?'),
      [t('Sirka bilan', 'Уксусом', 'Vinegar'), t('Sovunli suv bilan', 'Мыльной водой', 'Soapy water'), t('Limon sharbati bilan', 'Лимонным соком', 'Lemon juice'), t('Hech narsa bilan', 'Ничем', 'Nothing')],
      1, t('Sovunli suv kuchsiz ishqoriy — u kislotani neytrallaydi.', 'Мыльная вода слабощелочная — она нейтрализует кислоту.', 'Soapy water is mildly alkaline — it neutralises the acid.')),
  ],
  formulas: [
    fx('n(HCl) = n(NaOH)', t(
      'HCl + NaOH → NaCl + H₂O reaksiyasi 1 : 1 nisbatda boradi: 1 mol kislota 1 mol ishqorni neytrallaydi va 1 mol tuz hosil bo‘ladi.',
      'Реакция HCl + NaOH → NaCl + H₂O идёт в соотношении 1 : 1: 1 моль кислоты нейтрализует 1 моль щёлочи, образуется 1 моль соли.',
      'The reaction HCl + NaOH → NaCl + H₂O is 1 : 1: 1 mol of acid neutralises 1 mol of alkali and gives 1 mol of salt.',
    )),
    fx('n = c · V', t(
      'n — modda miqdori (mol), c — eritmaning molyar konsentratsiyasi (mol/l), V — eritma hajmi (l). Masalan, 1 ml 0,1 mol/l NaOH: 0,1 · 0,001 = 0,0001 mol.',
      'n — количество вещества (моль), c — молярная концентрация раствора (моль/л), V — объём раствора (л). Например, 1 мл NaOH 0,1 моль/л: 0,1 · 0,001 = 0,0001 моль.',
      'n — amount of substance (mol), c — molar concentration (mol/L), V — volume of solution (L). For example, 1 mL of 0.1 mol/L NaOH: 0.1 · 0.001 = 0.0001 mol.',
    )),
    fx('n = m / M', t(
      'n — modda miqdori (mol), m — massa (g), M — molyar massa (g/mol): M(NaOH) = 40, M(HCl) = 36,5, M(NaCl) = 58,5 g/mol.',
      'n — количество вещества (моль), m — масса (г), M — молярная масса (г/моль): M(NaOH) = 40, M(HCl) = 36,5, M(NaCl) = 58,5 г/моль.',
      'n — amount of substance (mol), m — mass (g), M — molar mass (g/mol): M(NaOH) = 40, M(HCl) = 36.5, M(NaCl) = 58.5 g/mol.',
    )),
  ],
  homework: [
    hwChoice('hw1', t('Eritma yashil bo‘lgandan (pH = 7) keyin yana bir tomchi xlorid kislota qo‘shildi. Universal indikator qanday rangga kiradi?', 'После того как раствор стал зелёным (pH = 7), добавили ещё одну каплю соляной кислоты. Какой станет окраска универсального индикатора?', 'After the solution turned green (pH 7), one more drop of hydrochloric acid was added. What colour does the universal indicator turn?'),
      [t('Binafsha', 'Фиолетовой', 'Violet'), t('Yashilligicha qoladi', 'Останется зелёной', 'It stays green'), t('To‘q sariq', 'Оранжевой', 'Orange'), t('Ko‘k', 'Синей', 'Blue')],
      2, t('Ishqor tugagan, ortiqcha kislota muhitni kislotali qiladi (pH ≈ 2,6) — indikator to‘q sariq rangga kiradi.', 'Щёлочи больше нет, избыток кислоты делает среду кислой (pH ≈ 2,6) — индикатор становится оранжевым.', 'There is no alkali left, so the extra acid makes the solution acidic (pH ≈ 2.6) — the indicator turns orange.')),
    hwChoice('hw2', t('Qaysi reaksiya neytrallanish reaksiyasi?', 'Какая реакция является реакцией нейтрализации?', 'Which reaction is a neutralisation?'),
      [same('Zn + 2HCl → ZnCl₂ + H₂↑'), same('KOH + HCl → KCl + H₂O'), same('CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄'), same('2H₂ + O₂ → 2H₂O')],
      1, t('Neytrallanishda ishqor (KOH) va kislota (HCl) tuz (KCl) va suv hosil qiladi.', 'При нейтрализации щёлочь (KOH) и кислота (HCl) образуют соль (KCl) и воду.', 'In neutralisation an alkali (KOH) and an acid (HCl) form a salt (KCl) and water.')),
    hwNumber('hw3', t('4 g NaOH ni to‘liq neytrallash uchun necha gramm HCl kerak? (M(NaOH) = 40 g/mol, M(HCl) = 36,5 g/mol)', 'Сколько граммов HCl нужно для полной нейтрализации 4 г NaOH? (M(NaOH) = 40 г/моль, M(HCl) = 36,5 г/моль)', 'How many grams of HCl are needed to neutralise 4 g of NaOH completely? (M(NaOH) = 40 g/mol, M(HCl) = 36.5 g/mol)'),
      3.65, 'g', 0.05, t('n(NaOH) = 4 / 40 = 0,1 mol; n(HCl) = n(NaOH) = 0,1 mol; m(HCl) = 0,1 · 36,5 = 3,65 g.', 'n(NaOH) = 4 / 40 = 0,1 моль; n(HCl) = n(NaOH) = 0,1 моль; m(HCl) = 0,1 · 36,5 = 3,65 г.', 'n(NaOH) = 4 / 40 = 0.1 mol; n(HCl) = n(NaOH) = 0.1 mol; m(HCl) = 0.1 · 36.5 = 3.65 g.')),
    hwNumber('hw4', t('4 g NaOH xlorid kislota bilan to‘liq neytrallanganda necha gramm osh tuzi (NaCl) hosil bo‘ladi? (M(NaCl) = 58,5 g/mol)', 'Сколько граммов поваренной соли (NaCl) образуется при полной нейтрализации 4 г NaOH соляной кислотой? (M(NaCl) = 58,5 г/моль)', 'How many grams of table salt (NaCl) form when 4 g of NaOH is completely neutralised with hydrochloric acid? (M(NaCl) = 58.5 g/mol)'),
      5.85, 'g', 0.05, t('n(NaOH) = 4 / 40 = 0,1 mol; n(NaCl) = 0,1 mol; m(NaCl) = 0,1 · 58,5 = 5,85 g.', 'n(NaOH) = 4 / 40 = 0,1 моль; n(NaCl) = 0,1 моль; m(NaCl) = 0,1 · 58,5 = 5,85 г.', 'n(NaOH) = 4 / 40 = 0.1 mol; n(NaCl) = 0.1 mol; m(NaCl) = 0.1 · 58.5 = 5.85 g.')),
    hwOpen('hw5', t('Nega neytrallanish nuqtasiga yaqinlashganda kislota bittadan tomchilab qo‘shiladi va har tomchidan keyin rang kuzatiladi?', 'Почему вблизи точки нейтрализации кислоту добавляют по одной капле и после каждой следят за окраской?', 'Why is the acid added one drop at a time near the neutral point, watching the colour after each drop?'),
      t(
        'Neytrallanish nuqtasi yaqinida ishqor juda oz qoladi, shuning uchun bitta tomchi kislota pH ni keskin o‘zgartiradi: eritma ishqoriydan (binafsha) neytralga (yashil), keyingi tomchida esa kislotaliga (to‘q sariq) o‘tadi. Kislota bir yo‘la quyilsa, neytral nuqtadan o‘tib ketiladi va eritmada ortiqcha kislota qoladi. Bittadan tomchilab, aynan kerakli hajmni (1 ml = 20 tomchi) topamiz.',
        'Вблизи точки нейтрализации щёлочи остаётся очень мало, поэтому одна капля кислоты резко меняет pH: раствор переходит из щелочного (фиолетовый) в нейтральный (зелёный), а следующая капля делает его кислым (оранжевый). Если влить кислоту сразу, точку нейтрализации проскочат и в растворе останется избыток кислоты. Добавляя по капле, находят точный объём (1 мл = 20 капель).',
        'Near the neutral point very little alkali is left, so a single drop of acid changes the pH sharply: the solution goes from alkaline (violet) to neutral (green), and the next drop makes it acidic (orange). If the acid is poured in all at once, you overshoot the neutral point and excess acid is left. Adding one drop at a time finds exactly the right volume (1 mL = 20 drops).',
      )),
  ],
}
