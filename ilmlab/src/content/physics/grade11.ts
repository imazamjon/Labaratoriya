/**
 * Grade 11 physics labs: electrodynamics (electromagnetic induction). Stage art for these sims lives in
 * physics/sims.tsx; apparatus lists in index.ts (LAB_PARTS).
 */
import type { PhysicsLab } from './index'
import { F as fx, L, hwChoice, hwNum, hwOpen } from './shared'

/** Induction constant: the EMF of one turn at 1 cm/s is IND_K mV (ε = IND_K · N · v). */
export const IND_K = 0.005
/** Turns of the coil in the speed lab ("induction-speed"). */
export const IND_N = 100
/** Magnet speed (cm/s) in the turns lab ("induction-turns"). */
export const IND_V = 20

export const grade11Labs: PhysicsLab[] = [
  {
    id: 'induction-speed',
    sim: 'induction',
    group: 'extra',
    grade: 11,
    order: 1,
    title: L('Elektromagnit induksiya: magnit tezligi', 'Электромагнитная индукция: скорость магнита', 'Electromagnetic induction: the speed of the magnet'),
    summary: L(
      'Magnitni g‘altak ichidan o‘tkazing va galvanometr ko‘rsatkichini kuzating. Magnit qanchalik tez harakatlansa, induksiya EYuK shunchalik katta bo‘ladimi?',
      'Проведите магнит сквозь катушку и наблюдайте за стрелкой гальванометра. Чем быстрее движется магнит, тем больше индукционная ЭДС?',
      'Move the magnet through the coil and watch the galvanometer needle. The faster the magnet moves, the larger the induced EMF?',
    ),
    task: L(
      'Magnit tezligining kamida 3 qiymatida EYuK ni o‘lchang va ε/v nisbatini hisoblang.',
      'Измерьте ЭДС при трёх и более скоростях магнита и вычислите отношение ε/v.',
      'Measure the EMF at three or more magnet speeds and calculate the ratio ε/v.',
    ),
    goals: [
      L('Magnit oqimining o‘zgarishi induksiya EYuK ni hosil qilishini ko‘rish', 'Увидеть, что изменение магнитного потока создаёт ЭДС индукции', 'See that a changing magnetic flux creates an induction EMF'),
      L('Faradey qonunini tekshirish: ε ∝ v', 'Проверить закон Фарадея: ε ∝ v', 'Check Faraday’s law: ε ∝ v'),
    ],
    theory: [
      L(
        '**Elektromagnit induksiya**: magnit oqimi o‘zgarganda g‘altakda induksiya elektr yurituvchi kuchi (EYuK) paydo bo‘ladi. EYuK faqat o‘zgarish paytida mavjud: magnit g‘altakka yaqinlashganda va undan uzoqlashganda EYuK ishoralari qarama-qarshi bo‘ladi.',
        '**Электромагнитная индукция**: при изменении магнитного потока в катушке возникает ЭДС индукции. Она существует только во время изменения: при приближении магнита к катушке и при удалении от неё знаки ЭДС противоположны.',
        '**Electromagnetic induction**: when the magnetic flux changes, an induction EMF appears in the coil. It exists only while the flux changes: as the magnet approaches the coil and as it leaves, the EMF has opposite signs.',
      ),
      L(
        '**Faradey qonuni**: EYuK magnit oqimining o‘zgarish tezligiga proporsional: ε = N·ΔΦ/Δt. Magnit tezroq harakatlansa, oqim tezroq o‘zgaradi va EYuK katta bo‘ladi. Induksion tok o‘zgarishga qarshi yo‘nalgan (Lenz qoidasi).',
        '**Закон Фарадея**: ЭДС пропорциональна скорости изменения магнитного потока: ε = N·ΔΦ/Δt. Чем быстрее движется магнит, тем быстрее меняется поток и тем больше ЭДС. Индукционный ток направлен так, чтобы противодействовать изменению (правило Ленца).',
        '**Faraday’s law**: the EMF is proportional to the rate of change of the magnetic flux: ε = N·ΔΦ/Δt. The faster the magnet moves, the faster the flux changes and the larger the EMF. The induced current opposes the change (Lenz’s rule).',
      ),
    ],
    formula: 'ε = N·ΔΦ/Δt',
    formulas: [
      fx('ε = N·ΔΦ/Δt', L(
        'ε — EYuK (mV), N — o‘ramlar soni, ΔΦ/Δt — magnit oqimining o‘zgarish tezligi. Bu tajribada N = 100, shuning uchun ε = 0,5 · v (mV, v cm/s da).',
        'ε — ЭДС (мВ), N — число витков, ΔΦ/Δt — скорость изменения потока. В этом опыте N = 100, поэтому ε = 0,5 · v (мВ, v в см/с).',
        'ε is the EMF (mV), N the number of turns, ΔΦ/Δt the rate of change of the flux. In this experiment N = 100, so ε = 0.5 · v (mV, v in cm/s).',
      )),
      fx('ε/v = const', L(
        'Bu tajribada: 0,5 mV·s/cm. Masalan, v = 30 cm/s da ε = 0,5 · 30 = 15 mV.',
        'В этом опыте: 0,5 мВ·с/см. Например, при v = 30 см/с ε = 0,5 · 30 = 15 мВ.',
        'In this experiment: 0.5 mV·s/cm. For example, at v = 30 cm/s, ε = 0.5 · 30 = 15 mV.',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'Magnit g‘altakka tezroq kirsa, EYuK qanday o‘zgaradi?',
        'Как изменится ЭДС, если магнит войдёт в катушку быстрее?',
        'How does the EMF change if the magnet enters the coil faster?',
      ), [
        L('Ortadi', 'Увеличивается', 'Increases'),
        L('Kamayadi', 'Уменьшается', 'Decreases'),
        L('O‘zgarmaydi', 'Не меняется', 'Does not change'),
        L('Nolga teng bo‘ladi', 'Становится нулём', 'Becomes zero'),
      ], 0, L(
        'Oqimning o‘zgarish tezligi ortadi, shuning uchun EYuK ham ortadi.',
        'Скорость изменения потока возрастает, поэтому возрастает и ЭДС.',
        'The flux changes faster, so the EMF increases too.',
      )),
      hwNum('hw2', L(
        'Magnit tezligi 20 cm/s bo‘lganda EYuK 10 mV. Tezlik 40 cm/s bo‘lsa, EYuK necha mV bo‘ladi?',
        'При скорости магнита 20 см/с ЭДС равна 10 мВ. Чему будет равна ЭДС (мВ) при 40 см/с?',
        'At a magnet speed of 20 cm/s the EMF is 10 mV. What is the EMF (mV) at 40 cm/s?',
      ), 20, 'mV', 0.5, L(
        'ε ~ v bo‘lgani uchun ε = 10 · 40 / 20 = 20 mV.',
        'Так как ε ~ v, то ε = 10 · 40 / 20 = 20 мВ.',
        'Since ε ~ v, ε = 10 · 40 / 20 = 20 mV.',
      )),
      hwNum('hw3', L(
        'Tajribada magnit tezligi 50 cm/s. EYuK necha mV? (N = 100, ε = 0,5 · v)',
        'В опыте скорость магнита 50 см/с. Чему равна ЭДС (мВ)? (N = 100, ε = 0,5 · v)',
        'In the experiment the magnet speed is 50 cm/s. What is the EMF (mV)? (N = 100, ε = 0.5 · v)',
      ), 25, 'mV', 0.5, L(
        'ε = 0,5 · 50 = 25 mV.',
        'ε = 0,5 · 50 = 25 мВ.',
        'ε = 0.5 · 50 = 25 mV.',
      )),
      hwNum('hw4', L(
        'EYuK 15 mV bo‘lishi uchun magnit tezligi necha cm/s bo‘lishi kerak? (ε = 0,5 · v)',
        'Какой должна быть скорость магнита (см/с), чтобы ЭДС была 15 мВ? (ε = 0,5 · v)',
        'What speed (cm/s) must the magnet have for an EMF of 15 mV? (ε = 0.5 · v)',
      ), 30, 'cm/s', 0.5, L(
        'v = ε / 0,5 = 15 / 0,5 = 30 cm/s.',
        'v = ε / 0,5 = 15 / 0,5 = 30 см/с.',
        'v = ε / 0.5 = 15 / 0.5 = 30 cm/s.',
      )),
      hwOpen('hw5', L(
        'Magnit g‘altak ichida to‘xtab qolsa, EYuK nima bo‘ladi? Nega?',
        'Что будет с ЭДС, если магнит остановится внутри катушки? Почему?',
        'What happens to the EMF if the magnet stops inside the coil? Why?',
      ), L(
        'EYuK nolga teng bo‘ladi: magnit oqimi o‘zgarmasa, ΔΦ/Δt = 0 va induksiya EYuK hosil bo‘lmaydi.',
        'ЭДС станет равна нулю: если поток не меняется, ΔΦ/Δt = 0 и ЭДС индукции не возникает.',
        'The EMF becomes zero: if the flux does not change, ΔΦ/Δt = 0 and no induction EMF appears.',
      )),
    ],
    durationMin: 15,
    level: 'advanced',
    param: { label: L('Magnit tezligi v', 'Скорость магнита v', 'Magnet speed v'), symbol: 'v', unit: L('cm/s', 'см/с', 'cm/s'), min: 10, max: 50, step: 10, initial: 20, digits: 0 },
    columns: [
      { key: 'v', symbol: 'v', unit: L('cm/s', 'см/с', 'cm/s'), digits: 0 },
      { key: 'e', symbol: 'ε', unit: L('mV', 'мВ', 'mV'), digits: 1 },
      { key: 'ratio', symbol: 'ε/v', unit: L('mV·s/cm', 'мВ·с/см', 'mV·s/cm'), digits: 2 },
    ],
    measure: v => {
      const e = IND_K * IND_N * v // mV
      return { v, e, ratio: e / v }
    },
    conclusion: L(
      'Magnit tezligi qanday bo‘lmasin, ε/v ≈ 0,5 mV·s/cm: EYuK magnit tezligiga to‘g‘ri proporsional (Faradey qonuni).',
      'При любой скорости ε/v ≈ 0,5 мВ·с/см: ЭДС прямо пропорциональна скорости магнита (закон Фарадея).',
      'At any speed ε/v ≈ 0.5 mV·s/cm: the EMF is directly proportional to the magnet speed (Faraday’s law).',
    ),
    minRows: 3,
  },
  {
    id: 'induction-turns',
    sim: 'induction-turns',
    group: 'extra',
    grade: 11,
    order: 2,
    title: L('Elektromagnit induksiya: g‘altakdagi o‘ramlar soni', 'Электромагнитная индукция: число витков катушки', 'Electromagnetic induction: the number of coil turns'),
    summary: L(
      'Magnit tezligini o‘zgarmas (20 cm/s) qoldirib, g‘altakdagi o‘ramlar sonini o‘zgartiring. EYuK o‘ramlar soniga qanday bog‘liq?',
      'Скорость магнита оставьте неизменной (20 см/с) и меняйте число витков катушки. Как ЭДС зависит от числа витков?',
      'Keep the magnet speed constant (20 cm/s) and change the number of turns of the coil. How does the EMF depend on the number of turns?',
    ),
    task: L(
      'O‘ramlar sonining kamida 3 qiymatida EYuK ni o‘lchang va ε/N nisbatini hisoblang.',
      'Измерьте ЭДС при трёх и более числах витков и вычислите отношение ε/N.',
      'Measure the EMF at three or more numbers of turns and calculate the ratio ε/N.',
    ),
    goals: [
      L('EYuK ning o‘ramlar soniga bog‘liqligini ko‘rish', 'Увидеть зависимость ЭДС от числа витков', 'See how the EMF depends on the number of turns'),
      L('Har bir o‘ramdagi EYuK qo‘shilishini tekshirish: ε ∝ N', 'Проверить, что ЭДС витков складывается: ε ∝ N', 'Check that the EMFs of the turns add up: ε ∝ N'),
    ],
    theory: [
      L(
        '**Ko‘p o‘ramli g‘altak**: magnit oqimi o‘zgarganda har bir o‘ramda o‘z EYuK i hosil bo‘ladi. O‘ramlar ketma-ket ulangan, shuning uchun ularning EYuK lari qo‘shiladi.',
        '**Катушка с несколькими витками**: при изменении потока в каждом витке возникает своя ЭДС. Витки соединены последовательно, поэтому их ЭДС складываются.',
        '**A coil with many turns**: the changing flux induces an EMF in every turn. The turns are connected in series, so their EMFs add up.',
      ),
      L(
        '**Natija**: ε = N·ε₁, bu yerda ε₁ — bitta o‘ramning EYuK i. Demak, EYuK o‘ramlar soniga to‘g‘ri proporsional. Shu qonuniyat transformator va generatorlarning ishlash asosidir.',
        '**Итог**: ε = N·ε₁, где ε₁ — ЭДС одного витка. Поэтому ЭДС прямо пропорциональна числу витков. На этом основана работа трансформаторов и генераторов.',
        '**Result**: ε = N·ε₁, where ε₁ is the EMF of one turn. So the EMF is directly proportional to the number of turns. This is the working principle of transformers and generators.',
      ),
    ],
    formula: 'ε = N·ε₁',
    formulas: [
      fx('ε = N·ε₁', L(
        'ε₁ — bitta o‘ramdagi EYuK. Bu tajribada magnit tezligi 20 cm/s, shuning uchun ε₁ = 0,005 · 20 = 0,1 mV va ε = 0,1 · N (mV).',
        'ε₁ — ЭДС одного витка. В этом опыте скорость 20 см/с, поэтому ε₁ = 0,005 · 20 = 0,1 мВ и ε = 0,1 · N (мВ).',
        'ε₁ is the EMF of one turn. In this experiment the speed is 20 cm/s, so ε₁ = 0.005 · 20 = 0.1 mV and ε = 0.1 · N (mV).',
      )),
      fx('ε/N = const', L(
        'Bu tajribada: 0,1 mV o‘ramga. Masalan, N = 60 da ε = 0,1 · 60 = 6 mV.',
        'В этом опыте: 0,1 мВ на виток. Например, при N = 60 ε = 0,1 · 60 = 6 мВ.',
        'In this experiment: 0.1 mV per turn. For example, at N = 60, ε = 0.1 · 60 = 6 mV.',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'O‘ramlar soni 2 marta ortsa, EYuK qanday o‘zgaradi (magnit tezligi o‘zgarmas)?',
        'Как изменится ЭДС при увеличении числа витков в 2 раза (скорость магнита та же)?',
        'How does the EMF change if the number of turns doubles (the magnet speed is the same)?',
      ), [
        L('2 marta ortadi', 'В 2 раза больше', 'Doubles'),
        L('2 marta kamayadi', 'В 2 раза меньше', 'Halves'),
        L('O‘zgarmaydi', 'Не меняется', 'Does not change'),
        L('4 marta ortadi', 'В 4 раза больше', 'Quadruples'),
      ], 0, L(
        'ε = N·ε₁: N 2 marta ortsa, ε ham 2 marta ortadi.',
        'ε = N·ε₁: при удвоении N ЭДС тоже удваивается.',
        'ε = N·ε₁: when N doubles, ε doubles too.',
      )),
      hwNum('hw2', L(
        'N = 20 da EYuK 2 mV. N = 80 da EYuK necha mV bo‘ladi?',
        'При N = 20 ЭДС равна 2 мВ. Чему равна ЭДС (мВ) при N = 80?',
        'At N = 20 the EMF is 2 mV. What is the EMF (mV) at N = 80?',
      ), 8, 'mV', 0.5, L(
        'ε ~ N: ε = 2 · 80 / 20 = 8 mV.',
        'ε ~ N: ε = 2 · 80 / 20 = 8 мВ.',
        'ε ~ N: ε = 2 · 80 / 20 = 8 mV.',
      )),
      hwNum('hw3', L(
        'Tajribada N = 60. EYuK necha mV? (v = 20 cm/s, ε = 0,1 · N)',
        'В опыте N = 60. Чему равна ЭДС (мВ)? (v = 20 см/с, ε = 0,1 · N)',
        'In the experiment N = 60. What is the EMF (mV)? (v = 20 cm/s, ε = 0.1 · N)',
      ), 6, 'mV', 0.5, L(
        'ε = 0,1 · 60 = 6 mV.',
        'ε = 0,1 · 60 = 6 мВ.',
        'ε = 0.1 · 60 = 6 mV.',
      )),
      hwNum('hw4', L(
        'EYuK 9 mV bo‘lishi uchun o‘ramlar soni necha bo‘lishi kerak? (ε = 0,1 · N)',
        'Сколько витков нужно, чтобы ЭДС была 9 мВ? (ε = 0,1 · N)',
        'How many turns are needed for an EMF of 9 mV? (ε = 0.1 · N)',
      ), 90, '', 0.5, L(
        'N = ε / 0,1 = 9 / 0,1 = 90.',
        'N = ε / 0,1 = 9 / 0,1 = 90.',
        'N = ε / 0.1 = 9 / 0.1 = 90.',
      )),
      hwOpen('hw5', L(
        'Nega transformator va generatorlarda g‘altak o‘ramlari ko‘p qilinadi?',
        'Зачем в трансформаторах и генераторах делают катушки с большим числом витков?',
        'Why are the coils of transformers and generators made with many turns?',
      ), L(
        'Har bir o‘ramda EYuK hosil bo‘ladi va ular qo‘shiladi, shuning uchun ko‘p o‘ram kuchliroq EYuK beradi.',
        'В каждом витке возникает ЭДС и они складываются, поэтому больше витков дают большую ЭДС.',
        'Every turn produces an EMF and they add up, so more turns give a larger EMF.',
      )),
    ],
    durationMin: 15,
    level: 'advanced',
    param: { label: L('O‘ramlar soni N', 'Число витков N', 'Number of turns N'), symbol: 'N', unit: L('o‘ram', 'витков', 'turns'), min: 20, max: 100, step: 20, initial: 60, digits: 0 },
    columns: [
      { key: 'N', symbol: 'N', unit: L('o‘ram', 'витков', 'turns'), digits: 0 },
      { key: 'e', symbol: 'ε', unit: L('mV', 'мВ', 'mV'), digits: 1 },
      { key: 'ratio', symbol: 'ε/N', unit: L('mV/o‘ram', 'мВ/виток', 'mV/turn'), digits: 2 },
    ],
    measure: N => {
      const e = IND_K * N * IND_V // mV
      return { N, e, ratio: e / N }
    },
    conclusion: L(
      'O‘ramlar soni qanday bo‘lmasin, ε/N ≈ 0,1 mV: EYuK o‘ramlar soniga to‘g‘ri proporsional, chunki har bir o‘ramdagi EYuK qo‘shiladi.',
      'При любом числе витков ε/N ≈ 0,1 мВ: ЭДС прямо пропорциональна числу витков, так как ЭДС каждого витка складываются.',
      'For any number of turns ε/N ≈ 0.1 mV: the EMF is directly proportional to the number of turns, because the EMFs of the turns add up.',
    ),
    minRows: 3,
  },
]
