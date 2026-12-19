/**
 * Grade-11 lab 3 — Chemical equilibrium: chromate ⇌ dichromate (Le Chatelier’s principle):
 * 1) 10 drops of HCl 2 M into Na₂CrO₄ 0,2 M (2 ml, 0,4 mmol) → equilibrium shifts to Cr₂O₇²⁻ (orange);
 * 2) 15 drops of NaOH 2 M neutralise the acid and turn the dichromate back into CrO₄²⁻ (yellow, 'g11-dichromate-naoh');
 * 3) 10 more drops of HCl (20 in all) → orange again: the shift is reversible.
 * 'g11-chromate-dichromate' is an equilibrium reaction (K = 10⁴); tube 2 is the yellow control.
 */
import type { Lesson } from '../../../contracts/types'
import { hwChoice, hwNumber, hwOpen, PPE_BENCH, ppeStep, q, quizStep, rackWithTubes, same, step, t } from '../lessons/intro-kit'
import { F_KC, F_MASS, F_N_MASS } from './kit'

export const chromateEquilibrium: Lesson = {
  id: 'g11-chromate-equilibrium',
  order: 3,
  grade: 11,
  title: t('Kimyoviy muvozanatning siljishi', 'Смещение химического равновесия', 'Shifting a chemical equilibrium'),
  summary: t(
    'Xromat va dixromat ionlari muvozanatini kislota va ishqor bilan ikki tomonga siljitib, Le Shatelye prinsipini kuzatamiz.',
    'Смещая равновесие хромат-ионов и дихромат-ионов кислотой и щёлочью в обе стороны, наблюдаем принцип Ле Шателье.',
    'Shifting the chromate–dichromate equilibrium both ways with acid and alkali, we observe Le Chatelier’s principle.',
  ),
  goals: [
    t('Qaytar reaksiya va kimyoviy muvozanat tushunchasini bilish', 'Знать понятия обратимой реакции и химического равновесия', 'Know what a reversible reaction and chemical equilibrium are'),
    t('Konsentratsiya o‘zgarganda muvozanat qaysi tomonga siljishini aniqlash', 'Определять, куда смещается равновесие при изменении концентрации', 'Predict which way an equilibrium shifts when a concentration changes'),
    t('2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O muvozanatini yozish', 'Записывать равновесие 2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O', 'Write the equilibrium 2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O'),
  ],
  durationMin: 15,
  level: 'intermediate',
  theory: [
    t(
      '**Qaytar reaksiya** bir vaqtda ikki tomonga boradi. To‘g‘ri va teskari reaksiyalar tezligi tenglashganda **kimyoviy muvozanat** qaror topadi: moddalar konsentratsiyasi endi o‘zgarmaydi. Muvozanat konstantasi K = [mahsulotlar] / [boshlang‘ich moddalar] (koeffitsiyentlar daraja sifatida).',
      '**Обратимая реакция** идёт одновременно в обе стороны. Когда скорости прямой и обратной реакций сравниваются, устанавливается **химическое равновесие**: концентрации веществ больше не меняются. Константа равновесия K = [продукты] / [исходные вещества] (коэффициенты — в степенях).',
      'A **reversible reaction** runs both ways at once. When the forward and reverse rates become equal, **chemical equilibrium** is reached: the concentrations stop changing. The equilibrium constant K = [products] / [reactants] (coefficients as powers).',
    ),
    t(
      '**Le Shatelye prinsipi.** Muvozanatdagi sistemaga tashqi ta’sir ko‘rsatilsa, muvozanat shu ta’sirni kamaytiradigan tomonga siljiydi. Biror modda qo‘shilsa, muvozanat uni sarflaydigan tomonga; modda chiqarib olinsa, uni hosil qiladigan tomonga siljiydi.',
      '**Принцип Ле Шателье.** Если на систему в равновесии оказать внешнее воздействие, равновесие смещается в сторону, ослабляющую это воздействие. При добавлении вещества равновесие смещается в сторону его расходования, при удалении — в сторону его образования.',
      '**Le Chatelier’s principle.** If a system at equilibrium is disturbed, the equilibrium shifts the way that reduces the disturbance. Adding a substance shifts it towards using that substance up; removing a substance shifts it towards making more of it.',
    ),
    t(
      '**Xromat va dixromat.** Eritmada 2CrO₄²⁻ (sariq) + 2H⁺ ⇌ Cr₂O₇²⁻ (to‘q sariq) + H₂O muvozanati bor. Kislota H⁺ qo‘shadi — muvozanat o‘ngga siljiydi va eritma to‘q sariq bo‘ladi. Ishqordagi OH⁻ ionlari H⁺ ni suvga bog‘laydi — muvozanat chapga qaytadi va eritma yana sariq bo‘ladi.',
      '**Хромат и дихромат.** В растворе существует равновесие 2CrO₄²⁻ (жёлтый) + 2H⁺ ⇌ Cr₂O₇²⁻ (оранжевый) + H₂O. Кислота добавляет H⁺ — равновесие смещается вправо, раствор становится оранжевым. Ионы OH⁻ щёлочи связывают H⁺ в воду — равновесие возвращается влево, и раствор снова жёлтый.',
      '**Chromate and dichromate.** The solution holds the equilibrium 2CrO₄²⁻ (yellow) + 2H⁺ ⇌ Cr₂O₇²⁻ (orange) + H₂O. Acid adds H⁺, so the equilibrium shifts right and the solution turns orange. The OH⁻ ions of an alkali bind H⁺ into water, so the equilibrium moves back left and the solution is yellow again.',
    ),
  ],
  equations: [
    '2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O',
    '2Na₂CrO₄ + 2HCl ⇌ Na₂Cr₂O₇ + 2NaCl + H₂O',
    'HCl + NaOH → NaCl + H₂O',
    'Cr₂O₇²⁻ + 2OH⁻ → 2CrO₄²⁻ + H₂O',
  ],
  bench: [
    ...PPE_BENCH,
    ...rackWithTubes(420, [
      { id: 'tube1', label: 'Na₂CrO₄ 0,2 M', contents: [{ substance: 'na2cro4', ml: 2, molL: 0.2 }] },
      { id: 'tube2', label: 'Na₂CrO₄ (nazorat)', contents: [{ substance: 'na2cro4', ml: 2, molL: 0.2 }] },
    ]),
    { id: 'bottleAcid', kind: 'reagentBottle', x: 700, y: 610, label: 'HCl 2 M', contents: [{ substance: 'hcl', ml: 50, molL: 2 }] },
    { id: 'dropperAcid', kind: 'dropper', x: 790, y: 600 },
    { id: 'bottleBase', kind: 'reagentBottle', x: 880, y: 610, label: 'NaOH 2 M', contents: [{ substance: 'naoh', ml: 50, molL: 2 }] },
    { id: 'dropperBase', kind: 'dropper', x: 970, y: 600 },
  ],
  reagents: ['na2cro4', 'hcl', 'naoh'],
  steps: [
    ppeStep(t(
      'Xrom(VI) tuzlari zaharli, xlorid kislota va natriy gidroksid o‘yuvchi. Ko‘zoynak va qo‘lqop shart; eritmalarni teriga tekkizmang.',
      'Соли хрома(VI) ядовиты, соляная кислота и гидроксид натрия едкие. Очки и перчатки обязательны; не допускайте попадания растворов на кожу.',
      'Chromium(VI) salts are toxic; hydrochloric acid and sodium hydroxide are corrosive. Goggles and gloves are essential; keep the solutions off your skin.',
    )),
    step({
      id: 'inspect',
      title: t('Probirkalar va reaktivlarni ko‘zdan kechiring', 'Осмотрите пробирки и реактивы', 'Look at the tubes and reagents'),
      instruction: t('Kursorni probirkalar va shishalar ustiga olib boring va yorliqlarni o‘qing.', 'Наведите курсор на пробирки и склянки и прочитайте надписи.', 'Hover over the tubes and the bottles and read the labels.'),
      safety: [t('Har bir reaktiv uchun alohida tomizgich ishlating.', 'Для каждого реактива используйте отдельную пипетку.', 'Use a separate dropper for each reagent.')],
      hint: t('Ikkala probirkada Na₂CrO₄ 0,2 M eritmasi bor; 2-probirka nazorat uchun, unga hech narsa qo‘shmang.', 'В обеих пробирках раствор Na₂CrO₄ 0,2 М; 2-я пробирка — контроль, в неё ничего не добавляйте.', 'Both tubes hold Na₂CrO₄ 0.2 M; tube 2 is the control, so add nothing to it.'),
      observation: t(
        'Ikkala probirkada sariq Na₂CrO₄ eritmasi: rangni CrO₄²⁻ ionlari beradi. Shishalarda HCl 2 M va NaOH 2 M.',
        'В обеих пробирках жёлтый раствор Na₂CrO₄: цвет придают ионы CrO₄²⁻. В склянках HCl 2 М и NaOH 2 М.',
        'Both tubes hold yellow Na₂CrO₄ solution: the colour comes from CrO₄²⁻ ions. The bottles hold HCl 2 M and NaOH 2 M.',
      ),
      goal: { type: 'inspect', kinds: ['testTube', 'reagentBottle'] },
    }),
    step({
      id: 'acid',
      title: t('Xromat eritmasiga kislota qo‘shing', 'Добавьте кислоту к раствору хромата', 'Add acid to the chromate solution'),
      instruction: t('HCl tomizgichini to‘ldiring va 1-probirkaga 10 tomchi tomizing. Rangni 2-probirka bilan solishtiring.', 'Наберите HCl в пипетку и добавьте 10 капель в 1-ю пробирку. Сравните цвет со 2-й пробиркой.', 'Fill the HCl dropper and add 10 drops to tube 1. Compare the colour with tube 2.'),
      safety: [t('Kislota sachrasa, darhol ko‘p suv bilan yuving.', 'При попадании кислоты сразу промойте большим количеством воды.', 'If acid splashes, rinse at once with plenty of water.')],
      hint: t('Tomizgichni HCl shishasi ustida to‘ldiring, so‘ng 1-probirka ustida bosing.', 'Наберите кислоту над склянкой с HCl, затем нажмите над 1-й пробиркой.', 'Fill the dropper over the HCl bottle, then click over tube 1.'),
      observation: t(
        'Eritma to‘q sariq rangga kirdi: H⁺ qo‘shilgani uchun muvozanat o‘ngga, Cr₂O₇²⁻ tomonga siljidi. Nazorat probirkasi sariqligicha qoldi.',
        'Раствор стал оранжевым: из-за добавленных H⁺ равновесие сместилось вправо, к Cr₂O₇²⁻. Контрольная пробирка осталась жёлтой.',
        'The solution turned orange: the added H⁺ shifted the equilibrium to the right, towards Cr₂O₇²⁻. The control tube stayed yellow.',
      ),
      goal: { type: 'add', substance: 'hcl', to: 'testTube', minDrops: 10, target: 'tube1' },
    }),
    step({
      id: 'base',
      title: t('Endi ishqor qo‘shing', 'Теперь добавьте щёлочь', 'Now add alkali'),
      instruction: t('NaOH tomizgichini to‘ldiring va 1-probirkaga 15 tomchi tomizing. Rang qanday o‘zgaradi?', 'Наберите NaOH в пипетку и добавьте 15 капель в 1-ю пробирку. Как меняется цвет?', 'Fill the NaOH dropper and add 15 drops to tube 1. How does the colour change?'),
      safety: [t('Ishqor ko‘zga juda xavfli: ko‘zoynakni yechmang.', 'Щёлочь очень опасна для глаз: не снимайте очки.', 'Alkali is very dangerous to the eyes: keep your goggles on.')],
      hint: t('Avval ortiqcha kislota neytrallanadi, keyin rang sariqqa qaytadi.', 'Сначала нейтрализуется избыток кислоты, затем цвет возвращается к жёлтому.', 'First the excess acid is neutralised, then the colour returns to yellow.'),
      observation: t(
        'Eritma yana sariq bo‘ldi: OH⁻ ionlari H⁺ ni suvga bog‘ladi, H⁺ kamaygani uchun muvozanat chapga, CrO₄²⁻ tomonga qaytdi.',
        'Раствор снова стал жёлтым: ионы OH⁻ связали H⁺ в воду, и из-за уменьшения H⁺ равновесие вернулось влево, к CrO₄²⁻.',
        'The solution is yellow again: OH⁻ ions bound H⁺ into water, and with less H⁺ the equilibrium moved back left, towards CrO₄²⁻.',
      ),
      goal: { type: 'add', substance: 'naoh', to: 'testTube', minDrops: 15, target: 'tube1' },
    }),
    step({
      id: 'acid2',
      title: t('Yana kislota qo‘shing', 'Снова добавьте кислоту', 'Add acid again'),
      instruction: t('1-probirkaga yana 10 tomchi HCl tomizing (jami 20 tomchi). Rang qaytadan o‘zgaradimi?', 'Добавьте в 1-ю пробирку ещё 10 капель HCl (всего 20 капель). Изменится ли цвет снова?', 'Add 10 more drops of HCl to tube 1 (20 drops in all). Does the colour change again?'),
      safety: [t('Tomizgichlarni almashtirib yubormang: HCl uchun faqat HCl tomizgichi.', 'Не перепутайте пипетки: для HCl — только пипетка с HCl.', 'Do not mix up the droppers: use only the HCl dropper for HCl.')],
      hint: t('Avval qolgan ishqor neytrallanadi, so‘ng ortiqcha H⁺ muvozanatni yana o‘ngga siljitadi.', 'Сначала нейтрализуется оставшаяся щёлочь, затем избыток H⁺ снова смещает равновесие вправо.', 'First the remaining alkali is neutralised, then the excess H⁺ shifts the equilibrium right again.'),
      observation: t(
        'Eritma yana to‘q sariq tusga kirdi. Muvozanat ikki tomonga ham siljiy oladi — reaksiya qaytar.',
        'Раствор снова стал оранжевым. Равновесие может смещаться в обе стороны — реакция обратима.',
        'The solution turned orange again. The equilibrium can shift both ways — the reaction is reversible.',
      ),
      goal: { type: 'add', substance: 'hcl', to: 'testTube', minDrops: 20, target: 'tube1' },
    }),
    quizStep(t(
      'Ajoyib! Siz xromat va dixromat muvozanatini ikki tomonga siljitdingiz va Le Shatelye prinsipini o‘z ko‘zingiz bilan ko‘rdingiz.',
      'Отлично! Вы сместили равновесие хромат–дихромат в обе стороны и своими глазами увидели принцип Ле Шателье.',
      'Great! You shifted the chromate–dichromate equilibrium both ways and saw Le Chatelier’s principle with your own eyes.',
    )),
  ],
  quiz: [
    q('q1', t('Na₂CrO₄ eritmasiga kislota qo‘shilganda eritma qanday rangga kiradi?', 'Какой цвет приобретает раствор Na₂CrO₄ при добавлении кислоты?', 'What colour does Na₂CrO₄ solution turn when acid is added?'),
      [t('To‘q sariq', 'Оранжевый', 'Orange'), t('Ko‘k', 'Синий', 'Blue'), t('Rangsiz', 'Бесцветный', 'Colourless'), t('Yashil', 'Зелёный', 'Green')], 0,
      t('Kislotali muhitda Cr₂O₇²⁻ ionlari ko‘payadi, ular eritmaga to‘q sariq rang beradi.', 'В кислой среде становится больше ионов Cr₂O₇²⁻, они окрашивают раствор в оранжевый цвет.', 'In acid there are more Cr₂O₇²⁻ ions, and they colour the solution orange.')),
    q('q2', t('2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O sistemasiga H⁺ qo‘shilsa, muvozanat qaysi tomonga siljiydi?', 'Куда сместится равновесие 2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O при добавлении H⁺?', 'Which way does the equilibrium 2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O shift when H⁺ is added?'),
      [t('O‘ngga, Cr₂O₇²⁻ tomonga', 'Вправо, к Cr₂O₇²⁻', 'To the right, towards Cr₂O₇²⁻'), t('Chapga, CrO₄²⁻ tomonga', 'Влево, к CrO₄²⁻', 'To the left, towards CrO₄²⁻'), t('Siljimaydi', 'Не сместится', 'It does not shift'), t('Reaksiya to‘xtaydi', 'Реакция прекратится', 'The reaction stops')],
      0,
      t('Le Shatelye prinsipiga ko‘ra, muvozanat qo‘shilgan H⁺ ni sarflaydigan tomonga — o‘ngga siljiydi.', 'По принципу Ле Шателье равновесие смещается в сторону расходования добавленных H⁺ — вправо.', 'By Le Chatelier’s principle the equilibrium shifts the way that uses up the added H⁺ — to the right.')),
    q('q3', t('Nega NaOH qo‘shilganda eritma yana sariq bo‘ladi?', 'Почему при добавлении NaOH раствор снова становится жёлтым?', 'Why does the solution turn yellow again when NaOH is added?'),
      [t('OH⁻ ionlari H⁺ ni bog‘laydi', 'Ионы OH⁻ связывают H⁺', 'OH⁻ ions bind H⁺'), t('NaOH sariq rangli', 'NaOH жёлтого цвета', 'NaOH is yellow'), t('Eritma suyuladi', 'Раствор разбавляется', 'The solution is diluted'), t('Xrom cho‘kmaga tushadi', 'Хром выпадает в осадок', 'Chromium precipitates')],
      0,
      t('H⁺ + OH⁻ → H₂O. H⁺ kamaygach, muvozanat uni hosil qiladigan tomonga — chapga, CrO₄²⁻ tomonga siljiydi.', 'H⁺ + OH⁻ → H₂O. Когда H⁺ становится меньше, равновесие смещается в сторону его образования — влево, к CrO₄²⁻.', 'H⁺ + OH⁻ → H₂O. With less H⁺, the equilibrium shifts the way that makes it — to the left, towards CrO₄²⁻.')),
    q('q4', t('Kimyoviy muvozanat holatida nima teng bo‘ladi?', 'Что становится равным в состоянии химического равновесия?', 'What becomes equal at chemical equilibrium?'),
      [t('To‘g‘ri va teskari reaksiyalar tezligi', 'Скорости прямой и обратной реакций', 'The rates of the forward and reverse reactions'), t('Barcha moddalar konsentratsiyasi', 'Концентрации всех веществ', 'The concentrations of all substances'), t('Mahsulotlar va reagentlar massasi', 'Массы продуктов и реагентов', 'The masses of products and reactants'), t('Harorat va bosim', 'Температура и давление', 'Temperature and pressure')],
      0,
      t('Muvozanatda to‘g‘ri va teskari reaksiyalar bir xil tezlikda boradi, shuning uchun konsentratsiyalar o‘zgarmaydi (lekin teng bo‘lishi shart emas).', 'При равновесии прямая и обратная реакции идут с одинаковой скоростью, поэтому концентрации не меняются (но не обязательно равны).', 'At equilibrium the forward and reverse reactions run at the same rate, so the concentrations stay constant (but need not be equal).')),
    q('q5', t('2-probirka (nazorat) nima uchun kerak?', 'Зачем нужна 2-я пробирка (контроль)?', 'Why is tube 2 (the control) needed?'),
      [t('Rang o‘zgarishini boshlang‘ich rang bilan solishtirish uchun', 'Чтобы сравнивать изменение цвета с исходным цветом', 'To compare the colour change with the starting colour'), t('Kislotani saqlash uchun', 'Чтобы хранить кислоту', 'To store the acid'), t('Ishqorni suyultirish uchun', 'Чтобы разбавить щёлочь', 'To dilute the alkali'), t('Eritmani isitish uchun', 'Чтобы нагреть раствор', 'To heat the solution')],
      0,
      t('Nazorat probirkasi boshlang‘ich sariq rangni ko‘rsatib turadi, shunda o‘zgarish aniq ko‘rinadi.', 'Контрольная пробирка сохраняет исходный жёлтый цвет, поэтому изменение хорошо видно.', 'The control tube keeps the starting yellow colour, so the change is easy to see.')),
  ],
  formulas: [F_KC, F_N_MASS, F_MASS],
  homework: [
    hwChoice('hw1', t('Muvozanatdagi N₂ + 3H₂ ⇌ 2NH₃ sistemasiga N₂ qo‘shilsa, nima bo‘ladi?', 'Что произойдёт, если в равновесную систему N₂ + 3H₂ ⇌ 2NH₃ добавить N₂?', 'What happens if N₂ is added to the equilibrium system N₂ + 3H₂ ⇌ 2NH₃?'),
      [t('Muvozanat NH₃ tomonga siljiydi', 'Равновесие сместится в сторону NH₃', 'The equilibrium shifts towards NH₃'), t('Muvozanat N₂ tomonga siljiydi', 'Равновесие сместится в сторону N₂', 'The equilibrium shifts towards N₂'), t('Hech narsa o‘zgarmaydi', 'Ничего не изменится', 'Nothing changes'), t('NH₃ to‘liq parchalanadi', 'NH₃ полностью разложится', 'All the NH₃ decomposes')],
      0,
      t('Qo‘shilgan N₂ ni sarflash uchun muvozanat o‘ngga, NH₃ hosil bo‘lish tomonga siljiydi.', 'Чтобы израсходовать добавленный N₂, равновесие смещается вправо, в сторону образования NH₃.', 'To use up the added N₂, the equilibrium shifts right, towards forming NH₃.')),
    hwNumber('hw2', t('H₂ + I₂ ⇌ 2HI muvozanatida [H₂] = 0,1 mol/l, [I₂] = 0,1 mol/l, [HI] = 0,7 mol/l. Muvozanat konstantasini toping.', 'В равновесии H₂ + I₂ ⇌ 2HI, [H₂] = 0,1 моль/л, [I₂] = 0,1 моль/л, [HI] = 0,7 моль/л. Найдите константу равновесия.', 'At the equilibrium H₂ + I₂ ⇌ 2HI, [H₂] = 0.1 mol/L, [I₂] = 0.1 mol/L, [HI] = 0.7 mol/L. Find the equilibrium constant.'),
      49, null, 0.5, t('K = [HI]² / ([H₂] · [I₂]) = 0,7² / (0,1 · 0,1) = 0,49 / 0,01 = 49.', 'K = [HI]² / ([H₂] · [I₂]) = 0,7² / (0,1 · 0,1) = 0,49 / 0,01 = 49.', 'K = [HI]² / ([H₂] · [I₂]) = 0.7² / (0.1 · 0.1) = 0.49 / 0.01 = 49.')),
    hwNumber('hw3', t('0,02 mol Na₂CrO₄ to‘liq Na₂Cr₂O₇ ga aylansa, necha gramm Na₂Cr₂O₇ hosil bo‘ladi? M(Na₂Cr₂O₇) = 262 g/mol.', 'Сколько граммов Na₂Cr₂O₇ образуется, если 0,02 моль Na₂CrO₄ полностью превратится в Na₂Cr₂O₇? M(Na₂Cr₂O₇) = 262 г/моль.', 'How many grams of Na₂Cr₂O₇ form if 0.02 mol of Na₂CrO₄ is fully converted into Na₂Cr₂O₇? M(Na₂Cr₂O₇) = 262 g/mol.'),
      2.62, 'g', 0.02, t('2Na₂CrO₄ → Na₂Cr₂O₇: n(Na₂Cr₂O₇) = 0,02 / 2 = 0,01 mol; m = 0,01 · 262 = 2,62 g.', '2Na₂CrO₄ → Na₂Cr₂O₇: n(Na₂Cr₂O₇) = 0,02 / 2 = 0,01 моль; m = 0,01 · 262 = 2,62 г.', '2Na₂CrO₄ → Na₂Cr₂O₇: n(Na₂Cr₂O₇) = 0.02 / 2 = 0.01 mol; m = 0.01 · 262 = 2.62 g.')),
    hwNumber('hw4', t('N₂ + 3H₂ ⇌ 2NH₃ muvozanatida [N₂] = 0,5 mol/l, [H₂] = 1 mol/l, [NH₃] = 0,5 mol/l. Muvozanat konstantasini toping.', 'В равновесии N₂ + 3H₂ ⇌ 2NH₃, [N₂] = 0,5 моль/л, [H₂] = 1 моль/л, [NH₃] = 0,5 моль/л. Найдите константу равновесия.', 'At the equilibrium N₂ + 3H₂ ⇌ 2NH₃, [N₂] = 0.5 mol/L, [H₂] = 1 mol/L, [NH₃] = 0.5 mol/L. Find the equilibrium constant.'),
      0.5, null, 0.01, t('K = [NH₃]² / ([N₂] · [H₂]³) = 0,5² / (0,5 · 1³) = 0,25 / 0,5 = 0,5.', 'K = [NH₃]² / ([N₂] · [H₂]³) = 0,5² / (0,5 · 1³) = 0,25 / 0,5 = 0,5.', 'K = [NH₃]² / ([N₂] · [H₂]³) = 0.5² / (0.5 · 1³) = 0.25 / 0.5 = 0.5.')),
    hwOpen('hw5', t('To‘q sariq dixromat eritmasiga ishqor qo‘shilsa, nega u sariq rangga kiradi? Le Shatelye prinsipi bilan tushuntiring.', 'Почему оранжевый раствор дихромата становится жёлтым при добавлении щёлочи? Объясните с помощью принципа Ле Шателье.', 'Why does an orange dichromate solution turn yellow when alkali is added? Explain with Le Chatelier’s principle.'),
      t(
        'Eritmada 2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O muvozanati bor. Ishqordagi OH⁻ ionlari H⁺ bilan suv hosil qiladi va H⁺ konsentratsiyasi kamayadi. Muvozanat H⁺ hosil bo‘ladigan tomonga — chapga siljiydi: Cr₂O₇²⁻ ionlari sariq CrO₄²⁻ ga aylanadi.',
        'В растворе существует равновесие 2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O. Ионы OH⁻ щёлочи образуют с H⁺ воду, и концентрация H⁺ уменьшается. Равновесие смещается в сторону образования H⁺ — влево: ионы Cr₂O₇²⁻ превращаются в жёлтые CrO₄²⁻.',
        'The solution holds the equilibrium 2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O. The OH⁻ ions of the alkali form water with H⁺, so the H⁺ concentration falls. The equilibrium shifts the way that forms H⁺ — to the left: Cr₂O₇²⁻ ions turn into yellow CrO₄²⁻.',
      )),
  ],
}
