/**
 * Grade-8 lab 2 — Making bases and their properties:
 * 1) alkali + phenolphthalein → crimson; 2) neutralisation with HCl (20 drops of 1 mol/L = 1 mL of 1 mol/L NaOH);
 * 3) Cu(OH)₂ precipitated from CuSO₄ + NaOH (8 drops of 1 mol/L = 0.4 mmol NaOH for 0.2 mmol CuSO₄);
 * 4) Cu(OH)₂ heated in a blue flame → black CuO. Core reactions only (hcl-naoh-neutralization, cuso4-naoh-precipitation,
 * cuoh2-decomposition). Heating follows the grade-7 pattern: tube in the stand clamp, held with tongs.
 */
import type { Lesson } from '../../../contracts/types'
import { fx, hwChoice, hwNumber, hwOpen, PPE_BENCH, ppeStep, q, quizStep, rackWithTubes, same, step, t } from '../lessons/intro-kit'
import { blueFlameStep, burnerOffStep, lightBurnerStep } from '../lessons/grade7-burner'

export const bases: Lesson = {
  id: 'g8-bases',
  order: 2,
  grade: 8,
  title: t('Asoslarning olinishi va xossalari', 'Получение и свойства оснований', 'Making bases and their properties'),
  summary: t(
    'Ishqorni fenolftalein bilan sinab, kislota bilan neytrallaysiz; so‘ng mis(II) tuzidan Cu(OH)₂ cho‘ktirib, qizdirib CuO olasiz.',
    'Испытаете щёлочь фенолфталеином и нейтрализуете её кислотой; затем осадите Cu(OH)₂ из раствора соли меди(II) и нагреванием получите CuO.',
    'Test an alkali with phenolphthalein and neutralise it with an acid; then precipitate Cu(OH)₂ from a copper(II) salt and heat it to get CuO.',
  ),
  goals: [
    t('Ishqor eritmasining fenolftalein bilan rangini kuzatish', 'Наблюдать окраску щёлочи с фенолфталеином', 'Observe the colour of an alkali with phenolphthalein'),
    t('Neytrallanish reaksiyasini indikator orqali kuzatish', 'Наблюдать реакцию нейтрализации по индикатору', 'Follow a neutralisation reaction with an indicator'),
    t('Tuz eritmasidan asos cho‘ktirish va uni qizdirib oksidga aylantirish', 'Осадить основание из раствора соли и превратить его в оксид нагреванием', 'Precipitate a base from a salt solution and turn it into an oxide by heating'),
  ],
  durationMin: 25,
  level: 'basic',
  theory: [
    t(
      '**Asoslar** — suvdagi eritmasida OH⁻ ionlari hosil qiladigan moddalar. Suvda eriydigan asoslar **ishqorlar** deyiladi: NaOH → Na⁺ + OH⁻. Suvda erimaydigan asoslar (masalan, Cu(OH)₂) tuz eritmasiga ishqor qo‘shib cho‘ktiriladi.',
      '**Основания** — вещества, которые в водном растворе образуют ионы OH⁻. Растворимые в воде основания называют **щёлочами**: NaOH → Na⁺ + OH⁻. Нерастворимые основания (например, Cu(OH)₂) получают, добавляя щёлочь к раствору соли.',
      '**Bases** are substances that form OH⁻ ions in water. Water-soluble bases are called **alkalis**: NaOH → Na⁺ + OH⁻. Insoluble bases (for example Cu(OH)₂) are obtained by adding an alkali to a salt solution.',
    ),
    t(
      '**Indikator.** Fenolftalein ishqoriy muhitda (pH > 8,2) pushti-malina rangga kiradi, neytral va kislotali muhitda esa rangsiz. Shuning uchun u eritmada ishqor borligini ko‘rsatadi.',
      '**Индикатор.** Фенолфталеин в щелочной среде (pH > 8,2) становится малиновым, а в нейтральной и кислой — бесцветным. Поэтому он показывает наличие щёлочи в растворе.',
      '**Indicator.** Phenolphthalein turns pink-crimson in an alkaline medium (pH > 8.2) and stays colourless in neutral and acidic ones. So it shows whether an alkali is present.',
    ),
    t(
      '**Asos olish va qizdirish.** CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄: mis(II) ionlari OH⁻ bilan birikib, havorang cho‘kma hosil qiladi. Cu(OH)₂ ≈ 80 °C dan yuqorida qizdirilganda suvini yo‘qotadi va qora CuO ga aylanadi: Cu(OH)₂ → CuO + H₂O.',
      '**Получение основания и нагревание.** CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄: ионы меди(II) соединяются с OH⁻ и образуют голубой осадок. При нагревании выше ≈ 80 °C Cu(OH)₂ теряет воду и становится чёрным CuO: Cu(OH)₂ → CuO + H₂O.',
      '**Making a base and heating it.** CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄: copper(II) ions join OH⁻ ions and form a pale blue precipitate. Above about 80 °C Cu(OH)₂ loses water and turns into black CuO: Cu(OH)₂ → CuO + H₂O.',
    ),
    t(
      '**Neytrallanish va miqdorlar.** Ishqor va kislota 1 : 1 nisbatda reaksiyaga kirishadi: NaOH + HCl → NaCl + H₂O. 1 ml 1 mol/l NaOH (1 mmol) ni 1 mol/l HCl ning 20 tomchisi (1 ml) to‘liq neytrallaydi; 1 tomchi = 0,05 ml.',
      '**Нейтрализация и количества.** Щёлочь и кислота реагируют в соотношении 1 : 1: NaOH + HCl → NaCl + H₂O. 1 мл NaOH 1 моль/л (1 ммоль) полностью нейтрализуется 20 каплями (1 мл) HCl 1 моль/л; 1 капля = 0,05 мл.',
      '**Neutralisation and amounts.** An alkali and an acid react 1 : 1: NaOH + HCl → NaCl + H₂O. 1 mL of 1 mol/L NaOH (1 mmol) is completely neutralised by 20 drops (1 mL) of 1 mol/L HCl; 1 drop = 0.05 mL.',
    ),
  ],
  equations: ['NaOH → Na⁺ + OH⁻', 'NaOH + HCl → NaCl + H₂O', 'CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄', 'Cu(OH)₂ → CuO + H₂O'],
  bench: [
    ...PPE_BENCH,
    { id: 'stand', kind: 'retortStand', x: 330, y: 200 },
    { id: 'tube2', kind: 'testTube', x: 518, y: 374, attachedTo: { id: 'stand', anchor: 'clamp' }, label: 'CuSO₄ 0,1 M', contents: [{ substance: 'cuso4', ml: 2, molL: 0.1 }] },
    { id: 'burner', kind: 'bunsenBurner', x: 640, y: 600 },
    { id: 'igniter', kind: 'igniter', x: 770, y: 570 },
    { id: 'tongs', kind: 'tongs', x: 820, y: 520 },
    ...rackWithTubes(900, [{ id: 'tube1', label: 'NaOH 1 M', contents: [{ substance: 'naoh', ml: 1, molL: 1 }] }]),
    { id: 'bottleNaoh', kind: 'reagentBottle', x: 1160, y: 610, label: 'NaOH 1 M', contents: [{ substance: 'naoh', ml: 50, molL: 1 }] },
    { id: 'dropperNaoh', kind: 'dropper', x: 1250, y: 600 },
    { id: 'bottlePhph', kind: 'reagentBottle', x: 1300, y: 610, label: 'Fenolftalein', contents: [{ substance: 'phenolphthalein', ml: 50, molL: 0.03 }] },
    { id: 'dropperPhph', kind: 'dropper', x: 1390, y: 600 },
    { id: 'bottleHcl', kind: 'reagentBottle', x: 1440, y: 610, label: 'HCl 1 M', contents: [{ substance: 'hcl', ml: 50, molL: 1 }] },
    { id: 'dropperHcl', kind: 'dropper', x: 1530, y: 600 },
  ],
  reagents: ['naoh', 'hcl', 'phenolphthalein', 'cuso4'],
  steps: [
    ppeStep(t('NaOH va HCl o‘yuvchi: tomizgichni probirka ustida ehtiyotkorlik bilan bosing.', 'NaOH и HCl едкие: нажимайте пипетку над пробиркой осторожно.', 'NaOH and HCl are corrosive: press the dropper over the tube carefully.')),
    step({
      id: 'inspect',
      title: t('Reaktivlarni ko‘zdan kechiring', 'Осмотрите реактивы', 'Look at the reagents'),
      instruction: t('Probirka (1 — NaOH, 2 — CuSO₄ shtativda) va shishalar ustida kursorni ushlab, tarkibini o‘qing.', 'Наведите курсор на пробирки (1 — NaOH, 2 — CuSO₄ в штативе) и склянки и прочитайте их состав.', 'Hover over the tubes (1 — NaOH, 2 — CuSO₄ in the stand) and the bottles and read their contents.'),
      safety: [t('Ishqor va kislota shishalarini ochiq qoldirmang.', 'Не оставляйте склянки со щёлочью и кислотой открытыми.', 'Do not leave the alkali and acid bottles open.')],
      hint: t('Probirka shtativ qisqichida, shisha va tomizgichlar o‘ng tomonda.', 'Пробирка в лапке штатива, склянки и пипетки — справа.', 'The tube is in the stand clamp; the bottles and droppers are on the right.'),
      observation: t('1-probirkada 1 ml 1 mol/l NaOH (rangsiz, o‘yuvchi). Shtativdagi probirkada 2 ml 0,1 mol/l CuSO₄ — ko‘k eritma.', 'В 1-й пробирке 1 мл NaOH 1 моль/л (бесцветный, едкий). В пробирке в штативе 2 мл CuSO₄ 0,1 моль/л — голубой раствор.', 'Tube 1 holds 1 mL of 1 mol/L NaOH (colourless, corrosive). The tube in the stand holds 2 mL of 0.1 mol/L CuSO₄ — a blue solution.'),
      goal: { type: 'inspect', kinds: ['testTube', 'reagentBottle'] },
    }),
    step({
      id: 'indicator',
      title: t('Ishqorga fenolftalein qo‘shing', 'Добавьте фенолфталеин к щёлочи', 'Add phenolphthalein to the alkali'),
      instruction: t('Fenolftalein tomizgichini to‘ldiring va 1-probirkadagi NaOH ga 2 tomchi tomizing.', 'Наберите пипетку фенолфталеином и добавьте 2 капли в 1-ю пробирку с NaOH.', 'Fill the phenolphthalein dropper and add 2 drops to the NaOH in tube 1.'),
      safety: [
        t('Fenolftalein spirtli eritma — yutmang, teriga tegsa yuving.', 'Фенолфталеин — спиртовой раствор: не глотайте, при попадании на кожу промойте.', 'Phenolphthalein is an alcoholic solution — do not swallow it; rinse if it touches skin.'),
      ],
      hint: t('Tomizgichni fenolftalein shishasi ustida bosing, so‘ng probirka ustida bosing.', 'Нажмите пипеткой над склянкой с фенолфталеином, затем над пробиркой.', 'Click the dropper over the phenolphthalein bottle, then over the tube.'),
      observation: t('Eritma to‘q pushti-malina rangga kirdi — ishqoriy muhit (pH ≈ 14).', 'Раствор стал малиновым — щелочная среда (pH ≈ 14).', 'The solution turned crimson — an alkaline medium (pH ≈ 14).'),
      goal: { type: 'add', substance: 'phenolphthalein', to: 'testTube', minDrops: 2, target: 'tube1' },
    }),
    step({
      id: 'neutralise',
      title: t('Ishqorni kislota bilan neytrallang', 'Нейтрализуйте щёлочь кислотой', 'Neutralise the alkali with acid'),
      instruction: t('HCl tomizgichini to‘ldiring va 1-probirkaga bittadan tomchi tomizing — jami 20 tomchi.', 'Наберите пипетку HCl и добавляйте по одной капле в 1-ю пробирку — всего 20 капель.', 'Fill the HCl dropper and add one drop at a time to tube 1 — 20 drops in total.'),
      safety: [
        t('Kislota sachrasa, darhol ko‘p suv bilan yuving.', 'При брызгах кислоты сразу промойте большим количеством воды.', 'If acid splashes, rinse at once with plenty of water.'),
        t('Ishqor va kislota reaksiyasi issiqlik chiqaradi — tomchilab qo‘shing.', 'Реакция щёлочи с кислотой выделяет теплоту — добавляйте по каплям.', 'Alkali and acid give off heat — add them drop by drop.'),
      ],
      hint: t('20 tomchidan keyin rang keskin o‘zgaradi: pushti rang yo‘qoladi.', 'После 20 капель окраска резко меняется: розовый цвет исчезает.', 'After about 20 drops the colour changes sharply: the pink disappears.'),
      observation: t('Pushti rang yo‘qoldi — NaOH to‘liq neytrallandi: NaOH + HCl → NaCl + H₂O. Eritmada osh tuzi va suv bor.', 'Малиновая окраска исчезла — NaOH полностью нейтрализован: NaOH + HCl → NaCl + H₂O. В растворе поваренная соль и вода.', 'The pink colour has gone — the NaOH is completely neutralised: NaOH + HCl → NaCl + H₂O. The solution holds table salt and water.'),
      goal: { type: 'add', substance: 'hcl', to: 'testTube', minDrops: 20, target: 'tube1' },
    }),
    step({
      id: 'precipitate',
      title: t('Mis(II) tuzidan asos cho‘ktiring', 'Осадите основание из соли меди(II)', 'Precipitate a base from the copper(II) salt'),
      instruction: t('NaOH tomizgichini to‘ldiring va shtativdagi CuSO₄ probirkasiga 8 tomchi NaOH tomizing.', 'Наберите пипетку NaOH и добавьте 8 капель в пробирку CuSO₄ в штативе.', 'Fill the NaOH dropper and add 8 drops of NaOH to the CuSO₄ tube in the stand.'),
      safety: [
        t('NaOH ko‘zga tushsa, darhol ko‘p suv bilan yuving va o‘qituvchiga ayting.', 'Если NaOH попал в глаза, сразу промойте их большим количеством воды и сообщите учителю.', 'If NaOH gets in your eyes, rinse at once with plenty of water and tell your teacher.'),
      ],
      hint: t('Tomizgichni probirka og‘zidan biroz yuqorida tuting; 8 tomchi = 0,4 mmol NaOH (0,2 mmol CuSO₄ uchun yetarli).', 'Держите пипетку чуть выше отверстия пробирки; 8 капель = 0,4 ммоль NaOH (достаточно для 0,2 ммоль CuSO₄).', 'Hold the dropper just above the tube mouth; 8 drops = 0.4 mmol NaOH (enough for 0.2 mmol CuSO₄).'),
      observation: t('Tomchilar tushgan joyda havorang iviqsimon cho‘kma paydo bo‘ldi — mis(II) gidroksid Cu(OH)₂: CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄.', 'Там, куда упали капли, появился голубой студенистый осадок — гидроксид меди(II) Cu(OH)₂: CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄.', 'A pale blue, jelly-like precipitate appeared where the drops fell — copper(II) hydroxide Cu(OH)₂: CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄.'),
      goal: { type: 'add', substance: 'naoh', to: 'testTube', minDrops: 8, target: 'tube2' },
    }),
    lightBurnerStep(),
    blueFlameStep(),
    step({
      id: 'tongs',
      title: t('Probirkani qisqich bilan oling', 'Возьмите пробирку щипцами', 'Take the tube with the tongs'),
      instruction: t('Qisqichni shtativdagi probirkaga olib boring va tashlang — u probirkani ushlaydi. So‘ng probirkani shtativ qisqichidan oling.', 'Поднесите щипцы к пробирке в лапке штатива и отпустите — они захватят её. Затем выньте пробирку из лапки.', 'Bring the tongs to the tube in the stand clamp and drop them on it — they grip it. Then take the tube out of the clamp.'),
      safety: [t('Qizdiriladigan probirkani hech qachon qo‘l bilan ushlamang.', 'Нагреваемую пробирку никогда не держите рукой.', 'Never hold a test tube you are heating in your hand.')],
      hint: t('Qisqichni probirkaning yuqori qismiga tashlang.', 'Отпустите щипцы у верхней части пробирки.', 'Drop the tongs near the top of the tube.'),
      observation: t('Probirka qisqichda mahkam turibdi.', 'Пробирка надёжно держится в щипцах.', 'The tube is held firmly in the tongs.'),
      goal: { type: 'hold', kind: 'testTube', with: 'tongs' },
    }),
    step({
      id: 'heat',
      title: t('Cu(OH)₂ ni qizdiring', 'Нагрейте Cu(OH)₂', 'Heat the Cu(OH)₂'),
      instruction: t('Probirkani qisqichda tutib, ko‘k alanga uchida qizdiring — havorang cho‘kma qorayguncha.', 'Держа пробирку щипцами, нагревайте её в верхушке голубого пламени, пока голубой осадок не почернеет.', 'Holding the tube in the tongs, heat it at the tip of the blue flame until the pale blue precipitate turns black.'),
      safety: [t('Probirka og‘zini o‘zingizdan va boshqalardan uzoqqa qarating.', 'Направляйте отверстие пробирки от себя и от других.', 'Point the mouth of the tube away from yourself and others.')],
      hint: t('Probirka tagini alanga uchiga yaqinlashtiring. Kerak bo‘lsa vaqtni tezlashtiring.', 'Поднесите дно пробирки к верхушке пламени. При необходимости ускорьте время.', 'Bring the bottom of the tube to the tip of the flame. Speed time up if needed.'),
      observation: t('≈80 °C dan yuqorida Cu(OH)₂ qorayadi: Cu(OH)₂ → CuO + H₂O. Asos qizdirilganda suvini yo‘qotib, mis(II) oksidga aylandi.', 'Выше ≈80 °C Cu(OH)₂ чернеет: Cu(OH)₂ → CuO + H₂O. При нагревании основание теряет воду и превращается в оксид меди(II).', 'Above about 80 °C Cu(OH)₂ turns black: Cu(OH)₂ → CuO + H₂O. On heating the base loses water and becomes copper(II) oxide.'),
      goal: { type: 'reaction', reaction: 'cuoh2-decomposition' },
    }),
    burnerOffStep(t(
      'Gorelka o‘chdi. Qora CuO bilan probirkani shtativ qisqichiga qaytaring va sovishini kuting.',
      'Горелка погашена. Верните пробирку с чёрным CuO в лапку штатива и дайте ей остыть.',
      'The burner is off. Put the tube with the black CuO back in the stand clamp and let it cool.',
    )),
    quizStep(t(
      'Ajoyib! Siz ishqorning rangini, neytrallanishni va asosning olinishi hamda qizdirilganda parchalanishini kuzatdingiz.',
      'Отлично! Вы наблюдали окраску щёлочи, нейтрализацию, получение основания и его разложение при нагревании.',
      'Great! You observed the colour of an alkali, a neutralisation, and the preparation of a base and its decomposition on heating.',
    )),
  ],
  quiz: [
    q('q1', t('Ishqor nima?', 'Что такое щёлочь?', 'What is an alkali?'),
      [t('Suvda eriydigan asos (OH⁻ ionlari hosil qiladi)', 'Растворимое в воде основание (образует ионы OH⁻)', 'A water-soluble base (forms OH⁻ ions)'), t('H⁺ ionlari hosil qiluvchi modda', 'Вещество, образующее ионы H⁺', 'A substance that forms H⁺ ions'), t('Har qanday tuz', 'Любая соль', 'Any salt'), t('Har qanday oksid', 'Любой оксид', 'Any oxide')], 0,
      t('Ishqorlar suvda OH⁻ ionlari hosil qiladi: NaOH → Na⁺ + OH⁻.', 'Щёлочи в воде образуют ионы OH⁻: NaOH → Na⁺ + OH⁻.', 'Alkalis form OH⁻ ions in water: NaOH → Na⁺ + OH⁻.')),
    q('q2', t('Neytrallanish nuqtasida (pH ≈ 7) fenolftalein qanday rangda bo‘ladi?', 'Каким будет фенолфталеин в точке нейтрализации (pH ≈ 7)?', 'What colour is phenolphthalein at the neutralisation point (pH ≈ 7)?'),
      [t('Pushti-malina', 'Малиновым', 'Pink-crimson'), t('Rangsiz', 'Бесцветным', 'Colourless'), t('Qizil', 'Красным', 'Red'), t('Yashil', 'Зелёным', 'Green')], 1,
      t('Fenolftalein pH 8,2 dan past muhitda rangsiz. pH ≈ 7 da u rangsiz bo‘ladi.', 'Фенолфталеин при pH ниже 8,2 бесцветен. При pH ≈ 7 он бесцветен.', 'Phenolphthalein is colourless below pH 8.2. At pH ≈ 7 it is colourless.')),
    q('q3', t('Qaysi reaksiya bilan mis(II) gidroksid olinadi?', 'Какой реакцией получают гидроксид меди(II)?', 'Which reaction gives copper(II) hydroxide?'),
      [same('CuSO₄ + 2NaOH → Cu(OH)₂↓ + Na₂SO₄'), same('CuO + H₂ → Cu + H₂O'), same('Cu + 2HCl → CuCl₂ + H₂↑'), same('CuSO₄ + Zn → ZnSO₄ + Cu')], 0,
      t('Mis(II) ionlari NaOH dagi OH⁻ bilan birikib erimaydigan Cu(OH)₂ hosil qiladi.', 'Ионы меди(II) соединяются с OH⁻ из NaOH и образуют нерастворимый Cu(OH)₂.', 'Copper(II) ions join the OH⁻ of NaOH to form insoluble Cu(OH)₂.')),
    q('q4', t('Cu(OH)₂ qizdirilganda nimaga aylanadi?', 'Во что превращается Cu(OH)₂ при нагревании?', 'What does Cu(OH)₂ turn into on heating?'),
      [same('CuO + H₂O'), same('Cu + O₂'), same('CuSO₄ + H₂'), same('Cu₂O + H₂O₂')], 0,
      t('Cu(OH)₂ → CuO + H₂O: qora mis(II) oksid va suv hosil bo‘ladi.', 'Cu(OH)₂ → CuO + H₂O: образуются чёрный оксид меди(II) и вода.', 'Cu(OH)₂ → CuO + H₂O: black copper(II) oxide and water form.')),
    q('q5', t('1 ml 1 mol/l NaOH ni neytrallash uchun necha tomchi 1 mol/l HCl kerak? (1 tomchi = 0,05 ml)', 'Сколько капель HCl 1 моль/л нужно для нейтрализации 1 мл NaOH 1 моль/л? (1 капля = 0,05 мл)', 'How many drops of 1 mol/L HCl neutralise 1 mL of 1 mol/L NaOH? (1 drop = 0.05 mL)'),
      [same('5'), same('10'), same('20'), same('40')], 2,
      t('1 ml 1 mol/l NaOH = 1 mmol. 1 tomchi 1 mol/l HCl = 0,05 mmol. 1 : 1 nisbat: 1 : 0,05 = 20 tomchi.', '1 мл NaOH 1 моль/л = 1 ммоль. 1 капля HCl 1 моль/л = 0,05 ммоль. Соотношение 1 : 1: 1 : 0,05 = 20 капель.', '1 mL of 1 mol/L NaOH = 1 mmol. One drop of 1 mol/L HCl = 0.05 mmol. With a 1 : 1 ratio: 1 ÷ 0.05 = 20 drops.')),
  ],
  formulas: [
    fx('n = c · V', t(
      'n — modda miqdori (mol), c — molyar konsentratsiya (mol/l), V — eritma hajmi (l). 1 ml 1 mol/l NaOH: 1 · 0,001 = 0,001 mol = 1 mmol.',
      'n — количество вещества (моль), c — молярная концентрация (моль/л), V — объём раствора (л). 1 мл NaOH 1 моль/л: 1 · 0,001 = 0,001 моль = 1 ммоль.',
      'n — amount of substance (mol), c — molar concentration (mol/L), V — volume of solution (L). 1 mL of 1 mol/L NaOH: 1 · 0.001 = 0.001 mol = 1 mmol.',
    )),
    fx('n(HCl) = n(NaOH)', t(
      'Neytrallanish 1 : 1 nisbatda boradi: 1 mol NaOH ni 1 mol HCl to‘liq neytrallaydi va 1 mol NaCl hosil bo‘ladi.',
      'Нейтрализация идёт в соотношении 1 : 1: 1 моль NaOH полностью нейтрализуется 1 моль HCl с образованием 1 моль NaCl.',
      'Neutralisation is 1 : 1: 1 mol of NaOH is completely neutralised by 1 mol of HCl, giving 1 mol of NaCl.',
    )),
    fx('n = m / M', t(
      'n — modda miqdori (mol), m — massa (g), M — molyar massa (g/mol): M(NaOH) = 40, M(HCl) = 36,5, M(Cu(OH)₂) = 98, M(CuO) = 80 g/mol.',
      'n — количество вещества (моль), m — масса (г), M — молярная масса (г/моль): M(NaOH) = 40, M(HCl) = 36,5, M(Cu(OH)₂) = 98, M(CuO) = 80 г/моль.',
      'n — amount of substance (mol), m — mass (g), M — molar mass (g/mol): M(NaOH) = 40, M(HCl) = 36.5, M(Cu(OH)₂) = 98, M(CuO) = 80 g/mol.',
    )),
  ],
  homework: [
    hwChoice('hw1', t('Ishqor eritmasiga fenolftalein qo‘shilsa, qanday rang paydo bo‘ladi?', 'Какой цвет появится, если добавить фенолфталеин к раствору щёлочи?', 'What colour appears when phenolphthalein is added to an alkali solution?'),
      [t('Pushti-malina', 'Малиновый', 'Pink-crimson'), t('Rangsiz', 'Бесцветный', 'Colourless'), t('Yashil', 'Зелёный', 'Green'), t('Sariq', 'Жёлтый', 'Yellow')], 0,
      t('Fenolftalein ishqoriy muhitda (pH > 8,2) pushti-malina rangga kiradi.', 'Фенолфталеин в щелочной среде (pH > 8,2) становится малиновым.', 'Phenolphthalein turns pink-crimson in an alkaline medium (pH > 8.2).')),
    hwChoice('hw2', t('Qaysi modda asos hisoblanadi?', 'Какое вещество является основанием?', 'Which substance is a base?'),
      [same('Cu(OH)₂'), same('HCl'), same('NaCl'), same('CO₂')], 0,
      t('Cu(OH)₂ — metall gidroksidi, ya’ni asos. HCl — kislota, NaCl — tuz, CO₂ — kislotali oksid.', 'Cu(OH)₂ — гидроксид металла, то есть основание. HCl — кислота, NaCl — соль, CO₂ — кислотный оксид.', 'Cu(OH)₂ is a metal hydroxide, that is a base. HCl is an acid, NaCl a salt, CO₂ an acidic oxide.')),
    hwNumber('hw3', t('8 g NaOH ni to‘liq neytrallash uchun necha gramm HCl kerak? (M(NaOH) = 40 g/mol, M(HCl) = 36,5 g/mol)', 'Сколько граммов HCl нужно для полной нейтрализации 8 г NaOH? (M(NaOH) = 40 г/моль, M(HCl) = 36,5 г/моль)', 'How many grams of HCl are needed to neutralise 8 g of NaOH completely? (M(NaOH) = 40 g/mol, M(HCl) = 36.5 g/mol)'),
      7.3, 'g', 0.05, t('n(NaOH) = 8 / 40 = 0,2 mol; n(HCl) = 0,2 mol; m(HCl) = 0,2 · 36,5 = 7,3 g.', 'n(NaOH) = 8 / 40 = 0,2 моль; n(HCl) = 0,2 моль; m(HCl) = 0,2 · 36,5 = 7,3 г.', 'n(NaOH) = 8 / 40 = 0.2 mol; n(HCl) = 0.2 mol; m(HCl) = 0.2 · 36.5 = 7.3 g.')),
    hwNumber('hw4', t('19,6 g Cu(OH)₂ (M = 98 g/mol) qizdirilganda necha gramm CuO hosil bo‘ladi? (M(CuO) = 80 g/mol)', 'Сколько граммов CuO образуется при нагревании 19,6 г Cu(OH)₂ (M = 98 г/моль)? (M(CuO) = 80 г/моль)', 'How many grams of CuO form when 19.6 g of Cu(OH)₂ (M = 98 g/mol) is heated? (M(CuO) = 80 g/mol)'),
      16, 'g', 0.05, t('n(Cu(OH)₂) = 19,6 / 98 = 0,2 mol; n(CuO) = 0,2 mol; m(CuO) = 0,2 · 80 = 16 g.', 'n(Cu(OH)₂) = 19,6 / 98 = 0,2 моль; n(CuO) = 0,2 моль; m(CuO) = 0,2 · 80 = 16 г.', 'n(Cu(OH)₂) = 19.6 / 98 = 0.2 mol; n(CuO) = 0.2 mol; m(CuO) = 0.2 · 80 = 16 g.')),
    hwOpen('hw5', t('Nega neytrallanish vaqtida fenolftalein rangi yo‘qoladi? Tushuntiring.', 'Почему при нейтрализации пропадает окраска фенолфталеина? Объясните.', 'Why does the phenolphthalein colour disappear during neutralisation? Explain.'),
      t(
        'Ishqorning OH⁻ ionlari kislotaning H⁺ ionlari bilan reaksiyaga kirishib suv hosil qiladi (H⁺ + OH⁻ → H₂O). OH⁻ tugagach muhit neytral bo‘ladi (pH ≈ 7), fenolftalein esa pH 8,2 dan past muhitda rangsiz.',
        'Ионы OH⁻ щёлочи реагируют с ионами H⁺ кислоты с образованием воды (H⁺ + OH⁻ → H₂O). Когда OH⁻ заканчиваются, среда становится нейтральной (pH ≈ 7), а фенолфталеин при pH ниже 8,2 бесцветен.',
        'The OH⁻ ions of the alkali react with the H⁺ ions of the acid to form water (H⁺ + OH⁻ → H₂O). When the OH⁻ ions run out, the medium becomes neutral (pH ≈ 7), and phenolphthalein is colourless below pH 8.2.',
      )),
  ],
}
