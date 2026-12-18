/**
 * Grade-8 lab 5 — Preparing a solution of known mass fraction.
 * The engine cannot weigh solids on a balance, so the 20 % stock (2 g NaCl + 8 g water) is assumed to be prepared
 * beforehand and the student prepares 10 % and 5 % solutions by adding water from the wash bottle (2 mL per squirt).
 * Water density is taken as 1 g/mL, so 1 mL of water = 1 g. This is stated in the lesson text.
 */
import type { Lesson } from '../../../contracts/types'
import { fx, hwChoice, hwNumber, hwOpen, PPE_BENCH, ppeStep, q, quizStep, same, step, t } from '../lessons/intro-kit'

export const massFraction: Lesson = {
  id: 'g8-mass-fraction',
  order: 5,
  grade: 8,
  title: t('Massa ulushi bo‘yicha eritma tayyorlash', 'Приготовление раствора с заданной массовой долей', 'Preparing a solution of a given mass fraction'),
  summary: t(
    'Oldindan tayyorlangan 20 % li tuz eritmasini suv bilan suyultirib, massa ulushi 10 % va 5 % bo‘lgan eritmalarni hisoblab olasiz.',
    'Разбавляя заранее приготовленный 20 %-ный раствор соли водой, рассчитаете и получите растворы с массовой долей 10 % и 5 %.',
    'Dilute a pre-prepared 20 % salt solution with water, and calculate and obtain solutions with mass fractions of 10 % and 5 %.',
  ),
  goals: [
    t('Massa ulushi (ω) tushunchasini va formulasini bilish', 'Знать понятие массовой доли (ω) и её формулу', 'Know the concept and formula of mass fraction (ω)'),
    t('Eritmani suyultirish orqali massa ulushini kamaytirish', 'Уменьшать массовую долю разбавлением раствора', 'Lower a mass fraction by diluting a solution'),
    t('Suyultirishda erigan modda massasi o‘zgarmasligini hisoblash', 'Рассчитывать, что масса растворённого вещества при разбавлении не меняется', 'Calculate that the mass of solute does not change on dilution'),
  ],
  durationMin: 20,
  level: 'intermediate',
  theory: [
    t(
      '**Massa ulushi** (ω) — eritmadagi erigan modda massasining eritma umumiy massasiga nisbati. U foizda ifodalanadi: ω = m(modda) / m(eritma) · 100 %. Masalan, 20 g eritmada 2 g tuz bo‘lsa, ω = 2 / 20 · 100 % = 10 %.',
      '**Массовая доля** (ω) — отношение массы растворённого вещества к общей массе раствора. Её выражают в процентах: ω = m(вещества) / m(раствора) · 100 %. Например, в 20 г раствора 2 г соли: ω = 2 / 20 · 100 % = 10 %.',
      '**Mass fraction** (ω) is the ratio of the mass of solute to the total mass of the solution, expressed in percent: ω = m(solute) / m(solution) · 100 %. For example, if 20 g of solution contains 2 g of salt, ω = 2 / 20 · 100 % = 10 %.',
    ),
    t(
      '**Eritma massasi.** Eritma massasi erigan modda va erituvchi massalarining yig‘indisiga teng: m(eritma) = m(modda) + m(suv). Suvning zichligi taxminan 1 g/ml ga teng, shuning uchun bu darsda 1 ml suv = 1 g deb olinadi.',
      '**Масса раствора.** Масса раствора равна сумме масс растворённого вещества и растворителя: m(раствора) = m(вещества) + m(воды). Плотность воды ≈ 1 г/мл, поэтому в этой работе 1 мл воды = 1 г.',
      '**Mass of the solution.** The mass of a solution equals the sum of the masses of solute and solvent: m(solution) = m(solute) + m(water). The density of water is about 1 g/mL, so in this lab 1 mL of water = 1 g.',
    ),
    t(
      '**Suyultirish.** Eritmaga suv qo‘shilganda erigan modda massasi o‘zgarmaydi, eritma massasi esa ortadi, shuning uchun ω kamayadi. Erigan modda massasi saqlanadi: ω₁ · m₁ = ω₂ · m₂. Masalan, 10 g 20 % eritmaga 10 g suv qo‘shilsa, ω = 2 / 20 · 100 % = 10 % bo‘ladi.',
      '**Разбавление.** При добавлении воды масса растворённого вещества не меняется, а масса раствора растёт, поэтому ω уменьшается. Масса вещества сохраняется: ω₁ · m₁ = ω₂ · m₂. Например, если к 10 г 20 %-ного раствора добавить 10 г воды, ω = 2 / 20 · 100 % = 10 %.',
      '**Dilution.** When water is added, the mass of solute stays the same while the mass of solution grows, so ω decreases. The mass of solute is conserved: ω₁ · m₁ = ω₂ · m₂. For example, adding 10 g of water to 10 g of a 20 % solution gives ω = 2 / 20 · 100 % = 10 %.',
    ),
    t(
      '**Amaliy eslatma.** Odatda tuz tarozida tortiladi va suvda eritiladi. Bu darsda tarozi mavjud emas, shuning uchun 20 % li stok eritma oldindan tayyorlangan deb hisoblanadi (2 g tuz + 8 g suv). Siz uni faqat suyultirasiz.',
      '**Практическое замечание.** Обычно соль взвешивают на весах и растворяют в воде. В этой работе весов нет, поэтому 20 %-ный раствор-основа считается заранее приготовленным (2 г соли + 8 г воды). Вы его только разбавляете.',
      '**Practical note.** Normally the salt is weighed on a balance and dissolved in water. This lab has no balance, so the 20 % stock solution is assumed to be prepared beforehand (2 g of salt + 8 g of water). You only dilute it.',
    ),
  ],
  equations: ['ω = m(modda) / m(eritma) · 100 %', 'm(eritma) = m(modda) + m(suv)', 'ω₁ · m₁ = ω₂ · m₂'],
  bench: [
    ...PPE_BENCH,
    { id: 'stock', kind: 'beaker', x: 700, y: 610, label: 'NaCl 20 %', contents: [{ substance: 'nacl', g: 2 }, { substance: 'water', ml: 8 }] },
    { id: 'wash', kind: 'washBottle', x: 900, y: 592 },
  ],
  reagents: ['nacl', 'water'],
  steps: [
    ppeStep(t('Stakan bilan ishlashda ko‘zoynak va qo‘lqop kiying; tuz changlarini nafas bilan olmang.', 'При работе со стаканом наденьте очки и перчатки; не вдыхайте пыль соли.', 'Put on goggles and gloves when working with the beaker; do not inhale salt dust.')),
    step({
      id: 'inspect',
      title: t('Stakan va yuvgichni ko‘zdan kechiring', 'Осмотрите стакан и промывалку', 'Look at the beaker and wash bottle'),
      instruction: t('Stakan va yuvgich ustida kursorni ushlab, tarkibini o‘qing.', 'Наведите курсор на стакан и промывалку и прочитайте их состав.', 'Hover over the beaker and the wash bottle and read their contents.'),
      safety: [t('Tuz eritmasini tatib ko‘rmang.', 'Не пробуйте раствор соли на вкус.', 'Do not taste the salt solution.')],
      hint: t('Stakan yorlig‘ida eritmaning massa ulushi ko‘rsatilgan.', 'На надписи стакана указана массовая доля раствора.', 'The beaker label shows the mass fraction of the solution.'),
      observation: t(
        'Stakanda 20 % li NaCl eritmasi: 2 g tuz va 8 g suv (jami 10 g). Yuvgichda distillangan suv.',
        'В стакане 20 %-ный раствор NaCl: 2 г соли и 8 г воды (всего 10 г). В промывалке дистиллированная вода.',
        'The beaker holds a 20 % NaCl solution: 2 g of salt and 8 g of water (10 g in total). The wash bottle holds distilled water.',
      ),
      goal: { type: 'inspect', kinds: ['beaker', 'washBottle'] },
    }),
    step({
      id: 'dilute1',
      title: t('Birinchi suyultirish: ω = 10 %', 'Первое разбавление: ω = 10 %', 'First dilution: ω = 10 %'),
      instruction: t('Yuvgich bilan stakanga 10 ml suv qo‘shing (har bir siqish 2 ml — jami 5 marta siqing).', 'Промывалкой добавьте в стакан 10 мл воды (каждое сжатие — 2 мл, всего 5 раз).', 'Use the wash bottle to add 10 mL of water to the beaker (each squeeze gives 2 mL — 5 squeezes in total).'),
      safety: [t('Yuvgichni stakan ustida ehtiyotkorlik bilan bosing, sachramasin.', 'Сжимайте промывалку над стаканом осторожно, чтобы не было брызг.', 'Squeeze the wash bottle carefully over the beaker so that nothing splashes.')],
      hint: t('Har bir siqish 2 ml. 10 ml uchun 5 marta bosing.', 'Каждое сжатие даёт 2 мл. Для 10 мл нажмите 5 раз.', 'Each squeeze gives 2 mL. Press 5 times for 10 mL.'),
      observation: t(
        'Eritma massasi 20 g ga yetdi: ω = 2 / 20 · 100 % = 10 %. Erigan tuz massasi (2 g) o‘zgarmadi.',
        'Масса раствора стала 20 г: ω = 2 / 20 · 100 % = 10 %. Масса растворённой соли (2 г) не изменилась.',
        'The solution now weighs 20 g: ω = 2 / 20 · 100 % = 10 %. The mass of dissolved salt (2 g) has not changed.',
      ),
      goal: { type: 'add', substance: 'water', to: 'beaker', minMl: 10, target: 'stock' },
    }),
    step({
      id: 'dilute2',
      title: t('Ikkinchi suyultirish: ω = 5 %', 'Второе разбавление: ω = 5 %', 'Second dilution: ω = 5 %'),
      instruction: t('Yana 20 ml suv qo‘shing — jami 30 ml bo‘lishi kerak (yuvgichdan 10 marta siqing).', 'Добавьте ещё 20 мл воды — всего должно стать 30 мл (10 сжатий промывалки).', 'Add another 20 mL of water — 30 mL in total (10 squeezes of the wash bottle).'),
      safety: [t('Suyultirilgan eritma ham tuz eritmasi — teriga tegsa yuving.', 'Разбавленный раствор тоже солевой — при попадании на кожу промойте.', 'The diluted solution is still a salt solution — rinse if it touches skin.')],
      hint: t('Hisoblagich jami qo‘shilgan suvni sanaydi: 10 ml dan keyin yana 20 ml.', 'Счётчик учитывает всю добавленную воду: после 10 мл ещё 20 мл.', 'The counter adds up all the water poured in: after 10 mL, another 20 mL.'),
      observation: t(
        'Eritma massasi 40 g: ω = 2 / 40 · 100 % = 5 %. Suyultirish massa ulushini ikki barobar kamaytirdi.',
        'Масса раствора 40 г: ω = 2 / 40 · 100 % = 5 %. Разбавление уменьшило массовую долю вдвое.',
        'The solution now weighs 40 g: ω = 2 / 40 · 100 % = 5 %. Dilution has halved the mass fraction.',
      ),
      goal: { type: 'add', substance: 'water', to: 'beaker', minMl: 30, target: 'stock' },
    }),
    quizStep(t(
      'Ajoyib! Siz massa ulushini suyultirish orqali kamaytirdingiz va hisoblab tekshirdingiz.',
      'Отлично! Вы уменьшили массовую долю разбавлением и проверили её расчётом.',
      'Great! You lowered the mass fraction by dilution and checked it by calculation.',
    )),
  ],
  quiz: [
    q('q1', t('Massa ulushi formulasi qaysi?', 'Какая формула массовой доли?', 'Which is the formula of mass fraction?'),
      [t('ω = m(modda) / m(eritma) · 100 %', 'ω = m(вещества) / m(раствора) · 100 %', 'ω = m(solute) / m(solution) · 100 %'), t('ω = m(eritma) / m(modda) · 100 %', 'ω = m(раствора) / m(вещества) · 100 %', 'ω = m(solution) / m(solute) · 100 %'), t('ω = m(modda) · m(eritma)', 'ω = m(вещества) · m(раствора)', 'ω = m(solute) · m(solution)'), t('ω = n / V', 'ω = n / V', 'ω = n / V')], 0,
      t('Massa ulushi — erigan modda massasining eritma massasiga nisbati, foizda.', 'Массовая доля — отношение массы растворённого вещества к массе раствора, в процентах.', 'Mass fraction is the ratio of the solute mass to the solution mass, in percent.')),
    q('q2', t('5 g tuz 95 g suvda eritildi. Eritmaning massa ulushi necha %?', 'В 95 г воды растворили 5 г соли. Какова массовая доля раствора?', '5 g of salt is dissolved in 95 g of water. What is the mass fraction of the solution?'),
      [same('0,5'), same('5'), same('9,5'), same('50')], 1,
      t('m(eritma) = 5 + 95 = 100 g. ω = 5 / 100 · 100 % = 5 %.', 'm(раствора) = 5 + 95 = 100 г. ω = 5 / 100 · 100 % = 5 %.', 'm(solution) = 5 + 95 = 100 g. ω = 5 / 100 · 100 % = 5 %.')),
    q('q3', t('Eritmaga suv qo‘shilganda nima o‘zgarmaydi?', 'Что не меняется при добавлении воды к раствору?', 'What does not change when water is added to a solution?'),
      [t('Erigan moddaning massasi', 'Масса растворённого вещества', 'The mass of the solute'), t('Eritma massasi', 'Масса раствора', 'The mass of the solution'), t('Massa ulushi', 'Массовая доля', 'The mass fraction'), t('Eritma hajmi', 'Объём раствора', 'The volume of the solution')], 0,
      t('Suyultirishda erigan modda massasi saqlanadi, eritma massasi va massa ulushi esa o‘zgaradi.', 'При разбавлении масса растворённого вещества сохраняется, а масса раствора и массовая доля меняются.', 'On dilution the solute mass is conserved, while the solution mass and the mass fraction change.')),
    q('q4', t('Massa ulushi 20 % bo‘lgan 20 g eritmada necha gramm erigan modda bor?', 'Сколько граммов растворённого вещества в 20 г раствора с массовой долей 20 %?', 'How many grams of solute are there in 20 g of a 20 % solution?'),
      [same('2'), same('4'), same('10'), same('16')], 1,
      t('m(modda) = ω · m(eritma) / 100 = 20 · 20 / 100 = 4 g.', 'm(вещества) = ω · m(раствора) / 100 = 20 · 20 / 100 = 4 г.', 'm(solute) = ω · m(solution) / 100 = 20 · 20 / 100 = 4 g.')),
    q('q5', t('20 g 20 % li stok eritmadan 5 % li eritma olish uchun necha gramm suv qo‘shish kerak?', 'Сколько граммов воды нужно добавить к 20 г 20 %-ного раствора, чтобы получить 5 %-ный раствор?', 'How many grams of water must be added to 20 g of a 20 % stock to get a 5 % solution?'),
      [same('20'), same('40'), same('60'), same('80')], 2,
      t('Erigan modda: 4 g. Yangi eritma massasi: 4 / 0,05 = 80 g. Qo‘shiladigan suv: 80 − 20 = 60 g.', 'Растворённое вещество: 4 г. Масса нового раствора: 4 / 0,05 = 80 г. Нужно добавить воды: 80 − 20 = 60 г.', 'Solute: 4 g. Mass of the new solution: 4 / 0.05 = 80 g. Water to add: 80 − 20 = 60 g.')),
  ],
  formulas: [
    fx('ω = m(modda) / m(eritma) · 100 %', t(
      'ω — massa ulushi (%), m(modda) — erigan modda massasi (g), m(eritma) — eritma massasi (g).',
      'ω — массовая доля (%), m(вещества) — масса растворённого вещества (г), m(раствора) — масса раствора (г).',
      'ω — mass fraction (%), m(solute) — mass of the dissolved substance (g), m(solution) — mass of the solution (g).',
    )),
    fx('m(modda) = ω · m(eritma) / 100', t(
      'Erigan modda massasini hisoblash: 10 g 20 % eritmada 10 · 20 / 100 = 2 g tuz bor.',
      'Расчёт массы растворённого вещества: в 10 г 20 %-ного раствора 10 · 20 / 100 = 2 г соли.',
      'Calculating the mass of solute: 10 g of a 20 % solution contains 10 · 20 / 100 = 2 g of salt.',
    )),
    fx('ω₁ · m₁ = ω₂ · m₂', t(
      'Suyultirish qoidasi: erigan modda massasi saqlanadi, shuning uchun eski va yangi eritma uchun ko‘paytmalar teng.',
      'Правило разбавления: масса вещества сохраняется, поэтому произведения для старого и нового раствора равны.',
      'Dilution rule: the solute mass is conserved, so the products for the old and new solutions are equal.',
    )),
  ],
  homework: [
    hwChoice('hw1', t('Eritmaning massa ulushi nimani ko‘rsatadi?', 'Что показывает массовая доля раствора?', 'What does the mass fraction of a solution show?'),
      [
        t('Eritma massasining qancha qismi erigan modda ekanini (foizda)', 'Какую часть массы раствора составляет растворённое вещество (в процентах)', 'What percentage of the solution mass is the solute'),
        t('Eritma hajmini litrda', 'Объём раствора в литрах', 'The volume of the solution in litres'),
        t('Erituvchining zichligini', 'Плотность растворителя', 'The density of the solvent'),
        t('Eritmadagi ionlar sonini', 'Число ионов в растворе', 'The number of ions in the solution'),
      ], 0,
      t('Massa ulushi erigan modda massasining eritma massasidagi foizi.', 'Массовая доля — процент массы растворённого вещества в массе раствора.', 'Mass fraction is the percentage of the solution’s mass that is solute.')),
    hwNumber('hw2', t('50 g 10 % li eritmada necha gramm tuz bor?', 'Сколько граммов соли в 50 г 10 %-ного раствора?', 'How many grams of salt are in 50 g of a 10 % solution?'),
      5, 'g', 0.05, t('m(tuz) = 10 · 50 / 100 = 5 g.', 'm(соли) = 10 · 50 / 100 = 5 г.', 'm(salt) = 10 · 50 / 100 = 5 g.')),
    hwNumber('hw3', t('200 g 15 % li eritma tayyorlash uchun necha gramm suv kerak, agar tuz 30 g bo‘lsa? (tuz massasi 15 % ni tashkil qiladi)', 'Сколько граммов воды нужно, чтобы приготовить 200 г 15 %-ного раствора, если соли 30 г? (соль составляет 15 %)', 'How many grams of water are needed to make 200 g of a 15 % solution, if there is 30 g of salt? (the salt is 15 %)'),
      170, 'g', 0.5, t('m(suv) = 200 − 30 = 170 g. (30 g tuz 200 g ning 15 % ini tashkil qiladi.)', 'm(воды) = 200 − 30 = 170 г. (30 г соли = 15 % от 200 г.)', 'm(water) = 200 − 30 = 170 g. (30 g of salt = 15 % of 200 g.)')),
    hwNumber('hw4', t('10 g 20 % li eritmaga 10 g suv qo‘shildi. Yangi eritmaning massa ulushi necha %?', 'К 10 г 20 %-ного раствора добавили 10 г воды. Какова массовая доля нового раствора (в %)?', '10 g of water was added to 10 g of a 20 % solution. What is the mass fraction of the new solution (in %)?'),
      10, '%', 0.05, t('m(tuz) = 2 g; m(eritma) = 20 g; ω = 2 / 20 · 100 % = 10 %.', 'm(соли) = 2 г; m(раствора) = 20 г; ω = 2 / 20 · 100 % = 10 %.', 'm(salt) = 2 g; m(solution) = 20 g; ω = 2 / 20 · 100 % = 10 %.')),
    hwOpen('hw5', t('Nega suyultirishda eritma massa ulushi kamayadi, lekin erigan tuz massasi o‘zgarmaydi? Tushuntiring.', 'Почему при разбавлении массовая доля уменьшается, а масса растворённой соли не меняется? Объясните.', 'Why does the mass fraction decrease on dilution, while the mass of dissolved salt stays the same? Explain.'),
      t(
        'Suv qo‘shilganda tuz molekulalari yo‘qolmaydi va kamaymaydi, faqat eritma massasi ortadi. Massa ulushi erigan modda massasining eritma massasiga nisbati bo‘lgani uchun, maxraj ortganda ω kamayadi.',
        'При добавлении воды молекулы соли не исчезают и не уменьшаются в количестве, растёт только масса раствора. Поскольку массовая доля — отношение массы вещества к массе раствора, при росте знаменателя ω уменьшается.',
        'Adding water does not remove any salt; only the mass of the solution grows. Since mass fraction is the solute mass divided by the solution mass, ω falls as the denominator grows.',
      )),
  ],
}
