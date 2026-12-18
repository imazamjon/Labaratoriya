import type { BenchItem, Lesson, LessonStep, LocalizedText, StepGoal } from '../../../contracts/types'
import { heatingWater } from './heating-water'
import { saltLesson } from './table-salt'
import { beetSugar } from './beet-sugar'
import { fx, hwChoice, hwNumber, hwOpen } from './intro-kit'

const t=(uz:string,ru:string,en:string):LocalizedText=>({uz,ru,en})
const common=(id:string)=>heatingWater.steps.find(step=>step.id===id)!
const step=(id:string,title:LocalizedText,instruction:LocalizedText,goal:StepGoal):LessonStep=>({id,title,instruction,goal,safety:[]})
const water:BenchItem={id:'water',kind:'reagentBottle',label:'H₂O',x:1020,y:575,contents:[{substance:'water',ml:35}]}
const hotBench:BenchItem[]=heatingWater.bench.map(item=>item.id==='beaker'?{...item,contents:[]}:item)
const addWater=step('water',t('Suv quying','Налейте воду','Add water'),t('H₂O idishini stakan og‘ziga olib borib kamida 15 ml suv quying.','Поднесите бутылку H₂O к стакану и налейте не менее 15 мл.','Bring the H₂O bottle to the beaker mouth and pour at least 15 mL.'),{type:'add',substance:'water',to:'beaker',target:'beaker',minMl:15})
const off=common('off')
function lesson(id:Lesson['id'],order:number,title:LocalizedText,summary:LocalizedText,bench:BenchItem[],steps:LessonStep[],question:LocalizedText,options:LocalizedText[],correct:number,explanation:LocalizedText,extra:Pick<Lesson,'formulas'|'homework'>):Lesson{
  return {id,order,grade:7,title,summary,bench,level:'intermediate',durationMin:14,goals:[summary],theory:steps.filter(s=>!heatingWater.steps.includes(s)).map(s=>s.instruction),steps:[...steps,common('quiz')],reagents:[],equations:[],quiz:[{id:'review',question,options,correct,explanation}],...extra}
}
const sulfate=lesson('potassium-sulfate',18,t('Kaliy sulfatni qayta kristallash','Перекристаллизация сульфата калия','Recrystallising potassium sulfate'),t('Issiq eritmadan tozalangan K₂SO₄ kristallarini oling.','Получите очищенные кристаллы K₂SO₄ из горячего раствора.','Recover purified K₂SO₄ crystals from a hot solution.'),
 [...hotBench,water,{id:'filtrate',kind:'erlenmeyer',x:1190,y:563,label:'I'},{id:'collector',kind:'erlenmeyer',x:1390,y:563,label:'II'}],
 [common('ppe'),addWater,common('beaker-on-tripod'),common('light'),common('blue-flame'),
 step('warm',t('Namunani isiting','Нагрейте образец','Heat the sample'),t('K₂SO₄ namunasi bor stakanga termometrni joylang. Modelda 75 °C yoki yuqori haroratda eritish bosqichi ochiladi.','Поместите термометр в стакан с K₂SO₄. В модели нагрейте до 75 °C.','Place the thermometer in the sample beaker. Heat to 75 °C in the model.'),{type:'measure',minTempC:75}),
 step('dissolve',t('Tuzni eriting','Растворите соль','Dissolve the salt'),t('Issiq stakanni bosing. Tuz eritmaga o‘tadi, erimaydigan aralashmalar filtrlanishi kerak.','Нажмите на горячий стакан. Соль растворится, нерастворимые примеси нужно удалить.','Click the heated sample. Salt dissolves, leaving insoluble impurities to filter off.'),{type:'process',station:'beaker'}),off,
 step('filter',t('Issiq filtratni yig‘ing','Соберите горячий фильтрат','Collect the hot filtrate'),t('Qisqich bilan stakanni I kolbadagi qog‘ozli voronkaga olib boring va kamida 5 ml quying. Aralashma filtrda qoladi.','Щипцами перенесите стакан к воронке колбы I и перелейте минимум 5 мл. Примеси останутся на фильтре.','Use tongs to pour at least 5 mL into flask I through its paper filter. Insoluble material stays on the paper.'),{type:'add',substance:'potassiumSulfate',to:'erlenmeyer',target:'filtrate',minMl:5}),
 step('cool',t('Kristallarni o‘stiring','Вырастите кристаллы','Grow crystals'),t('I kolbani stolda soviting. Suv qo‘shmang. Modelda 35 °C yoki pastroqda eruvchanlik kamayib, kristallar ko‘rinadi.','Охладите колбу I на столе без добавления воды. При 35 °C и ниже в модели видны кристаллы.','Let flask I cool on the bench without adding water. In the model crystals appear at or below 35 °C.'),{type:'coolSample',vessel:'filtrate',maxC:35}),
 step('collect',t('Ikkinchi filtrlash','Повторное фильтрование','Filter again'),t('I kolbadagi aralashmani II kolbaning toza filtriga quying. Ona eritma o‘tadi, kristallar ushlanadi.','Перелейте смесь из колбы I на чистый фильтр колбы II. Маточный раствор стекает, кристаллы остаются.','Pour from flask I through the fresh filter on II. Mother liquor drains while crystals are retained.'),{type:'sulfateCollected'}),
 step('dry',t('Kristallarni yoying','Разложите кристаллы','Spread crystals to dry'),t('II kolbani bosib, filtrda qolgan kristallarni quritish oynasiga yoying.','Нажмите колбу II, чтобы разложить кристаллы на часовом стекле.','Click flask II to spread the retained crystals on a watch glass for drying.'),{type:'process',station:'collector'})],
 t('Nega eritma sovitiladi?','Зачем охлаждают раствор?','Why cool the solution?'),[t('Eruvchanlik kamayadi','Растворимость снижается','Solubility decreases'),t('Tuz bug‘lanadi','Соль испаряется','Salt evaporates')],0,t('Soviganda erigan tuzning bir qismi kristallanadi.','При охлаждении часть соли кристаллизуется.','Some dissolved salt crystallises as the solution cools.'), {
 formulas: [
  fx('n = m / M', t(
   'n — modda miqdori (mol), m — massa (g), M — molyar massa (g/mol). Masalan, 17,4 g K₂SO₄ (M = 174 g/mol) bu 0,1 mol.',
   'n — количество вещества (моль), m — масса (г), M — молярная масса (г/моль). Например, 17,4 г K₂SO₄ (M = 174 г/моль) — это 0,1 моль.',
   'n — amount of substance (mol), m — mass (g), M — molar mass (g/mol). For example, 17.4 g of K₂SO₄ (M = 174 g/mol) is 0.1 mol.',
  )),
  fx('M(K₂SO₄) = 2 · 39 + 32 + 4 · 16 = 174 g/mol', t(
   'Ar(K) = 39, Ar(S) = 32, Ar(O) = 16. Kaliy sulfat formulasida 2 ta K, 1 ta S va 4 ta O atomi bor.',
   'Ar(K) = 39, Ar(S) = 32, Ar(O) = 16. В формуле K₂SO₄ два атома K, один атом S и четыре атома O.',
   'Ar(K) = 39, Ar(S) = 32, Ar(O) = 16. The formula K₂SO₄ has 2 K, 1 S and 4 O atoms.',
  )),
  fx('w = m(modda) / m(eritma) · 100 %', t(
   'w — massa ulushi (%), m(modda) — erigan K₂SO₄ massasi (g), m(eritma) — eritma massasi (g). Masalan, 10 g tuz 90 g suvda: m(eritma) = 100 g, w = 10 / 100 · 100 % = 10 %.',
   'w — массовая доля (%), m(вещества) — масса растворённого K₂SO₄ (г), m(раствора) — масса раствора (г). Например, 10 г соли в 90 г воды: m(раствора) = 100 г, w = 10 / 100 · 100 % = 10 %.',
   'w — mass fraction (%), m(substance) — mass of dissolved K₂SO₄ (g), m(solution) — mass of the solution (g). For example, 10 g of salt in 90 g of water: m(solution) = 100 g, w = 10 / 100 · 100 % = 10 %.',
  )),
 ],
 homework: [
  hwChoice('hw1', t('Issiq eritmadagi erimaydigan aralashmani K₂SO₄ eritmasidan qanday ajratish mumkin?', 'Как отделить нерастворимые примеси от горячего раствора K₂SO₄?', 'How can insoluble impurities be separated from a hot K₂SO₄ solution?'),
   [
    t('Filtrlash', 'Фильтрованием', 'Filtration'),
    t('Eritmani sovitib, suv qo‘shish', 'Охладить раствор и добавить воду', 'Cool the solution and add water'),
    t('Tuzni bug‘latib, kukunni tashlab yuborish', 'Выпарить соль и выбросить порошок', 'Evaporate the salt and discard the powder'),
    t('Magnit bilan tortish', 'Притянуть магнитом', 'Pull them out with a magnet'),
   ], 0,
   t('Erimaydigan zarralar filtr qog‘ozida qoladi, eritma esa filtratga o‘tadi. Shu sababli aralashmalarni filtrlash bilan ajratiladi.', 'Нерастворимые частицы остаются на фильтровальной бумаге, а раствор проходит в фильтрат. Поэтому примеси отделяют фильтрованием.', 'Insoluble particles stay on the filter paper while the solution passes into the filtrate. That is why impurities are removed by filtration.')),
  hwNumber('hw2', t('17,4 g kaliy sulfat necha mol? (Ar: K = 39, S = 32, O = 16)', 'Сколько моль в 17,4 г K₂SO₄? (Ar: K = 39, S = 32, O = 16)', 'How many moles are in 17.4 g of K₂SO₄? (Ar: K = 39, S = 32, O = 16)'),
   0.1, 'mol', 0.001, t('M(K₂SO₄) = 2 · 39 + 32 + 4 · 16 = 174 g/mol; n = 17,4 / 174 = 0,1 mol.', 'M(K₂SO₄) = 2 · 39 + 32 + 4 · 16 = 174 г/моль; n = 17,4 / 174 = 0,1 моль.', 'M(K₂SO₄) = 2 · 39 + 32 + 4 · 16 = 174 g/mol; n = 17.4 / 174 = 0.1 mol.')),
  hwNumber('hw3', t('25 g K₂SO₄ 100 g suvda eritildi. Eritmaning massa ulushini (%) toping.', 'В 100 г воды растворили 25 г K₂SO₄. Найдите массовую долю (%) раствора.', 'A 25 g sample of K₂SO₄ is dissolved in 100 g of water. Find the mass fraction of the solution (%).'),
   20, '%', 0.1, t('m(eritma) = 25 + 100 = 125 g; w = 25 / 125 · 100 % = 20 %.', 'm(раствора) = 25 + 100 = 125 г; w = 25 / 125 · 100 % = 20 %.', 'm(solution) = 25 + 100 = 125 g; w = 25 / 125 · 100 % = 20 %.')),
  hwNumber('hw4', t('Quritilgandan keyin 0,05 mol K₂SO₄ kristallari olindi. Ularning massasi necha gramm?', 'После сушки получили 0,05 моль кристаллов K₂SO₄. Какова их масса в граммах?', 'After drying, 0.05 mol of K₂SO₄ crystals were obtained. What is their mass in grams?'),
   8.7, 'g', 0.05, t('m = n · M = 0,05 · 174 = 8,7 g.', 'm = n · M = 0,05 · 174 = 8,7 г.', 'm = n · M = 0.05 · 174 = 8.7 g.')),
  hwOpen('hw5', t('Nega filtrat sovitilganda kristallar hosil bo‘ladi, lekin suv qo‘shilmaydi? Ikkinchi filtrlash nimani ta’minlaydi?', 'Почему при охлаждении фильтрата выпадают кристаллы и зачем не добавляют воду? Что даёт второе фильтрование?', 'Why do crystals form when the filtrate cools, and why is no water added? What does the second filtration achieve?'),
   t('Eruvchanlik haroratga bog‘liq: sovigan eritmada K₂SO₄ kamroq eriydi, ortiqcha tuz kristall bo‘lib ajraladi. Suv qo‘shilsa, eritma suyulashadi va kristallar kam hosil bo‘ladi yoki umuman hosil bo‘lmaydi. Ikkinchi filtrlash kristallarni ona eritmadan ajratadi, shuning uchun kristallar toza qoladi.', 'Растворимость зависит от температуры: при охлаждении K₂SO₄ растворяется хуже, и лишняя соль выпадает в кристаллы. Если добавить воду, раствор разбавится и кристаллов будет мало или не будет. Второе фильтрование отделяет кристаллы от маточного раствора, поэтому они остаются чистыми.', 'Solubility depends on temperature: as the solution cools, less K₂SO₄ stays dissolved and the excess comes out as crystals. Adding water would dilute the solution, so few or no crystals would form. The second filtration separates the crystals from the mother liquor, so they stay pure.')),
 ],
})

