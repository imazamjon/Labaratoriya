/**
 * Grade-8 lab 4 — Properties of salts, three kinds of reaction:
 * 1) salt + metal: dry zinc in tube 1 + CuSO₄ drops → Zn + CuSO₄ → ZnSO₄ + Cu↓ ('g8-zn-cuso4');
 * 2) salt + alkali: CuSO₄ in tube 2 + NaOH drops → Cu(OH)₂↓ (core 'cuso4-naoh-precipitation');
 * 3) salt + salt: AgNO₃ in tube 3 + NaCl drops → AgCl↓ (core 'agno3-nacl-precipitation').
 * The zinc starts dry, so nothing reacts before the student adds liquid.
 */
import type { Lesson } from '../../../contracts/types'
import { fx, hwChoice, hwNumber, hwOpen, PPE_BENCH, ppeStep, q, quizStep, rackWithTubes, same, step, t } from '../lessons/intro-kit'

export const salts: Lesson = {
  id: 'g8-salts',
  order: 4,
  grade: 8,
  title: t('Tuzlarning xossalari', 'Свойства солей', 'Properties of salts'),
  summary: t(
    'Tuz eritmalarini metall, ishqor va boshqa tuz bilan aralashtirib, uchala turdagi reaksiyani kuzatasiz.',
    'Смешивая растворы солей с металлом, щёлочью и другой солью, наблюдаете реакции трёх типов.',
    'Mix salt solutions with a metal, an alkali and another salt, and observe three kinds of reaction.',
  ),
  goals: [
    t('Tuzlarning metall, ishqor va boshqa tuz bilan reaksiyalarini bilish', 'Знать реакции солей с металлом, щёлочью и другой солью', 'Know the reactions of salts with a metal, an alkali and another salt'),
    t('Faollik qatoriga asoslanib metallning siqib chiqarilishini bashorat qilish', 'Предсказывать вытеснение металла по ряду активности', 'Predict displacement of a metal using the activity series'),
    t('Cho‘kma hosil bo‘ladigan reaksiyalarni tenglama bilan yozish', 'Записывать уравнения реакций с образованием осадка', 'Write equations of reactions that form a precipitate'),
  ],
  durationMin: 20,
  level: 'basic',
  theory: [
    t(
      '**Tuzlar** — metall ionlari va kislota qoldig‘idan tashkil topgan moddalar: CuSO₄, ZnSO₄, AgNO₃, NaCl. Tuzlar kislotalar, ishqorlar, metallar va boshqa tuzlar bilan reaksiyaga kirishadi.',
      '**Соли** — вещества, состоящие из ионов металла и кислотного остатка: CuSO₄, ZnSO₄, AgNO₃, NaCl. Соли реагируют с кислотами, щёлочами, металлами и другими солями.',
      '**Salts** are substances made of metal ions and an acid residue: CuSO₄, ZnSO₄, AgNO₃, NaCl. Salts react with acids, alkalis, metals and other salts.',
    ),
    t(
      '**Tuz + metall.** Faolroq metall tuz eritmasidan kamroq faol metallni siqib chiqaradi: Zn + CuSO₄ → ZnSO₄ + Cu↓. Rux faollik qatorida mis chap tomonida turadi, shuning uchun u mis(II) ionlarini metallga qaytaradi.',
      '**Соль + металл.** Более активный металл вытесняет менее активный из раствора его соли: Zn + CuSO₄ → ZnSO₄ + Cu↓. Цинк стоит в ряду активности левее меди, поэтому восстанавливает ионы Cu²⁺ до металла.',
      '**Salt + metal.** A more reactive metal displaces a less reactive one from its salt solution: Zn + CuSO₄ → ZnSO₄ + Cu↓. Zinc stands to the left of copper in the activity series, so it reduces Cu²⁺ ions to metal.',
    ),
    t(
      '**Tuz + ishqor.** Tuz va ishqor eritmalari aralashtirilganda erimaydigan asos cho‘kadi: CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄. Bu ion almashinish reaksiyasi — uni 6-darsda batafsil ko‘rasiz.',
      '**Соль + щёлочь.** При смешивании растворов соли и щёлочи выпадает нерастворимое основание: CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄. Это реакция ионного обмена — подробнее в уроке 6.',
      '**Salt + alkali.** When solutions of a salt and an alkali are mixed, an insoluble base precipitates: CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄. This is an ion-exchange reaction — you will study it in lab 6.',
    ),
    t(
      '**Tuz + tuz.** Ikki tuz eritmasi aralashganda erimaydigan tuz cho‘kadi: AgNO₃ + NaCl → AgCl↓ + NaNO₃. Xlorid ionlari kumush nitrat bilan oq cho‘kma beradi — bu xloridlarga sifat reaksiyasi.',
      '**Соль + соль.** При смешивании растворов двух солей выпадает нерастворимая соль: AgNO₃ + NaCl → AgCl↓ + NaNO₃. Ионы хлора дают с нитратом серебра белый осадок — это качественная реакция на хлориды.',
      '**Salt + salt.** When two salt solutions are mixed, an insoluble salt precipitates: AgNO₃ + NaCl → AgCl↓ + NaNO₃. Chloride ions give a white precipitate with silver nitrate — a test for chlorides.',
    ),
  ],
  equations: ['Zn + CuSO₄ → ZnSO₄ + Cu↓', 'CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄', 'AgNO₃ + NaCl → AgCl↓ + NaNO₃'],
  bench: [
    ...PPE_BENCH,
    ...rackWithTubes(420, [
      { id: 'tube1', label: 'Zn', contents: [{ substance: 'zn', g: 0.03 }] },
      { id: 'tube2', label: 'CuSO₄ 0,1 M', contents: [{ substance: 'cuso4', ml: 2, molL: 0.1 }] },
      { id: 'tube3', label: 'AgNO₃ 0,1 M', contents: [{ substance: 'agno3', ml: 2, molL: 0.1 }] },
    ]),
    { id: 'bottleCuso4', kind: 'reagentBottle', x: 700, y: 610, label: 'CuSO₄ 0,1 M', contents: [{ substance: 'cuso4', ml: 50, molL: 0.1 }] },
    { id: 'dropperCuso4', kind: 'dropper', x: 790, y: 600 },
    { id: 'bottleNaoh', kind: 'reagentBottle', x: 840, y: 610, label: 'NaOH 1 M', contents: [{ substance: 'naoh', ml: 50, molL: 1 }] },
    { id: 'dropperNaoh', kind: 'dropper', x: 930, y: 600 },
    { id: 'bottleNacl', kind: 'reagentBottle', x: 980, y: 610, label: 'NaCl 0,1 M', contents: [{ substance: 'nacl', ml: 50, molL: 0.1 }] },
    { id: 'dropperNacl', kind: 'dropper', x: 1070, y: 600 },
  ],
  reagents: ['cuso4', 'naoh', 'nacl', 'zn', 'agno3'],
  steps: [
    ppeStep(t('Mis va kumush tuzlari zaharli — qo‘lqopda ishlang va ishdan keyin qo‘lingizni yuving.', 'Соли меди и серебра ядовиты — работайте в перчатках и вымойте руки после работы.', 'Copper and silver salts are harmful — work in gloves and wash your hands afterwards.')),
    step({
      id: 'inspect',
      title: t('Probirkalar va reaktivlarni ko‘zdan kechiring', 'Осмотрите пробирки и реактивы', 'Look at the tubes and reagents'),
      instruction: t('Probirkalar va shishalar ustida kursorni ushlab, ularning tarkibini o‘qing.', 'Наведите курсор на пробирки и склянки и прочитайте их состав.', 'Hover over the tubes and bottles and read their contents.'),
      safety: [t('Reaktivlarni tatib ko‘rmang; ishqor va kislota shishalarini ochiq qoldirmang.', 'Не пробуйте реактивы на вкус; не оставляйте склянки со щёлочью открытыми.', 'Do not taste the reagents; do not leave alkali bottles open.')],
      hint: t('Probirkaning yorlig‘i — uning tarkibi. Shishalarda 0,1 va 1 mol/l eritmalar.', 'Надпись на пробирке — её состав. В склянках растворы 0,1 и 1 моль/л.', 'A tube’s label shows its contents. The bottles hold 0.1 and 1 mol/L solutions.'),
      observation: t(
        '1-probirkada quruq rux donachalari; 2-probirkada 2 ml CuSO₄ (ko‘k); 3-probirkada 2 ml AgNO₃ (rangsiz). Shishalarda CuSO₄, NaOH va NaCl.',
        'В 1-й пробирке сухие гранулы цинка; во 2-й — 2 мл CuSO₄ (синий); в 3-й — 2 мл AgNO₃ (бесцветный). В склянках — CuSO₄, NaOH и NaCl.',
        'Tube 1 holds dry zinc granules; tube 2 holds 2 mL of CuSO₄ (blue); tube 3 holds 2 mL of AgNO₃ (colourless). The bottles hold CuSO₄, NaOH and NaCl.',
      ),
      goal: { type: 'inspect', kinds: ['testTube', 'reagentBottle'] },
    }),
    step({
      id: 'metal',
      title: t('Tuz eritmasini ruxga quying', 'Добавьте раствор соли к цинку', 'Add the salt solution to the zinc'),
      instruction: t('CuSO₄ tomizgichini to‘ldiring va 1-probirkadagi quruq rux donachalariga 3 tomchi tomizing.', 'Наберите пипетку CuSO₄ и добавьте 3 капли в 1-ю пробирку с сухими гранулами цинка.', 'Fill the CuSO₄ dropper and add 3 drops to the dry zinc granules in tube 1.'),
      safety: [t('Mis tuzi zaharli — teriga tegsa yuving, yutmang.', 'Соль меди ядовита — при попадании на кожу промойте, не глотайте.', 'Copper salt is poisonous — rinse if it touches skin, do not swallow it.')],
      hint: t('Tomizgichni CuSO₄ shishasi ustida bosing, so‘ng 1-probirka ustida bosing.', 'Нажмите пипеткой над склянкой CuSO₄, затем над 1-й пробиркой.', 'Click the dropper over the CuSO₄ bottle, then over tube 1.'),
      observation: t('Rux sirtida qizg‘ish mis qatlami cho‘kdi; ko‘k rang och tortdi: Zn + CuSO₄ → ZnSO₄ + Cu↓. Faolroq rux mis ionlarini metallga qaytardi.', 'На цинке осел красноватый слой меди; синий цвет побледнел: Zn + CuSO₄ → ZnSO₄ + Cu↓. Более активный цинк восстановил ионы меди до металла.', 'A reddish copper layer settled on the zinc; the blue colour has faded: Zn + CuSO₄ → ZnSO₄ + Cu↓. The more reactive zinc reduced the copper ions to metal.'),
      goal: { type: 'reaction', reaction: 'g8-zn-cuso4' },
    }),
    step({
      id: 'alkali',
      title: t('Tuzga ishqor qo‘shing', 'Добавьте щёлочь к соли', 'Add alkali to the salt'),
      instruction: t('NaOH tomizgichini to‘ldiring va 2-probirkadagi CuSO₄ ga 4 tomchi NaOH tomizing.', 'Наберите пипетку NaOH и добавьте 4 капли в 2-ю пробирку с CuSO₄.', 'Fill the NaOH dropper and add 4 drops of NaOH to the CuSO₄ in tube 2.'),
      safety: [t('NaOH o‘yuvchi — sachrasa, darhol ko‘p suv bilan yuving.', 'NaOH едкий — при брызгах сразу промойте большим количеством воды.', 'NaOH is corrosive — if it splashes, rinse at once with plenty of water.')],
      hint: t('Tomizgichni probirka og‘zidan biroz yuqorida tuting.', 'Держите пипетку чуть выше горлышка пробирки.', 'Hold the dropper just above the mouth of the tube.'),
      observation: t('Havorang cho‘kma Cu(OH)₂ hosil bo‘ldi: CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄. Tuz ishqor bilan reaksiyaga kirib, asos va yangi tuz hosil qildi.', 'Образовался голубой осадок Cu(OH)₂: CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄. Соль вступила в реакцию со щёлочью и образовала основание и новую соль.', 'A pale blue precipitate of Cu(OH)₂ has formed: CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄. The salt reacted with the alkali to give a base and a new salt.'),
      goal: { type: 'reaction', reaction: 'cuso4-naoh-precipitation' },
    }),
    step({
      id: 'salt-salt',
      title: t('Ikkinchi tuz eritmasini qo‘shing', 'Добавьте раствор второй соли', 'Add a second salt solution'),
      instruction: t('NaCl tomizgichini to‘ldiring va 3-probirkadagi AgNO₃ ga 2 tomchi NaCl tomizing.', 'Наберите пипетку NaCl и добавьте 2 капли NaCl в 3-ю пробирку с AgNO₃.', 'Fill the NaCl dropper and add 2 drops of NaCl to the AgNO₃ in tube 3.'),
      safety: [t('Kumush nitrat teriga tegsa qora dog‘ qoldiradi — qo‘lqopda ishlang.', 'Нитрат серебра оставляет тёмные пятна на коже — работайте в перчатках.', 'Silver nitrate leaves dark stains on skin — work in gloves.')],
      hint: t('Tomizgichni NaCl shishasi ustida bosing, so‘ng 3-probirka ustida bosing.', 'Нажмите пипеткой над склянкой NaCl, затем над 3-й пробиркой.', 'Click the dropper over the NaCl bottle, then over tube 3.'),
      observation: t('Oq, ivib turgan cho‘kma AgCl hosil bo‘ldi: AgNO₃ + NaCl → AgCl↓ + NaNO₃. Ikki tuz almashinib, erimaydigan tuz cho‘kdi.', 'Образовался белый творожистый осадок AgCl: AgNO₃ + NaCl → AgCl↓ + NaNO₃. Две соли обменялись ионами, и выпала нерастворимая соль.', 'A white, curdy precipitate of AgCl has formed: AgNO₃ + NaCl → AgCl↓ + NaNO₃. The two salts swapped ions and an insoluble salt settled.'),
      goal: { type: 'reaction', reaction: 'agno3-nacl-precipitation' },
    }),
    quizStep(t(
      'Ajoyib! Siz tuzning metall, ishqor va boshqa tuz bilan uchta reaksiyasini kuzatdingiz.',
      'Отлично! Вы наблюдали три реакции соли: с металлом, щёлочью и другой солью.',
      'Great! You observed three reactions of a salt: with a metal, an alkali and another salt.',
    )),
  ],
  quiz: [
    q('q1', t('Zn + CuSO₄ reaksiyasida qaysi modda ajralib chiqadi?', 'Какое вещество выделяется в реакции Zn + CuSO₄?', 'Which substance is released in the reaction Zn + CuSO₄?'),
      [t('Mis (Cu)', 'Медь (Cu)', 'Copper (Cu)'), t('Vodorod (H₂)', 'Водород (H₂)', 'Hydrogen (H₂)'), t('Kislorod (O₂)', 'Кислород (O₂)', 'Oxygen (O₂)'), t('Karbonat angidrid (CO₂)', 'Углекислый газ (CO₂)', 'Carbon dioxide (CO₂)')], 0,
      t('Zn + CuSO₄ → ZnSO₄ + Cu↓: mis metall holida cho‘kadi.', 'Zn + CuSO₄ → ZnSO₄ + Cu↓: медь выделяется в виде металла.', 'Zn + CuSO₄ → ZnSO₄ + Cu↓: copper is deposited as metal.')),
    q('q2', t('Tuz eritmasidan boshqa metallni siqib chiqaradigan metall qanday bo‘ladi?', 'Каким должен быть металл, чтобы вытеснить другой металл из раствора его соли?', 'What must a metal be to displace another metal from its salt solution?'),
      [t('Kam faol', 'Менее активным', 'Less reactive'), t('Faolroq', 'Более активным', 'More reactive'), t('Erimaydigan', 'Нерастворимым', 'Insoluble'), t('Gazsimon', 'Газообразным', 'Gaseous')], 1,
      t('Faollik qatorida chapda turgan (faolroq) metall o‘ngdagi metallni tuz eritmasidan siqib chiqaradi.', 'Металл, стоящий левее в ряду активности (более активный), вытесняет металл, стоящий правее, из раствора его соли.', 'A metal further left in the activity series (more reactive) displaces the one to its right from its salt solution.')),
    q('q3', t('CuSO₄ + 2NaOH reaksiyasida qaysi modda cho‘kma bo‘lib tushadi?', 'Какое вещество выпадает в осадок в реакции CuSO₄ + 2NaOH?', 'Which substance precipitates in the reaction CuSO₄ + 2NaOH?'),
      [same('Cu(OH)₂'), same('Na₂SO₄'), same('NaOH'), same('CuSO₄')], 0,
      t('CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄: mis(II) gidroksid erimaydi.', 'CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄: гидроксид меди(II) нерастворим в воде.', 'CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄: copper(II) hydroxide is insoluble.')),
    q('q4', t('AgNO₃ va NaCl aralashtirilganda qaysi cho‘kma hosil bo‘ladi?', 'Какой осадок образуется при смешивании AgNO₃ и NaCl?', 'Which precipitate forms when AgNO₃ and NaCl are mixed?'),
      [same('AgCl'), same('NaNO₃'), same('Ag'), same('NaCl₂')], 0,
      t('AgNO₃ + NaCl → AgCl↓ + NaNO₃: kumush xlorid — oq cho‘kma.', 'AgNO₃ + NaCl → AgCl↓ + NaNO₃: хлорид серебра — белый осадок.', 'AgNO₃ + NaCl → AgCl↓ + NaNO₃: silver chloride — a white precipitate.')),
    q('q5', t('Ikki tuz eritmasi aralashganda cho‘kma hosil bo‘lishi uchun qanday shart kerak?', 'Какое условие нужно, чтобы при смешивании двух растворов солей выпал осадок?', 'What condition is needed for a precipitate to form when two salt solutions are mixed?'),
      [t('Hosil bo‘lgan tuzlardan biri suvda erimasa', 'Если одна из образующихся солей нерастворима в воде', 'If one of the salts formed is insoluble in water'), t('Har doim gaz ajralsa', 'Если всегда выделяется газ', 'If a gas is always released'), t('Faqat rang o‘zgarsa', 'Если меняется только цвет', 'If only the colour changes'), t('Eritma qizisa', 'Если раствор нагревается', 'If the solution gets warm')], 0,
      t('Erimaydigan tuz ionlardan cho‘kma hosil qiladi — bu ion almashinish reaksiyasining belgisi.', 'Нерастворимая соль выпадает в осадок — это признак реакции ионного обмена.', 'An insoluble salt forms a precipitate from the ions — a sign of an ion-exchange reaction.')),
  ],
  formulas: [
    fx('n = m / M', t(
      'n — modda miqdori (mol), m — massa (g), M — molyar massa (g/mol). M(Zn) = 65, M(Cu) = 64 g/mol: 6,5 g rux — 0,1 mol.',
      'n — количество вещества (моль), m — масса (г), M — молярная масса (г/моль). M(Zn) = 65, M(Cu) = 64 г/моль: 6,5 г цинка — 0,1 моль.',
      'n — amount of substance (mol), m — mass (g), M — molar mass (g/mol). M(Zn) = 65, M(Cu) = 64 g/mol: 6.5 g of zinc is 0.1 mol.',
    )),
    fx('m = n · M', t(
      'Modda massasi: m — massa (g), n — modda miqdori (mol), M — molyar massa (g/mol). 0,1 mol mis (M = 64 g/mol) — 6,4 g.',
      'Масса вещества: m — масса (г), n — количество вещества (моль), M — молярная масса (г/моль). 0,1 моль меди (M = 64 г/моль) — 6,4 г.',
      'Mass of a substance: m — mass (g), n — amount (mol), M — molar mass (g/mol). 0.1 mol of copper (M = 64 g/mol) is 6.4 g.',
    )),
    fx('n(Zn) = n(Cu)', t(
      'Zn + CuSO₄ → ZnSO₄ + Cu: 1 : 1 nisbat. Har 1 mol rux 1 mol misni siqib chiqaradi.',
      'Zn + CuSO₄ → ZnSO₄ + Cu: соотношение 1 : 1. Каждый моль цинка вытесняет один моль меди.',
      'Zn + CuSO₄ → ZnSO₄ + Cu: a 1 : 1 ratio. Each mole of zinc displaces one mole of copper.',
    )),
  ],
  homework: [
    hwChoice('hw1', t('Qaysi metall CuSO₄ eritmasidan misni siqib chiqaradi?', 'Какой металл вытесняет медь из раствора CuSO₄?', 'Which metal displaces copper from a CuSO₄ solution?'),
      [same('Zn'), same('Ag'), same('Au'), same('Hg')], 0,
      t('Rux misdan faolroq. Kumush, oltin va simob misdan kam faol, ular misni siqib chiqara olmaydi.', 'Цинк активнее меди. Серебро, золото и ртуть менее активны, чем медь, и не могут её вытеснить.', 'Zinc is more reactive than copper. Silver, gold and mercury are less reactive than copper and cannot displace it.')),
    hwChoice('hw2', t('AgNO₃ va NaCl aralashtirilganda qaysi modda cho‘kma bo‘ladi?', 'Какое вещество выпадает в осадок при смешивании AgNO₃ и NaCl?', 'Which substance forms the precipitate when AgNO₃ and NaCl are mixed?'),
      [same('NaNO₃'), same('AgCl'), same('Na'), same('NaCl')], 1,
      t('AgNO₃ + NaCl → AgCl↓ + NaNO₃: kumush xlorid suvda erimaydi.', 'AgNO₃ + NaCl → AgCl↓ + NaNO₃: хлорид серебра нерастворим в воде.', 'AgNO₃ + NaCl → AgCl↓ + NaNO₃: silver chloride is insoluble in water.'),
    ),
    hwNumber('hw3', t('0,1 mol rux yetarli miqdordagi CuSO₄ bilan reaksiyaga kirsa, necha gramm mis cho‘kadi? (M(Cu) = 64 g/mol)', 'Сколько граммов меди выделится, если 0,1 моль цинка полностью прореагирует с избытком CuSO₄? (M(Cu) = 64 г/моль)', 'How many grams of copper are deposited when 0.1 mol of zinc reacts completely with excess CuSO₄? (M(Cu) = 64 g/mol)'),
      6.4, 'g', 0.05, t('Zn + CuSO₄ → ZnSO₄ + Cu: n(Cu) = n(Zn) = 0,1 mol; m(Cu) = 0,1 · 64 = 6,4 g.', 'Zn + CuSO₄ → ZnSO₄ + Cu: n(Cu) = n(Zn) = 0,1 моль; m(Cu) = 0,1 · 64 = 6,4 г.', 'Zn + CuSO₄ → ZnSO₄ + Cu: n(Cu) = n(Zn) = 0.1 mol; m(Cu) = 0.1 · 64 = 6.4 g.')),
    hwNumber('hw4', t('0,1 mol AgNO₃ eritmasiga yetarli NaCl qo‘shildi. Necha gramm AgCl cho‘kadi? (M(AgCl) = 143,5 g/mol)', 'К раствору, содержащему 0,1 моль AgNO₃, добавили достаточно NaCl. Сколько граммов AgCl выпадет в осадок? (M(AgCl) = 143,5 г/моль)', 'Enough NaCl was added to a solution containing 0.1 mol of AgNO₃. How many grams of AgCl precipitate? (M(AgCl) = 143.5 g/mol)'),
      14.35, 'g', 0.05, t('n(AgCl) = n(AgNO₃) = 0,1 mol; m(AgCl) = 0,1 · 143,5 = 14,35 g.', 'n(AgCl) = n(AgNO₃) = 0,1 моль; m(AgCl) = 0,1 · 143,5 = 14,35 г.', 'n(AgCl) = n(AgNO₃) = 0.1 mol; m(AgCl) = 0.1 · 143.5 = 14.35 g.')),
    hwOpen('hw5', t('Nega rux CuSO₄ eritmasida erib, mis cho‘kadi, lekin mis ZnSO₄ eritmasidagi ruxni siqib chiqara olmaydi?', 'Почему цинк растворяется в растворе CuSO₄ с выделением меди, а медь не может вытеснить цинк из раствора ZnSO₄?', 'Why does zinc dissolve in a CuSO₄ solution with copper being deposited, but copper cannot displace zinc from a ZnSO₄ solution?'),
      t(
        'Rux faollik qatorida misdan chapda turadi, shuning uchun u Cu²⁺ ionlarini metallga qaytaradi va o‘zi Zn²⁺ holida eritmaga o‘tadi. Mis esa ruxdan kam faol: u Zn²⁺ ionlarini metallga qaytara olmaydi.',
        'Цинк стоит в ряду активности левее меди, поэтому восстанавливает ионы Cu²⁺ до металла и сам переходит в раствор как Zn²⁺. Медь менее активна и не может восстановить ионы Zn²⁺.',
        'Zinc stands to the left of copper in the activity series, so it reduces Cu²⁺ ions to metal and passes into solution as Zn²⁺. Copper is less reactive and cannot reduce Zn²⁺ ions.',
      )),
  ],
}
