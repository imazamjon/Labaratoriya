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
import { fx, hwChoice, hwNumber, hwOpen, PPE_BENCH, ppeStep, q, quizStep, rackWithTubes, same, step, t } from './intro-kit'

const ANSWERS = [same('HCl'), same('NaOH'), same('NaCl'), same('Na₂CO₃')] // option order for every question
const neutral = t('Kuzatgan rangingizni yozib oling.', 'Запишите наблюдаемую окраску.', 'Write down the colour you see.')

function uiStep(tube: 'A' | 'B' | 'C' | 'D') {
  return step({
    id: `ui-${tube}`,
    title: t(`${tube} probirka: indikator`, `Пробирка ${tube}: индикатор`, `Tube ${tube}: indicator`),
    instruction: t(`${tube} probirkaga 1–2 tomchi universal indikator tomizing.`, `Добавьте 1–2 капли универсального индикатора в пробирку ${tube}.`, `Add 1–2 drops of universal indicator to tube ${tube}.`),
    safety: [t('Noma’lum eritmalarni o‘yuvchi deb hisoblang.', 'Считайте неизвестные растворы едкими.', 'Treat unknown solutions as corrosive.')],
    observation: neutral,
    goal: { type: 'add', substance: 'universal-indicator', to: 'testTube', minDrops: 1, target: `tube${tube}` },
  })
}

