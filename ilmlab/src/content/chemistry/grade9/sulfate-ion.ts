/**
 * Grade-9 lab 2 — Detecting sulfate ions with barium chloride: Ba²⁺ + SO₄²⁻ → BaSO₄↓ (white, insoluble in acid).
 * Controls and the carbonate look-alike: BaCl₂ + Na₂CO₃ gives a white BaCO₃ that dissolves in HCl with CO₂,
 * so the acid test tells the two precipitates apart. Tube 4 is an "unknown" sample (CuSO₄) with a sulfate.
 * Reactions: core 'na2co3-hcl-gas' is not used; grade-9 'g9-bacl2-na2so4', 'g9-bacl2-na2co3', 'g9-baco3-hcl', 'g9-bacl2-cuso4'.
 */
import type { Lesson } from '../../../contracts/types'
import { hwChoice, hwNumber, hwOpen, PPE_BENCH, ppeStep, q, quizStep, rackWithTubes, same, step, t } from '../lessons/intro-kit'
import { F_CONC, F_MASS, F_N_MASS } from './kit'

export const sulfateIon: Lesson = {
  id: 'g9-sulfate-ion',
  order: 2,
  grade: 9,
  title: t('Sulfat ionini aniqlash', 'Обнаружение сульфат-иона', 'Detecting the sulfate ion'),
  summary: t(
    'Bariy xlorid bilan sulfat ionini sinaysiz; oq cho‘kmani kislota bilan tekshirib, uni karbonat cho‘kmasidan ajratasiz.',
    'Испытываете сульфат-ион хлоридом бария; проверяя белый осадок кислотой, отличаете его от карбоната бария.',
    'Test for sulfate ions with barium chloride; check the white precipitate with acid to tell it apart from barium carbonate.',
  ),
  goals: [
    t('Sulfat ionlariga sifat reaksiyasini bajarish', 'Выполнять качественную реакцию на сульфат-ионы', 'Carry out the qualitative test for sulfate ions'),
    t('Kislota yordamida BaSO₄ ni BaCO₃ dan ajratish', 'Отличать BaSO₄ от BaCO₃ с помощью кислоты', 'Distinguish BaSO₄ from BaCO₃ using acid'),
    t('Ba²⁺ + SO₄²⁻ → BaSO₄↓ ionli tenglamasini yozish', 'Записывать ионное уравнение Ba²⁺ + SO₄²⁻ → BaSO₄↓', 'Write the ionic equation Ba²⁺ + SO₄²⁻ → BaSO₄↓'),
  ],
  durationMin: 20,
  level: 'basic',
  theory: [
    t(
      '**Sulfat-ionlari** SO₄²⁻ — kuchli sulfat kislota qoldig‘i. Bariy ionlari Ba²⁺ bilan ular erimaydigan **bariy sulfat** BaSO₄ hosil qiladi: Ba²⁺ + SO₄²⁻ → BaSO₄↓. Cho‘kma oq va mayda kristalli. Shu sababli bariy xlorid sulfatlarga sifat reaktividir.',
      '**Сульфат-ионы** SO₄²⁻ — остаток серной кислоты. Ионы бария Ba²⁺ с ними образуют нерастворимый **сульфат бария** BaSO₄: Ba²⁺ + SO₄²⁻ → BaSO₄↓. Осадок белый и мелкокристаллический. Поэтому хлорид бария — качественный реактив на сульфаты.',
      '**Sulfate ions** SO₄²⁻ are the residue of sulfuric acid. With barium ions Ba²⁺ they form insoluble **barium sulfate** BaSO₄: Ba²⁺ + SO₄²⁻ → BaSO₄↓. The precipitate is white and finely crystalline. That is why barium chloride is the test reagent for sulfates.',
    ),
    t(
      '**Kislota bilan tekshirish.** BaSO₄ suvda ham, kislotalarda ham erimaydi. Lekin oq BaCO₃ ham suvda erimaydi, u kislotada eriydi va karbonat angidrid ajratadi: BaCO₃ + 2HCl → BaCl₂ + H₂O + CO₂↑. Shuning uchun faqat oq cho‘kmaga qarab sulfatni tasdiqlab bo‘lmaydi — uni kislota bilan sinash kerak.',
      '**Проверка кислотой.** BaSO₄ не растворяется ни в воде, ни в кислотах. Но белый BaCO₃ тоже нерастворим в воде, а в кислоте растворяется с выделением углекислого газа: BaCO₃ + 2HCl → BaCl₂ + H₂O + CO₂↑. Поэтому по одному белому осадку нельзя утверждать, что это сульфат, — его проверяют кислотой.',
      '**The acid check.** BaSO₄ dissolves neither in water nor in acids. But white BaCO₃ is also insoluble in water, and it dissolves in acid giving off carbon dioxide: BaCO₃ + 2HCl → BaCl₂ + H₂O + CO₂↑. So a white precipitate alone does not prove a sulfate: it must be tested with acid.',
    ),
    t(
      '**Nazorat va noma’lum namuna.** Distillangan suvda sulfat yo‘q, shuning uchun BaCl₂ cho‘kma bermaydi — bu nazorat. Mis(II) sulfat CuSO₄ eritmasida SO₄²⁻ bor: unda oq BaSO₄ hosil bo‘ladi, ko‘k rang esa Cu²⁺ ionlari tufayli saqlanadi.',
      '**Контроль и неизвестный образец.** В дистиллированной воде сульфатов нет, поэтому BaCl₂ осадка не даёт — это контроль. В растворе сульфата меди(II) CuSO₄ есть SO₄²⁻: там образуется белый BaSO₄, а синий цвет сохраняется благодаря ионам Cu²⁺.',
      '**Control and an unknown sample.** Distilled water has no sulfate, so BaCl₂ gives no precipitate — that is the control. Copper(II) sulfate solution contains SO₄²⁻: white BaSO₄ forms in it, while the blue colour stays because of the Cu²⁺ ions.',
    ),
  ],
  equations: [
    'BaCl₂ + Na₂SO₄ → BaSO₄↓ + 2NaCl',
    'Ba²⁺ + SO₄²⁻ → BaSO₄↓',
    'BaCl₂ + Na₂CO₃ → BaCO₃↓ + 2NaCl',
    'BaCO₃ + 2HCl → BaCl₂ + H₂O + CO₂↑',
  ],
  bench: [
    ...PPE_BENCH,
    ...rackWithTubes(420, [
      { id: 'tube1', label: 'Na₂SO₄ 0,1 M', contents: [{ substance: 'na2so4', ml: 2, molL: 0.1 }] },
      { id: 'tube2', label: 'H₂O (nazorat)', contents: [{ substance: 'water', ml: 2 }] },
      { id: 'tube3', label: 'Na₂CO₃ 0,1 M', contents: [{ substance: 'na2co3', ml: 2, molL: 0.1 }] },
      { id: 'tube4', label: 'Noma’lum №4', contents: [{ substance: 'cuso4', ml: 2, molL: 0.1 }] },
    ]),
    { id: 'bottleBacl2', kind: 'reagentBottle', x: 700, y: 610, label: 'BaCl₂ 0,1 M', contents: [{ substance: 'bacl2', ml: 50, molL: 0.1 }] },
    { id: 'dropperBacl2', kind: 'dropper', x: 790, y: 600 },
    { id: 'bottleHcl', kind: 'reagentBottle', x: 840, y: 610, label: 'HCl 1 M', contents: [{ substance: 'hcl', ml: 50, molL: 1 }] },
    { id: 'dropperHcl', kind: 'dropper', x: 930, y: 600 },
  ],
  reagents: ['bacl2', 'hcl', 'water'],
  steps: [
    ppeStep(t(
      'Bariy tuzlari eruvchan holda zaharli — yutmang, teriga tegsa yuving. Qo‘lqopni yechmang.',
      'Растворимые соли бария ядовиты — не глотайте, при попадании на кожу промойте. Не снимайте перчатки.',
      'Soluble barium salts are poisonous — never swallow them, rinse if they touch your skin. Keep your gloves on.',
    )),
    step({
      id: 'inspect',
      title: t('Probirkalar va reaktivlarni ko‘zdan kechiring', 'Осмотрите пробирки и реактивы', 'Look at the tubes and reagents'),
      instruction: t('Kursorni probirkalar va shishalar ustiga olib boring va yorliqlarni o‘qing.', 'Наведите курсор на пробирки и склянки и прочитайте надписи.', 'Hover over the tubes and bottles and read the labels.'),
      safety: [t('Reaktivlarni tatib ko‘rmang; HCl ni ochiq shishada qoldirmang.', 'Не пробуйте реактивы на вкус; не оставляйте склянку с HCl открытой.', 'Do not taste the reagents; do not leave the HCl bottle open.')],
      hint: t('4-probirkadagi eritmaning tarkibini yorliqqa qarab emas, sinab aniqlang.', 'Состав раствора в пробирке №4 нужно определить опытом, а не по надписи.', 'The contents of tube 4 are unknown: find them out by testing, not from the label.'),
      observation: t(
        '1-probirkada Na₂SO₄, 2-da distillangan suv (nazorat), 3-da Na₂CO₃, 4-da noma’lum ko‘k eritma. Shishalarda BaCl₂ va HCl.',
        'В 1-й пробирке Na₂SO₄, во 2-й дистиллированная вода (контроль), в 3-й Na₂CO₃, в 4-й неизвестный синий раствор. В склянках BaCl₂ и HCl.',
        'Tube 1 holds Na₂SO₄, tube 2 distilled water (control), tube 3 Na₂CO₃, tube 4 an unknown blue solution. The bottles hold BaCl₂ and HCl.',
      ),
      goal: { type: 'inspect', kinds: ['testTube', 'reagentBottle'] },
    }),
    step({
      id: 'sulfate',
      title: t('Na₂SO₄ ga bariy xlorid qo‘shing', 'Добавьте хлорид бария к Na₂SO₄', 'Add barium chloride to Na₂SO₄'),
      instruction: t('BaCl₂ tomizgichini to‘ldiring va 1-probirkadagi Na₂SO₄ ga 2 tomchi tomizing.', 'Наберите BaCl₂ в пипетку и добавьте 2 капли в 1-ю пробирку с Na₂SO₄.', 'Fill the BaCl₂ dropper and add 2 drops to the Na₂SO₄ in tube 1.'),
      safety: [t('Bariy xlorid zaharli: tomizgichni eritmaga tegizmang, eritmani sachratmang.', 'Хлорид бария ядовит: не касайтесь пипеткой раствора и не разбрызгивайте его.', 'Barium chloride is poisonous: do not touch the solution with the dropper and do not splash it.')],
      hint: t('Tomizgichni BaCl₂ shishasi ustida bosing, so‘ng 1-probirka ustida bosing.', 'Нажмите пипеткой над склянкой BaCl₂, затем над 1-й пробиркой.', 'Click the dropper over the BaCl₂ bottle, then over tube 1.'),
      observation: t(
        'Darhol oq, sutsimon cho‘kma paydo bo‘ldi: Ba²⁺ + SO₄²⁻ → BaSO₄↓. Sulfat ioni bor.',
        'Сразу выпал белый, похожий на молоко осадок: Ba²⁺ + SO₄²⁻ → BaSO₄↓. Сульфат-ион есть.',
        'A white, milky precipitate formed at once: Ba²⁺ + SO₄²⁻ → BaSO₄↓. Sulfate ions are present.',
      ),
      goal: { type: 'reaction', reaction: 'g9-bacl2-na2so4' },
    }),
    step({
      id: 'control',
      title: t('Nazorat: suvga BaCl₂ qo‘shing', 'Контроль: добавьте BaCl₂ в воду', 'Control: add BaCl₂ to water'),
      instruction: t('BaCl₂ tomizgichi bilan 2-probirkadagi distillangan suvga 4 tomchi tomizing.', 'Пипеткой с BaCl₂ добавьте 4 капли в 2-ю пробирку с дистиллированной водой.', 'With the BaCl₂ dropper add 4 drops to the distilled water in tube 2.'),
      safety: [t('Nazoratni ham bariy xlorid bilan bajaring — u ham zaharli.', 'Контрольный опыт тоже ставится с хлоридом бария — он ядовит так же.', 'The control also uses barium chloride, which is poisonous in the same way.')],
      hint: t('Nazorat bo‘lmasa, cho‘kma sababini aniq aytib bo‘lmaydi.', 'Без контроля нельзя с уверенностью сказать, откуда взялся осадок.', 'Without a control you cannot be sure where a precipitate comes from.'),
      observation: t(
        'Suv tiniq qoldi: unda sulfat va karbonat ionlari yo‘q. Demak, cho‘kma faqat sulfat yoki karbonat ionlaridan hosil bo‘ladi.',
        'Вода осталась прозрачной: в ней нет сульфат- и карбонат-ионов. Значит, осадок образуется только из сульфат- или карбонат-ионов.',
        'The water stays clear: it has no sulfate or carbonate ions. So a precipitate forms only from sulfate or carbonate ions.',
      ),
      goal: { type: 'add', substance: 'bacl2', to: 'testTube', minDrops: 4, target: 'tube2' },
    }),
    step({
      id: 'acid-sulfate',
      title: t('BaSO₄ cho‘kmasini kislota bilan sinang', 'Проверьте осадок BaSO₄ кислотой', 'Test the BaSO₄ precipitate with acid'),
      instruction: t('HCl tomizgichini to‘ldiring va 1-probirkadagi cho‘kmaga 10 tomchi HCl tomizing.', 'Наберите HCl в пипетку и добавьте 10 капель в 1-ю пробирку с осадком.', 'Fill the HCl dropper and add 10 drops of HCl to the precipitate in tube 1.'),
      safety: [t('HCl o‘yuvchi — sachrasa, darhol suv bilan yuving; ko‘zoynak taqing.', 'HCl едкая — при брызгах сразу промойте водой; наденьте очки.', 'HCl is corrosive — if it splashes, rinse at once with water; keep your goggles on.')],
      hint: t('Tomizgichni kislota shishasida to‘ldiring, so‘ng 1-probirka ustida bosing. Cho‘kma eriyotganini kuzating.', 'Наберите кислоту из склянки, затем нажимайте над 1-й пробиркой. Следите, растворяется ли осадок.', 'Fill the dropper from the acid bottle, then click over tube 1. Watch whether the precipitate dissolves.'),
      observation: t(
        'Cho‘kma erimadi! Bariy sulfat kislotada erimaydi, shuning uchun u sulfat ekanini tasdiqlaydi.',
        'Осадок не растворился! Сульфат бария не растворяется в кислоте, это подтверждает наличие сульфата.',
        'The precipitate does not dissolve! Barium sulfate does not dissolve in acid, which confirms the sulfate.',
      ),
      goal: { type: 'add', substance: 'hcl', to: 'testTube', minDrops: 10, target: 'tube1' },
    }),
    step({
      id: 'carbonate',
      title: t('Na₂CO₃ ga bariy xlorid qo‘shing', 'Добавьте хлорид бария к Na₂CO₃', 'Add barium chloride to Na₂CO₃'),
      instruction: t('BaCl₂ tomizgichini to‘ldiring va 3-probirkadagi Na₂CO₃ ga 2 tomchi tomizing.', 'Наберите BaCl₂ в пипетку и добавьте 2 капли в 3-ю пробирку с Na₂CO₃.', 'Fill the BaCl₂ dropper and add 2 drops to the Na₂CO₃ in tube 3.'),
      safety: [t('Bariy xlorid zaharli — qo‘lqop bilan ishlashni davom eting.', 'Хлорид бария ядовит — продолжайте работать в перчатках.', 'Barium chloride is poisonous — keep working in gloves.')],
      hint: t('Tomizgichni BaCl₂ shishasi ustida bosing, so‘ng 3-probirka ustida bosing.', 'Нажмите пипеткой над склянкой BaCl₂, затем над 3-й пробиркой.', 'Click the dropper over the BaCl₂ bottle, then over tube 3.'),
      observation: t(
        'Oq cho‘kma paydo bo‘ldi: Ba²⁺ + CO₃²⁻ → BaCO₃↓. Tashqi ko‘rinishi BaSO₄ ga o‘xshaydi — shuning uchun kislota sinovi kerak.',
        'Появился белый осадок: Ba²⁺ + CO₃²⁻ → BaCO₃↓. Внешне он похож на BaSO₄ — поэтому нужна проверка кислотой.',
        'A white precipitate has appeared: Ba²⁺ + CO₃²⁻ → BaCO₃↓. It looks like BaSO₄ — so an acid test is needed.',
      ),
      goal: { type: 'reaction', reaction: 'g9-bacl2-na2co3' },
    }),
    step({
      id: 'acid-carbonate',
      title: t('BaCO₃ cho‘kmasini kislota bilan sinang', 'Проверьте осадок BaCO₃ кислотой', 'Test the BaCO₃ precipitate with acid'),
      instruction: t('HCl tomizgichidan 3-probirkadagi cho‘kmaga 2–3 tomchi HCl tomizing va pufakchalarni kuzating.', 'Пипеткой с HCl добавьте 2–3 капли в 3-ю пробирку с осадком и наблюдайте пузырьки.', 'With the HCl dropper add 2–3 drops to the precipitate in tube 3 and watch the bubbles.'),
      safety: [t('HCl ni ehtiyotkorlik bilan tomizing: tomchi sachrasa, ko‘zni yuving.', 'Капайте HCl осторожно: при попадании брызг в глаза промойте их водой.', 'Drop the HCl carefully: if a drop gets into your eyes, rinse them with water.')],
      hint: t('Pufakchalar CO₂ ajralayotganini bildiradi. Cho‘kma eriganda tiniqlashadi.', 'Пузырьки показывают, что выделяется CO₂. Когда осадок растворится, раствор станет прозрачным.', 'Bubbles show that CO₂ is being released. When the precipitate dissolves, the solution clears.'),
      observation: t(
        'Cho‘kma gaz pufakchalari chiqarib eridi: BaCO₃ + 2HCl → BaCl₂ + H₂O + CO₂↑. Demak, bu sulfat emas, karbonat edi.',
        'Осадок растворился с выделением пузырьков газа: BaCO₃ + 2HCl → BaCl₂ + H₂O + CO₂↑. Значит, это был карбонат, а не сульфат.',
        'The precipitate dissolved with gas bubbles: BaCO₃ + 2HCl → BaCl₂ + H₂O + CO₂↑. So it was a carbonate, not a sulfate.',
      ),
      goal: { type: 'reaction', reaction: 'g9-baco3-hcl' },
    }),
    step({
      id: 'unknown',
      title: t('Noma’lum namunani sinang', 'Испытайте неизвестный образец', 'Test the unknown sample'),
      instruction: t('BaCl₂ tomizgichini to‘ldiring va 4-probirkadagi noma’lum eritmaga 2 tomchi tomizing.', 'Наберите BaCl₂ в пипетку и добавьте 2 капли в 4-ю пробирку с неизвестным раствором.', 'Fill the BaCl₂ dropper and add 2 drops to the unknown solution in tube 4.'),
      safety: [t('Noma’lum eritmani tatib ko‘rmang; to‘kilgan eritmani darhol artib oling.', 'Не пробуйте неизвестный раствор; пролитый раствор сразу вытрите.', 'Do not taste the unknown solution; wipe up any spill at once.')],
      hint: t('Eritma rangiga qarang: ko‘k rang Cu²⁺ ionlari borligini, oq cho‘kma esa sulfat borligini ko‘rsatadi.', 'Посмотрите на цвет: если синева сохранилась, в растворе есть Cu²⁺, а осадок образуют сульфат-ионы.', 'Look at the colour: if it stays blue, the solution contains Cu²⁺, and the precipitate comes from sulfate ions.'),
      observation: t(
        'Ko‘k eritmada oq cho‘kma hosil bo‘ldi: u mis(II) sulfat ekan. Cu²⁺ ionlari ko‘k rangni beradi, SO₄²⁻ esa BaSO₄ cho‘kmasini hosil qildi.',
        'В синем растворе выпал белый осадок: это оказался сульфат меди(II). Ионы Cu²⁺ дают синий цвет, а SO₄²⁻ образовал осадок BaSO₄.',
        'A white precipitate formed in the blue solution: it turned out to be copper(II) sulfate. Cu²⁺ ions give the blue colour, and SO₄²⁻ formed the BaSO₄ precipitate.',
      ),
      goal: { type: 'reaction', reaction: 'g9-bacl2-cuso4' },
    }),
    quizStep(t(
      'Ajoyib! Siz sulfat ionini bariy xlorid bilan aniqladingiz va oq cho‘kmani kislota bilan karbonatdan ajratdingiz.',
      'Отлично! Вы обнаружили сульфат-ион хлоридом бария и отличили белый осадок от карбоната с помощью кислоты.',
      'Great! You detected the sulfate ion with barium chloride and told the white precipitate apart from carbonate with acid.',
    )),
  ],
  quiz: [
    q('q1', t('Sulfat ionini aniqlash uchun qaysi reaktiv ishlatiladi?', 'Каким реактивом обнаруживают сульфат-ион?', 'Which reagent is used to detect sulfate ions?'),
      [t('Bariy xlorid', 'Хлорид бария', 'Barium chloride'), t('Kumush nitrat', 'Нитрат серебра', 'Silver nitrate'), t('Xlorid kislota', 'Соляная кислота', 'Hydrochloric acid'), t('Natriy xlorid', 'Хлорид натрия', 'Sodium chloride')], 0,
      t('Ba²⁺ ionlari SO₄²⁻ bilan oq, erimaydigan BaSO₄ cho‘kmasini hosil qiladi.', 'Ионы Ba²⁺ с SO₄²⁻ дают белый нерастворимый осадок BaSO₄.', 'Ba²⁺ ions give a white, insoluble precipitate of BaSO₄ with SO₄²⁻.')),
    q('q2', t('Ba²⁺ va SO₄²⁻ ionlari aralashganda qaysi cho‘kma hosil bo‘ladi?', 'Какой осадок образуется при смешивании ионов Ba²⁺ и SO₄²⁻?', 'Which precipitate forms when Ba²⁺ and SO₄²⁻ ions are mixed?'),
      [same('BaSO₄↓'), same('Ba(SO₄)₂↓'), same('BaSO₃↓'), same('BaS↑')], 0,
      t('Ba²⁺ + SO₄²⁻ → BaSO₄↓: bariy sulfat erimaydi.', 'Ba²⁺ + SO₄²⁻ → BaSO₄↓: сульфат бария нерастворим.', 'Ba²⁺ + SO₄²⁻ → BaSO₄↓: barium sulfate is insoluble.')),
    q('q3', t('Qaysi cho‘kma kislotada erimaydi?', 'Какой осадок не растворяется в кислоте?', 'Which precipitate does not dissolve in acid?'),
      [same('BaSO₄'), same('BaCO₃'), same('CaCO₃'), same('Cu(OH)₂')], 0,
      t('BaSO₄ kislotada ham erimaydi. BaCO₃, CaCO₃ va Cu(OH)₂ esa kislotada eriydi.', 'BaSO₄ не растворяется даже в кислоте. BaCO₃, CaCO₃ и Cu(OH)₂ в кислоте растворяются.', 'BaSO₄ does not dissolve even in acid. BaCO₃, CaCO₃ and Cu(OH)₂ dissolve in acid.')),
    q('q4', t('BaCO₃ ni xlorid kislota bilan qo‘shganda nima bo‘ladi?', 'Что происходит, если BaCO₃ добавить к соляной кислоте?', 'What happens when BaCO₃ is added to hydrochloric acid?'),
      [t('Eriydi va CO₂ gazi ajraladi', 'Растворяется с выделением CO₂', 'It dissolves and CO₂ gas is released'), t('Cho‘kma kuchayadi', 'Осадок становится больше', 'The precipitate increases'), t('Rang o‘zgarmaydi, hech narsa bo‘lmaydi', 'Ничего не происходит', 'Nothing happens'), t('Oltingugurt oksidi ajraladi', 'Выделяется оксид серы', 'Sulfur oxide is released')], 0,
      t('BaCO₃ + 2HCl → BaCl₂ + H₂O + CO₂↑: karbonat kislotada parchalanadi.', 'BaCO₃ + 2HCl → BaCl₂ + H₂O + CO₂↑: карбонат разлагается кислотой.', 'BaCO₃ + 2HCl → BaCl₂ + H₂O + CO₂↑: the carbonate is broken down by the acid.')),
    q('q5', t('Nega oq cho‘kma hosil bo‘lishi o‘zi sulfat borligini isbotlamaydi?', 'Почему одного белого осадка недостаточно, чтобы доказать наличие сульфата?', 'Why does a white precipitate alone not prove that sulfate is present?'),
      [t('BaCO₃ ham oq cho‘kma beradi; kislota bilan farqlash kerak', 'BaCO₃ тоже даёт белый осадок; его нужно отличить кислотой', 'BaCO₃ also gives a white precipitate; it must be distinguished with acid'), t('Oq cho‘kma har doim AgCl bo‘ladi', 'Белый осадок всегда AgCl', 'A white precipitate is always AgCl'), t('Bariy sulfat suvda eriydi', 'Сульфат бария растворим в воде', 'Barium sulfate dissolves in water'), t('Sulfat ioni rangsiz emas', 'Сульфат-ион окрашен', 'Sulfate ions are coloured')], 0,
      t('Bariy karbonat ham oq va suvda erimaydi. Kislota sinovi ularni ajratadi.', 'Карбонат бария тоже белый и нерастворим в воде. Проба кислотой их разделяет.', 'Barium carbonate is also white and insoluble in water. The acid test tells them apart.')),
  ],
  formulas: [F_N_MASS, F_MASS, F_CONC],
  homework: [
    hwChoice('hw1', t('Qaysi tuz bariy xlorid bilan oq cho‘kma bermaydi?', 'Какая соль не даёт белого осадка с хлоридом бария?', 'Which salt does not give a white precipitate with barium chloride?'),
      [same('Na₂SO₄'), same('CuSO₄'), same('NaCl'), same('Na₂CO₃')], 2,
      t('NaCl bilan Ba²⁺ va Cl⁻ erimaydigan modda hosil qilmaydi. Na₂SO₄, CuSO₄ va Na₂CO₃ esa BaSO₄ yoki BaCO₃ cho‘kmasini beradi.', 'NaCl с Ba²⁺ и Cl⁻ не образует нерастворимого вещества. Na₂SO₄, CuSO₄ и Na₂CO₃ дают осадки BaSO₄ или BaCO₃.', 'NaCl gives no insoluble substance with Ba²⁺ and Cl⁻. Na₂SO₄, CuSO₄ and Na₂CO₃ give BaSO₄ or BaCO₃ precipitates.')),
    hwChoice('hw2', t('Oq cho‘kmaga HCl qo‘shildi va u erimadi. Bu nimani anglatadi?', 'К белому осадку добавили HCl, и он не растворился. Что это означает?', 'HCl was added to a white precipitate and it did not dissolve. What does this mean?'),
      [t('Cho‘kma BaSO₄ bo‘lishi mumkin', 'Осадок может быть BaSO₄', 'The precipitate may be BaSO₄'), t('Cho‘kma aniq BaCO₃', 'Осадок точно BaCO₃', 'The precipitate is definitely BaCO₃'), t('Eritmada sulfat yo‘q', 'В растворе нет сульфата', 'There is no sulfate in the solution'), t('Cho‘kma AgCl', 'Осадок — AgCl', 'The precipitate is AgCl')], 0,
      t('Erimaydigan oq cho‘kma sulfat (BaSO₄) bo‘lishi mumkin. Karbonat kislotada eriydi, shuning uchun u bu holda chiqmaydi.', 'Нерастворимый белый осадок может быть сульфатом (BaSO₄). Карбонат в кислоте растворяется, поэтому он исключён.', 'An insoluble white precipitate may be sulfate (BaSO₄). Carbonate would dissolve in acid, so it is ruled out.')),
    hwNumber('hw3', t('0,05 mol Na₂SO₄ bariy xlorid bilan to‘liq reaksiyaga kirishsa, necha gramm BaSO₄ cho‘kadi? M(BaSO₄) = 233 g/mol.', 'Сколько граммов BaSO₄ выпадет, если 0,05 моль Na₂SO₄ полностью прореагирует с BaCl₂? M(BaSO₄) = 233 г/моль.', 'How many grams of BaSO₄ precipitate when 0.05 mol of Na₂SO₄ reacts completely with BaCl₂? M(BaSO₄) = 233 g/mol.'),
      11.65, 'g', 0.1, t('n(BaSO₄) = n(Na₂SO₄) = 0,05 mol. m = n · M = 0,05 · 233 = 11,65 g.', 'n(BaSO₄) = n(Na₂SO₄) = 0,05 моль. m = n · M = 0,05 · 233 = 11,65 г.', 'n(BaSO₄) = n(Na₂SO₄) = 0.05 mol. m = n · M = 0.05 · 233 = 11.65 g.')),
    hwNumber('hw4', t('0,1 mol Na₂CO₃ bariy xlorid bilan to‘liq reaksiyaga kirishsa, necha gramm BaCO₃ hosil bo‘ladi? M(BaCO₃) = 197 g/mol.', 'Сколько граммов BaCO₃ образуется, если 0,1 моль Na₂CO₃ полностью прореагирует с BaCl₂? M(BaCO₃) = 197 г/моль.', 'How many grams of BaCO₃ form when 0.1 mol of Na₂CO₃ reacts completely with BaCl₂? M(BaCO₃) = 197 g/mol.'),
      19.7, 'g', 0.1, t('Ba²⁺ + CO₃²⁻ → BaCO₃↓: n(BaCO₃) = n(Na₂CO₃) = 0,1 mol. m = 0,1 · 197 = 19,7 g.', 'Ba²⁺ + CO₃²⁻ → BaCO₃↓: n(BaCO₃) = n(Na₂CO₃) = 0,1 моль. m = 0,1 · 197 = 19,7 г.', 'Ba²⁺ + CO₃²⁻ → BaCO₃↓: n(BaCO₃) = n(Na₂CO₃) = 0.1 mol. m = 0.1 · 197 = 19.7 g.')),
    hwOpen('hw5', t('Nega CuSO₄ eritmasiga BaCl₂ qo‘shilganda oq cho‘kma hosil bo‘ladi, lekin eritma ko‘k rangligicha qoladi?', 'Почему при добавлении BaCl₂ к раствору CuSO₄ выпадает белый осадок, но раствор остаётся синим?', 'Why does a white precipitate form when BaCl₂ is added to a CuSO₄ solution, but the solution stays blue?'),
      t(
        'SO₄²⁻ ionlari Ba²⁺ bilan birikib erimaydigan BaSO₄ ni hosil qiladi, shuning uchun u cho‘kmaga tushadi. Cu²⁺ ionlari bariy bilan reaksiyaga kirishmaydi (CuCl₂ eriydi), shuning uchun ular eritmada qoladi va ko‘k rangni saqlaydi.',
        'Ионы SO₄²⁻ соединяются с Ba²⁺ в нерастворимый BaSO₄, который выпадает в осадок. Ионы Cu²⁺ с барием не реагируют (CuCl₂ растворим), поэтому остаются в растворе и сохраняют синий цвет.',
        'The SO₄²⁻ ions combine with Ba²⁺ into insoluble BaSO₄, which precipitates. The Cu²⁺ ions do not react with barium (CuCl₂ is soluble), so they stay in solution and keep the blue colour.',
      )),
  ],
}
