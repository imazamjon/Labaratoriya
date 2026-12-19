/**
 * Grade 10 physics labs: molecular physics (gas laws). Stage art for these sims lives in physics/sims.tsx;
 * apparatus lists in index.ts (LAB_PARTS).
 */
import type { PhysicsLab } from './index'
import { F as fx, L, hwChoice, hwNum, hwOpen } from './shared'

/** Boyle lab ("boyle"): gas pressure (kPa) and volume (ml) at the starting state of the gas. */
export const GAS_P0 = 100
export const GAS_V0 = 60
/** Gay-Lussac lab ("gay-lussac"): the gas volume (ml) at the reference temperature GAS_T0 (°C). */
export const GAS_T0 = 20

export const grade10Labs: PhysicsLab[] = [
  {
    id: 'boyle',
    sim: 'gas',
    group: 'extra',
    grade: 10,
    order: 1,
    title: L('Boyl–Mariott qonuni: gazning izotermik siqilishi', 'Закон Бойля–Мариотта: изотермическое сжатие газа', 'Boyle–Mariotte law: isothermal compression of a gas'),
    summary: L(
      'Silindrdagi gazni porshen bilan turli hajmgacha siqing va manometr bo‘yicha bosimni o‘lchang. Bosim bilan hajm orasidagi bog‘lanishni toping.',
      'Сожмите газ в цилиндре поршнем до разных объёмов и измерьте давление по манометру. Найдите связь между давлением и объёмом.',
      'Compress the gas in the cylinder with the piston to different volumes and read the pressure on the gauge. Find the relation between pressure and volume.',
    ),
    task: L(
      'Gazning kamida 3 xil hajmida bosimni o‘lchang va pV ko‘paytmasini hisoblang.',
      'Измерьте давление газа хотя бы при 3 объёмах и вычислите произведение pV.',
      'Measure the gas pressure at at least 3 volumes and calculate the product pV.',
    ),
    goals: [
      L('Izotermik jarayonda bosim va hajm orasidagi bog‘lanishni tajribada ko‘rish', 'Увидеть на опыте связь давления и объёма при изотермическом процессе', 'See the link between pressure and volume in an isothermal process'),
      L('Boyl–Mariott qonunini tekshirish: pV = const', 'Проверить закон Бойля–Мариотта: pV = const', 'Check the Boyle–Mariotte law: pV = const'),
    ],
    theory: [
      L(
        '**Izotermik jarayon** — gazning massasi va harorati o‘zgarmas holda bo‘ladigan jarayon. Harorat o‘zgarmasa, molekulalarning o‘rtacha kinetik energiyasi ham o‘zgarmaydi.',
        '**Изотермический процесс** — процесс, при котором масса и температура газа не меняются. Если температура постоянна, средняя кинетическая энергия молекул тоже не меняется.',
        '**Isothermal process** is one in which the mass and the temperature of the gas stay constant. If the temperature is constant, the average kinetic energy of the molecules does not change either.',
      ),
      L(
        '**Boyl–Mariott qonuni**: o‘zgarmas haroratda gazning berilgan massasi uchun bosim hajmga teskari proporsional: p·V = const. Hajm kamaysa, molekulalar devorga tez-tez uradi va bosim ortadi.',
        '**Закон Бойля–Мариотта**: при постоянной температуре для данной массы газа давление обратно пропорционально объёму: p·V = const. При уменьшении объёма молекулы чаще ударяются о стенки, и давление растёт.',
        '**Boyle–Mariotte law**: at constant temperature, for a given mass of gas the pressure is inversely proportional to the volume: p·V = const. When the volume decreases, the molecules hit the wall more often and the pressure rises.',
      ),
    ],
    formula: 'p₁V₁ = p₂V₂',
    formulas: [
      fx('p₁V₁ = p₂V₂', L(
        'p — bosim (kPa), V — hajm (ml). Masalan, 60 ml da bosim 100 kPa bo‘lsa, 30 ml da p = 100 · 60 / 30 = 200 kPa.',
        'p — давление (кПа), V — объём (мл). Например, при 60 мл давление 100 кПа, при 30 мл p = 100 · 60 / 30 = 200 кПа.',
        'p — pressure (kPa), V — volume (mL). For example, if the pressure is 100 kPa at 60 mL, at 30 mL p = 100 · 60 / 30 = 200 kPa.',
      )),
      fx('p·V = const', L(
        'Izotermik jarayonda p·V ko‘paytma o‘zgarmaydi. Bu tajribada: 60 · 100 = 6000 kPa·ml.',
        'В изотермическом процессе произведение p·V не меняется. В этом опыте: 60 · 100 = 6000 кПа·мл.',
        'In an isothermal process the product p·V does not change. In this experiment: 60 · 100 = 6000 kPa·mL.',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'Izotermik jarayonda gaz bosimi hajmga qanday bog‘liq?',
        'Как давление газа зависит от объёма при изотермическом процессе?',
        'How does the gas pressure depend on the volume in an isothermal process?',
      ), [
        L('To‘g‘ri proporsional', 'Прямо пропорционально', 'Directly proportional'),
        L('Teskari proporsional', 'Обратно пропорционально', 'Inversely proportional'),
        L('Bog‘liq emas', 'Не зависит', 'Does not depend'),
        L('Kvadratga proporsional', 'Пропорционально квадрату', 'Proportional to the square'),
      ], 1, L(
        'p·V = const, shuning uchun bosim hajmga teskari proporsional.',
        'p·V = const, поэтому давление обратно пропорционально объёму.',
        'p·V = const, so the pressure is inversely proportional to the volume.',
      )),
      hwNum('hw2', L(
        'Gaz 60 ml hajmda 100 kPa bosimda. Hajmi 30 ml gacha siqilsa, bosim necha kPa bo‘ladi?',
        'Газ при объёме 60 мл имеет давление 100 кПа. Если объём сжали до 30 мл, каким станет давление (кПа)?',
        'A gas has a pressure of 100 kPa at 60 mL. If its volume is compressed to 30 mL, what is the pressure (kPa)?',
      ), 200, 'kPa', 0.5, L(
        'p₂ = p₁V₁ / V₂ = 100 · 60 / 30 = 200 kPa.',
        'p₂ = p₁V₁ / V₂ = 100 · 60 / 30 = 200 кПа.',
        'p₂ = p₁V₁ / V₂ = 100 · 60 / 30 = 200 kPa.',
      )),
      hwNum('hw3', L(
        'Bosim 150 kPa, hajm 40 ml. Izotermik kengayganda bosim 100 kPa gacha kamaydi. Hajm necha ml bo‘ldi?',
        'Давление 150 кПа, объём 40 мл. При изотермическом расширении давление упало до 100 кПа. Каким стал объём (мл)?',
        'The pressure is 150 kPa and the volume 40 mL. During isothermal expansion the pressure falls to 100 kPa. What is the new volume (mL)?',
      ), 60, 'ml', 0.5, L(
        'V₂ = p₁V₁ / p₂ = 150 · 40 / 100 = 60 ml.',
        'V₂ = p₁V₁ / p₂ = 150 · 40 / 100 = 60 мл.',
        'V₂ = p₁V₁ / p₂ = 150 · 40 / 100 = 60 mL.',
      )),
      hwNum('hw4', L(
        'Gaz 20 ml dan 50 ml gacha izotermik kengaydi. Bosimi necha marta kamaydi?',
        'Газ изотермически расширился с 20 мл до 50 мл. Во сколько раз уменьшилось его давление?',
        'A gas expands isothermally from 20 mL to 50 mL. How many times does its pressure fall?',
      ), 2.5, '', 0.05, L(
        'p₁/p₂ = V₂/V₁ = 50 / 20 = 2,5 marta.',
        'p₁/p₂ = V₂/V₁ = 50 / 20 = 2,5 раза.',
        'p₁/p₂ = V₂/V₁ = 50 / 20 = 2.5 times.',
      )),
      hwOpen('hw5', L(
        'Nega izotermik siqishda gaz bosimi ortadi? Molekulyar nuqtayi nazardan tushuntiring.',
        'Почему при изотермическом сжатии давление газа растёт? Объясните с точки зрения молекул.',
        'Why does the gas pressure rise during isothermal compression? Explain from the molecular point of view.',
      ), L(
        'Hajm kamayganda molekulalar devorga vaqt birligida ko‘proq uradi, shuning uchun zarbalar yig‘indisi (bosim) ortadi. Harorat o‘zgarmaydi, ya’ni molekulalarning o‘rtacha tezligi bir xil qoladi.',
        'При уменьшении объёма молекулы за единицу времени чаще ударяются о стенку, поэтому суммарный удар (давление) растёт. Температура не меняется, то есть средняя скорость молекул остаётся прежней.',
        'When the volume decreases, the molecules hit the wall more often per unit time, so the total impact (the pressure) rises. The temperature does not change, so the average speed of the molecules stays the same.',
      )),
    ],
    durationMin: 15,
    level: 'intermediate',
    param: { label: L('Gaz hajmi V', 'Объём газа V', 'Gas volume V'), symbol: 'V', unit: L('ml', 'мл', 'mL'), min: 20, max: 100, step: 20, initial: 60, digits: 0 },
    columns: [
      { key: 'V', symbol: 'V', unit: L('ml', 'мл', 'mL'), digits: 0 },
      { key: 'p', symbol: 'p', unit: L('kPa', 'кПа', 'kPa'), digits: 0 },
      { key: 'pV', symbol: 'pV', unit: L('kPa·ml', 'кПа·мл', 'kPa·mL'), digits: 0 },
    ],
    measure: V => {
      const p = (GAS_P0 * GAS_V0) / V // kPa
      return { V, p, pV: p * V }
    },
    conclusion: L(
      'Gaz hajmi qanday bo‘lmasin, pV ≈ 6000 kPa·ml: izotermik jarayonda bosim hajmga teskari proporsional (Boyl–Mariott qonuni).',
      'При любом объёме pV ≈ 6000 кПа·мл: в изотермическом процессе давление обратно пропорционально объёму (закон Бойля–Мариотта).',
      'For any volume pV ≈ 6000 kPa·mL: in an isothermal process the pressure is inversely proportional to the volume (the Boyle–Mariotte law).',
    ),
    minRows: 3,
  },
  {
    id: 'gay-lussac',
    sim: 'isobar',
    group: 'extra',
    grade: 10,
    order: 2,
    title: L('Gey-Lyussak qonuni: gazning izobarik qizishi', 'Закон Гей-Люссака: изобарное нагревание газа', 'Gay-Lussac law: isobaric heating of a gas'),
    summary: L(
      'Porshen erkin harakatlanadigan silindrda bosim o‘zgarmaydi. Gazni qizdirib, haroratga qarab hajm qanday o‘zgarishini kuzating.',
      'В цилиндре с подвижным поршнем давление не меняется. Нагревая газ, наблюдайте, как меняется объём в зависимости от температуры.',
      'In a cylinder with a free piston the pressure does not change. Heat the gas and watch how the volume changes with the temperature.',
    ),
    task: L(
      'Haroratning kamida 3 qiymatida hajmni o‘lchang va V/T nisbatini hisoblang.',
      'Измерьте объём при трёх и более температурах и вычислите отношение V/T.',
      'Measure the volume at three or more temperatures and calculate the ratio V/T.',
    ),
    goals: [
      L('Izobarik jarayonda hajm va harorat orasidagi bog‘liqlikni tajribada ko‘rish', 'Увидеть на опыте связь объёма и температуры при изобарном процессе', 'See on the experiment how volume depends on temperature in an isobaric process'),
      L('Gey-Lyussak qonunini tekshirish: V/T = const', 'Проверить закон Гей-Люссака: V/T = const', 'Check the Gay-Lussac law: V/T = const'),
    ],
    theory: [
      L(
        '**Izobarik jarayon** — gazning bosimi o‘zgarmas holda bo‘ladigan jarayon. Harorat ortganda molekulalarning tezligi ortadi va ular devorga kuchliroq uradi. Bosim saqlanishi uchun porshen ko‘tarilib, gaz kengayadi.',
        '**Изобарный процесс** — процесс, при котором давление газа не меняется. При росте температуры скорость молекул увеличивается, и они сильнее бьют о стенки. Чтобы давление сохранялось, поршень поднимается и газ расширяется.',
        '**Isobaric process** is one in which the pressure of the gas stays constant. When the temperature rises, the molecules move faster and hit the walls harder. To keep the pressure constant, the piston rises and the gas expands.',
      ),
      L(
        '**Gey-Lyussak qonuni**: o‘zgarmas bosimda gazning berilgan massasi uchun hajm absolyut haroratga to‘g‘ri proporsional: V/T = const. Harorat kelvinda olinadi: T = t + 273.',
        '**Закон Гей-Люссака**: при постоянном давлении для данной массы газа объём прямо пропорционален абсолютной температуре: V/T = const. Температура берётся в кельвинах: T = t + 273.',
        '**Gay-Lussac law**: at constant pressure, for a given mass of gas the volume is directly proportional to the absolute temperature: V/T = const. The temperature is taken in kelvin: T = t + 273.',
      ),
    ],
    formula: 'V₁/T₁ = V₂/T₂',
    formulas: [
      fx('V₁/T₁ = V₂/T₂', L(
        'T — absolyut harorat (K). Masalan, 20 °C (293 K) da 60 ml bo‘lsa, 80 °C (353 K) da V = 60 · 353 / 293 ≈ 72,3 ml.',
        'T — абсолютная температура (К). Например, при 20 °C (293 K) объём 60 мл, при 80 °C (353 K) V = 60 · 353 / 293 ≈ 72,3 мл.',
        'T is the absolute temperature (K). For example, if the volume is 60 mL at 20 °C (293 K), at 80 °C (353 K) V = 60 · 353 / 293 ≈ 72.3 mL.',
      )),
      fx('V/T = const', L(
        'Bu tajribada: 60 / 293 ≈ 0,205 ml/K.',
        'В этом опыте: 60 / 293 ≈ 0,205 мл/К.',
        'In this experiment: 60 / 293 ≈ 0.205 mL/K.',
      )),
    ],
    homework: [
      hwChoice('hw1', L(
        'Izobarik jarayonda gaz hajmi haroratga qanday bog‘liq?',
        'Как объём газа зависит от температуры при изобарном процессе?',
        'How does the gas volume depend on the temperature in an isobaric process?',
      ), [
        L('To‘g‘ri proporsional', 'Прямо пропорционально', 'Directly proportional'),
        L('Teskari proporsional', 'Обратно пропорционально', 'Inversely proportional'),
        L('Bog‘liq emas', 'Не зависит', 'Does not depend'),
        L('Kvadratga proporsional', 'Пропорционально квадрату', 'Proportional to the square'),
      ], 0, L(
        'V/T = const, shuning uchun hajm absolyut haroratga to‘g‘ri proporsional.',
        'V/T = const, поэтому объём прямо пропорционален абсолютной температуре.',
        'V/T = const, so the volume is directly proportional to the absolute temperature.',
      )),
      hwNum('hw2', L(
        'Gaz 20 °C da 60 ml hajmni egallaydi. Bosim o‘zgarmas bo‘lsa, 80 °C da hajmi necha ml bo‘ladi?',
        'Газ при 20 °C занимает объём 60 мл. Если давление постоянно, каким будет объём (мл) при 80 °C?',
        'A gas occupies 60 mL at 20 °C. If the pressure is constant, what is its volume (mL) at 80 °C?',
      ), 72.3, 'ml', 0.5, L(
        'V₂ = V₁·T₂/T₁ = 60 · 353 / 293 ≈ 72,3 ml.',
        'V₂ = V₁·T₂/T₁ = 60 · 353 / 293 ≈ 72,3 мл.',
        'V₂ = V₁·T₂/T₁ = 60 · 353 / 293 ≈ 72.3 mL.',
      )),
      hwNum('hw3', L(
        'Gaz 300 K da 30 l hajmni egallaydi. Bosim o‘zgarmas, harorat 400 K gacha ko‘tarildi. Hajm necha litr bo‘ladi?',
        'Газ при 300 K занимает 30 л. Давление постоянно, температура поднялась до 400 K. Каким станет объём (л)?',
        'A gas occupies 30 L at 300 K. The pressure is constant and the temperature rises to 400 K. What is the new volume (L)?',
      ), 40, 'l', 0.5, L(
        'V₂ = V₁·T₂/T₁ = 30 · 400 / 300 = 40 l.',
        'V₂ = V₁·T₂/T₁ = 30 · 400 / 300 = 40 л.',
        'V₂ = V₁·T₂/T₁ = 30 · 400 / 300 = 40 L.',
      )),
      hwNum('hw4', L(
        'Gazni 27 °C dan 127 °C gacha qizdirdik (bosim o‘zgarmas). Hajmi necha marta ortdi?',
        'Газ нагрели с 27 °C до 127 °C (давление постоянно). Во сколько раз увеличился объём?',
        'The gas was heated from 27 °C to 127 °C (constant pressure). How many times did its volume increase?',
      ), 1.33, '', 0.02, L(
        'V₂/V₁ = T₂/T₁ = 400 / 300 ≈ 1,33 marta.',
        'V₂/V₁ = T₂/T₁ = 400 / 300 ≈ 1,33 раза.',
        'V₂/V₁ = T₂/T₁ = 400 / 300 ≈ 1.33 times.',
      )),
      hwOpen('hw5', L(
        'Nega izobarik qizdirilganda gaz kengayadi? Molekulyar nuqtayi nazardan tushuntiring.',
        'Почему при изобарном нагревании газ расширяется? Объясните с точки зрения молекул.',
        'Why does the gas expand during isobaric heating? Explain from the molecular point of view.',
      ), L(
        'Harorat ortganda molekulalar tezroq harakatlanadi va devorga kuchliroq uradi. Bosim o‘zgarmasligi uchun porshen ko‘tarilib, hajm ortadi.',
        'При росте температуры молекулы движутся быстрее и сильнее бьют о стенки. Чтобы давление не менялось, поршень поднимается и объём увеличивается.',
        'When the temperature rises, the molecules move faster and hit the walls harder. To keep the pressure the same, the piston rises and the volume increases.',
      )),
    ],
    durationMin: 15,
    level: 'intermediate',
    param: { label: L('Harorat t', 'Температура t', 'Temperature t'), symbol: 't', unit: L('°C', '°C', '°C'), min: 20, max: 100, step: 20, initial: 20, digits: 0 },
    columns: [
      { key: 't', symbol: 't', unit: L('°C', '°C', '°C'), digits: 0 },
      { key: 'V', symbol: 'V', unit: L('ml', 'мл', 'mL'), digits: 1 },
      { key: 'ratio', symbol: 'V/T', unit: L('ml/K', 'мл/К', 'mL/K'), digits: 3 },
    ],
    measure: t => {
      const V = (GAS_V0 * (t + 273)) / (GAS_T0 + 273) // ml, isobaric: V ∝ T
      return { t, V, ratio: V / (t + 273) }
    },
    conclusion: L(
      'Harorat qanday bo‘lmasin, V/T ≈ 0,205 ml/K: izobarik jarayonda hajm absolyut haroratga to‘g‘ri proporsional (Gey-Lyussak qonuni).',
      'При любой температуре V/T ≈ 0,205 мл/К: в изобарном процессе объём прямо пропорционален абсолютной температуре (закон Гей-Люссака).',
      'At any temperature V/T ≈ 0.205 mL/K: in an isobaric process the volume is directly proportional to the absolute temperature (the Gay-Lussac law).',
    ),
    minRows: 3,
  },
]