export const practicalTest: Lesson = {
  id: 'practical-test',
  order: 24,
  grade: 7,
  title: t('Amaliy sinov: noma’lum eritmalarni aniqlash', 'Практический зачёт: определение неизвестных растворов', 'Practical test: identifying unknown solutions'),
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
      '**Yordamchi ma’lumot.** Universal indikator: qizil — kislota, yashil — neytral, ko‘k-binafsha — ishqoriy muhit. Karbonatlar kislota bilan CO₂ gazini ajratadi. Mis(II) tuzlari ishqor bilan havorang Cu(OH)₂ cho‘kmasini, soda bilan esa ko‘kimtir-yashil cho‘kmani beradi.',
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
  formulas: [
    fx('n = c · V', t(
      'n — modda miqdori (mmol), c — konsentratsiya (mmol/ml; 0,1 mol/l = 0,1 mmol/ml), V — hajm (ml). Masalan, 3 ml 0,1 M Na₂CO₃: n = 0,1 · 3 = 0,3 mmol.',
      'n — количество вещества (ммоль), c — концентрация (ммоль/мл; 0,1 моль/л = 0,1 ммоль/мл), V — объём (мл). Например, 3 мл Na₂CO₃ 0,1 М: n = 0,1 · 3 = 0,3 ммоль.',
      'n — amount of substance (mmol), c — concentration (mmol/mL; 0.1 mol/L = 0.1 mmol/mL), V — volume (mL). For example, 3 mL of 0.1 M Na₂CO₃: n = 0.1 · 3 = 0.3 mmol.',
    )),
    fx('n(HCl) = 2 · n(Na₂CO₃)', t(
      'Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑: 1 mol soda 2 mol HCl bilan reaksiyaga kirishadi. Masalan, 0,3 mmol Na₂CO₃ uchun 0,6 mmol HCl kerak.',
      'Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑: 1 моль соды реагирует с 2 моль HCl. Например, для 0,3 ммоль Na₂CO₃ нужно 0,6 ммоль HCl.',
      'Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑: 1 mol of soda reacts with 2 mol of HCl. For example, 0.3 mmol Na₂CO₃ needs 0.6 mmol HCl.',
    )),
    fx('Ball = 25 · k − 10 · w', t(
      'Ball — sinov bali (100 gacha), k — to‘g‘ri aniqlangan eritmalar soni (har biri 25 ball), w — xavfsizlik ogohlantirishlari soni (har biri −10 ball). O‘tish uchun ball ≥ 60.',
      'Баллы — за зачёт (до 100), k — число верно определённых растворов (по 25 баллов), w — число предупреждений о безопасности (по −10 баллов). Для зачёта нужно ≥ 60 баллов.',
      'Score — test score (up to 100), k — number of correctly identified solutions (25 points each), w — number of safety warnings (−10 points each). A score of ≥ 60 passes.',
    )),
  ],
  homework: [
    hwChoice('hw1', t('Universal indikator qaysi eritmada yashil rang beradi?', 'В каком растворе универсальный индикатор становится зелёным?', 'In which solution does universal indicator turn green?'),
      [same('NaOH'), same('NaCl'), same('Na₂CO₃'), same('HCl')], 1,
      t('Universal indikator yashil bo‘lsa, muhit neytral (pH ≈7). NaCl — kuchli kislota va kuchli ishqordan hosil bo‘lgan neytral tuz.', 'Зелёный цвет универсального индикатора означает нейтральную среду (pH ≈7). NaCl — нейтральная соль сильной кислоты и сильного основания.', 'Green universal indicator means a neutral solution (pH ≈7). NaCl is a neutral salt of a strong acid and a strong base.')),
    hwNumber('hw2', t('Probirkada 3 ml 0,1 M Na₂CO₃ bor. Undagi Na₂CO₃ miqdorini mmol da toping.', 'В пробирке 3 мл Na₂CO₃ 0,1 М. Найдите количество Na₂CO₃ в ммоль.', 'The tube holds 3 mL of 0.1 M Na₂CO₃. Find the amount of Na₂CO₃ in mmol.'),
      0.3, 'mmol', 0.01, t('n = c · V = 0,1 · 3 = 0,3 mmol.', 'n = c · V = 0,1 · 3 = 0,3 ммоль.', 'n = c · V = 0.1 · 3 = 0.3 mmol.')),
    hwNumber('hw3', t('0,3 mmol Na₂CO₃ ni to‘liq reaksiyaga kirishtirish uchun 1 M HCl dan necha ml kerak? (Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑)', 'Сколько мл HCl 1 М нужно для полной реакции с 0,3 ммоль Na₂CO₃? (Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑)', 'How many mL of 1 M HCl are needed to react completely with 0.3 mmol of Na₂CO₃? (Na₂CO₃ + 2HCl → 2NaCl + H₂O + CO₂↑)'),
      0.6, 'ml', 0.02, t('n(HCl) = 2 · 0,3 = 0,6 mmol; V = n / c = 0,6 / 1 = 0,6 ml (≈12 tomchi, 1 tomchi = 0,05 ml).', 'n(HCl) = 2 · 0,3 = 0,6 ммоль; V = n / c = 0,6 / 1 = 0,6 мл (≈12 капель, 1 капля = 0,05 мл).', 'n(HCl) = 2 · 0.3 = 0.6 mmol; V = n / c = 0.6 / 1 = 0.6 mL (≈12 drops, 1 drop = 0.05 mL).')),
    hwNumber('hw4', t('Talaba 4 ta eritmadan 3 tasini to‘g‘ri aniqladi, lekin 1 ta xavfsizlik ogohlantirishi oldi. Ball formulasi bo‘yicha necha ball oldi?', 'Студент правильно определил 3 из 4 растворов, но получил 1 предупреждение о безопасности. Сколько баллов он получил по формуле?', 'A student identified 3 of the 4 solutions correctly but got 1 safety warning. How many points did they score by the formula?'),
      65, null, 0.5, t('Ball = 25 · 3 − 10 · 1 = 65. 65 ≥ 60, demak sinovdan o‘tdi.', 'Баллы = 25 · 3 − 10 · 1 = 65. 65 ≥ 60, значит, зачёт сдан.', 'Score = 25 · 3 − 10 · 1 = 65. 65 ≥ 60, so the test is passed.')),
    hwOpen('hw5', t('A va C probirkalar universal indikatorda ikkalasi ham binafsha rang beradi. Nima uchun ularni faqat indikator bilan farqlab bo‘lmaydi va qaysi reaksiya yordam beradi?', 'В пробирках A и C универсальный индикатор даёт фиолетовый цвет. Почему их нельзя различить одним индикатором и какая реакция поможет?', 'Tubes A and C both turn violet with universal indicator. Why can you not tell them apart with the indicator alone, and which reaction helps?'),
      t('Ikkalasi ham ishqoriy eritma (NaOH va Na₂CO₃), shuning uchun universal indikator ularda bir xil binafsha rang beradi. Aniq farqni 1 M HCl beradi: faqat C (Na₂CO₃) CO₂ gazini ajratadi, A (NaOH) esa gaz bermaydi. CuSO₄ bilan ikkalasi ham ko‘k cho‘kma beradi, bu farqni aniq ko‘rsatmaydi.', 'Оба раствора щелочные (NaOH и Na₂CO₃), поэтому универсальный индикатор даёт им одинаковый фиолетовый цвет. Точное различие даёт HCl 1 М: только C (Na₂CO₃) выделяет газ CO₂, а A (NaOH) газа не даёт. С CuSO₄ оба дают голубые осадки, и по цвету их уверенно не различить.', 'Both are alkaline solutions (NaOH and Na₂CO₃), so universal indicator gives them the same violet colour. A clear difference comes from 1 M HCl: only C (Na₂CO₃) gives off CO₂ gas, while A (NaOH) gives no gas. With CuSO₄ both form blue precipitates, which does not reliably tell them apart.')),
  ],
}
