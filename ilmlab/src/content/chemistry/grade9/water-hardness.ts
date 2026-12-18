/**
 * Grade-9 lab 7 (optional) — Water hardness:
 * 1) permanent hardness: CaCl₂ + Na₂CO₃ → CaCO₃↓ (soda softens the water; 'g9-cacl2-na2co3');
 * 2) control: distilled water with soda stays clear (no Ca²⁺);
 * 3) temporary hardness: Ca(HCO₃)₂ boiled → CaCO₃↓ + CO₂↑ ('g9-cahco32-heat', gradual from 80 °C).
 * Honest limit: the bench gives only qualitative tests; real hardness is measured by titration, which is not modelled.
 * The CO₂ from the boiled tube stays in the tube (no delivery tube), so it is not tested with limewater here.
 */
import type { Lesson } from '../../../contracts/types'
import { burnerOffStep, blueFlameStep, lightBurnerStep } from '../lessons/grade7-burner'
import { hwChoice, hwNumber, hwOpen, PPE_BENCH, ppeStep, q, quizStep, rackWithTubes, same, step, t } from '../lessons/intro-kit'
import { F_CONC, F_MASS, F_N_MASS } from './kit'

export const waterHardness: Lesson = {
  id: 'g9-water-hardness',
  order: 7,
  grade: 9,
  title: t('Suvning qattiqligi', 'Жёсткость воды', 'Water hardness'),
  summary: t(
    'Qattiq suvdagi Ca²⁺ ionlarini soda bilan cho‘ktirasiz va qaynatish vaqtinchalik qattiqlikni qanday yo‘qotishini ko‘rasiz.',
    'Вы осадите ионы Ca²⁺ содой и увидите, как кипячение убирает временную жёсткость.',
    'You will precipitate Ca²⁺ ions from hard water with soda and see how boiling removes temporary hardness.',
  ),
  goals: [
    t('Doimiy va vaqtinchalik qattiqlikni ajratish', 'Различать постоянную и временную жёсткость', 'Tell permanent and temporary hardness apart'),
    t('Soda bilan Ca²⁺ ionlarini cho‘ktirish', 'Осадить ионы Ca²⁺ содой', 'Precipitate Ca²⁺ ions with soda'),
    t('Ca(HCO₃)₂ ni qizdirib CaCO₃ cho‘kmasini olish', 'Нагреванием Ca(HCO₃)₂ получить осадок CaCO₃', 'Heat Ca(HCO₃)₂ to obtain a CaCO₃ precipitate'),
  ],
  durationMin: 20,
  level: 'basic',
  theory: [
    t(
      '**Suvning qattiqligi.** Tabiiy suvda erigan **Ca²⁺** va **Mg²⁺** ionlari suvni qattiq qiladi. Qattiq suvda sovun yaxshi ko‘pirmaydi, qozonlarda esa qattiq qatlam — quyqa hosil bo‘ladi.',
      '**Жёсткость воды.** Растворённые в природной воде ионы **Ca²⁺** и **Mg²⁺** делают воду жёсткой. В жёсткой воде мыло плохо пенится, а в котлах образуется накипь.',
      '**Water hardness.** Dissolved **Ca²⁺** and **Mg²⁺** ions make natural water hard. In hard water soap does not lather well, and scale forms in kettles and boilers.',
    ),
    t(
      '**Vaqtinchalik qattiqlik.** Kalsiy gidrokarbonat Ca(HCO₃)₂ qaynatilganda parchalanadi va erimaydigan CaCO₃ cho‘kmasi (quyqa) hosil bo‘ladi: Ca(HCO₃)₂ → CaCO₃↓ + CO₂↑ + H₂O. Shuning uchun bu qattiqlik **vaqtinchalik** deyiladi: qaynatish bilan yo‘qoladi.',
      '**Временная жёсткость.** Гидрокарбонат кальция Ca(HCO₃)₂ при кипячении разлагается, и выпадает нерастворимый осадок CaCO₃: Ca(HCO₃)₂ → CaCO₃↓ + CO₂↑ + H₂O. Поэтому её называют **временной**: кипячение её устраняет.',
      '**Temporary hardness.** Calcium hydrogencarbonate Ca(HCO₃)₂ breaks down on boiling and an insoluble CaCO₃ precipitate forms: Ca(HCO₃)₂ → CaCO₃↓ + CO₂↑ + H₂O. That is why this hardness is called **temporary**: boiling removes it.',
    ),
    t(
      '**Doimiy qattiqlik.** CaCl₂ kabi tuzlar qaynatilganda yo‘qolmaydi, shuning uchun bu **doimiy qattiqlik** deyiladi. Uni soda Na₂CO₃ yordamida yumshatish mumkin: Ca²⁺ ionlari erimaydigan CaCO₃ bo‘lib cho‘kadi: CaCl₂ + Na₂CO₃ → CaCO₃↓ + 2NaCl. Ca²⁺ bo‘lmagan toza suvda soda hech qanday cho‘kma bermaydi.',
      '**Постоянная жёсткость.** Соли вроде CaCl₂ при кипячении не исчезают, поэтому её называют **постоянной**. Её можно смягчить содой Na₂CO₃: ионы Ca²⁺ выпадают в виде нерастворимого CaCO₃: CaCl₂ + Na₂CO₃ → CaCO₃↓ + 2NaCl. В чистой воде без Ca²⁺ сода осадка не даёт.',
      '**Permanent hardness.** Salts such as CaCl₂ do not disappear on boiling, so this is called **permanent** hardness. Soda Na₂CO₃ can soften it: Ca²⁺ ions precipitate as insoluble CaCO₃: CaCl₂ + Na₂CO₃ → CaCO₃↓ + 2NaCl. Soda gives no precipitate in pure water, which has no Ca²⁺.',
    ),
    t(
      '**Bu darsda.** Stendda ikki xil qattiq suv modeli bor: 1-probirkada CaCl₂ (doimiy qattiqlik), 2-da Ca(HCO₃)₂ (vaqtinchalik qattiqlik), 3-da distillangan suv (nazorat). Haqiqiy qattiqlikni titrlash bilan o‘lchash kerak; bu stendda faqat sifat sinovi ko‘rsatiladi.',
      '**В этой работе.** На стенде две модели жёсткой воды: в 1-й пробирке CaCl₂ (постоянная жёсткость), во 2-й Ca(HCO₃)₂ (временная жёсткость), в 3-й дистиллированная вода (контроль). Точную жёсткость измеряют титрованием; на стенде показан только качественный опыт.',
      '**In this lab.** The bench has two models of hard water: tube 1 holds CaCl₂ (permanent hardness), tube 2 Ca(HCO₃)₂ (temporary hardness), and tube 3 distilled water (control). Exact hardness is measured by titration; the bench shows only a qualitative test.',
    ),
  ],
  equations: [
    'CaCl₂ + Na₂CO₃ → CaCO₃↓ + 2NaCl',
    'Ca(HCO₃)₂ → CaCO₃↓ + CO₂↑ + H₂O',
    'Ca²⁺ + CO₃²⁻ → CaCO₃↓',
  ],
  bench: [
    ...PPE_BENCH,
    ...rackWithTubes(420, [
      { id: 'tube1', label: 'CaCl₂ 0,1 M', contents: [{ substance: 'cacl2', ml: 2, molL: 0.1 }] },
      { id: 'tube2', label: 'Ca(HCO₃)₂ 0,05 M', contents: [{ substance: 'cahco32', ml: 2, molL: 0.05 }] },
      { id: 'tube3', label: 'H₂O (nazorat)', contents: [{ substance: 'water', ml: 2 }] },
    ]),
    { id: 'bottleNa2co3', kind: 'reagentBottle', x: 700, y: 610, label: 'Na₂CO₃ 0,1 M', contents: [{ substance: 'na2co3', ml: 50, molL: 0.1 }] },
    { id: 'dropperNa2co3', kind: 'dropper', x: 790, y: 600 },
    { id: 'burner', kind: 'bunsenBurner', x: 1010, y: 600 },
    { id: 'igniter', kind: 'igniter', x: 1130, y: 570 },
    { id: 'tongs', kind: 'tongs', x: 1180, y: 520 },
  ],
  reagents: ['na2co3', 'cacl2', 'cahco32', 'water'],
  steps: [
    ppeStep(t(
      'Soda eritmasi ko‘zni tirnaydi va qizdirilgan probirka kuydiradi: ko‘zoynak va qo‘lqop shart, probirka og‘zini o‘zingizga qaratmang.',
      'Раствор соды раздражает глаза, а нагретая пробирка обжигает: очки и перчатки обязательны, отверстие пробирки не направляйте на себя.',
      'Soda solution irritates the eyes, and a heated tube burns: goggles and gloves are essential, and never point the tube mouth at yourself.',
    )),
    step({
      id: 'inspect',
      title: t('Probirkalar va reaktivlarni ko‘zdan kechiring', 'Осмотрите пробирки и реактивы', 'Look at the tubes and reagents'),
      instruction: t('Kursorni probirkalar va shishalar ustiga olib boring va yorliqlarni o‘qing.', 'Наведите курсор на пробирки и склянки и прочитайте надписи.', 'Hover over the tubes and bottles and read the labels.'),
      safety: [t('Reaktivlarni tatib ko‘rmang; soda eritmasini ko‘zga tushirmang.', 'Не пробуйте реактивы на вкус; не допускайте попадания раствора соды в глаза.', 'Do not taste the reagents; keep the soda solution out of your eyes.')],
      hint: t('1-probirkada CaCl₂, 2-da Ca(HCO₃)₂, 3-da distillangan suv. Shishada Na₂CO₃ (soda) bor.', 'В 1-й пробирке CaCl₂, во 2-й Ca(HCO₃)₂, в 3-й дистиллированная вода. В склянке Na₂CO₃ (сода).', 'Tube 1 holds CaCl₂, tube 2 Ca(HCO₃)₂, tube 3 distilled water. The bottle holds Na₂CO₃ (soda).'),
      observation: t(
        'Uchala probirka ham rangsiz va shaffof. 1-probirkada CaCl₂, 2-da Ca(HCO₃)₂, 3-da suv, shishada Na₂CO₃ 0,1 M; yonida gorelka.',
        'Все три пробирки бесцветны и прозрачны. В 1-й CaCl₂, во 2-й Ca(HCO₃)₂, в 3-й вода, в склянке Na₂CO₃ 0,1 М; рядом горелка.',
        'All three tubes are colourless and clear. Tube 1 holds CaCl₂, tube 2 Ca(HCO₃)₂, tube 3 water; the bottle holds Na₂CO₃ 0.1 M, and the burner is beside them.',
      ),
      goal: { type: 'inspect', kinds: ['testTube', 'reagentBottle'] },
    }),
    step({
      id: 'soda-hard',
      title: t('Qattiq suvga soda qo‘shing', 'Добавьте соду к жёсткой воде', 'Add soda to hard water'),
      instruction: t('Soda tomizgichini to‘ldiring va 1-probirkadagi CaCl₂ ga 4 tomchi tomizing.', 'Наберите соду в пипетку и добавьте 4 капли в 1-ю пробирку с CaCl₂.', 'Fill the soda dropper and add 4 drops to the CaCl₂ in tube 1.'),
      safety: [t('Soda eritmasi ko‘zga tushsa, ko‘p suv bilan yuving.', 'При попадании раствора соды в глаза промойте их большим количеством воды.', 'If soda solution gets into your eyes, rinse them with plenty of water.')],
      hint: t('Tomizgichni 1-probirka og‘zidan biroz yuqorida tuting.', 'Держите пипетку чуть выше отверстия 1-й пробирки.', 'Hold the dropper just above the mouth of tube 1.'),
      observation: t(
        'Eritma xiraladi, oq cho‘kma tushdi: CaCl₂ + Na₂CO₃ → CaCO₃↓ + 2NaCl. Ca²⁺ ionlari erimaydigan CaCO₃ holida cho‘kdi — suv soda bilan yumshadi.',
        'Раствор помутнел, выпал белый осадок: CaCl₂ + Na₂CO₃ → CaCO₃↓ + 2NaCl. Ионы Ca²⁺ выпали в виде нерастворимого CaCO₃ — вода смягчилась содой.',
        'The solution turned cloudy and a white precipitate formed: CaCl₂ + Na₂CO₃ → CaCO₃↓ + 2NaCl. The Ca²⁺ ions precipitated as insoluble CaCO₃ — the soda has softened the water.',
      ),
      goal: { type: 'reaction', reaction: 'g9-cacl2-na2co3' },
    }),
    step({
      id: 'control',
      title: t('Nazorat: distillangan suvga soda qo‘shing', 'Контроль: добавьте соду к дистиллированной воде', 'Control: add soda to distilled water'),
      instruction: t('Soda tomizgichidan 3-probirkadagi distillangan suvga 4 tomchi qo‘shing va xiralikni 1-probirka bilan solishtiring.', 'Пипеткой с содой добавьте 4 капли в 3-ю пробирку с дистиллированной водой и сравните помутнение с 1-й пробиркой.', 'With the soda dropper add 4 drops to the distilled water in tube 3 and compare the cloudiness with tube 1.'),
      safety: [t('Soda eritmasini to‘kmang; to‘kilsa, darhol artib oling.', 'Не проливайте раствор соды; если пролили, сразу вытрите.', 'Do not spill the soda solution; if you do, wipe it up at once.')],
      hint: t('Suv xiralashadimi yoki yo‘qmi, shunga qarang.', 'Посмотрите, помутнеет ли вода.', 'Look at whether the water becomes cloudy.'),
      observation: t(
        'Suv rangsiz va shaffof qoldi: toza suvda Ca²⁺ yo‘q, shuning uchun cho‘kma hosil bo‘lmadi. Demak, 1-probirkadagi cho‘kma faqat kalsiy ionlaridan hosil bo‘lgan.',
        'Вода осталась бесцветной и прозрачной: в чистой воде нет Ca²⁺, поэтому осадок не образовался. Значит, осадок в 1-й пробирке дали только ионы кальция.',
        'The water stayed colourless and clear: pure water has no Ca²⁺, so no precipitate formed. The precipitate in tube 1 therefore came only from the calcium ions.',
      ),
      goal: { type: 'add', substance: 'na2co3', to: 'testTube', minDrops: 4, target: 'tube3' },
    }),
    lightBurnerStep(),
    blueFlameStep(),
    step({
      id: 'tongs',
      title: t('Probirkani qisqich bilan oling', 'Возьмите пробирку щипцами', 'Take the tube with the tongs'),
      instruction: t('Qisqichni 2-probirkaga olib boring va tashlang — u probirkani ushlaydi.', 'Поднесите щипцы к 2-й пробирке и отпустите — они захватят её.', 'Bring the tongs to tube 2 and drop them on it — they grip it.'),
      safety: [t('Qizdiriladigan probirkani hech qachon qo‘l bilan ushlamang.', 'Нагреваемую пробирку никогда не держите рукой.', 'Never hold a test tube you are heating in your hand.')],
      hint: t('Qisqichni probirkaning yuqori qismiga tashlang.', 'Отпустите щипцы у верхней части пробирки.', 'Drop the tongs near the top of the tube.'),
      observation: t('Probirka qisqichda mahkam turibdi. Og‘zini o‘zingizga va boshqalarga qaratmang.', 'Пробирка надёжно держится в щипцах. Не направляйте её отверстие на себя и на других.', 'The tube is held firmly in the tongs. Do not point its mouth at yourself or others.'),
      goal: { type: 'hold', kind: 'testTube', with: 'tongs' },
    }),
    step({
      id: 'heat',
      title: t('Ca(HCO₃)₂ ni qaynating', 'Прокипятите Ca(HCO₃)₂', 'Boil the Ca(HCO₃)₂ solution'),
      instruction: t('Probirkani qisqichda ushlab, gorelka alangasi uchiga yaqinlashtiring va qizdiring. Eritma qaynab, xiralashishini kuzating.', 'Держа пробирку щипцами, поднесите её к верхушке пламени и нагревайте. Следите, как раствор закипит и помутнеет.', 'Holding the tube with the tongs, bring it to the tip of the flame and heat it. Watch the solution boil and turn cloudy.'),
      safety: [t('Qaynayotgan eritma sachrashi mumkin: probirka og‘zini o‘zingiz va boshqalar tomonga qaratmang.', 'Кипящий раствор может выплеснуться: не направляйте отверстие пробирки на себя и других.', 'Boiling solution can spatter: do not point the tube mouth at yourself or others.')],
      hint: t('Probirka tagini alangaga yaqin tuting. Eritma qaynamaguncha vaqt kerak bo‘ladi.', 'Держите дно пробирки ближе к пламени. Раствору нужно время, чтобы закипеть.', 'Keep the bottom of the tube near the flame. The solution needs time to reach boiling.'),
      observation: t(
        'Eritma xiraladi, pufakchalar chiqdi: Ca(HCO₃)₂ → CaCO₃↓ + CO₂↑ + H₂O. Vaqtinchalik qattiqlik qaynatish bilan yo‘qoldi.',
        'Раствор помутнел, пошли пузырьки: Ca(HCO₃)₂ → CaCO₃↓ + CO₂↑ + H₂O. Временная жёсткость устранена кипячением.',
        'The solution turned cloudy and bubbles formed: Ca(HCO₃)₂ → CaCO₃↓ + CO₂↑ + H₂O. Boiling has removed the temporary hardness.',
      ),
      goal: { type: 'reaction', reaction: 'g9-cahco32-heat' },
    }),
    burnerOffStep(t(
      'Gorelka o‘chdi. Qaynagan probirkani qisqichda ushlab, sovishini kuting; og‘zini o‘zingizga qaratmang.',
      'Горелка погашена. Держите горячую пробирку щипцами, дайте ей остыть и не направляйте её отверстие на себя.',
      'The burner is off. Keep the hot tube in the tongs, let it cool and do not point its mouth at yourself.',
    )),
    quizStep(t(
      'Ajoyib! Siz doimiy qattiqlikni soda bilan yumshatdingiz va vaqtinchalik qattiqlikni qaynatish bilan yo‘qotdingiz.',
      'Отлично! Вы смягчили постоянную жёсткость содой и устранили временную кипячением.',
      'Great! You softened permanent hardness with soda and removed temporary hardness by boiling.',
    )),
  ],
  quiz: [
    q('q1', t('Qaysi tuz vaqtinchalik qattiqlikka sabab bo‘ladi?', 'Какая соль вызывает временную жёсткость?', 'Which salt causes temporary hardness?'),
      [same('Ca(HCO₃)₂'), same('CaCl₂'), same('NaCl'), same('Na₂SO₄')], 0,
      t('Ca(HCO₃)₂ qaynatilganda CaCO₃ cho‘kmasiga aylanadi va qattiqlik yo‘qoladi. CaCl₂ esa qaynatish bilan yo‘qolmaydi.', 'Ca(HCO₃)₂ при кипячении превращается в осадок CaCO₃, и жёсткость исчезает. CaCl₂ кипячением не удаляется.', 'Ca(HCO₃)₂ turns into a CaCO₃ precipitate on boiling and the hardness disappears. CaCl₂ is not removed by boiling.')),
    q('q2', t('Ca(HCO₃)₂ qaynatilganda qanday cho‘kma hosil bo‘ladi?', 'Какой осадок образуется при кипячении Ca(HCO₃)₂?', 'What precipitate forms when Ca(HCO₃)₂ is boiled?'),
      [same('CaCO₃'), same('BaSO₄'), same('Cu(OH)₂'), same('AgCl')], 0,
      t('Ca(HCO₃)₂ → CaCO₃↓ + CO₂↑ + H₂O: erimaydigan oq CaCO₃ cho‘kadi.', 'Ca(HCO₃)₂ → CaCO₃↓ + CO₂↑ + H₂O: выпадает нерастворимый белый CaCO₃.', 'Ca(HCO₃)₂ → CaCO₃↓ + CO₂↑ + H₂O: insoluble white CaCO₃ precipitates.')),
    q('q3', t('Doimiy qattiqlikni yumshatish uchun qaysi reaktiv ishlatiladi?', 'Какой реактив используют для смягчения постоянной жёсткости?', 'Which reagent is used to soften permanent hardness?'),
      [same('Na₂CO₃'), same('HCl'), same('KSCN'), same('NaCl')], 0,
      t('Soda Ca²⁺ ionlarini erimaydigan CaCO₃ holida cho‘ktiradi: CaCl₂ + Na₂CO₃ → CaCO₃↓ + 2NaCl.', 'Сода осаждает ионы Ca²⁺ в виде нерастворимого CaCO₃: CaCl₂ + Na₂CO₃ → CaCO₃↓ + 2NaCl.', 'Soda precipitates Ca²⁺ ions as insoluble CaCO₃: CaCl₂ + Na₂CO₃ → CaCO₃↓ + 2NaCl.')),
    q('q4', t('Nega distillangan suv soda qo‘shilganda xiralashmaydi?', 'Почему дистиллированная вода не мутнеет от соды?', 'Why does distilled water not turn cloudy with soda?'),
      [t('Unda Ca²⁺ ionlari yo‘q', 'В ней нет ионов Ca²⁺', 'It has no Ca²⁺ ions'), t('U kislotali', 'Она кислая', 'It is acidic'), t('U qizdirilgan', 'Она горячая', 'It is hot'), t('Soda suvda erimaydi', 'Сода не растворяется в воде', 'Soda does not dissolve in water')], 0,
      t('Cho‘kma faqat Ca²⁺ ionlari bo‘lganda hosil bo‘ladi. Toza suvda ular yo‘q.', 'Осадок образуется только при наличии ионов Ca²⁺. В чистой воде их нет.', 'A precipitate forms only when Ca²⁺ ions are present. Pure water has none.')),
    q('q5', t('Qaynatishda ajralgan CO₂ ni qanday aniqlash mumkin?', 'Как обнаружить CO₂, выделившийся при кипячении?', 'How can the CO₂ released on boiling be detected?'),
      [t('Ohakli suv xiraladi', 'Известковая вода мутнеет', 'Limewater turns milky'), t('Eritma yashil bo‘ladi', 'Раствор становится зелёным', 'The solution turns green'), t('Gaz yonadi', 'Газ горит', 'The gas burns'), t('Ko‘k cho‘kma tushadi', 'Выпадает синий осадок', 'A blue precipitate forms')], 0,
      t('CO₂ ohakli suvni xiratadi: Ca(OH)₂ + CO₂ → CaCO₃↓ + H₂O.', 'CO₂ мутит известковую воду: Ca(OH)₂ + CO₂ → CaCO₃↓ + H₂O.', 'CO₂ makes limewater cloudy: Ca(OH)₂ + CO₂ → CaCO₃↓ + H₂O.')),
  ],
  formulas: [F_CONC, F_N_MASS, F_MASS],
  homework: [
    hwChoice('hw1', t('Qaysi suv qaynatish bilan yumshaydi?', 'Какая вода смягчается кипячением?', 'Which water is softened by boiling?'),
      [t('Vaqtinchalik qattiqlikli suv', 'Вода с временной жёсткостью', 'Water with temporary hardness'), t('Doimiy qattiqlikli suv', 'Вода с постоянной жёсткостью', 'Water with permanent hardness'), t('Distillangan suv', 'Дистиллированная вода', 'Distilled water'), t('Tuzli dengiz suvi', 'Солёная морская вода', 'Salty sea water')], 0,
      t('Ca(HCO₃)₂ qaynatilganda CaCO₃ cho‘kmasi hosil bo‘lib, qattiqlik kamayadi. Doimiy qattiqlik esa qaynatish bilan yo‘qolmaydi.', 'При кипячении Ca(HCO₃)₂ выпадает осадок CaCO₃, и жёсткость уменьшается. Постоянная жёсткость кипячением не удаляется.', 'Boiling precipitates CaCO₃ from Ca(HCO₃)₂ and lowers the hardness. Permanent hardness is not removed by boiling.')),
    hwChoice('hw2', t('Ca(HCO₃)₂ qaynatilganda qaysi gaz ajraladi?', 'Какой газ выделяется при кипячении Ca(HCO₃)₂?', 'Which gas is released when Ca(HCO₃)₂ is boiled?'),
      [same('CO₂'), same('H₂'), same('O₂'), same('Cl₂')], 0,
      t('Ca(HCO₃)₂ → CaCO₃↓ + CO₂↑ + H₂O: karbonat angidrid ajraladi.', 'Ca(HCO₃)₂ → CaCO₃↓ + CO₂↑ + H₂O: выделяется углекислый газ.', 'Ca(HCO₃)₂ → CaCO₃↓ + CO₂↑ + H₂O: carbon dioxide is released.')),
    hwNumber('hw3', t('M(CaCO₃) = 100 g/mol. 100 ml 0,05 mol/l Ca(HCO₃)₂ qaynatilganda necha gramm CaCO₃ cho‘kadi?', 'M(CaCO₃) = 100 г/моль. Сколько граммов CaCO₃ выпадет при кипячении 100 мл раствора Ca(HCO₃)₂ с концентрацией 0,05 моль/л?', 'M(CaCO₃) = 100 g/mol. How many grams of CaCO₃ precipitate when 100 mL of 0.05 mol/L Ca(HCO₃)₂ is boiled?'),
      0.5, 'g', 0.01, t('n(Ca(HCO₃)₂) = c · V = 0,05 · 0,1 = 0,005 mol = n(CaCO₃). m = n · M = 0,005 · 100 = 0,5 g.', 'n(Ca(HCO₃)₂) = c · V = 0,05 · 0,1 = 0,005 моль = n(CaCO₃). m = n · M = 0,005 · 100 = 0,5 г.', 'n(Ca(HCO₃)₂) = c · V = 0.05 · 0.1 = 0.005 mol = n(CaCO₃). m = n · M = 0.005 · 100 = 0.5 g.')),
    hwNumber('hw4', t('M(Na₂CO₃) = 106 g/mol. 50 ml 0,1 mol/l CaCl₂ eritmasini to‘liq yumshatish uchun necha gramm Na₂CO₃ kerak?', 'M(Na₂CO₃) = 106 г/моль. Сколько граммов Na₂CO₃ нужно, чтобы полностью смягчить 50 мл раствора CaCl₂ с концентрацией 0,1 моль/л?', 'M(Na₂CO₃) = 106 g/mol. How many grams of Na₂CO₃ are needed to fully soften 50 mL of 0.1 mol/L CaCl₂?'),
      0.53, 'g', 0.01, t('n(CaCl₂) = c · V = 0,1 · 0,05 = 0,005 mol = n(Na₂CO₃). m = n · M = 0,005 · 106 = 0,53 g.', 'n(CaCl₂) = c · V = 0,1 · 0,05 = 0,005 моль = n(Na₂CO₃). m = n · M = 0,005 · 106 = 0,53 г.', 'n(CaCl₂) = c · V = 0.1 · 0.05 = 0.005 mol = n(Na₂CO₃). m = n · M = 0.005 · 106 = 0.53 g.')),
    hwOpen('hw5', t('Ikki suv namunasi berilgan: biri qaynatilganda quyqa beradi, ikkinchisi qaynatilganda o‘zgarmaydi, lekin soda qo‘shilganda xiralashadi. Har bir namuna qanday qattiqlikka ega? Tushuntiring.', 'Даны две пробы воды: одна при кипячении даёт накипь, другая при кипячении не меняется, но от соды мутнеет. Какую жёсткость имеет каждая проба? Объясните.', 'Two water samples are given: one forms scale on boiling, the other does not change on boiling but turns cloudy with soda. What kind of hardness does each sample have? Explain.'),
      t(
        'Birinchisi vaqtinchalik qattiqlikka ega: Ca(HCO₃)₂ qaynatilganda CaCO₃ cho‘kmasi hosil bo‘ladi. Ikkinchisi doimiy qattiqlikka ega (masalan, CaCl₂): qaynatish uni yo‘qotmaydi, lekin soda Ca²⁺ ionlarini cho‘ktiradi.',
        'Первая проба имеет временную жёсткость: при кипячении Ca(HCO₃)₂ выпадает осадок CaCO₃. Вторая имеет постоянную жёсткость (например, CaCl₂): кипячение её не устраняет, но сода осаждает ионы Ca²⁺.',
        'The first sample has temporary hardness: boiling Ca(HCO₃)₂ precipitates CaCO₃. The second has permanent hardness (for example CaCl₂): boiling does not remove it, but soda precipitates the Ca²⁺ ions.',
      )),
  ],
}
