/**
 * Grade-11 lab 1 — Electrolysis of copper(II) sulfate solution (graphite electrodes, 2 A):
 * the current is switched on → 'g11-cuso4-electrolysis' runs; after 965 C (n(e⁻) = 0,01 mol) 0,005 mol Cu (0,32 g) is plated.
 * The cell holds 150 ml of CuSO₄ 0,1 M (0,015 mol): the blue fades but does not vanish by 965 C.
 */
import type { Lesson } from '../../../contracts/types'
import { hwChoice, hwNumber, hwOpen, PPE_BENCH, ppeStep, q, quizStep, same, step, t } from '../lessons/intro-kit'
import { F_CHARGE, F_FARADAY, F_GAS } from './kit'

export const cuso4Electrolysis: Lesson = {
  id: 'g11-cuso4-electrolysis',
  order: 1,
  grade: 11,
  title: t('Mis(II) sulfat eritmasining elektrolizi', 'Электролиз раствора сульфата меди(II)', 'Electrolysis of copper(II) sulfate solution'),
  summary: t(
    'Tok o‘tganda katodda mis ajraladi, anodda kislorod chiqadi; o‘tgan zaryad bo‘yicha mis massasi Faradey qonuni bilan hisoblanadi.',
    'При прохождении тока на катоде выделяется медь, на аноде — кислород; массу меди по прошедшему заряду рассчитывают по закону Фарадея.',
    'As the current flows, copper is plated on the cathode and oxygen is given off at the anode; the mass of copper follows from the charge by Faraday’s law.',
  ),
  goals: [
    t('Elektroliz vaqtida katod va anodda boradigan jarayonlarni kuzatish', 'Наблюдать процессы на катоде и аноде при электролизе', 'Observe the processes at the cathode and the anode during electrolysis'),
    t('Cu²⁺ + 2e⁻ → Cu va 2H₂O − 4e⁻ → O₂ + 4H⁺ yarim reaksiyalarini yozish', 'Записывать полуреакции Cu²⁺ + 2e⁻ → Cu и 2H₂O − 4e⁻ → O₂ + 4H⁺', 'Write the half-reactions Cu²⁺ + 2e⁻ → Cu and 2H₂O − 4e⁻ → O₂ + 4H⁺'),
    t('Faradey qonuni bilan ajralgan mis massasini hisoblash', 'Рассчитывать массу выделившейся меди по закону Фарадея', 'Calculate the mass of copper formed with Faraday’s law'),
  ],
  durationMin: 20,
  level: 'intermediate',
  theory: [
    t(
      '**Elektroliz** — elektr toki ta’sirida eritma yoki suyuqlanmada boradigan oksidlanish-qaytarilish jarayoni. Manfiy elektrod — **katod**: unda kationlar elektron olib qaytariladi. Musbat elektrod — **anod**: unda zarrachalar elektron berib oksidlanadi.',
      '**Электролиз** — окислительно-восстановительный процесс в растворе или расплаве под действием электрического тока. Отрицательный электрод — **катод**: на нём катионы принимают электроны и восстанавливаются. Положительный электрод — **анод**: на нём частицы отдают электроны и окисляются.',
      '**Electrolysis** is a redox process in a solution or melt driven by an electric current. The negative electrode is the **cathode**: cations gain electrons there and are reduced. The positive electrode is the **anode**: particles lose electrons there and are oxidised.',
    ),
    t(
      '**CuSO₄ eritmasi.** Katodda Cu²⁺ ionlari suvdan oson qaytariladi: Cu²⁺ + 2e⁻ → Cu. Grafit anodda SO₄²⁻ emas, suv oksidlanadi: 2H₂O − 4e⁻ → O₂↑ + 4H⁺. Umumiy tenglama: 2CuSO₄ + 2H₂O → 2Cu + O₂↑ + 2H₂SO₄. Eritmada sulfat kislota to‘planadi.',
      '**Раствор CuSO₄.** На катоде ионы Cu²⁺ восстанавливаются легче воды: Cu²⁺ + 2e⁻ → Cu. На графитовом аноде окисляется не SO₄²⁻, а вода: 2H₂O − 4e⁻ → O₂↑ + 4H⁺. Общее уравнение: 2CuSO₄ + 2H₂O → 2Cu + O₂↑ + 2H₂SO₄. В растворе накапливается серная кислота.',
      '**CuSO₄ solution.** At the cathode Cu²⁺ ions are reduced more easily than water: Cu²⁺ + 2e⁻ → Cu. At the graphite anode water, not SO₄²⁻, is oxidised: 2H₂O − 4e⁻ → O₂↑ + 4H⁺. Overall: 2CuSO₄ + 2H₂O → 2Cu + O₂↑ + 2H₂SO₄. Sulfuric acid builds up in the solution.',
    ),
    t(
      '**Faradey qonuni.** Elektrodda ajralgan modda miqdori o‘tgan zaryadga proporsional: n(e⁻) = Q / F, bu yerda Q = I · t, F = 96 485 C/mol. Mis uchun z = 2, shuning uchun m(Cu) = M · Q / (2F). Bu darsda tok kuchi 2 A, 965 C zaryad 482,5 s da o‘tadi.',
      '**Закон Фарадея.** Количество вещества, выделившегося на электроде, пропорционально прошедшему заряду: n(e⁻) = Q / F, где Q = I · t, F = 96 485 Кл/моль. Для меди z = 2, поэтому m(Cu) = M · Q / (2F). В этой работе сила тока 2 А, заряд 965 Кл проходит за 482,5 с.',
      '**Faraday’s law.** The amount of substance formed at an electrode is proportional to the charge passed: n(e⁻) = Q / F, where Q = I · t and F = 96 485 C/mol. For copper z = 2, so m(Cu) = M · Q / (2F). In this lab the current is 2 A, and 965 C pass in 482.5 s.',
    ),
  ],
  equations: [
    'K(−): Cu²⁺ + 2e⁻ → Cu',
    'A(+): 2H₂O − 4e⁻ → O₂↑ + 4H⁺',
    '2CuSO₄ + 2H₂O → 2Cu + O₂↑ + 2H₂SO₄',
  ],
  bench: [
    ...PPE_BENCH,
    { id: 'cell', kind: 'electrolyzer', x: 560, y: 610, label: 'CuSO₄ 0,1 M', contents: [{ substance: 'cuso4', ml: 150, molL: 0.1 }] },
  ],
  reagents: ['cuso4', 'water'],
  steps: [
    ppeStep(t(
      'Mis(II) sulfat zaharli, elektroliz vaqtida eritmada kislota hosil bo‘ladi. Ko‘zoynak va qo‘lqop shart; tok yoqilganda elektrodlarga tegmang.',
      'Сульфат меди(II) ядовит, при электролизе в растворе образуется кислота. Очки и перчатки обязательны; при включённом токе не касайтесь электродов.',
      'Copper(II) sulfate is toxic, and acid forms in the solution during electrolysis. Goggles and gloves are essential; do not touch the electrodes while the current is on.',
    )),
    step({
      id: 'inspect',
      title: t('Elektrolizyorni ko‘zdan kechiring', 'Осмотрите электролизёр', 'Look at the electrolysis cell'),
      instruction: t('Kursorni elektrolizyor ustiga olib boring: eritma, elektrodlar va tok manbaini ko‘ring.', 'Наведите курсор на электролизёр: посмотрите на раствор, электроды и источник тока.', 'Hover over the electrolysis cell: look at the solution, the electrodes and the power supply.'),
      safety: [t('Tok o‘chiq ekanini tekshiring: chiroq qizil bo‘lishi kerak.', 'Убедитесь, что ток выключен: лампа должна быть красной.', 'Check that the current is off: the lamp must be red.')],
      hint: t('Chapdagi grafit elektrod — katod (−), o‘ngdagisi — anod (+). Eritma — CuSO₄ 0,1 M, 150 ml.', 'Левый графитовый электрод — катод (−), правый — анод (+). Раствор — CuSO₄ 0,1 М, 150 мл.', 'The left graphite electrode is the cathode (−), the right one the anode (+). The solution is CuSO₄ 0.1 M, 150 mL.'),
      observation: t(
        'Stakanda 150 ml ko‘k CuSO₄ 0,1 M eritmasi (0,015 mol). Ikki grafit elektrod: chapdagisi katod (−), o‘ngdagisi anod (+). Tok kuchi 2 A.',
        'В стакане 150 мл синего раствора CuSO₄ 0,1 М (0,015 моль). Два графитовых электрода: левый — катод (−), правый — анод (+). Сила тока 2 А.',
        'The beaker holds 150 mL of blue CuSO₄ 0.1 M solution (0.015 mol). Two graphite electrodes: the left one is the cathode (−), the right one the anode (+). The current is 2 A.',
      ),
      goal: { type: 'inspect', kinds: ['electrolyzer'] },
    }),
    step({
      id: 'on',
      title: t('Tokni yoqing', 'Включите ток', 'Switch the current on'),
      instruction: t('Elektrolizyorni tanlang va «Tokni yoqish» tugmasini (yoki Probel) bosing. Elektrodlarni kuzating.', 'Выберите электролизёр и нажмите «Включить ток» (или Пробел). Наблюдайте за электродами.', 'Select the cell and press “Switch current on” (or Space). Watch the electrodes.'),
      safety: [t('Tok yoqilganda eritmaga qo‘l tiqmang va elektrodlarni qimirlatmang.', 'При включённом токе не опускайте руки в раствор и не трогайте электроды.', 'With the current on, keep your hands out of the solution and do not move the electrodes.')],
      hint: t('Chiroq yashil yonsa, tok o‘tmoqda.', 'Если лампа горит зелёным, ток идёт.', 'When the lamp is green, current is flowing.'),
      observation: t(
        'Katod qizg‘ish mis bilan qoplana boshladi, anodda kislorod pufakchalari chiqmoqda.',
        'Катод начал покрываться красноватой медью, на аноде выделяются пузырьки кислорода.',
        'The cathode starts to get a reddish coat of copper, and oxygen bubbles rise at the anode.',
      ),
      goal: { type: 'reaction', reaction: 'g11-cuso4-electrolysis' },
    }),
    step({
      id: 'charge',
      title: t('965 C zaryad o‘tkazing', 'Пропустите заряд 965 Кл', 'Pass a charge of 965 C'),
      instruction: t('Ma’lumot oynasida «O‘tgan zaryad» 965 C ga yetguncha tokni o‘chirmang. Kutishni qisqartirish uchun vaqt tezligini ×20 qiling.', 'Не выключайте ток, пока «Прошедший заряд» в карточке электролизёра не достигнет 965 Кл. Чтобы не ждать долго, поставьте скорость времени ×20.', 'Keep the current on until “Charge passed” in the inspector card reaches 965 C. To wait less, set the time speed to ×20.'),
      safety: [t('Ish tugagach tokni o‘chiring.', 'После работы выключите ток.', 'Switch the current off when you finish.')],
      hint: t('Q = I · t: 2 A tokda 965 C uchun 482,5 s kerak; ×20 tezlikda bu taxminan 24 s.', 'Q = I · t: при токе 2 А для 965 Кл нужно 482,5 с; на скорости ×20 это около 24 с.', 'Q = I · t: at 2 A, 965 C take 482.5 s; at ×20 speed that is about 24 s.'),
      observation: t(
        '965 C o‘tdi: n(e⁻) = 965 / 96 485 = 0,01 mol. Katodda n(Cu) = 0,005 mol, ya’ni 0,005 · 63,5 ≈ 0,32 g mis ajraldi. Eritmada CuSO₄ kamaydi (0,015 → 0,010 mol), rangi xiralashdi.',
        'Прошло 965 Кл: n(e⁻) = 965 / 96 485 = 0,01 моль. На катоде выделилось n(Cu) = 0,005 моль, т. е. 0,005 · 63,5 ≈ 0,32 г меди. CuSO₄ в растворе стало меньше (0,015 → 0,010 моль), цвет побледнел.',
        '965 C have passed: n(e⁻) = 965 / 96 485 = 0.01 mol. The cathode gained n(Cu) = 0.005 mol, i.e. 0.005 · 63.5 ≈ 0.32 g of copper. The amount of CuSO₄ in solution fell (0.015 → 0.010 mol) and the colour faded.',
      ),
      goal: { type: 'charge', minC: 965 },
    }),
    quizStep(t(
      'Ajoyib! Siz mis(II) sulfat eritmasini elektroliz qildingiz va o‘tgan zaryad bo‘yicha mis massasini topdingiz. Tokni o‘chirishni unutmang.',
      'Отлично! Вы провели электролиз раствора сульфата меди(II) и нашли массу меди по прошедшему заряду. Не забудьте выключить ток.',
      'Great! You electrolysed copper(II) sulfate solution and found the mass of copper from the charge passed. Do not forget to switch the current off.',
    )),
  ],
  quiz: [
    q('q1', t('CuSO₄ eritmasi elektrolizida katodda nima ajraladi?', 'Что выделяется на катоде при электролизе раствора CuSO₄?', 'What forms at the cathode in the electrolysis of CuSO₄ solution?'),
      [t('Mis', 'Медь', 'Copper'), t('Vodorod', 'Водород', 'Hydrogen'), t('Kislorod', 'Кислород', 'Oxygen'), t('Oltingugurt', 'Сера', 'Sulfur')], 0,
      t('Cu²⁺ ionlari suvdan oson qaytariladi: Cu²⁺ + 2e⁻ → Cu.', 'Ионы Cu²⁺ восстанавливаются легче воды: Cu²⁺ + 2e⁻ → Cu.', 'Cu²⁺ ions are reduced more easily than water: Cu²⁺ + 2e⁻ → Cu.')),
    q('q2', t('Grafit anodda qaysi gaz chiqadi?', 'Какой газ выделяется на графитовом аноде?', 'Which gas is given off at the graphite anode?'),
      [same('O₂'), same('H₂'), same('SO₂'), same('Cl₂')], 0,
      t('Anodda suv oksidlanadi: 2H₂O − 4e⁻ → O₂↑ + 4H⁺. SO₄²⁻ ionlari oksidlanmaydi.', 'На аноде окисляется вода: 2H₂O − 4e⁻ → O₂↑ + 4H⁺. Ионы SO₄²⁻ не окисляются.', 'Water is oxidised at the anode: 2H₂O − 4e⁻ → O₂↑ + 4H⁺. SO₄²⁻ ions are not oxidised.')),
    q('q3', t('Nega elektroliz davomida eritmaning ko‘k rangi xiralashadi?', 'Почему синий цвет раствора бледнеет во время электролиза?', 'Why does the blue colour of the solution fade during electrolysis?'),
      [t('Cu²⁺ ionlari kamayadi', 'Уменьшается количество ионов Cu²⁺', 'The amount of Cu²⁺ ions decreases'), t('Eritma isiydi', 'Раствор нагревается', 'The solution warms up'), t('Suv bug‘lanadi', 'Испаряется вода', 'The water evaporates'), t('SO₄²⁻ ionlari ko‘payadi', 'Увеличивается количество ионов SO₄²⁻', 'The amount of SO₄²⁻ ions grows')],
      0,
      t('Ko‘k rangni Cu²⁺ ionlari beradi. Ular katodda misga aylangani sari rang xiralashadi.', 'Синий цвет придают ионы Cu²⁺. По мере превращения их в медь на катоде цвет бледнеет.', 'The blue colour comes from Cu²⁺ ions. As they turn into copper at the cathode, the colour fades.')),
    q('q4', t('Elektroliz tugagach eritmada qaysi modda to‘planadi?', 'Какое вещество накапливается в растворе после электролиза?', 'Which substance builds up in the solution after electrolysis?'),
      [same('H₂SO₄'), same('NaOH'), same('CuO'), same('H₂O₂')], 0,
      t('Anodda hosil bo‘lgan H⁺ ionlari SO₄²⁻ bilan sulfat kislota beradi; eritmaning pH i kamayadi.', 'Ионы H⁺, образовавшиеся на аноде, вместе с SO₄²⁻ дают серную кислоту; pH раствора уменьшается.', 'The H⁺ ions formed at the anode and the SO₄²⁻ ions give sulfuric acid; the pH of the solution drops.')),
    q('q5', t('Elektrolizyordan 965 C zaryad o‘tdi. Necha mol elektron o‘tgan? F = 96 485 C/mol.', 'Через электролизёр прошёл заряд 965 Кл. Сколько моль электронов прошло? F = 96 485 Кл/моль.', 'A charge of 965 C passed through the cell. How many moles of electrons is that? F = 96 485 C/mol.'),
      [t('0,01 mol', '0,01 моль', '0.01 mol'), t('0,1 mol', '0,1 моль', '0.1 mol'), t('1 mol', '1 моль', '1 mol'), t('0,005 mol', '0,005 моль', '0.005 mol')], 0,
      t('n(e⁻) = Q / F = 965 / 96 485 = 0,01 mol.', 'n(e⁻) = Q / F = 965 / 96 485 = 0,01 моль.', 'n(e⁻) = Q / F = 965 / 96 485 = 0.01 mol.')),
  ],
  formulas: [F_CHARGE, F_FARADAY, F_GAS],
  homework: [
    hwChoice('hw1', t('CuSO₄ eritmasi elektrolizida katodda qaysi jarayon boradi?', 'Какой процесс идёт на катоде при электролизе раствора CuSO₄?', 'Which process takes place at the cathode in the electrolysis of CuSO₄ solution?'),
      [same('Cu²⁺ + 2e⁻ → Cu'), same('2H₂O − 4e⁻ → O₂ + 4H⁺'), same('Cu − 2e⁻ → Cu²⁺'), same('2SO₄²⁻ − 2e⁻ → S₂O₈²⁻')], 0,
      t('Katodda qaytarilish boradi: mis ionlari elektron olib metallga aylanadi.', 'На катоде идёт восстановление: ионы меди принимают электроны и превращаются в металл.', 'Reduction happens at the cathode: copper ions gain electrons and become metal.')),
    hwNumber('hw2', t('CuSO₄ eritmasidan 1930 C zaryad o‘tdi. Katodda necha gramm mis ajraladi? M(Cu) = 63,5 g/mol, F = 96 500 C/mol.', 'Через раствор CuSO₄ прошёл заряд 1930 Кл. Сколько граммов меди выделится на катоде? M(Cu) = 63,5 г/моль, F = 96 500 Кл/моль.', 'A charge of 1930 C passed through CuSO₄ solution. How many grams of copper form at the cathode? M(Cu) = 63.5 g/mol, F = 96 500 C/mol.'),
      0.635, 'g', 0.01, t('n(e⁻) = 1930 / 96 500 = 0,02 mol; n(Cu) = 0,02 / 2 = 0,01 mol; m = 0,01 · 63,5 = 0,635 g.', 'n(e⁻) = 1930 / 96 500 = 0,02 моль; n(Cu) = 0,02 / 2 = 0,01 моль; m = 0,01 · 63,5 = 0,635 г.', 'n(e⁻) = 1930 / 96 500 = 0.02 mol; n(Cu) = 0.02 / 2 = 0.01 mol; m = 0.01 · 63.5 = 0.635 g.')),
    hwNumber('hw3', t('2 A tok bilan 0,635 g mis ajratish uchun necha sekund kerak? M(Cu) = 63,5 g/mol, F = 96 500 C/mol.', 'Сколько секунд нужно, чтобы током 2 А выделить 0,635 г меди? M(Cu) = 63,5 г/моль, F = 96 500 Кл/моль.', 'How many seconds does a 2 A current need to deposit 0.635 g of copper? M(Cu) = 63.5 g/mol, F = 96 500 C/mol.'),
      965, 's', 2, t('n(Cu) = 0,635 / 63,5 = 0,01 mol; n(e⁻) = 0,02 mol; Q = 0,02 · 96 500 = 1930 C; t = Q / I = 1930 / 2 = 965 s.', 'n(Cu) = 0,635 / 63,5 = 0,01 моль; n(e⁻) = 0,02 моль; Q = 0,02 · 96 500 = 1930 Кл; t = Q / I = 1930 / 2 = 965 с.', 'n(Cu) = 0.635 / 63.5 = 0.01 mol; n(e⁻) = 0.02 mol; Q = 0.02 · 96 500 = 1930 C; t = Q / I = 1930 / 2 = 965 s.')),
    hwNumber('hw4', t('CuSO₄ eritmasidan 965 C zaryad o‘tganda anodda n.sh. da necha ml O₂ chiqadi? F = 96 500 C/mol, Vm = 22,4 l/mol.', 'Сколько мл O₂ (н.у.) выделится на аноде, когда через раствор CuSO₄ пройдёт 965 Кл? F = 96 500 Кл/моль, Vm = 22,4 л/моль.', 'How many mL of O₂ (STP) form at the anode when 965 C pass through CuSO₄ solution? F = 96 500 C/mol, Vm = 22.4 L/mol.'),
      56, 'ml', 1, t('n(e⁻) = 965 / 96 500 = 0,01 mol. Bir molekula O₂ uchun 4 ta elektron: n(O₂) = 0,01 / 4 = 0,0025 mol; V = 0,0025 · 22 400 = 56 ml.', 'n(e⁻) = 965 / 96 500 = 0,01 моль. На одну молекулу O₂ — 4 электрона: n(O₂) = 0,01 / 4 = 0,0025 моль; V = 0,0025 · 22 400 = 56 мл.', 'n(e⁻) = 965 / 96 500 = 0.01 mol. One O₂ molecule needs 4 electrons: n(O₂) = 0.01 / 4 = 0.0025 mol; V = 0.0025 · 22 400 = 56 mL.')),
    hwOpen('hw5', t('Nega CuSO₄ eritmasi elektrolizida katodda vodorod emas, mis ajraladi? Tushuntiring.', 'Почему при электролизе раствора CuSO₄ на катоде выделяется медь, а не водород? Объясните.', 'Why does copper, not hydrogen, form at the cathode in the electrolysis of CuSO₄ solution? Explain.'),
      t(
        'Mis metallarning kuchlanish qatorida vodoroddan keyin turadi, shuning uchun Cu²⁺ ionlari suv molekulalari va H⁺ ionlariga qaraganda osonroq elektron qabul qiladi. Katodda avval mis qaytariladi; Cu²⁺ tugagandan keyingina vodorod chiqa boshlaydi.',
        'Медь стоит в ряду напряжений после водорода, поэтому ионы Cu²⁺ принимают электроны легче, чем молекулы воды и ионы H⁺. На катоде сначала восстанавливается медь; водород начинает выделяться, только когда ионы Cu²⁺ закончатся.',
        'Copper comes after hydrogen in the reactivity series, so Cu²⁺ ions accept electrons more easily than water molecules and H⁺ ions. Copper is reduced at the cathode first; hydrogen starts to form only once the Cu²⁺ ions run out.',
      )),
  ],
}
