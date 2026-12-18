/**
 * Grade-9 lab 6 — Iron(II) and iron(III) ions:
 * 1) FeSO₄ + NaOH → Fe(OH)₂↓ (whitish-green); 2) FeCl₃ + NaOH → Fe(OH)₃↓ (red-brown);
 * 3) FeCl₃ + KSCN → blood-red Fe(SCN)₃; 4) control: FeSO₄ + KSCN stays pale green (no red colour).
 * Honest limit: the browning of Fe(OH)₂ in air (4Fe(OH)₂ + O₂ + 2H₂O → 4Fe(OH)₃) is not a reaction in the engine,
 * so it is described in the text only.
 * Reactions: 'g9-feso4-naoh', 'g9-fecl3-naoh', 'g9-fecl3-kscn'.
 */
import type { Lesson } from '../../../contracts/types'
import { hwChoice, hwNumber, hwOpen, PPE_BENCH, ppeStep, q, quizStep, rackWithTubes, same, step, t } from '../lessons/intro-kit'
import { F_CONC, F_MASS, F_N_MASS } from './kit'

export const ironIons: Lesson = {
  id: 'g9-iron-ions',
  order: 6,
  grade: 9,
  title: t('Temir ionlarini aniqlash', 'Обнаружение ионов железа', 'Detecting iron ions'),
  summary: t(
    'Temir(II) va temir(III) ionlarini ishqor va kaliy rodanid bilan sinab, ularni cho‘kma rangi va eritma rangi bo‘yicha ajratasiz.',
    'Испытывая ионы железа(II) и железа(III) щёлочью и роданидом калия, отличаете их по цвету осадка и раствора.',
    'Test iron(II) and iron(III) ions with an alkali and potassium thiocyanate and tell them apart by the colour of the precipitate and the solution.',
  ),
  goals: [
    t('Fe²⁺ va Fe³⁺ ionlariga sifat reaksiyalarini bajarish', 'Выполнять качественные реакции на ионы Fe²⁺ и Fe³⁺', 'Carry out qualitative tests for Fe²⁺ and Fe³⁺ ions'),
    t('Ishqor bilan hosil bo‘lgan gidroksidlar cho‘kmasi rangini solishtirish', 'Сравнивать цвета осадков гидроксидов железа', 'Compare the colours of the iron hydroxide precipitates'),
    t('Fe³⁺ ni kaliy rodanid bilan aniqlash', 'Обнаруживать Fe³⁺ роданидом калия', 'Detect Fe³⁺ with potassium thiocyanate'),
  ],
  durationMin: 20,
  level: 'basic',
  theory: [
    t(
      '**Ikki xil temir ioni.** Temir ikki valentli bo‘lishi mumkin: **Fe²⁺** (temir(II)) va **Fe³⁺** (temir(III)). Temir(II) tuzlarining eritmasi och yashil, temir(III) tuzlariniki sariq-qo‘ng‘ir rangli. Rangga qarab ionni taxmin qilish mumkin, lekin aniqlash uchun reaksiyalar kerak.',
      '**Два вида ионов железа.** Железо может быть двухвалентным **Fe²⁺** (железо(II)) и трёхвалентным **Fe³⁺** (железо(III)). Растворы солей железа(II) бледно-зелёные, солей железа(III) — жёлто-бурые. По цвету можно предположить ион, но для уверенности нужны реакции.',
      '**Two kinds of iron ions.** Iron can be divalent **Fe²⁺** (iron(II)) or trivalent **Fe³⁺** (iron(III)). Iron(II) salt solutions are pale green, iron(III) salt solutions yellow-brown. The colour suggests the ion, but reactions are needed to be sure.',
    ),
    t(
      '**Ishqor bilan cho‘kma.** Fe²⁺ + 2OH⁻ → Fe(OH)₂↓ — oqish-yashil iviqsimon cho‘kma. Fe³⁺ + 3OH⁻ → Fe(OH)₃↓ — qizg‘ish-qo‘ng‘ir cho‘kma, zang rangida. Havoda Fe(OH)₂ kislorod ta’sirida asta-sekin Fe(OH)₃ ga aylanadi: 4Fe(OH)₂ + O₂ + 2H₂O → 4Fe(OH)₃↓.',
      '**Осадки со щёлочью.** Fe²⁺ + 2OH⁻ → Fe(OH)₂↓ — белёсо-зелёный студенистый осадок. Fe³⁺ + 3OH⁻ → Fe(OH)₃↓ — красно-бурый осадок цвета ржавчины. На воздухе Fe(OH)₂ под действием кислорода постепенно превращается в Fe(OH)₃: 4Fe(OH)₂ + O₂ + 2H₂O → 4Fe(OH)₃↓.',
      '**Precipitates with an alkali.** Fe²⁺ + 2OH⁻ → Fe(OH)₂↓ is a whitish-green, jelly-like precipitate. Fe³⁺ + 3OH⁻ → Fe(OH)₃↓ is a red-brown precipitate, the colour of rust. In air, oxygen slowly turns Fe(OH)₂ into Fe(OH)₃: 4Fe(OH)₂ + O₂ + 2H₂O → 4Fe(OH)₃↓.',
    ),
    t(
      '**Rodanid bilan qon-qizil rang.** Fe³⁺ ionlari kaliy rodanid KSCN bilan qon-qizil Fe(SCN)₃ hosil qiladi: Fe³⁺ + 3SCN⁻ → Fe(SCN)₃. Rang juda kuchli: Fe³⁺ ning oz miqdori ham aniqlanadi. Fe²⁺ esa bunday rang bermaydi, shuning uchun bu reaksiya ionlarni ajratishga yordam beradi.',
      '**Кроваво-красная окраска с роданидом.** Ионы Fe³⁺ с роданидом калия KSCN дают кроваво-красный Fe(SCN)₃: Fe³⁺ + 3SCN⁻ → Fe(SCN)₃. Окраска очень сильная: заметно даже малое количество Fe³⁺. Ионы Fe²⁺ такой окраски не дают, поэтому реакция помогает различить ионы.',
      '**A blood-red colour with thiocyanate.** Fe³⁺ ions form blood-red Fe(SCN)₃ with potassium thiocyanate KSCN: Fe³⁺ + 3SCN⁻ → Fe(SCN)₃. The colour is very strong: even a small amount of Fe³⁺ is clearly seen. Fe²⁺ gives no such colour, so this reaction helps tell the ions apart.',
    ),
    t(
      '**Bu darsda.** Stendda faqat tomizilgan reaksiyalar ko‘rinadi. Oqish-yashil Fe(OH)₂ ning havoda qo‘ng‘irlashi bu stendda ko‘rsatilmaydi: u darslikdagi ma’lumot, chunki bu jarayon soatlab davom etadi.',
      '**В этой работе.** На стенде видны только капельные реакции. Потемнение белёсо-зелёного Fe(OH)₂ на воздухе здесь не показано: это данные учебника, процесс идёт часами.',
      '**In this lab.** The bench shows only the drop reactions. The browning of whitish-green Fe(OH)₂ in air is not shown here: it is textbook data, as the process takes hours.',
    ),
  ],
  equations: [
    'FeSO₄ + 2NaOH → Fe(OH)₂↓ + Na₂SO₄',
    'FeCl₃ + 3NaOH → Fe(OH)₃↓ + 3NaCl',
    'FeCl₃ + 3KSCN → Fe(SCN)₃ + 3KCl',
    'Fe²⁺ + 2OH⁻ → Fe(OH)₂↓',
    'Fe³⁺ + 3OH⁻ → Fe(OH)₃↓',
    '4Fe(OH)₂ + O₂ + 2H₂O → 4Fe(OH)₃↓',
  ],
  bench: [
    ...PPE_BENCH,
    ...rackWithTubes(420, [
      { id: 'tube1', label: 'FeSO₄ 0,1 M', contents: [{ substance: 'feso4', ml: 2, molL: 0.1 }] },
      { id: 'tube2', label: 'FeCl₃ 0,1 M', contents: [{ substance: 'fecl3', ml: 2, molL: 0.1 }] },
      { id: 'tube3', label: 'FeCl₃ 0,1 M (2)', contents: [{ substance: 'fecl3', ml: 2, molL: 0.1 }] },
      { id: 'tube4', label: 'FeSO₄ 0,1 M (2)', contents: [{ substance: 'feso4', ml: 2, molL: 0.1 }] },
    ]),
    { id: 'bottleNaoh', kind: 'reagentBottle', x: 700, y: 610, label: 'NaOH 1 M', contents: [{ substance: 'naoh', ml: 50, molL: 1 }] },
    { id: 'dropperNaoh', kind: 'dropper', x: 790, y: 600 },
    { id: 'bottleKscn', kind: 'reagentBottle', x: 840, y: 610, label: 'KSCN 0,1 M', contents: [{ substance: 'kscn', ml: 50, molL: 0.1 }] },
    { id: 'dropperKscn', kind: 'dropper', x: 930, y: 600 },
  ],
  reagents: ['naoh', 'kscn', 'feso4', 'fecl3'],
  steps: [
    ppeStep(t(
      'NaOH o‘yuvchi. KSCN kislotalar bilan aralashsa, zaharli gaz ajralishi mumkin: KSCN ni hech qachon kislota bilan aralashtirmang.',
      'NaOH едкая. KSCN при смешении с кислотами может выделить ядовитый газ: никогда не смешивайте KSCN с кислотами.',
      'NaOH is corrosive. KSCN mixed with acids may release a toxic gas: never mix KSCN with acids.',
    )),
    step({
      id: 'inspect',
      title: t('Probirkalar va reaktivlarni ko‘zdan kechiring', 'Осмотрите пробирки и реактивы', 'Look at the tubes and reagents'),
      instruction: t('Kursorni probirkalar va shishalar ustiga olib boring va tarkibini o‘qing.', 'Наведите курсор на пробирки и склянки и прочитайте состав.', 'Hover over the tubes and bottles and read their contents.'),
      safety: [t('Reaktivlarni tatib ko‘rmang; ishqor va rodanidni teringizga tegizmang.', 'Не пробуйте реактивы на вкус; не допускайте попадания щёлочи и роданида на кожу.', 'Do not taste the reagents; keep the alkali and thiocyanate off your skin.')],
      hint: t('Temir(II) eritmasi och yashil, temir(III) eritmasi sariq-qo‘ng‘ir. Bu rang ko‘rinishi bilan ajratishga yordam beradi.', 'Раствор железа(II) бледно-зелёный, железа(III) — жёлто-бурый. Цвет помогает различать их.', 'The iron(II) solution is pale green, the iron(III) solution yellow-brown. The colour helps to tell them apart.'),
      observation: t(
        '1-probirkada FeSO₄ (och yashil), 2 va 3-da FeCl₃ (sariq-qo‘ng‘ir), 4-da FeSO₄. Shishalarda NaOH 1 M va KSCN 0,1 M.',
        'В 1-й пробирке FeSO₄ (бледно-зелёный), во 2-й и 3-й FeCl₃ (жёлто-бурый), в 4-й FeSO₄. В склянках NaOH 1 М и KSCN 0,1 М.',
        'Tube 1 holds FeSO₄ (pale green), tubes 2 and 3 FeCl₃ (yellow-brown), tube 4 FeSO₄. The bottles hold NaOH 1 M and KSCN 0.1 M.',
      ),
      goal: { type: 'inspect', kinds: ['testTube', 'reagentBottle'] },
    }),
    step({
      id: 'iron2-naoh',
      title: t('Temir(II) ga ishqor qo‘shing', 'Добавьте щёлочь к железу(II)', 'Add alkali to iron(II)'),
      instruction: t('NaOH tomizgichini to‘ldiring va 1-probirkadagi FeSO₄ ga 4 tomchi NaOH tomizing.', 'Наберите NaOH в пипетку и добавьте 4 капли NaOH в 1-ю пробирку с FeSO₄.', 'Fill the NaOH dropper and add 4 drops of NaOH to the FeSO₄ in tube 1.'),
      safety: [t('NaOH teriga tegsa, ko‘p suv bilan yuving; ko‘zga tushsa, 10 daqiqa yuving.', 'При попадании NaOH на кожу промойте большим количеством воды; если в глаза — 10 минут промывайте.', 'If NaOH touches your skin, rinse with plenty of water; if it gets in your eyes, rinse for 10 minutes.')],
      hint: t('Tomizgichni probirka og‘zidan biroz yuqorida tuting; tomchi eritma ichiga tushsin.', 'Держите пипетку чуть выше отверстия пробирки; капля должна попасть в раствор.', 'Hold the dropper just above the mouth of the tube; the drop should fall into the solution.'),
      observation: t(
        'Oqish-yashil, iviqsimon cho‘kma tushdi: Fe²⁺ + 2OH⁻ → Fe(OH)₂↓. Bu cho‘kma temir(II) ning belgisi. Havoda u asta-sekin qo‘ng‘irlashadi (darslik ma’lumoti).',
        'Выпал белёсо-зелёный студенистый осадок: Fe²⁺ + 2OH⁻ → Fe(OH)₂↓. Это признак железа(II). На воздухе он постепенно буреет (данные учебника).',
        'A whitish-green, jelly-like precipitate has formed: Fe²⁺ + 2OH⁻ → Fe(OH)₂↓. This is the sign of iron(II). In air it slowly turns brown (textbook data).',
      ),
      goal: { type: 'reaction', reaction: 'g9-feso4-naoh' },
    }),
    step({
      id: 'iron3-naoh',
      title: t('Temir(III) ga ishqor qo‘shing', 'Добавьте щёлочь к железу(III)', 'Add alkali to iron(III)'),
      instruction: t('NaOH tomizgichidan 2-probirkadagi FeCl₃ ga 4 tomchi NaOH tomizing va cho‘kma rangini 1-probirkadagi bilan solishtiring.', 'Пипеткой с NaOH добавьте 4 капли в 2-ю пробирку с FeCl₃ и сравните цвет осадка с осадком из 1-й пробирки.', 'With the NaOH dropper add 4 drops to the FeCl₃ in tube 2 and compare the colour of the precipitate with the one in tube 1.'),
      safety: [t('NaOH o‘yuvchi: tomchilatishda probirkani o‘zingizga qaratmang.', 'NaOH едкая: при добавлении не направляйте пробирку на себя.', 'NaOH is corrosive: do not point the tube at yourself while adding.')],
      hint: t('Cho‘kma tushgan joyda qizg‘ish-qo‘ng‘ir rang paydo bo‘ladi.', 'Там, где падают капли, появляется красно-бурый осадок.', 'A red-brown precipitate appears where the drops fall.'),
      observation: t(
        'Qizg‘ish-qo‘ng‘ir (zang rangidagi) iviqsimon cho‘kma tushdi: Fe³⁺ + 3OH⁻ → Fe(OH)₃↓. Fe(OH)₃ dagi cho‘kma rangi Fe(OH)₂ dan to‘qroq va qizilroq.',
        'Выпал красно-бурый (цвета ржавчины) студенистый осадок: Fe³⁺ + 3OH⁻ → Fe(OH)₃↓. Осадок Fe(OH)₃ заметно краснее и темнее, чем Fe(OH)₂.',
        'A red-brown, rust-coloured, jelly-like precipitate has formed: Fe³⁺ + 3OH⁻ → Fe(OH)₃↓. The Fe(OH)₃ precipitate is redder and darker than Fe(OH)₂.',
      ),
      goal: { type: 'reaction', reaction: 'g9-fecl3-naoh' },
    }),
    step({
      id: 'iron3-kscn',
      title: t('Temir(III) ni kaliy rodanid bilan sinang', 'Проверьте железо(III) роданидом калия', 'Test iron(III) with potassium thiocyanate'),
      instruction: t('KSCN tomizgichini to‘ldiring va 3-probirkadagi FeCl₃ ga 2 tomchi KSCN tomizing.', 'Наберите KSCN в пипетку и добавьте 2 капли в 3-ю пробирку с FeCl₃.', 'Fill the KSCN dropper and add 2 drops to the FeCl₃ in tube 3.'),
      safety: [t('KSCN zaharli: yutmang, teriga tegsa yuving. Kislota qo‘shmang.', 'KSCN ядовит: не глотайте, при попадании на кожу промойте. Кислоту не добавлять.', 'KSCN is poisonous: do not swallow it, rinse if it touches your skin. Do not add any acid.')],
      hint: t('Tomizgichni KSCN shishasida to‘ldiring, so‘ng 3-probirka ustida bosing. Rang darhol paydo bo‘lishi kerak.', 'Наберите KSCN из склянки, затем нажмите над 3-й пробиркой. Цвет должен появиться сразу.', 'Fill the dropper from the KSCN bottle, then click over tube 3. The colour should appear at once.'),
      observation: t(
        'Sariq eritma qon-qizil rangga kirdi: Fe³⁺ + 3SCN⁻ → Fe(SCN)₃. Temir(III) ionlari bor, bu Fe³⁺ ga eng sezgir reaksiyadir.',
        'Жёлтый раствор стал кроваво-красным: Fe³⁺ + 3SCN⁻ → Fe(SCN)₃. В растворе есть ионы железа(III) — это самая чувствительная реакция на Fe³⁺.',
        'The yellow solution turned blood red: Fe³⁺ + 3SCN⁻ → Fe(SCN)₃. Iron(III) ions are present — this is the most sensitive reaction for Fe³⁺.',
      ),
      goal: { type: 'reaction', reaction: 'g9-fecl3-kscn' },
    }),
    step({
      id: 'control',
      title: t('Nazorat: temir(II) ga KSCN qo‘shing', 'Контроль: добавьте KSCN к железу(II)', 'Control: add KSCN to iron(II)'),
      instruction: t('KSCN tomizgichi bilan 4-probirkadagi FeSO₄ ga 4 tomchi KSCN tomizing va rangni 3-probirka bilan solishtiring.', 'Пипеткой с KSCN добавьте 4 капли в 4-ю пробирку с FeSO₄ и сравните цвет с 3-й пробиркой.', 'With the KSCN dropper add 4 drops to the FeSO₄ in tube 4 and compare the colour with tube 3.'),
      safety: [t('KSCN ni kislotalardan uzoqda saqlang; to‘kilgan eritmani darhol artib oling.', 'Держите KSCN подальше от кислот; пролитый раствор сразу вытрите.', 'Keep KSCN away from acids; wipe up any spill at once.')],
      hint: t('Eritma rangiga qarang: qon-qizil rang paydo bo‘ladimi yoki yo‘qmi?', 'Посмотрите, появится ли кроваво-красный цвет.', 'Look whether a blood-red colour appears.'),
      observation: t(
        'Eritma och yashil qoldi: Fe²⁺ ionlari KSCN bilan qizil rang bermaydi. Shunday qilib, Fe²⁺ va Fe³⁺ KSCN bilan rang bo‘yicha farqlanadi.',
        'Раствор остался бледно-зелёным: ионы Fe²⁺ с KSCN красной окраски не дают. Значит, Fe²⁺ и Fe³⁺ различаются по реакции с KSCN.',
        'The solution stays pale green: Fe²⁺ ions give no red colour with KSCN. So Fe²⁺ and Fe³⁺ are told apart by their reaction with KSCN.',
      ),
      goal: { type: 'add', substance: 'kscn', to: 'testTube', minDrops: 4, target: 'tube4' },
    }),
    quizStep(t(
      'Ajoyib! Siz temir(II) va temir(III) ionlarini ishqor va rodanid bilan aniqladingiz: cho‘kma va rang ularni farqlashga yordam berdi.',
      'Отлично! Вы обнаружили ионы железа(II) и железа(III) щёлочью и роданидом: осадок и цвет помогли их различить.',
      'Great! You identified iron(II) and iron(III) ions with an alkali and thiocyanate: the precipitate and the colour helped tell them apart.',
    )),
  ],
  quiz: [
    q('q1', t('Qaysi ion eritmasi och yashil rangli?', 'Раствор какого иона бледно-зелёный?', 'Which ion gives a pale green solution?'),
      [same('Fe²⁺'), same('Fe³⁺'), same('Cu²⁺'), same('Ag⁺')], 0,
      t('Fe²⁺ eritmasi och yashil. Fe³⁺ sariq-qo‘ng‘ir, Cu²⁺ ko‘k, Ag⁺ rangsiz.', 'Раствор Fe²⁺ бледно-зелёный. Fe³⁺ жёлто-бурый, Cu²⁺ синий, Ag⁺ бесцветный.', 'Fe²⁺ solution is pale green. Fe³⁺ is yellow-brown, Cu²⁺ blue, Ag⁺ colourless.')),
    q('q2', t('Fe³⁺ ionlari NaOH bilan qanday cho‘kma beradi?', 'Какой осадок дают ионы Fe³⁺ с NaOH?', 'What precipitate do Fe³⁺ ions give with NaOH?'),
      [t('Qizg‘ish-qo‘ng‘ir Fe(OH)₃', 'Красно-бурый Fe(OH)₃', 'Red-brown Fe(OH)₃'), t('Oq BaSO₄', 'Белый BaSO₄', 'White BaSO₄'), t('Ko‘k Cu(OH)₂', 'Синий Cu(OH)₂', 'Blue Cu(OH)₂'), t('Sariq AgI', 'Жёлтый AgI', 'Yellow AgI')], 0,
      t('Fe³⁺ + 3OH⁻ → Fe(OH)₃↓: temir(III) gidroksid zang rangida.', 'Fe³⁺ + 3OH⁻ → Fe(OH)₃↓: гидроксид железа(III) цвета ржавчины.', 'Fe³⁺ + 3OH⁻ → Fe(OH)₃↓: iron(III) hydroxide has the colour of rust.')),
    q('q3', t('Fe³⁺ ionlariga xos qon-qizil rang beradigan reaktiv qaysi?', 'Какой реактив даёт с Fe³⁺ кроваво-красную окраску?', 'Which reagent gives a blood-red colour with Fe³⁺?'),
      [same('KSCN'), same('NaCl'), same('KBr'), same('Na₂SO₄')], 0,
      t('KSCN (kaliy rodanid) Fe³⁺ bilan Fe(SCN)₃ hosil qiladi — u qon-qizil.', 'KSCN (роданид калия) с Fe³⁺ даёт Fe(SCN)₃ — кроваво-красный.', 'KSCN (potassium thiocyanate) forms Fe(SCN)₃ with Fe³⁺, which is blood-red.')),
    q('q4', t('Nega KSCN FeSO₄ eritmasida qizil rang bermaydi?', 'Почему KSCN не даёт красной окраски с раствором FeSO₄?', 'Why does KSCN give no red colour with a FeSO₄ solution?'),
      [t('FeSO₄ da Fe²⁺ ioni bor, u Fe(SCN)₃ ni hosil qilmaydi', 'В FeSO₄ есть ион Fe²⁺, он не образует Fe(SCN)₃', 'FeSO₄ contains Fe²⁺, which does not form Fe(SCN)₃'), t('KSCN suvda erimaydi', 'KSCN не растворяется в воде', 'KSCN does not dissolve in water'), t('Eritmada kislota bor', 'В растворе есть кислота', 'The solution contains an acid'), t('Eritma qizdirilmagan', 'Раствор не нагревали', 'The solution was not heated')], 0,
      t('Qizil rang faqat Fe³⁺ ionlari bilan hosil bo‘ladi. Fe²⁺ esa bunday kompleks bermaydi.', 'Красная окраска возникает только с ионами Fe³⁺. Ионы Fe²⁺ такого комплекса не дают.', 'The red colour forms only with Fe³⁺ ions. Fe²⁺ does not give such a complex.')),
    q('q5', t('Havoda Fe(OH)₂ nimaga aylanadi?', 'Во что превращается Fe(OH)₂ на воздухе?', 'What does Fe(OH)₂ turn into in air?'),
      [same('Fe(OH)₃'), same('Fe'), same('FeSO₄'), same('H₂')], 0,
      t('Kislorod Fe(OH)₂ ni Fe(OH)₃ ga oksidlaydi: 4Fe(OH)₂ + O₂ + 2H₂O → 4Fe(OH)₃↓.', 'Кислород окисляет Fe(OH)₂ до Fe(OH)₃: 4Fe(OH)₂ + O₂ + 2H₂O → 4Fe(OH)₃↓.', 'Oxygen oxidises Fe(OH)₂ to Fe(OH)₃: 4Fe(OH)₂ + O₂ + 2H₂O → 4Fe(OH)₃↓.')),
  ],
  formulas: [F_CONC, F_N_MASS, F_MASS],
  homework: [
    hwChoice('hw1', t('Qaysi eritmada Fe³⁺ bo‘lsa, unga KSCN qo‘shilganda nima bo‘ladi?', 'Что будет, если к раствору с Fe³⁺ добавить KSCN?', 'What happens when KSCN is added to a solution containing Fe³⁺?'),
      [t('Qon-qizil rang paydo bo‘ladi', 'Появляется кроваво-красная окраска', 'A blood-red colour appears'), t('Oq cho‘kma tushadi', 'Выпадает белый осадок', 'A white precipitate forms'), t('Ko‘k rang paydo bo‘ladi', 'Появляется синяя окраска', 'A blue colour appears'), t('Gaz ajraladi', 'Выделяется газ', 'A gas is released')], 0,
      t('Fe³⁺ + 3SCN⁻ → Fe(SCN)₃: qon-qizil kompleks hosil bo‘ladi.', 'Fe³⁺ + 3SCN⁻ → Fe(SCN)₃: образуется кроваво-красный комплекс.', 'Fe³⁺ + 3SCN⁻ → Fe(SCN)₃: a blood-red complex forms.')),
    hwChoice('hw2', t('Fe(OH)₂ va Fe(OH)₃ cho‘kmalarining ranglari qanday?', 'Каковы цвета осадков Fe(OH)₂ и Fe(OH)₃?', 'What are the colours of the Fe(OH)₂ and Fe(OH)₃ precipitates?'),
      [t('Oqish-yashil va qizg‘ish-qo‘ng‘ir', 'Белёсо-зелёный и красно-бурый', 'Whitish-green and red-brown'), t('Ikkisi ham oq', 'Оба белые', 'Both white'), t('Ikkisi ham qora', 'Оба чёрные', 'Both black'), t('Oq va ko‘k', 'Белый и синий', 'White and blue')], 0,
      t('Fe(OH)₂ oqish-yashil, Fe(OH)₃ qizg‘ish-qo‘ng‘ir. Ularning rangi temir ionining valentligiga bog‘liq.', 'Fe(OH)₂ белёсо-зелёный, Fe(OH)₃ красно-бурый. Их цвет зависит от валентности железа.', 'Fe(OH)₂ is whitish-green, Fe(OH)₃ red-brown. Their colour depends on the valency of the iron.')),
    hwNumber('hw3', t('50 ml 0,1 mol/l FeCl₃ eritmasi NaOH bilan to‘liq reaksiyaga kirishsa, necha gramm Fe(OH)₃ cho‘kadi? M(Fe(OH)₃) = 107 g/mol.', 'Сколько граммов Fe(OH)₃ выпадет, если 50 мл раствора FeCl₃ с концентрацией 0,1 моль/л полностью прореагируют с NaOH? M(Fe(OH)₃) = 107 г/моль.', 'How many grams of Fe(OH)₃ precipitate when 50 mL of 0.1 mol/L FeCl₃ reacts completely with NaOH? M(Fe(OH)₃) = 107 g/mol.'),
      0.535, 'g', 0.01, t('n(FeCl₃) = c · V = 0,1 · 0,05 = 0,005 mol = n(Fe(OH)₃). m = n · M = 0,005 · 107 = 0,535 g.', 'n(FeCl₃) = c · V = 0,1 · 0,05 = 0,005 моль = n(Fe(OH)₃). m = n · M = 0,005 · 107 = 0,535 г.', 'n(FeCl₃) = c · V = 0.1 · 0.05 = 0.005 mol = n(Fe(OH)₃). m = n · M = 0.005 · 107 = 0.535 g.')),
    hwNumber('hw4', t('100 ml 0,1 mol/l FeSO₄ eritmasini Fe(OH)₂ holida to‘liq cho‘ktirish uchun necha mol NaOH kerak?', 'Сколько моль NaOH нужно, чтобы полностью осадить Fe(OH)₂ из 100 мл раствора FeSO₄ с концентрацией 0,1 моль/л?', 'How many moles of NaOH are needed to precipitate all of the Fe(OH)₂ from 100 mL of 0.1 mol/L FeSO₄?'),
      0.02, 'mol', 0.001, t('n(FeSO₄) = c · V = 0,1 · 0,1 = 0,01 mol. Fe²⁺ + 2OH⁻ → Fe(OH)₂: n(NaOH) = 2 · 0,01 = 0,02 mol.', 'n(FeSO₄) = c · V = 0,1 · 0,1 = 0,01 моль. Fe²⁺ + 2OH⁻ → Fe(OH)₂: n(NaOH) = 2 · 0,01 = 0,02 моль.', 'n(FeSO₄) = c · V = 0.1 · 0.1 = 0.01 mol. Fe²⁺ + 2OH⁻ → Fe(OH)₂: n(NaOH) = 2 · 0.01 = 0.02 mol.')),
    hwOpen('hw5', t('Ikki noma’lum eritma berilgan: biri Fe²⁺, ikkinchisi Fe³⁺ tuzi. Ularni qanday farqlaysiz? Tushuntiring.', 'Даны два неизвестных раствора: один содержит ион Fe²⁺, другой — Fe³⁺. Как вы их различите? Объясните.', 'Two unknown solutions are given: one contains Fe²⁺ ions, the other Fe³⁺ ions. How would you tell them apart? Explain.'),
      t(
        'Har ikkala eritmaga KSCN qo‘shaman: Fe³⁺ bo‘lsa qon-qizil rang paydo bo‘ladi, Fe²⁺ bo‘lsa rang o‘zgarmaydi. Qo‘shimcha ravishda NaOH qo‘shaman: Fe²⁺ oqish-yashil Fe(OH)₂ cho‘kmasini, Fe³⁺ esa qizg‘ish-qo‘ng‘ir Fe(OH)₃ cho‘kmasini beradi.',
        'К обоим растворам добавлю KSCN: если есть Fe³⁺, появится кроваво-красная окраска, при Fe²⁺ окраска не изменится. Кроме того, добавлю NaOH: Fe²⁺ даст белёсо-зелёный осадок Fe(OH)₂, а Fe³⁺ — красно-бурый осадок Fe(OH)₃.',
        'I would add KSCN to both solutions: if Fe³⁺ is present a blood-red colour appears, while Fe²⁺ leaves the colour unchanged. I would also add NaOH: Fe²⁺ gives a whitish-green Fe(OH)₂ precipitate, Fe³⁺ a red-brown Fe(OH)₃ precipitate.',
      )),
  ],
}
