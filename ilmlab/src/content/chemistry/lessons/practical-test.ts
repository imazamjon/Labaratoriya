/**
 * Practical test (advanced, graded) — identify four unlabelled solutions A–D:
 *   A = NaOH 0,1 M (UI violet, blue Cu(OH)₂ with CuSO₄, no gas with HCl)
 *   B = NaCl 0,1 M (UI green — the only neutral one)
 *   C = Na₂CO₃ 0,1 M (UI violet, pH ≈11,6; fizzes with 1 M HCl; blue-green precipitate with CuSO₄)
 *   D = HCl 0,1 M (UI red)
 * Reagents: universal indicator, CuSO₄ 0,1 M, HCl 1 M (gas test: ≥ 12 drops = 0,6 mmol HCl converts all 0,3 mmol CO₃²⁻ to CO₂; the engine shows bubbles from the first drop,
 * in reality HCO₃⁻ forms first and fizzing starts after ≈6 drops).
 * Score out of 100: 4 identification questions × 25 points (first attempt), −10 per safety warning (journal warn/danger,
 * e.g. no PPE, corrosive without gloves, hot glass by hand). Pass ≥ 60. Hints and observations are kept neutral on purpose.
 * TZ: docs/content/practical-test.md
 */
import type { Lesson } from '../../../contracts/types'
import { PPE_BENCH, ppeStep, q, quizStep, rackWithTubes, same, step, t } from './intro-kit'

const ANSWERS = [same('HCl'), same('NaOH'), same('NaCl'), same('Na₂CO₃')] // option order for every question
const neutral = t('Kuzatgan rangingizni yozib oling.', 'Запишите наблюдаемую окраску.', 'Write down the colour you see.')

function uiStep(tube: 'A' | 'B' | 'C' | 'D') {
  return step({
    id: `ui-${tube}`,
    title: t(`${tube} probirka: indikator`, `Пробирка ${tube}: индикатор`, `Tube ${tube}: indicator`),
    instruction: t(`${tube} probirkaga 1–2 tomchi universal indikator tomizing.`, `Добавьте 1–2 капли универсального индикатора в пробирку ${tube}.`, `Add 1–2 drops of universal indicator to tube ${tube}.`),
    safety: [t('Nomaʼlum eritmalarni o‘yuvchi deb hisoblang.', 'Считайте неизвестные растворы едкими.', 'Treat unknown solutions as corrosive.')],
    observation: neutral,
    goal: { type: 'add', substance: 'universal-indicator', to: 'testTube', minDrops: 1, target: `tube${tube}` },
  })
}

