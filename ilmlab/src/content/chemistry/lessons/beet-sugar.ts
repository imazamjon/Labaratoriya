import type { Lesson, LessonStep, LocalizedText, StepGoal } from '../../../contracts/types'
import { heatingWater } from './heating-water'
import { fx, hwChoice, hwNumber, hwOpen } from './intro-kit'
const t=(uz:string,ru:string,en:string):LocalizedText=>({uz,ru,en})
const step=(id:string,title:LocalizedText,instruction:LocalizedText,goal:StepGoal):LessonStep=>({id,title,instruction,goal,safety:[]})
const common=(id:string)=>heatingWater.steps.find(s=>s.id===id)!
const extract=t('Maydalangan qand lavlagisi va suv bor stakanni uchoyoqqa qo‘ying. Iliq suvda saxaroza bo‘laklardan suvga o‘tadi.','Поставьте стакан со стружкой свёклы и водой на треногу. В тёплой воде сахароза переходит из стружки в раствор.','Place the beaker containing beet shreds and water on the tripod. Warm water extracts sucrose from the shreds.')
const filter=t('Gorelkani o‘chiring. Qisqich yordamida lavlagili stakanni olib, tiniq sharbat yig‘iladigan bo‘sh stakan voronkasiga kamida 5 ml quying. Qog‘ozda tola, filtratda esa erigan saxaroza qoladi.','Выключите горелку. Щипцами возьмите стакан и перелейте не менее 5 мл в воронку пустого стакана. Бумага задерживает волокна, сахароза проходит с соком.','Turn off the burner. Use tongs to lift the beet beaker and pour at least 5 mL through the empty beaker’s funnel. Fibre stays on the paper and dissolved sugar passes through.')
const boil=t('Filtratli stakanni uchoyoqqa qo‘ying. Gorelkani yana yoqing va suvning bir qismini bug‘lating. Sharbat siropga aylanganda gorelkani o‘chiring.','Поставьте фильтрат на треногу. Снова зажгите горелку и выпарите часть воды. Выключите нагрев, когда сок станет сиропом.','Place the filtrate on the tripod. Relight the burner and evaporate some water. Turn off the heat once the juice becomes syrup.')
const cool=t('Suv qo‘shmang. Termometrni siropga tushirib, sovishini kuting. Modelda 35 °C yoki pastda konsentrlangan sirop ichida kristallar ko‘rinadi.','Не добавляйте воду. Опустите термометр в сироп и дайте ему остыть. В модели кристаллы видны в концентрированном сиропе при 35 °C и ниже.','Add no water. Place the thermometer in the syrup and let it cool. In this model crystals become visible in concentrated syrup at 35 °C or below.')
const collect=t('Sovigan sirop va kristallarni yangi filtr o‘rnatilgan kolbaga quying. Sirop pastga oqadi, shakar kristallari filtrda qoladi. Sanoatda bu ajratish sentrifugada bajariladi.','Перелейте охлаждённую смесь в колбу со свежим фильтром. Сироп стекает, кристаллы остаются. В промышленности для разделения используют центрифугу.','Pour the cooled mixture into the flask with a fresh filter. Syrup drains through and crystals remain. Industrial plants use a centrifuge for this separation.')
const question=t('Birinchi filtrlashda saxaroza qayerda qoladi?','Где сахароза после первого фильтрования?','Where is the sucrose after the first filtration?')
export const beetSugar:Lesson={
 id:'beet-sugar',order:17,grade:7,durationMin:15,level:'basic',title:t('Lavlagidan shakar olish','Получение сахара из свёклы','Extracting beet sugar'),
 summary:t('Lavlagi sharbatidan saxaroza kristallarini ajrating.','Выделите кристаллы сахарозы из свекольного сока.','Recover sucrose crystals from beet juice.'),goals:[filter,collect],theory:[extract,filter,boil,cool,collect],equations:[],reagents:[],
 bench:[...heatingWater.bench.map(it=>it.id==='beaker'?{...it,id:'beet',contents:[{substance:'water' as const,ml:20}]}:it),{id:'beaker',kind:'beaker',x:1000,y:610},{id:'collector',kind:'erlenmeyer',x:1210,y:564}],
 steps:[common('ppe'),step('place-beet',common('beaker-on-tripod').title,extract,{type:'sugarPhase',phase:'beetPositioned'}),common('light'),
 step('warm',t('Lavlagini iliting','Прогрейте свёклу','Warm the beet'),t('Termometr bilan kuzating. Lavlagili stakan modelda 55 °C ga yetishi kerak.','Следите за термометром. В модели прогрейте свёклу до 55 °C.','Monitor the thermometer. Warm the beet sample to 55 °C in the model.'),{type:'sugarPhase',phase:'warm'}),
 {...common('off'),id:'off-extraction'},step('extract',t('Sharbatni ajrating','Извлеките сок','Extract the juice'),t('Iliq lavlagili stakanni bosib ekstraksiyani yakunlang.','Нажмите на тёплый стакан со свёклой, чтобы завершить экстракцию.','Click the warm beet beaker to complete extraction.'),{type:'process',station:'beet'}),
 step('filter',t('Tolalarni filtrlang','Отфильтруйте волокна','Filter the fibres'),filter,{type:'add',substance:'sucrose',to:'beaker',target:'beaker',minMl:5}),
 step('place-juice',common('beaker-on-tripod').title,boil,{type:'sugarPhase',phase:'positioned'}),{...common('light'),id:'relight'},common('blue-flame'),
 step('syrup',t('Siropni quyultiring','Сгустите сироп','Concentrate the syrup'),boil,{type:'sugarPhase',phase:'syrup'}),common('off'),
 step('cool',t('Siropni soviting','Охладите сироп','Cool the syrup'),cool,{type:'sugarPhase',phase:'cooled'}),
 step('collect',t('Kristallarni yig‘ing','Соберите кристаллы','Collect the crystals'),collect,{type:'sugarPhase',phase:'collected'}),common('quiz')],
 quiz:[{id:'filtrate',question,options:[t('Tolada','В волокнах','In the fibres'),t('Filtratda','В фильтрате','In the filtrate'),t('Bug‘da','В паре','In the vapour')],correct:1,explanation:filter}],
 formulas:[
  fx('w = m(saxaroza) / m(eritma) · 100 %', t(
   'w — massa ulushi (%), m(saxaroza) — eritilgan saxaroza massasi (g), m(eritma) — eritma massasi (g). Masalan, 100 g eritmada 5 g saxaroza bo‘lsa, w = 5 / 100 · 100 % = 5 %.',
   'w — массовая доля (%), m(сахароза) — масса растворённой сахарозы (г), m(раствор) — масса раствора (г). Например, в 100 г раствора 5 г сахарозы: w = 5 / 100 · 100 % = 5 %.',
   'w — mass fraction (%), m(sucrose) — mass of dissolved sucrose (g), m(solution) — mass of the solution (g). For example, 5 g of sucrose in 100 g of solution: w = 5 / 100 · 100 % = 5 %.',
  )),
  fx('m(eritma) = m(erituvchi) + m(modda)', t(
   'Eritma massasi erituvchi (suv) va erigan modda (saxaroza) massalari yig‘indisiga teng. Suv bug‘langanda eritma yengillashadi, saxaroza massasi esa o‘zgarmaydi.',
   'Масса раствора равна сумме масс растворителя (воды) и растворённого вещества (сахарозы). При испарении воды раствор становится легче, а масса сахарозы не меняется.',
   'The mass of a solution equals the sum of the masses of the solvent (water) and the dissolved substance (sucrose). When water evaporates the solution gets lighter, but the sucrose mass stays the same.',
  )),
  fx('m(sirop) = m(saxaroza) · 100 % / w', t(
   'Siropning massasi: saxaroza massasini siropdagi massa ulushiga (%) bo‘lamiz. Masalan, 20 g saxaroza 50 % li sirop tarkibida bo‘lsa, m(sirop) = 20 · 100 / 50 = 40 g.',
   'Масса сиропа: массу сахарозы делим на её массовую долю в сиропе (%). Например, 20 г сахарозы в сиропе с долей 50 %: m(сироп) = 20 · 100 / 50 = 40 г.',
   'Mass of the syrup: divide the mass of sucrose by its mass fraction in the syrup (%). For example, 20 g of sucrose in a syrup with a 50 % fraction: m(syrup) = 20 · 100 / 50 = 40 g.',
  )),
 ],
 homework:[
  hwChoice('hw1', t('Nega lavlagi bo‘laklaridan saxarozani iliq suv bilan ajratamiz?', 'Зачем сахарозу из стружки свёклы извлекают тёплой водой?', 'Why is sucrose extracted from the beet shreds with warm water?'),
   [
    t('Tolani eritish uchun', 'Чтобы растворить волокна', 'To dissolve the fibres'),
    t('Saxaroza iliq suvda tezroq eriydi va bo‘laklardan suvga o‘tadi', 'Сахароза в тёплой воде растворяется быстрее и переходит из стружки в воду', 'Sucrose dissolves faster in warm water and passes from the shreds into the water'),
    t('Saxarozani kislorod bilan yoqish uchun', 'Чтобы сжечь сахарозу кислородом', 'To burn the sucrose with oxygen'),
    t('Suvni to‘liq bug‘latish uchun', 'Чтобы полностью испарить воду', 'To evaporate all the water'),
   ], 1,
   t('Saxarozaning eruvchanligi haroratga bog‘liq: iliq suvda u tezroq va ko‘proq eriydi. Tolalar eritmaga o‘tmaydi — ular keyin filtrlashda ajraladi.', 'Растворимость сахарозы зависит от температуры: в тёплой воде она растёт и растворяется быстрее. Волокна в раствор не переходят — их отделяют при фильтровании.', 'Sucrose solubility depends on temperature: in warm water it dissolves faster and in larger amounts. Fibres do not pass into the solution — they are removed later by filtration.')),
  hwChoice('hw2', t('Sovigan konsentrlangan sirop ichida nega shakar kristallari paydo bo‘ladi?', 'Почему в охлаждённом концентрированном сиропе появляются кристаллы сахара?', 'Why do sugar crystals appear in the cooled, concentrated syrup?'),
   [
    t('Sovish bilan sirop suyultiriladi', 'При охлаждении сироп разбавляется', 'Cooling dilutes the syrup'),
    t('Sirop qaynab, saxaroza glyukozaga aylanadi', 'Сироп кипит, и сахароза превращается в глюкозу', 'The syrup boils and sucrose turns into glucose'),
    t('Saxarozaning eruvchanligi sovishda kamayadi, sirop to‘yingan bo‘lib qoladi', 'Растворимость сахарозы при охлаждении уменьшается, и сироп становится насыщенным', 'Sucrose solubility falls on cooling, so the syrup becomes saturated'),
    t('Filtrda tola qolgani uchun', 'Потому что в фильтре остались волокна', 'Because fibres were left on the filter'),
   ], 2,
   t('Harorat pasayganda saxarozaning eruvchanligi kamayadi, ortiqcha modda kristall holida ajraladi. Modelda 35 °C va undan past haroratda kristallar ko‘rinadi.', 'При понижении температуры растворимость сахарозы падает, лишнее вещество выделяется кристаллами. В модели кристаллы видны при 35 °C и ниже.', 'When the temperature drops, sucrose solubility falls and the excess comes out as crystals. In the model crystals appear at 35 °C and below.')),
  hwNumber('hw3', t('250 g lavlagi sharbatida 25 g saxaroza erigan. Saxarozaning massa ulushini (%) toping.', 'В 250 г свекольного сока растворено 25 г сахарозы. Найдите массовую долю сахарозы (%).', 'A 250 g sample of beet juice contains 25 g of dissolved sucrose. Find the mass fraction of sucrose (%).'),
   10, '%', 0.1, t('w = m(saxaroza) / m(eritma) · 100 % = 25 / 250 · 100 % = 10 %.', 'w = m(сахароза) / m(раствор) · 100 % = 25 / 250 · 100 % = 10 %.', 'w = m(sucrose) / m(solution) · 100 % = 25 / 250 · 100 % = 10 %.')),
  hwNumber('hw4', t('Filtratda 200 g eritma bor, unda 20 g saxaroza bor. Bug‘lashdan keyin sirop massa ulushi 50 % bo‘ldi. Necha gramm suv bug‘langan?', 'В фильтрате 200 г раствора, в котором 20 г сахарозы. После выпаривания массовая доля сахарозы в сиропе стала 50 %. Сколько граммов воды испарилось?', 'The filtrate is 200 g of solution containing 20 g of sucrose. After evaporation the mass fraction of sucrose in the syrup is 50 %. How many grams of water evaporated?'),
   160, 'g', 1, t('m(sirop) = 20 · 100 / 50 = 40 g; bug‘langan suv: 200 − 40 = 160 g.', 'm(сироп) = 20 · 100 / 50 = 40 г; испарилось воды: 200 − 40 = 160 г.', 'm(syrup) = 20 · 100 / 50 = 40 g; water evaporated: 200 − 40 = 160 g.')),
  hwOpen('hw5', t('Nega sharbatni avval filtrlaymiz, keyin bug‘laymiz? Har bir bosqichda qaysi modda qayerda qoladi?', 'Зачем сначала фильтровать сок, а потом выпаривать? Где остаётся каждое вещество на каждом этапе?', 'Why do we filter the juice first and only then evaporate it? Where does each substance end up at each stage?'),
   t('Filtrlash tolalarni (qattiq zarralarni) suyuqlikdan ajratadi: tola qog‘ozda qoladi, saxaroza eritma bilan filtratga o‘tadi. Keyin bug‘latish suvni uchirib, sirop va kristallarni qoldiradi. Filtrlash avval bajariladi, chunki tola kristallar bilan aralashib, ularning sofligini pasaytiradi.', 'Фильтрование отделяет волокна (твёрдые частицы) от жидкости: волокна остаются на бумаге, сахароза с раствором проходит в фильтрат. Затем выпаривание удаляет воду и оставляет сироп и кристаллы. Фильтровать нужно раньше, потому что волокна смешались бы с кристаллами и снизили бы их чистоту.', 'Filtration separates the fibres (solid particles) from the liquid: the fibres stay on the paper, while sucrose in solution passes into the filtrate. Evaporation then removes water and leaves the syrup and crystals. Filtering comes first because fibres would mix with the crystals and lower their purity.')),
 ],
}

