/**
 * Grade-11 lab 2 — Electrolysis of water (sulfuric acid as the electrolyte, graphite electrodes, 2 A):
 * distilled water alone carries no current (the reaction requires H₂SO₄); 20 drops of H₂SO₄ 1 M are added,
 * the current is switched on → 'g11-water-electrolysis'; after 965 C: 0,005 mol H₂ (112 ml) and 0,0025 mol O₂ (56 ml) at STP.
 * Honest limit: the cell has no gas-collecting tubes; the 2 : 1 ratio is seen in the bubbles and checked by calculation.
 */
import type { Lesson } from '../../../contracts/types'
import { hwChoice, hwNumber, hwOpen, PPE_BENCH, ppeStep, q, quizStep, same, step, t } from '../lessons/intro-kit'
import { F_CHARGE, F_FARADAY, F_GAS } from './kit'

export const waterElectrolysis: Lesson = {
  id: 'g11-water-electrolysis',
  order: 2,
  grade: 11,
  title: t('Suvning elektrolizi', 'Электролиз воды', 'Electrolysis of water'),
  summary: t(
    'Sulfat kislota qo‘shilgan suv tok ta’sirida vodorod va kislorodga parchalanadi; gazlar hajmi 2 : 1 nisbatda.',
    'Вода с добавкой серной кислоты разлагается током на водород и кислород; объёмы газов относятся как 2 : 1.',
    'Water with a little sulfuric acid is split by the current into hydrogen and oxygen; the gas volumes are in a 2 : 1 ratio.',
  ),
  goals: [
    t('Toza suv tokni yomon o‘tkazishini va elektrolit vazifasini tushunish', 'Понять, что чистая вода плохо проводит ток, и роль электролита', 'Understand that pure water conducts poorly and what the electrolyte does'),
    t('Katodda H₂, anodda O₂ chiqishini kuzatish', 'Наблюдать выделение H₂ на катоде и O₂ на аноде', 'Observe H₂ at the cathode and O₂ at the anode'),
    t('O‘tgan zaryad bo‘yicha gazlar hajmini hisoblash', 'Рассчитывать объёмы газов по прошедшему заряду', 'Calculate the gas volumes from the charge passed'),
  ],
  durationMin: 20,
  level: 'intermediate',
  theory: [
    t(
      '**Toza suv** juda kam ionlarga ega, shuning uchun tokni yomon o‘tkazadi. Unga ozgina **elektrolit** — masalan, sulfat kislota — qo‘shilsa, eritmada ionlar ko‘payadi va tok o‘ta boshlaydi. Sulfat kislota o‘zi sarflanmaydi: u faqat tok tashuvchi.',
      '**Чистая вода** содержит очень мало ионов и поэтому плохо проводит ток. Если добавить немного **электролита** — например, серной кислоты, — ионов становится больше и ток начинает идти. Серная кислота при этом не расходуется: она только переносит ток.',
      '**Pure water** has very few ions, so it conducts electricity poorly. Adding a little **electrolyte** — sulfuric acid, for example — gives many more ions, and current starts to flow. The sulfuric acid is not used up: it only carries the current.',
    ),
    t(
      '**Elektrodlarda.** Katodda (−): 4H⁺ + 4e⁻ → 2H₂↑. Anodda (+): 2H₂O − 4e⁻ → O₂↑ + 4H⁺. Umumiy tenglama: 2H₂O → 2H₂↑ + O₂↑. Har 4 mol elektronga 2 mol H₂ va 1 mol O₂ to‘g‘ri keladi, shuning uchun vodorod hajmi kisloroddan ikki baravar ko‘p.',
      '**На электродах.** На катоде (−): 4H⁺ + 4e⁻ → 2H₂↑. На аноде (+): 2H₂O − 4e⁻ → O₂↑ + 4H⁺. Общее уравнение: 2H₂O → 2H₂↑ + O₂↑. На каждые 4 моль электронов приходится 2 моль H₂ и 1 моль O₂, поэтому объём водорода вдвое больше объёма кислорода.',
      '**At the electrodes.** Cathode (−): 4H⁺ + 4e⁻ → 2H₂↑. Anode (+): 2H₂O − 4e⁻ → O₂↑ + 4H⁺. Overall: 2H₂O → 2H₂↑ + O₂↑. Every 4 mol of electrons give 2 mol of H₂ and 1 mol of O₂, so the volume of hydrogen is twice that of oxygen.',
    ),
    t(
      '**Bu darsda.** Tok kuchi 2 A. Elektrolizyorda gaz yig‘uvchi naychalar yo‘q: gazlar pufakcha bo‘lib havoga chiqadi, 2 : 1 nisbat pufakchalar sonida ko‘rinadi va hisob bilan tekshiriladi.',
      '**В этой работе.** Сила тока 2 А. В электролизёре нет трубок для сбора газов: газы уходят пузырьками в воздух, соотношение 2 : 1 видно по числу пузырьков и проверяется расчётом.',
      '**In this lab.** The current is 2 A. The cell has no gas-collecting tubes: the gases escape as bubbles; the 2 : 1 ratio shows in the number of bubbles and is checked by calculation.',
    ),
  ],
  equations: [
    'K(−): 4H⁺ + 4e⁻ → 2H₂↑',
    'A(+): 2H₂O − 4e⁻ → O₂↑ + 4H⁺',
    '2H₂O → 2H₂↑ + O₂↑',
  ],
  bench: [
    ...PPE_BENCH,
    { id: 'cell', kind: 'electrolyzer', x: 520, y: 610, label: 'H₂O', contents: [{ substance: 'water', ml: 150 }] },
    { id: 'bottleAcid', kind: 'reagentBottle', x: 700, y: 610, label: 'H₂SO₄ 1 M', contents: [{ substance: 'h2so4', ml: 50, molL: 1 }] },
    { id: 'dropperAcid', kind: 'dropper', x: 790, y: 600 },
  ],
  reagents: ['h2so4', 'water'],
  steps: [
    ppeStep(t(
      'Sulfat kislota o‘yuvchi. Elektrolizda vodorod hosil bo‘ladi — u havo bilan portlovchi aralashma beradi, yaqinda olov bo‘lmasin. Ko‘zoynak va qo‘lqop shart.',
      'Серная кислота едкая. При электролизе образуется водород — с воздухом он даёт взрывчатую смесь, рядом не должно быть огня. Очки и перчатки обязательны.',
      'Sulfuric acid is corrosive. Electrolysis produces hydrogen, which forms an explosive mixture with air: keep flames away. Goggles and gloves are essential.',
    )),
    step({
      id: 'inspect',
      title: t('Elektrolizyor va kislotani ko‘zdan kechiring', 'Осмотрите электролизёр и кислоту', 'Look at the cell and the acid'),
      instruction: t('Kursorni elektrolizyor va shisha ustiga olib boring va yorliqlarni o‘qing.', 'Наведите курсор на электролизёр и склянку и прочитайте надписи.', 'Hover over the cell and the bottle and read the labels.'),
      safety: [t('Tok o‘chiq ekanini tekshiring: chiroq qizil bo‘lishi kerak.', 'Убедитесь, что ток выключен: лампа должна быть красной.', 'Check that the current is off: the lamp must be red.')],
      hint: t('Elektrolizyorda 150 ml distillangan suv bor. Tokni hozir yoqsangiz ham, hech narsa bo‘lmaydi: toza suv tok o‘tkazmaydi.', 'В электролизёре 150 мл дистиллированной воды. Если включить ток сейчас, ничего не произойдёт: чистая вода ток не проводит.', 'The cell holds 150 mL of distilled water. Even if you switch the current on now, nothing happens: pure water does not conduct.'),
      observation: t(
        'Elektrolizyorda 150 ml distillangan suv, shishada H₂SO₄ 1 M. Toza suvda ionlar juda kam — elektrolit kerak.',
        'В электролизёре 150 мл дистиллированной воды, в склянке H₂SO₄ 1 М. В чистой воде очень мало ионов — нужен электролит.',
        'The cell holds 150 mL of distilled water and the bottle H₂SO₄ 1 M. Pure water has very few ions, so an electrolyte is needed.',
      ),
      goal: { type: 'inspect', kinds: ['electrolyzer', 'reagentBottle'] },
    }),
    step({
      id: 'acid',
      title: t('Suvga sulfat kislota qo‘shing', 'Добавьте в воду серную кислоту', 'Add sulfuric acid to the water'),
      instruction: t('Tomizgichni H₂SO₄ shishasida to‘ldiring va elektrolizyordagi suvga 20 tomchi tomizing.', 'Наберите H₂SO₄ в пипетку и добавьте 20 капель в воду в электролизёре.', 'Fill the dropper from the H₂SO₄ bottle and add 20 drops to the water in the cell.'),
      safety: [t('Kislotani doim suvga qo‘shing, aksincha emas.', 'Всегда добавляйте кислоту в воду, а не наоборот.', 'Always add acid to water, never the other way round.')],
      hint: t('Tomizgich bir marta to‘ldirilganda 1 ml oladi — bu 20 tomchi: bitta to‘la tomizgich yetadi.', 'Пипетка за один раз набирает 1 мл — это 20 капель: хватит одной полной пипетки.', 'One filling of the dropper holds 1 mL — that is 20 drops: one full dropper is enough.'),
      observation: t(
        'Suvga 1 ml H₂SO₄ 1 M (0,001 mol) qo‘shildi. Endi eritmada H⁺ va SO₄²⁻ ionlari ko‘p — u tok o‘tkaza oladi.',
        'В воду добавлен 1 мл H₂SO₄ 1 М (0,001 моль). Теперь в растворе много ионов H⁺ и SO₄²⁻ — он может проводить ток.',
        '1 mL of H₂SO₄ 1 M (0.001 mol) has been added. The solution now has plenty of H⁺ and SO₄²⁻ ions and can carry the current.',
      ),
      goal: { type: 'add', substance: 'h2so4', to: 'electrolyzer', minDrops: 20, target: 'cell' },
    }),
    step({
      id: 'on',
      title: t('Tokni yoqing', 'Включите ток', 'Switch the current on'),
      instruction: t('Elektrolizyorni tanlang va «Tokni yoqish» tugmasini (yoki Probel) bosing. Ikkala elektroddagi pufakchalarni solishtiring.', 'Выберите электролизёр и нажмите «Включить ток» (или Пробел). Сравните пузырьки на обоих электродах.', 'Select the cell and press “Switch current on” (or Space). Compare the bubbles at the two electrodes.'),
      safety: [t('Vodorod yonuvchi: elektrolizyor yaqinida olov yoqmang.', 'Водород горюч: не зажигайте огонь рядом с электролизёром.', 'Hydrogen is flammable: do not light a flame near the cell.')],
      hint: t('Chiroq yashil yonsa, tok o‘tmoqda.', 'Если лампа горит зелёным, ток идёт.', 'When the lamp is green, current is flowing.'),
      observation: t(
        'Ikkala elektrodda gaz pufakchalari chiqmoqda: katodda (chapda) vodorod, anodda (o‘ngda) kislorod. Katoddagi pufakchalar ikki baravar ko‘p.',
        'На обоих электродах выделяются пузырьки газа: на катоде (слева) водород, на аноде (справа) кислород. На катоде пузырьков вдвое больше.',
        'Gas bubbles rise at both electrodes: hydrogen at the cathode (left), oxygen at the anode (right). There are twice as many bubbles at the cathode.',
      ),
      goal: { type: 'reaction', reaction: 'g11-water-electrolysis' },
    }),
    step({
      id: 'charge',
      title: t('965 C zaryad o‘tkazing', 'Пропустите заряд 965 Кл', 'Pass a charge of 965 C'),
      instruction: t('Ma’lumot oynasida «O‘tgan zaryad» 965 C ga yetguncha kuting. Vaqt tezligini ×20 qilib, kutishni qisqartiring.', 'Подождите, пока «Прошедший заряд» в карточке электролизёра не достигнет 965 Кл. Поставьте скорость времени ×20, чтобы не ждать долго.', 'Wait until “Charge passed” in the inspector card reaches 965 C. Set the time speed to ×20 to wait less.'),
      safety: [t('Ish tugagach tokni o‘chiring.', 'После работы выключите ток.', 'Switch the current off when you finish.')],
      hint: t('2 A tokda 965 C uchun 482,5 s kerak; ×20 tezlikda bu taxminan 24 s.', 'При токе 2 А для 965 Кл нужно 482,5 с; на скорости ×20 это около 24 с.', 'At 2 A, 965 C take 482.5 s; at ×20 speed that is about 24 s.'),
      observation: t(
        '965 C o‘tdi: n(e⁻) = 0,01 mol. Katodda n(H₂) = 0,005 mol (n.sh. da 112 ml), anodda n(O₂) = 0,0025 mol (56 ml) chiqdi: V(H₂) : V(O₂) = 2 : 1. Sulfat kislota miqdori o‘zgarmadi.',
        'Прошло 965 Кл: n(e⁻) = 0,01 моль. На катоде выделилось n(H₂) = 0,005 моль (112 мл при н.у.), на аноде n(O₂) = 0,0025 моль (56 мл): V(H₂) : V(O₂) = 2 : 1. Количество серной кислоты не изменилось.',
        '965 C have passed: n(e⁻) = 0.01 mol. The cathode gave n(H₂) = 0.005 mol (112 mL at STP), the anode n(O₂) = 0.0025 mol (56 mL): V(H₂) : V(O₂) = 2 : 1. The amount of sulfuric acid did not change.',
      ),
      goal: { type: 'charge', minC: 965 },
    }),
    quizStep(t(
      'Ajoyib! Siz suvni elektroliz qilib, vodorod va kislorod oldingiz va ularning hajmlarini zaryad bo‘yicha hisobladingiz. Tokni o‘chirishni unutmang.',
      'Отлично! Вы разложили воду электролизом на водород и кислород и рассчитали их объёмы по заряду. Не забудьте выключить ток.',
      'Great! You split water into hydrogen and oxygen by electrolysis and calculated their volumes from the charge. Do not forget to switch the current off.',
    )),
  ],
  quiz: [
    q('q1', t('Suv elektrolizida katodda qaysi gaz chiqadi?', 'Какой газ выделяется на катоде при электролизе воды?', 'Which gas forms at the cathode in the electrolysis of water?'),
      [same('H₂'), same('O₂'), same('SO₂'), same('CO₂')], 0,
      t('Katodda H⁺ ionlari elektron oladi: 4H⁺ + 4e⁻ → 2H₂↑.', 'На катоде ионы H⁺ принимают электроны: 4H⁺ + 4e⁻ → 2H₂↑.', 'At the cathode H⁺ ions gain electrons: 4H⁺ + 4e⁻ → 2H₂↑.')),
    q('q2', t('Suv elektrolizida H₂ va O₂ hajmlari qanday nisbatda?', 'В каком соотношении объёмы H₂ и O₂ при электролизе воды?', 'In what ratio are the volumes of H₂ and O₂ in the electrolysis of water?'),
      [same('2 : 1'), same('1 : 1'), same('1 : 2'), same('4 : 1')], 0,
      t('2H₂O → 2H₂↑ + O₂↑: 2 mol vodorodga 1 mol kislorod to‘g‘ri keladi.', '2H₂O → 2H₂↑ + O₂↑: на 2 моль водорода приходится 1 моль кислорода.', '2H₂O → 2H₂↑ + O₂↑: 2 mol of hydrogen for every 1 mol of oxygen.')),
    q('q3', t('Nega suvga ozgina sulfat kislota qo‘shiladi?', 'Зачем в воду добавляют немного серной кислоты?', 'Why is a little sulfuric acid added to the water?'),
      [t('Eritma tok o‘tkazishi uchun', 'Чтобы раствор проводил ток', 'So that the solution conducts electricity'), t('Vodorodni ko‘paytirish uchun', 'Чтобы получить больше водорода', 'To get more hydrogen'), t('Suvni isitish uchun', 'Чтобы нагреть воду', 'To heat the water'), t('Kislorodni bog‘lash uchun', 'Чтобы связать кислород', 'To bind the oxygen')],
      0,
      t('Toza suvda ionlar juda kam. Elektrolit ionlar beradi va tok o‘tadi.', 'В чистой воде очень мало ионов. Электролит даёт ионы, и ток идёт.', 'Pure water has very few ions. The electrolyte provides ions, so current flows.')),
    q('q4', t('Elektroliz davomida sulfat kislota miqdori qanday o‘zgaradi?', 'Как меняется количество серной кислоты во время электролиза?', 'How does the amount of sulfuric acid change during electrolysis?'),
      [t('O‘zgarmaydi', 'Не меняется', 'It does not change'), t('Tez kamayadi', 'Быстро уменьшается', 'It decreases quickly'), t('Ikki baravar ortadi', 'Увеличивается вдвое', 'It doubles'), t('To‘liq gazga aylanadi', 'Полностью превращается в газ', 'It all turns into gas')],
      0,
      t('Parchalanadigan modda — suv. Anodda hosil bo‘lgan H⁺ katodda sarflanadi, shuning uchun H₂SO₄ miqdori o‘zgarmaydi.', 'Разлагается вода. Ионы H⁺, образующиеся на аноде, расходуются на катоде, поэтому количество H₂SO₄ не меняется.', 'It is the water that is split. The H⁺ formed at the anode is used up at the cathode, so the amount of H₂SO₄ stays the same.')),
    q('q5', t('965 C zaryad o‘tganda necha mol H₂ hosil bo‘ladi? F = 96 485 C/mol.', 'Сколько моль H₂ образуется при прохождении 965 Кл? F = 96 485 Кл/моль.', 'How many moles of H₂ form when 965 C pass? F = 96 485 C/mol.'),
      [t('0,005 mol', '0,005 моль', '0.005 mol'), t('0,01 mol', '0,01 моль', '0.01 mol'), t('0,0025 mol', '0,0025 моль', '0.0025 mol'), t('0,02 mol', '0,02 моль', '0.02 mol')], 0,
      t('n(e⁻) = 965 / 96 485 = 0,01 mol. Bir molekula H₂ uchun 2 ta elektron: n(H₂) = 0,005 mol.', 'n(e⁻) = 965 / 96 485 = 0,01 моль. На одну молекулу H₂ — 2 электрона: n(H₂) = 0,005 моль.', 'n(e⁻) = 965 / 96 485 = 0.01 mol. One H₂ molecule needs 2 electrons: n(H₂) = 0.005 mol.')),
  ],
  formulas: [F_CHARGE, F_FARADAY, F_GAS],
  homework: [
    hwChoice('hw1', t('Suv elektrolizida anodda qaysi jarayon boradi?', 'Какой процесс идёт на аноде при электролизе воды?', 'Which process takes place at the anode in the electrolysis of water?'),
      [same('2H₂O − 4e⁻ → O₂ + 4H⁺'), same('4H⁺ + 4e⁻ → 2H₂'), same('SO₄²⁻ + 2e⁻ → SO₃²⁻'), same('O₂ + 4e⁻ → 2O²⁻')], 0,
      t('Anodda oksidlanish boradi: suv elektron berib kislorodga aylanadi.', 'На аноде идёт окисление: вода отдаёт электроны и превращается в кислород.', 'Oxidation happens at the anode: water gives up electrons and becomes oxygen.')),
    hwNumber('hw2', t('Suv elektrolizida 1930 C zaryad o‘tdi. Katodda n.sh. da necha litr H₂ chiqadi? F = 96 500 C/mol, Vm = 22,4 l/mol.', 'При электролизе воды прошёл заряд 1930 Кл. Сколько литров H₂ (н.у.) выделится на катоде? F = 96 500 Кл/моль, Vm = 22,4 л/моль.', 'A charge of 1930 C passed in the electrolysis of water. How many litres of H₂ (STP) form at the cathode? F = 96 500 C/mol, Vm = 22.4 L/mol.'),
      0.224, 'L', 0.005, t('n(e⁻) = 1930 / 96 500 = 0,02 mol; n(H₂) = 0,02 / 2 = 0,01 mol; V = 0,01 · 22,4 = 0,224 l.', 'n(e⁻) = 1930 / 96 500 = 0,02 моль; n(H₂) = 0,02 / 2 = 0,01 моль; V = 0,01 · 22,4 = 0,224 л.', 'n(e⁻) = 1930 / 96 500 = 0.02 mol; n(H₂) = 0.02 / 2 = 0.01 mol; V = 0.01 · 22.4 = 0.224 L.')),
    hwNumber('hw3', t('965 C zaryad o‘tganda ikkala elektrodda jami necha ml gaz (n.sh.) chiqadi? F = 96 500 C/mol, Vm = 22,4 l/mol.', 'Сколько мл газа (н.у.) всего выделится на обоих электродах при прохождении 965 Кл? F = 96 500 Кл/моль, Vm = 22,4 л/моль.', 'How many mL of gas (STP) form in total at both electrodes when 965 C pass? F = 96 500 C/mol, Vm = 22.4 L/mol.'),
      168, 'ml', 2, t('n(e⁻) = 0,01 mol; n(H₂) = 0,005 mol → 112 ml; n(O₂) = 0,0025 mol → 56 ml. Jami 112 + 56 = 168 ml.', 'n(e⁻) = 0,01 моль; n(H₂) = 0,005 моль → 112 мл; n(O₂) = 0,0025 моль → 56 мл. Всего 112 + 56 = 168 мл.', 'n(e⁻) = 0.01 mol; n(H₂) = 0.005 mol → 112 mL; n(O₂) = 0.0025 mol → 56 mL. In total 112 + 56 = 168 mL.')),
    hwNumber('hw4', t('9650 C zaryad o‘tganda necha gramm suv parchalanadi? M(H₂O) = 18 g/mol, F = 96 500 C/mol.', 'Сколько граммов воды разложится при прохождении 9650 Кл? M(H₂O) = 18 г/моль, F = 96 500 Кл/моль.', 'How many grams of water are split when 9650 C pass? M(H₂O) = 18 g/mol, F = 96 500 C/mol.'),
      0.9, 'g', 0.01, t('n(e⁻) = 9650 / 96 500 = 0,1 mol. 2H₂O ga 4e⁻ kerak: n(H₂O) = 0,1 / 2 = 0,05 mol; m = 0,05 · 18 = 0,9 g.', 'n(e⁻) = 9650 / 96 500 = 0,1 моль. На 2H₂O нужно 4e⁻: n(H₂O) = 0,1 / 2 = 0,05 моль; m = 0,05 · 18 = 0,9 г.', 'n(e⁻) = 9650 / 96 500 = 0.1 mol. 2H₂O need 4e⁻: n(H₂O) = 0.1 / 2 = 0.05 mol; m = 0.05 · 18 = 0.9 g.')),
    hwOpen('hw5', t('Nega suv elektrolizida vodorod hajmi kislorod hajmidan ikki baravar ko‘p? Elektronlar soni orqali tushuntiring.', 'Почему при электролизе воды объём водорода вдвое больше объёма кислорода? Объясните через число электронов.', 'Why is the volume of hydrogen twice that of oxygen in the electrolysis of water? Explain using the number of electrons.'),
      t(
        'Bir molekula H₂ hosil bo‘lishi uchun 2 ta elektron, bir molekula O₂ uchun 4 ta elektron kerak. Bir xil zaryad o‘tganda H₂ molekulalari O₂ dan ikki baravar ko‘p hosil bo‘ladi. Bir xil sharoitda gaz hajmi molekulalar soniga proporsional, shuning uchun V(H₂) : V(O₂) = 2 : 1.',
        'Для образования одной молекулы H₂ нужно 2 электрона, а одной молекулы O₂ — 4 электрона. При одном и том же заряде молекул H₂ образуется вдвое больше, чем O₂. При одинаковых условиях объём газа пропорционален числу молекул, поэтому V(H₂) : V(O₂) = 2 : 1.',
        'One H₂ molecule needs 2 electrons and one O₂ molecule needs 4. For the same charge, twice as many H₂ molecules form as O₂ molecules. Under the same conditions a gas volume is proportional to the number of molecules, so V(H₂) : V(O₂) = 2 : 1.',
      )),
  ],
}
