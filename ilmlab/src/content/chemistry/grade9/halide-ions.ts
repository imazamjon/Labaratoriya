/**
 * Grade-9 lab 1 — Detecting halide ions with silver nitrate: Cl⁻ → white AgCl, Br⁻ → pale yellow AgBr,
 * I⁻ → yellow AgI. Three tubes with 0,1 M NaCl, KBr and KI are dosed from one AgNO₃ dropper.
 * Reactions: core 'agno3-nacl-precipitation', grade-9 'g9-agno3-kbr', 'g9-agno3-ki'.
 */
import type { Lesson } from '../../../contracts/types'
import { hwChoice, hwNumber, hwOpen, PPE_BENCH, ppeStep, q, quizStep, rackWithTubes, same, step, t } from '../lessons/intro-kit'
import { F_CONC, F_MASS, F_N_MASS } from './kit'

export const halideIons: Lesson = {
  id: 'g9-halide-ions',
  order: 1,
  grade: 9,
  title: t('Galogenid ionlarini aniqlash', 'Обнаружение галогенид-ионов', 'Detecting halide ions'),
  summary: t(
    'Kumush nitrat bilan xlorid, bromid va yodid ionlarini sinab, cho‘kma rangiga qarab ularni bir-biridan ajratasiz.',
    'Испытывая хлорид, бромид и иодид нитратом серебра, вы по цвету осадка отличаете одни галогенид-ионы от других.',
    'Test chloride, bromide and iodide ions with silver nitrate and tell them apart by the colour of the precipitate.',
  ),
  goals: [
    t('Galogenidlarga sifat reaksiyasini bajarish', 'Выполнять качественную реакцию на галогенид-ионы', 'Carry out the qualitative test for halide ions'),
    t('Cho‘kma rangiga qarab galogenni aniqlash', 'Определять галоген по цвету осадка', 'Identify a halogen by the colour of its precipitate'),
    t('Ag⁺ + Hal⁻ → AgHal↓ ionli tenglamalarni yozish', 'Записывать ионные уравнения Ag⁺ + Hal⁻ → AgHal↓', 'Write ionic equations Ag⁺ + Hal⁻ → AgHal↓'),
  ],
  durationMin: 15,
  level: 'basic',
  theory: [
    t(
      '**Galogenlar** — ftor, xlor, brom va yod. Ularning suvda eriydigan tuzlari eritmada galogenid ionlarini hosil qiladi: Cl⁻, Br⁻, I⁻. Ionni aniqlash uchun **sifat reaksiyasi** ishlatiladi: ion bilan reaksiyaga kirib, unga xos belgi (masalan, cho‘kma rangi) beradigan reaktiv.',
      '**Галогены** — фтор, хлор, бром и иод. Их растворимые соли дают в растворе галогенид-ионы: Cl⁻, Br⁻, I⁻. Для обнаружения иона используют **качественную реакцию**: реактив вступает в реакцию с ионом и даёт характерный признак (например, цвет осадка).',
      '**Halogens** are fluorine, chlorine, bromine and iodine. Their soluble salts give halide ions in solution: Cl⁻, Br⁻, I⁻. To detect an ion we use a **qualitative test**: a reagent that reacts with the ion and gives a characteristic sign, for example the colour of a precipitate.',
    ),
    t(
      '**Kumush nitrat** AgNO₃ galogenid ionlari bilan kumush galogenidlarini hosil qiladi, ular suvda erimaydi: Ag⁺ + Cl⁻ → AgCl↓ (oq), Ag⁺ + Br⁻ → AgBr↓ (och sariq), Ag⁺ + I⁻ → AgI↓ (sariq). Xloriddan yodga o‘tganda cho‘kma sarg‘ayib boradi va erimasligi ortadi.',
      '**Нитрат серебра** AgNO₃ с галогенид-ионами даёт нерастворимые галогениды серебра: Ag⁺ + Cl⁻ → AgCl↓ (белый), Ag⁺ + Br⁻ → AgBr↓ (бледно-жёлтый), Ag⁺ + I⁻ → AgI↓ (жёлтый). При переходе от хлора к иоду осадок желтеет, а его растворимость падает.',
      '**Silver nitrate** AgNO₃ gives insoluble silver halides with halide ions: Ag⁺ + Cl⁻ → AgCl↓ (white), Ag⁺ + Br⁻ → AgBr↓ (pale yellow), Ag⁺ + I⁻ → AgI↓ (yellow). Going from chloride to iodide the precipitate turns more yellow and becomes less soluble.',
    ),
    t(
      '**Ionli tenglama** faqat reaksiyada qatnashadigan ionlarni ko‘rsatadi. K⁺ va NO₃⁻ ionlari cho‘kmaga tushmaydi, ular eritmada qoladi. Shuning uchun NaCl, KBr va KI eritmalari bir xil usulda sinaladi: har biriga kumush nitrat qo‘shiladi, cho‘kma rangi esa qaysi galogen borligini ko‘rsatadi.',
      '**Ионное уравнение** показывает только те ионы, которые участвуют в реакции. Ионы K⁺ и NO₃⁻ в осадок не выпадают и остаются в растворе. Поэтому растворы NaCl, KBr и KI испытывают одинаково: к каждому добавляют нитрат серебра, а цвет осадка показывает, какой галоген присутствует.',
      '**The ionic equation** shows only the ions that take part in the reaction. K⁺ and NO₃⁻ do not precipitate and stay in solution. So NaCl, KBr and KI solutions are tested in the same way: silver nitrate is added to each, and the colour of the precipitate shows which halogen is present.',
    ),
    t(
      '**Eslatma.** Kumush galogenidlari yorug‘likda asta-sekin qorayadi (kumush ajraladi). Shuning uchun cho‘kmali probirkalarni quyuq joyda qoldiring va ishdan keyin kumushli chiqindini alohida idishga to‘king.',
      '**Важно.** Галогениды серебра на свету постепенно темнеют (выделяется серебро). Поэтому пробирки с осадком оставляйте в тёмном месте, а остатки серебросодержащих растворов сливайте в отдельную склянку.',
      '**Note.** Silver halides slowly darken in light (silver is released). So keep tubes with precipitate in a dark place, and pour silver-containing residues into a separate container.',
    ),
  ],
  equations: [
    'AgNO₃ + NaCl → AgCl↓ + NaNO₃',
    'AgNO₃ + KBr → AgBr↓ + KNO₃',
    'AgNO₃ + KI → AgI↓ + KNO₃',
    'Ag⁺ + Cl⁻ → AgCl↓',
    'Ag⁺ + Br⁻ → AgBr↓',
    'Ag⁺ + I⁻ → AgI↓',
  ],
  bench: [
    ...PPE_BENCH,
    ...rackWithTubes(420, [
      { id: 'tube1', label: 'NaCl 0,1 M', contents: [{ substance: 'nacl', ml: 2, molL: 0.1 }] },
      { id: 'tube2', label: 'KBr 0,1 M', contents: [{ substance: 'kbr', ml: 2, molL: 0.1 }] },
      { id: 'tube3', label: 'KI 0,1 M', contents: [{ substance: 'ki', ml: 2, molL: 0.1 }] },
    ]),
    { id: 'bottleAgno3', kind: 'reagentBottle', x: 700, y: 610, label: 'AgNO₃ 0,1 M', contents: [{ substance: 'agno3', ml: 50, molL: 0.1 }] },
    { id: 'dropperAgno3', kind: 'dropper', x: 790, y: 600 },
  ],
  reagents: ['agno3', 'nacl', 'kbr', 'ki'],
  steps: [
    ppeStep(t(
      'Kumush nitrat teriga tegsa qora dog‘ qoldiradi va ko‘zni tirnaydi — qo‘lqop va ko‘zoynakda ishlang.',
      'Нитрат серебра оставляет тёмные пятна на коже и раздражает глаза — работайте в перчатках и очках.',
      'Silver nitrate leaves dark stains on skin and irritates the eyes — work in gloves and goggles.',
    )),
    step({
      id: 'inspect',
      title: t('Probirkalar va reaktivni ko‘zdan kechiring', 'Осмотрите пробирки и реактив', 'Look at the tubes and the reagent'),
      instruction: t('Kursorni probirkalar va AgNO₃ shishasi ustiga olib boring va yorliqlarni o‘qing.', 'Наведите курсор на пробирки и склянку с AgNO₃ и прочитайте надписи.', 'Hover over the tubes and the AgNO₃ bottle and read the labels.'),
      safety: [t('Reaktivlarni tatib ko‘rmang; kumush nitrat teriga tegsa, darhol yuving.', 'Не пробуйте реактивы на вкус; при попадании нитрата серебра на кожу сразу промойте её.', 'Do not taste the reagents; if silver nitrate touches your skin, rinse it off at once.')],
      hint: t('Probirkaning yorlig‘i uning tarkibini ko‘rsatadi. Shishadagi AgNO₃ — 0,1 mol/l.', 'Надпись на пробирке показывает её состав. В склянке AgNO₃ 0,1 моль/л.', 'A tube’s label shows its contents. The bottle holds 0.1 mol/L AgNO₃.'),
      observation: t(
        '1-probirkada NaCl, 2-da KBr, 3-da KI — har biri 2 ml rangsiz eritma. AgNO₃ shishada: uni galogenidlarga tomizasiz.',
        'В 1-й пробирке NaCl, во 2-й KBr, в 3-й KI — каждый раствор по 2 мл и бесцветный. AgNO₃ — в склянке: его капают в галогениды.',
        'Tube 1 holds NaCl, tube 2 KBr, tube 3 KI — 2 mL of each, colourless. The AgNO₃ is in the bottle: you will drop it into the halides.',
      ),
      goal: { type: 'inspect', kinds: ['testTube', 'reagentBottle'] },
    }),
    step({
      id: 'chloride',
      title: t('Xloridni aniqlang', 'Обнаружьте хлорид', 'Test for chloride'),
      instruction: t('AgNO₃ tomizgichini shishadan to‘ldiring va 1-probirkadagi NaCl ga 2 tomchi tomizing.', 'Наберите пипетку из склянки AgNO₃ и добавьте 2 капли в 1-ю пробирку с NaCl.', 'Fill the dropper from the AgNO₃ bottle and add 2 drops to the NaCl in tube 1.'),
      safety: [t('AgNO₃ qoldiqlarini kumushli chiqindi idishiga to‘king, oddiy chiqindiga emas.', 'Остатки нитрата серебра сливайте в отдельную ёмкость для серебросодержащих отходов.', 'Pour silver nitrate residues into the special silver-waste container, not into the ordinary waste.')],
      hint: t('Tomizgichni shisha ustida bosing, so‘ng probirka ustida bosing. Tomizgichni probirka og‘zidan biroz yuqorida tuting.', 'Нажмите пипеткой над склянкой, затем над пробиркой. Держите пипетку чуть выше отверстия пробирки.', 'Click the dropper over the bottle, then over the tube. Hold the dropper just above the mouth of the tube.'),
      observation: t(
        'Oq, sutsimon cho‘kma AgCl hosil bo‘ldi: Ag⁺ + Cl⁻ → AgCl↓. Oq cho‘kma xlorid ionlari borligini bildiradi.',
        'Образовался белый творожистый осадок AgCl: Ag⁺ + Cl⁻ → AgCl↓. Белый осадок показывает, что в растворе есть хлорид-ионы.',
        'A white, curdy precipitate of AgCl has formed: Ag⁺ + Cl⁻ → AgCl↓. A white precipitate shows that chloride ions are present.',
      ),
      goal: { type: 'reaction', reaction: 'agno3-nacl-precipitation' },
    }),
    step({
      id: 'bromide',
      title: t('Bromidni aniqlang', 'Обнаружьте бромид', 'Test for bromide'),
      instruction: t('Tomizgichni yana AgNO₃ bilan to‘ldiring va 2-probirkadagi KBr ga 2 tomchi tomizing.', 'Снова наберите AgNO₃ в пипетку и добавьте 2 капли в 2-ю пробирку с KBr.', 'Refill the dropper with AgNO₃ and add 2 drops to the KBr in tube 2.'),
      safety: [t('Bromidlar zaharli emas, lekin ularni tatib ko‘rmang; AgNO₃ teriga tegsa, yuving.', 'Бромиды не ядовиты в этих количествах, но не пробуйте их; при попадании AgNO₃ на кожу промойте.', 'Bromides are not toxic at these amounts, but do not taste them; rinse any AgNO₃ off your skin.')],
      hint: t('Probirka og‘zidagi tomchilarni kuzating: cho‘kma tomchi tushgan joyda paydo bo‘ladi.', 'Следите за каплями: осадок появляется там, куда упала капля.', 'Watch the drops: the precipitate appears where each drop lands.'),
      observation: t(
        'Och sariq, ivib turgan cho‘kma AgBr hosil bo‘ldi: Ag⁺ + Br⁻ → AgBr↓. U xlorid cho‘kmasiga qaraganda sariqroq.',
        'Образовался бледно-жёлтый творожистый осадок AgBr: Ag⁺ + Br⁻ → AgBr↓. Он заметно желтее хлорида серебра.',
        'A pale yellow, curdy precipitate of AgBr has formed: Ag⁺ + Br⁻ → AgBr↓. It is more yellow than the silver chloride.',
      ),
      goal: { type: 'reaction', reaction: 'g9-agno3-kbr' },
    }),
    step({
      id: 'iodide',
      title: t('Yodidni aniqlang', 'Обнаружьте иодид', 'Test for iodide'),
      instruction: t('Tomizgichni AgNO₃ bilan to‘ldiring va 3-probirkadagi KI ga 2 tomchi tomizing.', 'Наберите AgNO₃ в пипетку и добавьте 2 капли в 3-ю пробирку с KI.', 'Fill the dropper with AgNO₃ and add 2 drops to the KI in tube 3.'),
      safety: [t('Kumush nitrat eritmasi probirkadan sachramasin: tomizgichni probirka ustida bosing.', 'Раствор нитрата серебра не должен брызгать: нажимайте пипетку над пробиркой осторожно.', 'Do not let the silver nitrate splash out: press the dropper over the tube carefully.')],
      hint: t('Uchala probirkani oq fonda yonma-yon qo‘yib solishtirish qulay.', 'Удобно поставить все три пробирки рядом на белом фоне и сравнить.', 'It helps to set all three tubes side by side on a white background and compare them.'),
      observation: t(
        'Sariq cho‘kma AgI hosil bo‘ldi: Ag⁺ + I⁻ → AgI↓. Uchala cho‘kmani solishtirsak: AgCl oq, AgBr och sariq, AgI sariq — rang galogenga bog‘liq.',
        'Образовался жёлтый осадок AgI: Ag⁺ + I⁻ → AgI↓. Сравнивая три осадка: AgCl белый, AgBr бледно-жёлтый, AgI жёлтый — цвет зависит от галогена.',
        'A yellow precipitate of AgI has formed: Ag⁺ + I⁻ → AgI↓. Comparing the three: AgCl is white, AgBr pale yellow, AgI yellow — the colour depends on the halogen.',
      ),
      goal: { type: 'reaction', reaction: 'g9-agno3-ki' },
    }),
    quizStep(t(
      'Ajoyib! Siz uchta galogenidni kumush nitrat bilan aniqladingiz: cho‘kma rangi galogen turini ko‘rsatdi.',
      'Отлично! Вы обнаружили три галогенид-иона нитратом серебра: цвет осадка показал, какой это галоген.',
      'Great! You identified three halide ions with silver nitrate: the colour of the precipitate showed which halogen it was.',
    )),
  ],
  quiz: [
    q('q1', t('Xlorid ionlari bilan kumush nitrat qanday cho‘kma beradi?', 'Какой осадок даёт нитрат серебра с хлорид-ионами?', 'What precipitate does silver nitrate give with chloride ions?'),
      [t('Oq AgCl', 'Белый AgCl', 'White AgCl'), t('Sariq AgI', 'Жёлтый AgI', 'Yellow AgI'), t('Qora Ag₂O', 'Чёрный Ag₂O', 'Black Ag₂O'), t('Ko‘k Cu(OH)₂', 'Голубой Cu(OH)₂', 'Blue Cu(OH)₂')], 0,
      t('Ag⁺ + Cl⁻ → AgCl↓: kumush xlorid oq, sutsimon cho‘kma beradi.', 'Ag⁺ + Cl⁻ → AgCl↓: хлорид серебра даёт белый творожистый осадок.', 'Ag⁺ + Cl⁻ → AgCl↓: silver chloride gives a white, curdy precipitate.')),
    q('q2', t('Qaysi galogenid ioni bilan hosil bo‘lgan kumush cho‘kmasi eng sariq?', 'Осадок с каким галогенид-ионом и серебром самый жёлтый?', 'Which silver precipitate is the most yellow?'),
      [same('AgCl'), same('AgBr'), same('AgI'), same('NaNO₃')], 2,
      t('AgI sariq, AgBr och sariq, AgCl oq. Yodidga xos cho‘kma eng to‘q rangli.', 'AgI жёлтый, AgBr бледно-жёлтый, AgCl белый. Осадок с иодидом самый насыщенный по цвету.', 'AgI is yellow, AgBr pale yellow, AgCl white. The iodide precipitate is the most intense in colour.')),
    q('q3', t('Ag⁺ + Br⁻ reaksiyasining ionli tenglamasi qaysi?', 'Какое уравнение соответствует реакции Ag⁺ + Br⁻?', 'Which equation corresponds to the reaction Ag⁺ + Br⁻?'),
      [same('Ag⁺ + Br⁻ → AgBr↓'), same('Ag⁺ + Br⁻ → AgBr₂'), same('Na⁺ + Br⁻ → NaBr↓'), same('Ag⁺ + Br⁻ → Ag₂Br↑')], 0,
      t('Kumush ioni bromid ioni bilan birikib erimaydigan AgBr hosil qiladi.', 'Ион серебра соединяется с бромид-ионом в нерастворимый AgBr.', 'The silver ion combines with the bromide ion to form insoluble AgBr.')),
    q('q4', t('AgNO₃ + KI reaksiyasida K⁺ va NO₃⁻ ionlari nima qiladi?', 'Что происходит с ионами K⁺ и NO₃⁻ в реакции AgNO₃ + KI?', 'What do the K⁺ and NO₃⁻ ions do in the reaction AgNO₃ + KI?'),
      [t('Cho‘kmaga tushadi', 'Выпадают в осадок', 'Precipitate'), t('Eritmada qoladi', 'Остаются в растворе', 'Stay in solution'), t('Gaz bo‘lib chiqadi', 'Выделяются газом', 'Escape as a gas'), t('Suv hosil qiladi', 'Образуют воду', 'Form water')], 1,
      t('K⁺ va NO₃⁻ ionlari erimaydigan modda hosil qilmaydi, shuning uchun ular eritmada qoladi.', 'Ионы K⁺ и NO₃⁻ не образуют нерастворимого вещества, поэтому остаются в растворе.', 'The K⁺ and NO₃⁻ ions do not form an insoluble substance, so they stay in solution.')),
    q('q5', t('Nega kumush galogenidlarini yorug‘lik tushmaydigan joyda saqlash kerak?', 'Почему галогениды серебра нужно хранить в месте, куда не попадает свет?', 'Why should silver halides be kept away from light?'),
      [t('Ular yorug‘likda asta qorayadi, chunki kumush ajraladi', 'На свету они постепенно темнеют, так как выделяется серебро', 'In light they slowly darken as silver is released'), t('Ular havoda yonadi', 'Они горят на воздухе', 'They burn in air'), t('Ular suvda eriydi', 'Они растворяются в воде', 'They dissolve in water'), t('Ular issiqda portlaydi', 'Они взрываются при нагревании', 'They explode when heated')], 0,
      t('Yorug‘lik ta’sirida AgBr va AgCl qorayadi: kumush atomlari ajralib qoladi.', 'Под действием света AgBr и AgCl темнеют: выделяются атомы серебра.', 'Under light, AgBr and AgCl darken: silver atoms are released.')),
  ],
  formulas: [F_N_MASS, F_CONC, F_MASS],
  homework: [
    hwChoice('hw1', t('Qaysi reaktiv galogenid ionlariga sifat reaksiyasi hisoblanadi?', 'Какой реактив является качественным на галогенид-ионы?', 'Which reagent is the qualitative test for halide ions?'),
      [same('AgNO₃'), same('NaOH'), same('HCl'), same('KSCN')], 0,
      t('Kumush nitrat galogenidlar bilan rangli cho‘kmalar beradi. NaOH va HCl bu ionlar bilan cho‘kma bermaydi, KSCN esa Fe³⁺ uchun reaktiv.', 'Нитрат серебра даёт с галогенидами окрашенные осадки. NaOH и HCl с этими ионами осадка не дают, а KSCN — реактив на Fe³⁺.', 'Silver nitrate gives coloured precipitates with halides. NaOH and HCl give no precipitate with these ions, and KSCN is a reagent for Fe³⁺.')),
    hwChoice('hw2', t('AgBr cho‘kmasining rangi qanday?', 'Какого цвета осадок AgBr?', 'What is the colour of the AgBr precipitate?'),
      [t('Oq', 'Белый', 'White'), t('Och sariq', 'Бледно-жёлтый', 'Pale yellow'), t('Yashil', 'Зелёный', 'Green'), t('Qora', 'Чёрный', 'Black')], 1,
      t('AgBr — och sariq cho‘kma. Oq rang AgCl ga, sariq rang AgI ga xos.', 'AgBr — бледно-жёлтый осадок. Белый цвет характерен для AgCl, жёлтый — для AgI.', 'AgBr is a pale yellow precipitate. White is typical of AgCl, yellow of AgI.')),
    hwNumber('hw3', t('0,02 mol KBr eritmasi kumush nitrat bilan to‘liq reaksiyaga kirishsa, necha gramm AgBr cho‘kadi? M(AgBr) = 188 g/mol.', 'Сколько граммов AgBr выпадет, если 0,02 моль KBr полностью прореагирует с нитратом серебра? M(AgBr) = 188 г/моль.', 'How many grams of AgBr precipitate when 0.02 mol of KBr reacts completely with silver nitrate? M(AgBr) = 188 g/mol.'),
      3.76, 'g', 0.05, t('Ag⁺ + Br⁻ → AgBr↓: n(AgBr) = n(KBr) = 0,02 mol. m = n · M = 0,02 · 188 = 3,76 g.', 'Ag⁺ + Br⁻ → AgBr↓: n(AgBr) = n(KBr) = 0,02 моль. m = n · M = 0,02 · 188 = 3,76 г.', 'Ag⁺ + Br⁻ → AgBr↓: n(AgBr) = n(KBr) = 0.02 mol. m = n · M = 0.02 · 188 = 3.76 g.')),
    hwNumber('hw4', t('50 ml 0,1 mol/l NaCl eritmasida necha mol Cl⁻ ionlari bor?', 'Сколько моль ионов Cl⁻ содержится в 50 мл раствора NaCl с концентрацией 0,1 моль/л?', 'How many moles of Cl⁻ ions are in 50 mL of 0.1 mol/L NaCl?'),
      0.005, 'mol', 0.0001, t('n = c · V = 0,1 mol/l · 0,05 l = 0,005 mol. NaCl dan bitta Cl⁻ ioni hosil bo‘ladi, shuning uchun Cl⁻ ham 0,005 mol.', 'n = c · V = 0,1 моль/л · 0,05 л = 0,005 моль. Из одной формульной единицы NaCl образуется один ион Cl⁻, поэтому Cl⁻ тоже 0,005 моль.', 'n = c · V = 0.1 mol/L · 0.05 L = 0.005 mol. Each NaCl unit gives one Cl⁻ ion, so Cl⁻ is also 0.005 mol.')),
    hwOpen('hw5', t('Nega AgCl, AgBr va AgI cho‘kmalari bir xil kumush ionidan hosil bo‘lsa ham turlicha ko‘rinadi?', 'Почему осадки AgCl, AgBr и AgI, образованные одним и тем же ионом серебра, выглядят по-разному?', 'Why do the AgCl, AgBr and AgI precipitates look different although they are formed from the same silver ion?'),
      t(
        'Kumush ioni uchala holatda bir xil, farq galogenid ionlarida. Kumush galogenidlarining kristall tuzilishi va elektron energetik sathlari har xil, shuning uchun ular ko‘rinadigan yorug‘likni turlicha yutadi: AgCl oq, AgBr och sariq, AgI sariq ko‘rinadi.',
        'Ион серебра во всех случаях один и тот же, различаются галогенид-ионы. Галогениды серебра имеют разное кристаллическое строение и энергетические уровни электронов, поэтому по-разному поглощают видимый свет: AgCl кажется белым, AgBr — бледно-жёлтым, AgI — жёлтым.',
        'The silver ion is the same in all three, the difference lies in the halide ions. The silver halides have different crystal structures and electron energy levels, so they absorb visible light differently: AgCl looks white, AgBr pale yellow, AgI yellow.',
      )),
  ],
}