const rubber=lesson('rubber',19,t('Kauchukdan rezina olish','Получение резины из каучука','Making rubber from latex'),t('Lateksdan kauchuk ajrating, qoliplang va virtual pressda vulkanizatsiya qiling.','Выделите каучук из латекса, сформуйте и вулканизируйте в виртуальном прессе.','Separate rubber from latex, shape it and cure it in a virtual press.'),
 [...heatingWater.bench.filter(i=>['coat','goggles'].includes(i.id)),{id:'latex',kind:'beaker',x:260,y:610,label:'Latex'},{id:'spatula',kind:'spatula',x:480,y:650},{id:'mould',kind:'beaker',x:680,y:610},{id:'press',kind:'beaker',x:1030,y:610}],
 [common('ppe'),step('coagulate',t('Lateksni iviting','Коагуляция латекса','Coagulate latex'),t('Lateks stakanini bosib virtual koagulyatsiyani boshlang. Dispers zarrachalar birlashadi.','Нажмите стакан с латексом, чтобы запустить модель коагуляции. Частицы объединяются.','Click the latex beaker to start simulated coagulation. Dispersed particles aggregate.'),{type:'process',station:'latex'}),
 step('wait',t('Ivindini kuting','Дождитесь сгустка','Wait for the coagulum'),t('Oq ivindi paydo bo‘lguncha model vaqti bo‘yicha 12 soniya kuting.','Подождите 12 секунд модельного времени до появления сгустка.','Wait 12 simulation seconds for a pale coagulum.'),{type:'settle',seconds:12}),
 step('lift',t('Ivindini oling','Извлеките сгусток','Lift out the coagulum'),t('Shpatel uchini lateks stakaniga olib boring. Model ivindini ajratish, yuvish va quritishni birlashtiradi.','Подведите кончик шпателя к сгустку. Модель объединяет отделение, промывку и сушку.','Move the spatula tip into the beaker. The model combines collecting, washing and drying the coagulum.'),{type:'bring',tool:'spatula',target:'latex'}),
 step('form',t('Qolipni to‘ldiring','Заполните форму','Fill the mould'),t('Kauchukni shpatelda halqa qolipiga olib boring. Modelda vulkanizatsiya qo‘shimchalari shu bosqichda aralashtiriladi.','Перенесите каучук шпателем в кольцевую форму. На этом этапе модель учитывает добавки для вулканизации.','Carry the rubber on the spatula to the ring mould. The model includes compounding with curing additives at this stage.'),{type:'bring',tool:'spatula',target:'mould'}),
 step('load',t('Pressga joylang','Загрузите пресс','Load the press'),t('To‘ldirilgan qolipni virtual pressning markaziga sudrang.','Перетащите заполненную форму в центр виртуального пресса.','Drag the filled mould to the centre of the virtual press.'),{type:'bring',tool:'mould',target:'press'}),
 step('cycle',t('Vulkanizatsiyani boshlang','Запустите вулканизацию','Start curing'),t('Pressni bosing. Yopiq sanoat pressining issiqlik sikli modellashtiriladi.','Нажмите на пресс для моделирования теплового цикла закрытого промышленного пресса.','Click the press to simulate the heat cycle in an enclosed industrial press.'),{type:'process',station:'press'}),
 step('cure',t('Sikl tugashini kuting','Дождитесь окончания цикла','Wait for the cycle'),t('20 model soniyasini kuting. Polimer zanjirlari orasida ko‘ndalang bog‘lar hosil bo‘ladi.','Подождите 20 модельных секунд. Между цепями возникают поперечные связи.','Wait 20 simulation seconds. Crosslinks form between polymer chains.'),{type:'settle',seconds:20}),
 step('release',t('Halqani tekshiring','Проверьте кольцо','Inspect the ring'),t('Qolipni bosing va tayyor elastik halqani ko‘ring.','Нажмите форму, чтобы осмотреть готовое упругое кольцо.','Click the mould to inspect the finished elastic ring.'),{type:'process',station:'mould'})],
 t('Vulkanizatsiyada nima o‘zgaradi?','Что меняется при вулканизации?','What changes during curing?'),[t('Suv shakarga aylanadi','Вода превращается в сахар','Water turns into sugar'),t('Zanjirlar o‘zaro bog‘lanadi','Цепи сшиваются','Polymer chains crosslink')],1,t('Ko‘ndalang bog‘lar rezinaga shaklini tiklashga yordam beradi.','Поперечные связи помогают резине восстановить форму.','Crosslinks help rubber recover its shape.'), {
 formulas: [
  fx('Mr(C₅H₈) = 5 · 12 + 8 · 1 = 68', t(
   'Izopren — kauchukning asosiy birligi (monomeri): tabiiy kauchuk (C₅H₈)k zanjirdan iborat. Ar(C) = 12, Ar(H) = 1.',
   'Изопрен — основное звено (мономер) каучука: натуральный каучук — цепь (C₅H₈)k. Ar(C) = 12, Ar(H) = 1.',
   'Isoprene is the basic unit (monomer) of rubber: natural rubber is a chain of (C₅H₈)k units. Ar(C) = 12, Ar(H) = 1.',
  )),
  fx('n = m / M', t(
   'n — modda miqdori (mol), m — massa (g), M — molyar massa (g/mol). Masalan, 6,8 g izopren (M = 68 g/mol) bu 0,1 mol.',
   'n — количество вещества (моль), m — масса (г), M — молярная масса (г/моль). Например, 6,8 г изопрена (M = 68 г/моль) — это 0,1 моль.',
   'n — amount of substance (mol), m — mass (g), M — molar mass (g/mol). For example, 6.8 g of isoprene (M = 68 g/mol) is 0.1 mol.',
  )),
  fx('M = 68 · k', t(
   'M — molyar massa (g/mol) polimer zanjiri uchun, k — zanjirdagi izopren birliklari soni. Masalan, 1000 ta birlikdan iborat zanjir uchun M = 68 · 1000 = 68 000 g/mol.',
   'M — молярная масса (г/моль) цепи полимера, k — число звеньев изопрена в цепи. Например, для цепи из 1000 звеньев M = 68 · 1000 = 68 000 г/моль.',
   'M — molar mass (g/mol) of the polymer chain, k — number of isoprene units in the chain. For example, a chain of 1000 units has M = 68 · 1000 = 68,000 g/mol.',
  )),
 ],
 homework: [
  hwChoice('hw1', t('Lateksdan kauchukni ajratish uchun qaysi jarayon ishlatiladi?', 'Какой процесс используют, чтобы выделить каучук из латекса?', 'Which process is used to separate rubber from latex?'),
   [
    t('Lateksni shakar bilan aralashtirish', 'Смешать латекс с сахаром', 'Mix the latex with sugar'),
    t('Koagulyatsiya — dispers zarrachalarni birlashtirish', 'Коагуляция — объединение дисперсных частиц', 'Coagulation — joining the dispersed particles'),
    t('Lateksni filtrlab tozalash', 'Отфильтровать латекс', 'Filter the latex'),
    t('Kauchukni suvda eritish', 'Растворить каучук в воде', 'Dissolve the rubber in water'),
   ], 1,
   t('Koagulyatsiyada lateks zarrachalari birlashib, ivindi (sgustok) hosil qiladi. Shu ivindidan kauchuk olinadi.', 'При коагуляции частицы латекса объединяются и образуют сгусток, из которого получают каучук.', 'In coagulation the latex particles join together to form a coagulum, from which the rubber is obtained.')),
  hwNumber('hw2', t('Izopren C₅H₈ ning nisbiy molekulyar massasini hisoblang. (Ar: C = 12, H = 1)', 'Вычислите относительную молекулярную массу изопрена C₅H₈. (Ar: C = 12, H = 1)', 'Calculate the relative molecular mass of isoprene, C₅H₈. (Ar: C = 12, H = 1)'),
   68, null, 0.5, t('Mr(C₅H₈) = 5 · 12 + 8 · 1 = 60 + 8 = 68.', 'Mr(C₅H₈) = 5 · 12 + 8 · 1 = 60 + 8 = 68.', 'Mr(C₅H₈) = 5 · 12 + 8 · 1 = 60 + 8 = 68.')),
  hwNumber('hw3', t('6,8 g izopren necha mol? (M = 68 g/mol)', 'Сколько моль в 6,8 г изопрена? (M = 68 г/моль)', 'How many moles are in 6.8 g of isoprene? (M = 68 g/mol)'),
   0.1, 'mol', 0.001, t('n = m / M = 6,8 / 68 = 0,1 mol.', 'n = m / M = 6,8 / 68 = 0,1 моль.', 'n = m / M = 6.8 / 68 = 0.1 mol.')),
  hwNumber('hw4', t('Kauchuk zanjiri 1000 ta izopren birligidan iborat. Uning molyar massasi necha g/mol? (Ar: C = 12, H = 1)', 'Цепь каучука состоит из 1000 звеньев изопрена. Какова её молярная масса в г/моль? (Ar: C = 12, H = 1)', 'A rubber chain consists of 1000 isoprene units. What is its molar mass in g/mol? (Ar: C = 12, H = 1)'),
   68000, 'g/mol', 100, t('M = 68 · k = 68 · 1000 = 68 000 g/mol.', 'M = 68 · k = 68 · 1000 = 68 000 г/моль.', 'M = 68 · k = 68 · 1000 = 68,000 g/mol.')),
  hwOpen('hw5', t('Nega vulkanizatsiyadan oldin kauchuk yumshoq va yopishqoq, vulkanizatsiyadan keyin esa elastik bo‘ladi?', 'Почему до вулканизации каучук мягкий и липкий, а после неё становится упругим?', 'Why is rubber soft and sticky before curing but elastic after curing?'),
   t('Vulkanizatsiyadan oldin polimer zanjirlari bir-biriga erkin siljiydi, shuning uchun kauchuk yumshoq va yopishqoq. Vulkanizatsiyada zanjirlar orasida ko‘ndalang bog‘lar (masalan, oltingugurt orqali) hosil bo‘ladi. Bu bog‘lar zanjirlarning siljishini cheklaydi, shuning uchun cho‘zilgan rezina yuk olinganda o‘z shakliga qaytadi.', 'До вулканизации цепи полимера свободно скользят друг относительно друга, поэтому каучук мягкий и липкий. При вулканизации между цепями образуются поперечные связи (например, с помощью серы). Они ограничивают скольжение цепей, и растянутая резина после снятия нагрузки возвращается к форме.', 'Before curing the polymer chains slide freely past one another, so rubber is soft and sticky. In curing, crosslinks form between the chains (for example with sulfur). They limit the sliding, so stretched rubber returns to its shape when the load is removed.')),
 ],
})

