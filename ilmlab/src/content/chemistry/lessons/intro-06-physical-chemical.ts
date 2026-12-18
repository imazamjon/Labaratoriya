/**
 * Intro lab 6 — Physical and chemical phenomena. Physical: water in a test tube boils (steam, condensation) — still
 * water. Chemical: NaOH drops into CuSO₄ give a new substance, the blue precipitate Cu(OH)₂.
 * Test tube in a Bunsen flame ≈40 W (yellow ≈19 W) → 3 mL reaches 100 °C in ≈0,5–1 min. TZ: docs/content/intro-06-physical-chemical.md
 */
import type { Lesson } from '../../../contracts/types'
import { fx, hwChoice, hwNumber, hwOpen, PPE_BENCH, ppeStep, q, quizStep, rackWithTubes, same, step, t } from './intro-kit'

export const physicalChemicalChanges: Lesson = {
  id: 'physical-chemical-changes',
  order: 6,
  grade: 7,
  title: t('Fizik va kimyoviy hodisalarni farqlash', 'Различение физических и химических явлений', 'Physical and chemical changes'),
  summary: t(
    'Suvni qaynatib (fizik hodisa) va mis(II) sulfatga ishqor qo‘shib (kimyoviy hodisa) ularning farqini ko‘rasiz.',
    'Вскипятите воду (физическое явление) и добавите щёлочь к сульфату меди(II) (химическое явление), чтобы увидеть разницу.',
    'Boil water (a physical change) and add alkali to copper(II) sulfate (a chemical change) to see the difference.',
  ),
  goals: [
    t('Fizik va kimyoviy hodisalarni taʼriflash', 'Давать определения физических и химических явлений', 'Define physical and chemical changes'),
    t('Hodisa turini kuzatish asosida aniqlash', 'Определять вид явления по наблюдениям', 'Classify a change from observations'),
    t('Probirkani alangada xavfsiz qizdirish', 'Безопасно нагревать пробирку в пламени', 'Heat a test tube in a flame safely'),
  ],
  durationMin: 15,
  level: 'basic',
  theory: [
    t(
      '**Fizik hodisa** — moddaning shakli, o‘lchami yoki agregat holati o‘zgaradi, lekin tarkibi o‘zgarmaydi: muzning erishi, suvning qaynashi, bug‘ning kondensatsiyasi, shakarning erishi.',
      '**Физическое явление** — меняются форма, размер или агрегатное состояние вещества, но не его состав: таяние льда, кипение воды, конденсация пара, растворение сахара.',
      'In a **physical change** the shape, size or state of a substance changes but not its composition: ice melting, water boiling, steam condensing, sugar dissolving.',
    ),
    t(
      '**Kimyoviy hodisa (kimyoviy reaksiya)** — bir moddadan yangi xossali boshqa moddalar hosil bo‘ladi: yonish, zanglash, sutning achishi, cho‘kma tushishi.',
      '**Химическое явление (химическая реакция)** — из одних веществ образуются другие, с новыми свойствами: горение, ржавление, скисание молока, выпадение осадка.',
      'In a **chemical change (chemical reaction)** new substances with new properties are formed: burning, rusting, milk going sour, a precipitate forming.',
    ),
    t(
      '**Bu tajribada:** qaynagan suv bug‘ga aylanadi va sovuq devorda yana suvga aylanadi — u o‘sha suv (H₂O). CuSO₄ ga NaOH qo‘shilganda esa yangi modda — havorang Cu(OH)₂ cho‘kmasi hosil bo‘ladi: CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄.',
      '**В этом опыте:** кипящая вода превращается в пар, а на холодной стенке снова в воду — это та же вода (H₂O). При добавлении NaOH к CuSO₄ образуется новое вещество — голубой осадок Cu(OH)₂: CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄.',
      '**In this experiment:** boiling water turns to steam and back to water on the cold wall — it is still water (H₂O). When NaOH is added to CuSO₄ a new substance forms — the pale blue precipitate Cu(OH)₂: CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄.',
    ),
  ],
  equations: ['H₂O(s) → H₂O(l) → H₂O(g)', 'CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄'],
  bench: [
    ...PPE_BENCH,
    ...rackWithTubes(420, [
      { id: 'tube1', label: 'H₂O', contents: [{ substance: 'water', ml: 3 }] },
      { id: 'tube2', label: 'CuSO₄', contents: [{ substance: 'cuso4', ml: 2, molL: 0.1 }] },
    ]),
    { id: 'bottleNaoh', kind: 'reagentBottle', x: 710, y: 610, label: 'NaOH 1 M', contents: [{ substance: 'naoh', ml: 50, molL: 1 }] },
    { id: 'dropper', kind: 'dropper', x: 800, y: 600 },
    { id: 'burner', kind: 'bunsenBurner', x: 860, y: 600 },
    { id: 'igniter', kind: 'igniter', x: 1000, y: 570 },
    { id: 'tongs', kind: 'tongs', x: 1060, y: 520 },
  ],
  reagents: ['naoh'],
  steps: [
    ppeStep(),
    step({
      id: 'light',
      title: t('Gorelkani yoqing', 'Зажгите горелку', 'Light the burner'),
      instruction: t('Gaz ventilini oching va o‘t oldirgich bilan gorelkani yoqing.', 'Откройте газовый вентиль и зажгите горелку зажигалкой.', 'Open the gas valve and light the burner with the igniter.'),
      safety: [t('Hech qachon yonib turgan gorelkani qarovsiz qoldirmang.', 'Никогда не оставляйте горящую горелку без присмотра.', 'Never leave a lit burner unattended.')],
      hint: t('Avval gorelka asosini bosing (ventil), keyin o‘t oldirgichni gorelka og‘zida bosing.', 'Сначала нажмите на основание горелки (вентиль), затем на зажигалку у трубки.', 'First click the burner base (valve), then click the igniter at the barrel top.'),
      observation: t('Gorelka yondi. Gazning yonishi ham kimyoviy hodisa: metan va kislorod CO₂ va suvga aylanadi.', 'Горелка зажжена. Горение газа — тоже химическое явление: метан и кислород превращаются в CO₂ и воду.', 'The burner is lit. Burning gas is a chemical change too: methane and oxygen become CO₂ and water.'),
      goal: { type: 'burner', state: 'lit' },
    }),
    step({
      id: 'tongs',
      title: t('Suvli probirkani oling', 'Возьмите пробирку с водой', 'Take the water tube'),
      instruction: t('Qisqich bilan suvli probirkani (H₂O) ushlang.', 'Возьмите щипцами пробирку с водой (H₂O).', 'Grip the water tube (H₂O) with the tongs.'),
      safety: [t('Hech qachon probirkani alangada qo‘l bilan ushlamang.', 'Никогда не держите пробирку в пламени рукой.', 'Never hold a tube in the flame by hand.')],
      hint: t('Qisqichni probirka bo‘yniga olib borib qo‘yib yuboring.', 'Поднесите щипцы к горлу пробирки и отпустите.', 'Bring the tongs to the neck of the tube and release.'),
      observation: t('Probirka qisqichda.', 'Пробирка в щипцах.', 'The tube is in the tongs.'),
      goal: { type: 'hold', kind: 'testTube', with: 'tongs' },
    }),
    step({
      id: 'boil',
      title: t('Suvni qaynating', 'Вскипятите воду', 'Boil the water'),
      instruction: t('Probirka tagini alanga uchidan sal yuqorida ushlab, suvni qaynaguncha isiting.', 'Держите дно пробирки чуть выше кончика пламени и нагрейте воду до кипения.', 'Hold the tube bottom just above the flame tip and heat the water until it boils.'),
      safety: [t('Hech qachon probirka og‘zini o‘zingizga yoki boshqalarga qaratmang.', 'Никогда не направляйте отверстие пробирки на себя или других.', 'Never point the tube mouth at yourself or anyone else.')],
      hint: t('Vaqt tezligini ×5 qilish mumkin.', 'Можно включить скорость ×5.', 'You may switch the time speed to ×5.'),
      observation: t('Suv qaynadi, bug‘ chiqdi va probirkaning sovuq yuqori qismida tomchilarga aylandi. Modda o‘sha — suv: bu fizik hodisa.', 'Вода закипела, пар поднялся и на холодной верхней части пробирки снова стал каплями. Вещество то же — вода: это физическое явление.', 'The water boiled; the steam rose and turned back into drops on the cold upper part of the tube. It is still water: a physical change.'),
      goal: { type: 'heat', kind: 'testTube', toC: 100 },
    }),
    step({
      id: 'off',
      title: t('Gorelkani o‘chiring', 'Выключите горелку', 'Turn off the burner'),
      instruction: t('Probirkani alangadan oling va gaz ventilini yoping.', 'Уберите пробирку из пламени и закройте газовый вентиль.', 'Take the tube out of the flame and close the gas valve.'),
      safety: [t('Albatta suvi qaynab tugagan probirkani alangada qoldirmang — u yoriladi.', 'Обязательно уберите пробирку из пламени — выкипевшая пробирка трескается.', 'Always take the tube out of the flame — a tube that boils dry cracks.')],
      hint: t('Gorelka asosini bosing.', 'Нажмите на основание горелки.', 'Click the burner base.'),
      observation: t('Gorelka o‘chdi. Issiq probirkani qisqich bilan taglikka qaytaring.', 'Горелка выключена. Верните горячую пробирку щипцами в штатив.', 'The burner is off. Put the hot tube back in the rack with the tongs.'),
      goal: { type: 'burner', state: 'off' },
    }),
    step({
      id: 'chemical',
      title: t('Kimyoviy hodisani kuzating', 'Наблюдайте химическое явление', 'Watch a chemical change'),
      instruction: t('Tomizgichni NaOH bilan to‘ldiring va CuSO₄ probirkasiga 5–10 tomchi tomizing.', 'Наберите в пипетку NaOH и добавьте 5–10 капель в пробирку с CuSO₄.', 'Fill the dropper with NaOH and add 5–10 drops to the CuSO₄ tube.'),
      safety: [t('NaOH o‘yuvchi — ko‘zoynak va qo‘lqopni yechmang.', 'NaOH едкий — не снимайте очки и перчатки.', 'NaOH is corrosive — keep your goggles and gloves on.')],
      hint: t('Tomizgichni NaOH shishasi og‘zida bosing (to‘ladi), so‘ng CuSO₄ probirkasi ustida bosing.', 'Нажмите пипеткой у горла склянки NaOH (наполнится), затем над пробиркой CuSO₄.', 'Click the dropper at the NaOH bottle mouth (it fills), then over the CuSO₄ tube.'),
      observation: t('Havorang iviqsimon cho‘kma tushdi — bu yangi modda Cu(OH)₂. Yangi modda hosil bo‘ldi: bu kimyoviy hodisa.', 'Выпал голубой студенистый осадок — новое вещество Cu(OH)₂. Образовалось новое вещество: это химическое явление.', 'A pale blue jelly-like precipitate formed — the new substance Cu(OH)₂. A new substance means a chemical change.'),
      goal: { type: 'reaction', reaction: 'cuso4-naoh-precipitation' },
    }),
    quizStep(t('Zo‘r! Siz fizik va kimyoviy hodisalarni farqlay olasiz.', 'Отлично! Вы различаете физические и химические явления.', 'Excellent! You can tell physical and chemical changes apart.')),
  ],
  quiz: [
    q('q1', t('Qaysi biri kimyoviy hodisa?', 'Какое явление химическое?', 'Which is a chemical change?'),
      [t('Muzning erishi', 'Таяние льда', 'Ice melting'), t('Suvning qaynashi', 'Кипение воды', 'Water boiling'), t('Temirning zanglashi', 'Ржавление железа', 'Iron rusting'), t('Shishaning sinishi', 'Разбивание стекла', 'Glass breaking')],
      2, t('Zanglashda temirdan yangi modda — temir oksidlari hosil bo‘ladi.', 'При ржавлении из железа образуется новое вещество — оксиды железа.', 'Rusting forms a new substance from iron — iron oxides.')),
    q('q2', t('Suv qaynaganda qanday modda hosil bo‘ladi?', 'Какое вещество образуется при кипении воды?', 'What substance forms when water boils?'),
      [t('Vodorod va kislorod', 'Водород и кислород', 'Hydrogen and oxygen'), t('Suv bug‘i (o‘sha H₂O)', 'Водяной пар (та же H₂O)', 'Steam (the same H₂O)'), t('Tuz', 'Соль', 'Salt'), t('Havo', 'Воздух', 'Air')],
      1, t('Qaynashda faqat agregat holat o‘zgaradi — bu fizik hodisa.', 'При кипении меняется только агрегатное состояние — это физическое явление.', 'Boiling only changes the state — a physical change.')),
    q('q3', t('CuSO₄ + NaOH tajribasida kimyoviy reaksiya belgisi qaysi?', 'Какой признак реакции в опыте CuSO₄ + NaOH?', 'What sign of reaction is seen in the CuSO₄ + NaOH experiment?'),
      [t('Cho‘kma tushishi', 'Выпадение осадка', 'A precipitate forms'), t('Hajm kattalashishi', 'Увеличение объёма', 'The volume grows'), t('Hech narsa', 'Ничего', 'Nothing'), t('Probirka sovishi', 'Охлаждение пробирки', 'The tube cools')],
      0, t('Erimaydigan yangi modda Cu(OH)₂ cho‘kma sifatida tushadi.', 'Новое нерастворимое вещество Cu(OH)₂ выпадает в осадок.', 'The new insoluble substance Cu(OH)₂ comes out as a precipitate.')),
    q('q4', t('Reaksiya tenglamasini tanlang.', 'Выберите уравнение реакции.', 'Choose the equation.'),
      [same('CuSO₄ + NaOH → CuOH + NaSO₄'), same('CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄'), same('CuSO₄ + 2NaOH → Cu + Na₂SO₄ + H₂O'), same('CuSO₄ + H₂O → Cu(OH)₂')],
      1, t('Mis(II) ikki valentli: unga ikkita OH⁻ kerak, shuning uchun NaOH oldida 2 koeffitsiyent turadi.', 'Медь(II) двухвалентна: ей нужны две группы OH⁻, поэтому перед NaOH стоит коэффициент 2.', 'Copper(II) needs two OH⁻ groups, so NaOH has the coefficient 2.')),
  ],
  formulas: [
    fx('Mr = Σ Ar', t(
      'Mr — nisbiy molekulyar massa: formuladagi barcha atomlarning nisbiy atom massalari (Ar) yig‘indisi. Masalan, Mr(H₂O) = 2 · 1 + 16 = 18 — muz, suv va bug‘da bir xil.',
      'Mr — относительная молекулярная масса: сумма относительных атомных масс (Ar) всех атомов формулы. Например, Mr(H₂O) = 2 · 1 + 16 = 18 — одинаково для льда, воды и пара.',
      'Mr — relative molecular mass: the sum of the relative atomic masses (Ar) of all atoms in the formula. For example, Mr(H₂O) = 2 · 1 + 16 = 18 — the same for ice, water and steam.',
    )),
    fx('Mr(CuSO₄) = 64 + 32 + 4 · 16 = 160', t(
      'Ar(Cu) = 64, Ar(S) = 32, Ar(O) = 16. Formuladagi indeks (₄) atom massasi necha marta qo‘shilishini ko‘rsatadi.',
      'Ar(Cu) = 64, Ar(S) = 32, Ar(O) = 16. Индекс в формуле (₄) показывает, сколько раз складывают массу атома.',
      'Ar(Cu) = 64, Ar(S) = 32, Ar(O) = 16. The subscript in the formula (₄) shows how many times an atom’s mass is added.',
    )),
    fx('n = m / M', t(
      'n — modda miqdori (mol), m — massa (g), M — molyar massa (g/mol); M son jihatidan Mr ga teng. Tenglamadagi koeffitsiyentlar moddalarning mol nisbatini ko‘rsatadi.',
      'n — количество вещества (моль), m — масса (г), M — молярная масса (г/моль); M численно равна Mr. Коэффициенты уравнения показывают отношение количеств веществ в молях.',
      'n — amount of substance (mol), m — mass (g), M — molar mass (g/mol), numerically equal to Mr. The coefficients in an equation give the ratio of the substances in moles.',
    )),
  ],
  homework: [
    hwChoice('hw1', t('Quyidagilardan qaysi biri fizik hodisa?', 'Какое из явлений физическое?', 'Which of these is a physical change?'),
      [t('Qog‘ozning yonishi', 'Горение бумаги', 'Paper burning'), t('Temirning zanglashi', 'Ржавление железа', 'Iron rusting'), t('Muzning erishi', 'Таяние льда', 'Ice melting'), t('Sutning achishi', 'Скисание молока', 'Milk going sour')],
      2, t('Muz eriganda faqat agregat holat o‘zgaradi — u o‘sha suv (H₂O). Qolganlarida yangi moddalar hosil bo‘ladi.', 'При таянии льда меняется только агрегатное состояние — это та же вода (H₂O). В остальных случаях образуются новые вещества.', 'When ice melts only the state changes — it is still water (H₂O). In the others new substances are formed.')),
    hwChoice('hw2', t('CuSO₄ + 2NaOH reaksiyasidan keyin cho‘kma ustidagi eritmada qaysi yangi modda qoladi?', 'Какое новое вещество остаётся в растворе над осадком после реакции CuSO₄ + 2NaOH?', 'After the reaction CuSO₄ + 2NaOH, which new substance stays in the solution above the precipitate?'),
      [same('Cu(OH)₂'), same('Na₂SO₄'), same('CuO'), same('H₂')],
      1, t('Cu(OH)₂ erimaydi va cho‘kmaga tushadi, natriy sulfat Na₂SO₄ esa suvda eriydi va eritmada qoladi: CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄.', 'Cu(OH)₂ нерастворим и выпадает в осадок, а сульфат натрия Na₂SO₄ растворим и остаётся в растворе: CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄.', 'Cu(OH)₂ is insoluble and settles out, while sodium sulfate Na₂SO₄ dissolves and stays in solution: CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄.')),
    hwNumber('hw3', t('Mis(II) gidroksid Cu(OH)₂ ning nisbiy molekulyar massasini hisoblang (Ar: Cu = 64, O = 16, H = 1).', 'Вычислите относительную молекулярную массу гидроксида меди(II) Cu(OH)₂ (Ar: Cu = 64, O = 16, H = 1).', 'Calculate the relative molecular mass of copper(II) hydroxide, Cu(OH)₂ (Ar: Cu = 64, O = 16, H = 1).'),
      98, null, 0.5, same('Mr(Cu(OH)₂) = 64 + 2 · (16 + 1) = 64 + 34 = 98')),
    hwNumber('hw4', t('16 g CuSO₄ yetarli miqdordagi NaOH bilan to‘liq reaksiyaga kirdi. Necha gramm Cu(OH)₂ cho‘kmasi hosil bo‘ladi? (M(CuSO₄) = 160 g/mol, M(Cu(OH)₂) = 98 g/mol)', '16 г CuSO₄ полностью прореагировали с достаточным количеством NaOH. Сколько граммов осадка Cu(OH)₂ образуется? (M(CuSO₄) = 160 г/моль, M(Cu(OH)₂) = 98 г/моль)', '16 g of CuSO₄ reacted completely with enough NaOH. How many grams of Cu(OH)₂ precipitate form? (M(CuSO₄) = 160 g/mol, M(Cu(OH)₂) = 98 g/mol)'),
      9.8, 'g', 0.1, t('n(CuSO₄) = 16 / 160 = 0,1 mol; tenglama bo‘yicha n(Cu(OH)₂) = n(CuSO₄) = 0,1 mol; m = 0,1 · 98 = 9,8 g.', 'n(CuSO₄) = 16 / 160 = 0,1 моль; по уравнению n(Cu(OH)₂) = n(CuSO₄) = 0,1 моль; m = 0,1 · 98 = 9,8 г.', 'n(CuSO₄) = 16 / 160 = 0.1 mol; by the equation n(Cu(OH)₂) = n(CuSO₄) = 0.1 mol; m = 0.1 · 98 = 9.8 g.')),
    hwOpen('hw5', t('Tajribada probirkaning sovuq devorida suv tomchilari paydo bo‘ldi, CuSO₄ eritmasida esa havorang cho‘kma tushdi. Nega birinchisi fizik, ikkinchisi kimyoviy hodisa?', 'В опыте на холодной стенке пробирки появились капли воды, а в растворе CuSO₄ выпал голубой осадок. Почему первое — физическое, а второе — химическое явление?', 'In the experiment water drops appeared on the cold wall of the tube, and a pale blue precipitate formed in the CuSO₄ solution. Why is the first a physical change and the second a chemical one?'),
      t(
        'Qaynaganda suv bug‘ga, sovuq devorda esa yana suvga aylandi — modda o‘sha (H₂O), faqat agregat holati o‘zgardi, yangi modda hosil bo‘lmadi. CuSO₄ ga NaOH qo‘shilganda yangi xossali modda — suvda erimaydigan havorang Cu(OH)₂ hosil bo‘ldi. Yangi modda hosil bo‘lishi kimyoviy hodisaning asosiy belgisi.',
        'При кипении вода превратилась в пар, а на холодной стенке снова в воду — вещество то же (H₂O), изменилось только агрегатное состояние, нового вещества не образовалось. При добавлении NaOH к CuSO₄ образовалось новое вещество с новыми свойствами — нерастворимый голубой Cu(OH)₂. Образование нового вещества — главный признак химического явления.',
        'On boiling, water turned into steam and back into water on the cold wall — it is the same substance (H₂O), only its state changed, and nothing new formed. When NaOH was added to CuSO₄, a new substance with new properties formed — insoluble pale blue Cu(OH)₂. A new substance is the key sign of a chemical change.',
      )),
  ],
}