export const practicalTest: Lesson = {
  id: 'practical-test',
  order: 24,
  title: t('Amaliy sinov: nomaʼlum eritmalarni aniqlash', 'Практический зачёт: определение неизвестных растворов', 'Practical test: identifying unknown solutions'),
  summary: t(
    'SINOV. To‘rtta yorliqsiz probirkada HCl, NaOH, NaCl va Na₂CO₃ bor. Indikator va reaksiyalar yordamida har birini aniqlang. 100 balldan baholanadi, xavfsizlik xatolari uchun ball ayiriladi.',
    'ЗАЧЁТ. В четырёх пробирках без этикеток — HCl, NaOH, NaCl и Na₂CO₃. Определите каждый раствор индикатором и реакциями. Оценка из 100 баллов, за нарушения безопасности баллы снимаются.',
    'TEST. Four unlabelled tubes hold HCl, NaOH, NaCl and Na₂CO₃. Identify each one with an indicator and reactions. Scored out of 100; points are taken off for safety mistakes.',
  ),
  goals: [
    t('Kislota, ishqor, tuz va karbonatni tajribada aniqlash', 'Опытным путём распознавать кислоту, щёлочь, соль и карбонат', 'Identify an acid, an alkali, a salt and a carbonate by experiment'),
    t('Indikator, cho‘kma va gaz sinovlarini rejalashtirish', 'Планировать пробы с индикатором, на осадок и на газ', 'Plan indicator, precipitate and gas tests'),
    t('Xavfsizlik qoidalariga mustaqil rioya qilish', 'Самостоятельно соблюдать правила безопасности', 'Follow the safety rules without prompting'),
  ],
  durationMin: 25,
  level: 'advanced',
  theory: [
    t(
      '**Sinov qoidalari.** Bu — baholanadigan amaliy ish. Har bir to‘g‘ri aniqlangan eritma uchun 25 ball (jami 100). Har bir xavfsizlik ogohlantirishi (himoya vositasisiz ishlash, qo‘lqopsiz o‘yuvchi modda, issiq idishni qo‘l bilan olish va h.k.) uchun 10 ball ayiriladi. O‘tish bali — 60. Testga birinchi urinishdagi javoblar hisoblanadi.',
      '**Правила зачёта.** Это оцениваемая практическая работа. За каждый верно определённый раствор — 25 баллов (всего 100). За каждое предупреждение о безопасности (работа без СИЗ, едкое вещество без перчаток, горячая посуда руками и т. п.) снимается 10 баллов. Проходной балл — 60. Засчитываются ответы первой попытки.',
      '**Test rules.** This practical is graded. Each correctly identified solution earns 25 points (100 in total). Each safety warning (working without PPE, corrosives without gloves, hot glass by hand, etc.) costs 10 points. The pass mark is 60. Only your first set of answers counts.',
    ),
    t(
      '**Yordamchi maʼlumot.** Universal indikator: qizil — kislota, yashil — neytral, ko‘k-binafsha — ishqoriy muhit. Karbonatlar kislota bilan CO₂ gazini ajratadi. Mis(II) tuzlari ishqor bilan havorang Cu(OH)₂ cho‘kmasini, soda bilan esa ko‘kimtir-yashil cho‘kmani beradi.',
      '**Справка.** Универсальный индикатор: красный — кислая, зелёный — нейтральная, сине-фиолетовый — щелочная среда. Карбонаты с кислотой выделяют газ CO₂. Соли меди(II) со щёлочью дают голубой осадок Cu(OH)₂, а с содой — голубовато-зелёный осадок.',
      '**Reference.** Universal indicator: red — acidic, green — neutral, blue to violet — alkaline. Carbonates give off CO₂ gas with acids. Copper(II) salts give a pale blue Cu(OH)₂ precipitate with alkalis and a blue-green precipitate with soda.',
    ),
  ],
  equations: [],
  bench: [
    ...PPE_BENCH,
    ...rackWithTubes(420, [
      { id: 'tubeA', label: 'A', contents: [{ substance: 'naoh', ml: 3, molL: 0.1 }] },
      { id: 'tubeB', label: 'B', contents: [{ substance: 'nacl', ml: 3, molL: 0.1 }] },
      { id: 'tubeC', label: 'C', contents: [{ substance: 'na2co3', ml: 3, molL: 0.1 }] },
      { id: 'tubeD', label: 'D', contents: [{ substance: 'hcl', ml: 3, molL: 0.1 }] },
    ]),
    { id: 'bottleUi', kind: 'reagentBottle', x: 700, y: 610, contents: [{ substance: 'universal-indicator', ml: 50, molL: 0.01 }] },
    { id: 'dropperUi', kind: 'dropper', x: 790, y: 600 },
    { id: 'bottleCu', kind: 'reagentBottle', x: 840, y: 610, label: 'CuSO₄ 0,1 M', contents: [{ substance: 'cuso4', ml: 50, molL: 0.1 }] },
    { id: 'dropperCu', kind: 'dropper', x: 930, y: 600 },
    { id: 'bottleHcl', kind: 'reagentBottle', x: 980, y: 610, label: 'HCl 1 M', contents: [{ substance: 'hcl', ml: 50, molL: 1 }] },
    { id: 'dropperHcl', kind: 'dropper', x: 1070, y: 600 },
  ],
  reagents: [],
  steps: [
    ppeStep(t('Sinovda har bir xavfsizlik ogohlantirishi uchun 10 ball ayiriladi.', 'На зачёте за каждое предупреждение о безопасности снимается 10 баллов.', 'In the test every safety warning costs 10 points.')),
    uiStep('A'), uiStep('B'), uiStep('C'), uiStep('D'),
    step({
      id: 'precipitate',
      title: t('Cho‘kma sinovi', 'Проба на осадок', 'Precipitate test'),
      instruction: t('CuSO₄ eritmasi yordamida ishqorni toping: unda havorang cho‘kma tushadi.', 'С помощью раствора CuSO₄ найдите щёлочь: с ней выпадет голубой осадок.', 'Use CuSO₄ solution to find the alkali: it gives a pale blue precipitate.'),
      safety: [t('Albatta har bir reaktiv uchun o‘z tomizgichidan foydalaning.', 'Обязательно используйте для каждого реактива свою пипетку.', 'Always use each reagent’s own dropper.')],
      hint: t('Faqat ishqoriy muhit ko‘rsatgan probirkalarni sinang.', 'Проверяйте только пробирки со щелочной средой.', 'Test only the tubes that showed an alkaline colour.'),
      observation: t('Havorang Cu(OH)₂ cho‘kmasi hosil bo‘lgan probirkani belgilang.', 'Отметьте пробирку, в которой выпал голубой Cu(OH)₂.', 'Note which tube gave the pale blue Cu(OH)₂.'),
      goal: { type: 'reaction', reaction: 'cuso4-naoh-precipitation' },
    }),
    step({
      id: 'gas',
      title: t('Gaz sinovi', 'Проба на газ', 'Gas test'),
      instruction: t('1 M HCl yordamida karbonatni toping: u gaz ajratadi.', 'С помощью HCl 1 M найдите карбонат: он выделит газ.', 'Use 1 M HCl to find the carbonate: it gives off a gas.'),
      safety: [t('Probirka ustiga engashmang — ko‘pik sachrashi mumkin.', 'Не наклоняйтесь над пробиркой — пена может брызнуть.', 'Do not lean over the tube — froth may splash.')],
      hint: t('Kislotani ortiqcha qo‘shing (12–15 tomchi).', 'Добавьте кислоту в избытке (12–15 капель).', 'Add the acid in excess (12–15 drops).'),
      observation: t('Gaz pufakchalari chiqqan probirkani belgilang.', 'Отметьте пробирку, в которой выделились пузырьки газа.', 'Note which tube gave off gas bubbles.'),
      goal: { type: 'reaction', reaction: 'na2co3-hcl-gas' },
    }),
    quizStep(
      t('Sinov yakunlandi. Natijangiz “Tajriba” bo‘limida ko‘rsatilgan.', 'Зачёт завершён. Результат показан на вкладке «Опыт».', 'The test is finished. Your score is shown on the “Experiment” tab.'),
      t('Albatta barcha eritmalarni chiqindi idishiga to‘king va qo‘lingizni yuving.', 'Обязательно слейте все растворы в контейнер для отходов и вымойте руки.', 'Always pour all solutions into the waste container and wash your hands.'),
    ),
  ],
  quiz: [
    q('tubeA', t('A probirkada qaysi modda bor?', 'Что в пробирке A?', 'What is in tube A?'), ANSWERS, 1,
      t('A: indikator binafsha (ishqor), CuSO₄ bilan havorang cho‘kma, kislota bilan gaz yo‘q — NaOH.', 'A: индикатор фиолетовый (щёлочь), с CuSO₄ голубой осадок, с кислотой газа нет — NaOH.', 'A: indicator violet (alkali), pale blue precipitate with CuSO₄, no gas with acid — NaOH.')),
    q('tubeB', t('B probirkada qaysi modda bor?', 'Что в пробирке B?', 'What is in tube B?'), ANSWERS, 2,
      t('B: indikator yashil — yagona neytral eritma, NaCl.', 'B: индикатор зелёный — единственный нейтральный раствор, NaCl.', 'B: indicator green — the only neutral solution, NaCl.')),
    q('tubeC', t('C probirkada qaysi modda bor?', 'Что в пробирке C?', 'What is in tube C?'), ANSWERS, 3,
      t('C: ishqoriy muhit va kislota bilan CO₂ ajraladi — Na₂CO₃.', 'C: щелочная среда, с кислотой выделяется CO₂ — Na₂CO₃.', 'C: alkaline, and gives off CO₂ with acid — Na₂CO₃.')),
    q('tubeD', t('D probirkada qaysi modda bor?', 'Что в пробирке D?', 'What is in tube D?'), ANSWERS, 0,
      t('D: indikator qizil — kislota, HCl.', 'D: индикатор красный — кислота, HCl.', 'D: indicator red — an acid, HCl.')),
  ],
  exam: { passScore: 60, penaltyPerWarning: 10 },
}