const paste=lesson('starch-paste',20,t('Kraxmaldan yelim tayyorlash','Приготовление крахмального клейстера','Making starch paste'),t('Sovuq suspenziya tayyorlang, isiting va yelimni qog‘ozda sinang.','Приготовьте холодную суспензию, нагрейте и испытайте клей на бумаге.','Mix a cold suspension, heat it, and test the paste on paper.'),
 [...hotBench,water,{id:'spatula',kind:'spatula',x:1130,y:640},{id:'paper',kind:'beaker',x:1340,y:610}],
 [common('ppe'),addWater,step('mix',t('Sovuqda aralashtiring','Размешайте в холодной воде','Mix cold'),t('Shpatel uchini kraxmal va suv solingan stakanga olib boring. Bir xil oq suspenziya hosil bo‘lsin.','Введите кончик шпателя в стакан с крахмалом и водой для получения однородной белой суспензии.','Bring the spatula tip into the starch and water to form a uniform white suspension.'),{type:'bring',tool:'spatula',target:'beaker'}),
 common('beaker-on-tripod'),common('light'),step('gel',t('Quyuqlashishni kuzating','Наблюдайте загустение','Watch the paste thicken'),t('Termometrni stakanga qo‘ying. Modelda 75 °C ga yetganda kraxmal donachalari shishib yelim quyuqlashadi.','Поместите термометр в стакан. В модели при 75 °C зёрна набухают, клейстер густеет.','Insert the thermometer. At 75 °C in the model, granules swell and the paste thickens.'),{type:'measure',minTempC:75}),off,
 step('cool',t('Yelimni soviting','Остудите клейстер','Cool the paste'),t('Suv qo‘shmay, stakandagi yelim 40 °C gacha sovishini kuting.','Дождитесь охлаждения до 40 °C без добавления воды.','Let the paste cool to 40 °C without adding water.'),{type:'coolSample',vessel:'beaker',maxC:40}),
 step('dip',t('Yelimdan oling','Наберите клейстер','Pick up paste'),t('Shpatelni yana stakanga kiriting.','Снова опустите шпатель в стакан.','Dip the spatula back into the beaker.'),{type:'bring',tool:'spatula',target:'beaker'}),
 step('spread',t('Qog‘ozga surting','Нанесите на бумагу','Spread on paper'),t('Yelimli shpatelni qog‘oz bo‘laklari ustiga olib boring. Yupqa qatlam yuzalarni biriktiradi.','Перенесите шпатель на полоски бумаги. Тонкий слой соединит поверхности.','Move the loaded spatula over the paper strips. A thin paste layer joins their surfaces.'),{type:'bring',tool:'spatula',target:'paper'}),
 step('dry',t('Qurishini kuting','Дождитесь высыхания','Allow to dry'),t('Modelda 15 soniya kuting. Suv bug‘lanadi va kraxmal qatlami qog‘ozni tutib qoladi.','Подождите 15 модельных секунд. Вода испаряется, а крахмал скрепляет бумагу.','Wait 15 simulation seconds. Water evaporates and the starch film holds the paper together.'),{type:'settle',seconds:15})],
 t('Nega avval sovuq suv ishlatiladi?','Зачем начинать с холодной воды?','Why start with cold water?'),[t('Donachalarni bir tekis tarqatish uchun','Чтобы равномерно распределить зёрна','To disperse the granules evenly'),t('Suvni tez bug‘latish uchun','Чтобы быстрее испарить воду','To evaporate the water faster')],0,t('Bir tekis suspenziya isitilganda tugunlar kamroq hosil bo‘ladi.','Равномерная суспензия уменьшает образование комков.','An even suspension reduces lump formation during heating.'), {
 formulas: [
  fx('m = ρ · V', t(
   'm — massa (g), ρ — zichlik (suv uchun 1 g/ml), V — hajm (ml). Masalan, 15 ml suv 15 · 1 = 15 g og‘irlikka ega. Shuning uchun tajribada kamida 15 ml suv quyiladi.',
   'm — масса (г), ρ — плотность (для воды 1 г/мл), V — объём (мл). Например, 15 мл воды весят 15 · 1 = 15 г. Поэтому в опыте наливают не менее 15 мл воды.',
   'm — mass (g), ρ — density (for water 1 g/mL), V — volume (mL). For example, 15 mL of water weighs 15 · 1 = 15 g. That is why at least 15 mL of water is poured.',
  )),
  fx('w = m(kraxmal) / m(suspenziya) · 100 %', t(
   'w — massa ulushi (%), m(kraxmal) — kraxmal massasi (g), m(suspenziya) — kraxmal va suv massalari yig‘indisi (g). Masalan, 5 g kraxmal va 95 g suv: w = 5 / 100 · 100 % = 5 %.',
   'w — массовая доля (%), m(крахмала) — масса крахмала (г), m(суспензии) — сумма масс крахмала и воды (г). Например, 5 г крахмала и 95 г воды: w = 5 / 100 · 100 % = 5 %.',
   'w — mass fraction (%), m(starch) — mass of starch (g), m(suspension) — total mass of starch and water (g). For example, 5 g of starch and 95 g of water: w = 5 / 100 · 100 % = 5 %.',
  )),
  fx('m(suspenziya) = m(kraxmal) + m(suv)', t(
   'Suspenziya massasi kraxmal va suv massalari yig‘indisiga teng. Masalan, 2 g kraxmal va 48 g suv bo‘lsa, massa 50 g.',
   'Масса суспензии равна сумме масс крахмала и воды. Например, 2 г крахмала и 48 г воды дают массу 50 г.',
   'The mass of the suspension equals the sum of the masses of starch and water. For example, 2 g of starch and 48 g of water give a mass of 50 g.',
  )),
 ],
 homework: [
  hwChoice('hw1', t('Kraxmal suspenziyasi qizdirilganda nima bo‘ladi?', 'Что происходит с крахмальной суспензией при нагревании?', 'What happens to the starch suspension when it is heated?'),
   [
    t('Kraxmal suvda to‘liq eriydi va rangsizlanadi', 'Крахмал полностью растворяется и обесцвечивается', 'The starch dissolves completely and loses its colour'),
    t('Suv tez bug‘lanib, yelim qattiq kukunga aylanadi', 'Вода быстро испаряется, и клейстер превращается в твёрдый порошок', 'The water evaporates quickly and the paste turns into a hard powder'),
    t('Donachalar shishib, yelim quyuqlashadi', 'Зёрна набухают, и клейстер густеет', 'The granules swell and the paste thickens'),
    t('Yelim yog‘ga aylanadi', 'Клейстер превращается в масло', 'The paste turns into oil'),
   ], 2,
   t('Qizdirilganda kraxmal donachalari suvni yutib shishadi, natijada yelim quyuqlashadi. Shu sababli kraxmal yelim sifatida ishlatiladi.', 'При нагревании зёрна крахмала впитывают воду и набухают, поэтому клейстер густеет. Именно поэтому крахмал используют как клей.', 'On heating, starch granules absorb water and swell, so the paste thickens. This is why starch is used as a glue.')),
  hwNumber('hw2', t('Yelim tayyorlash uchun 5 g kraxmal 95 g suv bilan aralashtirildi. Kraxmalning massa ulushini (%) toping.', 'Для клейстера 5 г крахмала смешали с 95 г воды. Найдите массовую долю крахмала (%).', 'To make the paste, 5 g of starch was mixed with 95 g of water. Find the mass fraction of starch (%).'),
   5, '%', 0.05, t('m(suspenziya) = 5 + 95 = 100 g; w = 5 / 100 · 100 % = 5 %.', 'm(суспензии) = 5 + 95 = 100 г; w = 5 / 100 · 100 % = 5 %.', 'm(suspension) = 5 + 95 = 100 g; w = 5 / 100 · 100 % = 5 %.')),
  hwNumber('hw3', t('Stakanga 0,5 l suv quyildi. Uning massasi necha gramm? (suv zichligi 1 g/ml)', 'В стакан налили 0,5 л воды. Какова её масса в граммах? (плотность воды 1 г/мл)', 'A beaker is filled with 0.5 L of water. What is its mass in grams? (density of water 1 g/mL)'),
   500, 'g', 1, t('V = 0,5 l = 500 ml; m = ρ · V = 1 · 500 = 500 g.', 'V = 0,5 л = 500 мл; m = ρ · V = 1 · 500 = 500 г.', 'V = 0.5 l = 500 mL; m = ρ · V = 1 · 500 = 500 g.')),
  hwNumber('hw4', t('Kraxmal yelimining massa ulushi 4 % bo‘lishi uchun 2 g kraxmal necha gramm suv bilan aralashtirilishi kerak?', 'Чтобы массовая доля крахмала в клейстере стала 4 %, 2 г крахмала с какой массой воды нужно смешать?', 'How many grams of water must be mixed with 2 g of starch so that the starch mass fraction in the paste is 4 %?'),
   48, 'g', 0.5, t('m(suspenziya) = m(kraxmal) · 100 / w = 2 · 100 / 4 = 50 g; m(suv) = 50 − 2 = 48 g.', 'm(суспензии) = m(крахмала) · 100 / w = 2 · 100 / 4 = 50 г; m(воды) = 50 − 2 = 48 г.', 'm(suspension) = m(starch) · 100 / w = 2 · 100 / 4 = 50 g; m(water) = 50 − 2 = 48 g.')),
  hwOpen('hw5', t('Nega yelim bilan yopishtirilgan qog‘oz qurigandan keyin mustahkam bo‘ladi? Yelimni 40 °C gacha sovitish nega kerak?', 'Почему бумага, склеенная клейстером, после высыхания держится прочно? Зачем остужать клейстер до 40 °C?', 'Why does paper glued with the paste hold firmly once it dries? Why cool the paste to 40 °C?'),
   t('Suv bug‘lanib ketgach, kraxmal yupqa qattiq qatlam hosil qiladi va u qog‘oz bo‘laklarini bir-biriga mahkam bog‘laydi. Yelimni 40 °C gacha sovitish kerak, chunki issiq yelim bilan ishlash xavfli: u qo‘lni kuydirishi mumkin.', 'Когда вода испаряется, крахмал образует тонкий твёрдый слой, который прочно соединяет полоски бумаги. Клейстер остужают до 40 °C, потому что горячий клейстер опасен: он может обжечь руки.', 'Once the water evaporates, the starch forms a thin hard film that firmly joins the strips of paper. The paste is cooled to 40 °C because hot paste is dangerous: it can scald your hands.')),
 ],
})
export const preparationLessons=[saltLesson,beetSugar,sulfate,rubber,paste]
