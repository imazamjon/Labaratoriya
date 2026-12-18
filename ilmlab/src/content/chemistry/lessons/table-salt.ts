import type { Lesson, LessonStep, LocalizedText, StepGoal } from '../../../contracts/types'
import { heatingWater } from './heating-water'
import { fx, hwChoice, hwNumber, hwOpen } from './intro-kit'

const t = (uz:string,ru:string,en:string):LocalizedText=>({uz,ru,en})
const common = (id:string)=>heatingWater.steps.find(step=>step.id===id)!
const step = (id:string,title:LocalizedText,instruction:LocalizedText,goal:StepGoal):LessonStep=>({id,title,instruction,goal,safety:[]})
const filter = t('Voronka, filtr qog‘ozi va toza stakan kerak. Voronka stakanga o‘rnatilgan. NaCl idishini uning og‘ziga olib borib kamida 15 mL quying. Qum qog‘ozda qoladi, tuzli eritma stakanga o‘tadi.','Нужны воронка, бумажный фильтр и чистый стакан. Воронка уже установлена. Поднесите сосуд NaCl и перелейте не менее 15 мл. Песок остаётся на бумаге, рассол проходит в стакан.','Use a funnel lined with filter paper over a clean beaker. The funnel is fitted. Bring the NaCl bottle to its mouth and pour at least 15 mL. Sand stays on the paper and brine passes through.')
const evaporate = t('Stakanni uchoyoqqa o‘rnatgach, eritmani sekin qaynating. Suv kamayib, tuz kristallana boshlashi bilan isitishni to‘xtating. Tubida ozgina eritma qolsin.','После установки стакана на треногу осторожно выпаривайте воду до начала кристаллизации. Оставьте немного раствора на дне.','With the beaker on the tripod, evaporate water gently until salt starts to crystallise. Leave some solution in the bottom.')
const cool = t('Gorelka o‘chiq bo‘lsin. Hech narsa quymang. Termometrni stakanga joylab, modelda harorat 40 °C gacha yoki undan pastga tushishini kuting. Suv qo‘shish kristallarni yana eritishi mumkin.','Выключите горелку. Не добавляйте воду. Поместите термометр в стакан и дождитесь температуры 40 °C или ниже в модели. Вода может снова растворить кристаллы.','Turn the burner off. Add nothing. Put the thermometer in the beaker and wait until the model reaches 40 °C or below. Adding water could redissolve the crystals.')
const collect = t('Sovigan aralashmani ikkinchi, toza filtrli kolba og‘ziga olib borib quying. Ona eritma pastga oqadi, NaCl kristallari filtr qog‘ozida qoladi.','Перелейте остывшую смесь в колбу со вторым чистым фильтром. Маточный раствор стекает, кристаллы NaCl остаются на бумаге.','Pour the cooled mixture into the flask fitted with a fresh filter. The mother liquor drains into the flask and the NaCl crystals remain on the paper.')
const dry = t('Filtrni kolbadan ko‘tarib, kristallarni quruq soat oynasiga yupqa yoyish uchun yig‘uvchi kolbani bosing. Amalda ularni havoda quriting.','Нажмите на приёмную колбу, чтобы снять фильтр и разложить кристаллы тонким слоем на сухом часовом стекле. Дайте им высохнуть на воздухе.','Click the collecting flask to lift the filter and spread the crystals on a dry watch glass. In practice, leave them to air-dry.')
const quiz=t('Ikkinchi filtrda nima qoladi?','Что останется на втором фильтре?','What remains on the second filter?')
export const saltLesson:Lesson={
  id:'table-salt',order:16,grade:7,durationMin:12,level:'basic',
  title:t('Sho‘r suvdan osh tuzi olish','Получение соли из рассола','Recovering salt from brine'),
  summary:t('Qumni filtrlang, suvni bug‘lating va tuz kristallarini ajrating.','Отфильтруйте песок, выпарите воду и отделите кристаллы.','Filter out sand, evaporate water and collect the crystals.'),
  goals:[collect],theory:[filter,evaporate,cool,collect,dry],equations:[],reagents:[],
  bench:[...heatingWater.bench.map(item=>item.id==='beaker'?{...item,contents:[]}:item),
    {id:'brine',kind:'reagentBottle',label:'NaCl',x:1020,y:585,contents:[{substance:'nacl',ml:30,molL:5.5}]},
    {id:'collector',kind:'erlenmeyer',x:1220,y:564}],
  steps:[common('ppe'),step('filter',t('Qumni filtrlash','Фильтрация песка','Filter out sand'),filter,{type:'add',substance:'nacl',to:'beaker',target:'beaker',minMl:15}),
    common('beaker-on-tripod'),common('light'),common('blue-flame'),
    step('evaporate',t('Suvni bug‘latish','Выпаривание воды','Evaporate water'),evaporate,{type:'saltPhase',phase:'crystals'}),
    common('off'),step('cool',t('Eritmani sovitish','Охлаждение','Allow to cool'),cool,{type:'saltPhase',phase:'cooled'}),
    step('collect',t('Kristallarni filtrlash','Фильтрация кристаллов','Filter the crystals'),collect,{type:'saltPhase',phase:'collected'}),
    step('dry',t('Kristallarni quritish','Сушка кристаллов','Dry the crystals'),dry,{type:'process',station:'collector'}),
    step('test',quiz,quiz,{type:'quizPassed'})],
  quiz:[{id:'salt-filter',question:quiz,options:[t('Qum','Песок','Sand'),t('Tuz kristallari','Кристаллы соли','Salt crystals'),t('Ona eritma','Маточный раствор','Mother liquor')],correct:1,explanation:collect}],
  formulas:[
    fx('n = m / M', t(
      'n — modda miqdori (mol), m — massa (g), M — molyar massa (g/mol). Masalan, 5,85 g osh tuzi (M = 58,5 g/mol) bu 0,1 mol.',
      'n — количество вещества (моль), m — масса (г), M — молярная масса (г/моль). Например, 5,85 г поваренной соли (M = 58,5 г/моль) — это 0,1 моль.',
      'n — amount of substance (mol), m — mass (g), M — molar mass (g/mol). For example, 5.85 g of table salt (M = 58.5 g/mol) is 0.1 mol.',
    )),
    fx('M(NaCl) = 23 + 35,5 = 58,5 g/mol', t(
      'Ar(Na) = 23, Ar(Cl) = 35,5. Osh tuzi formulasida 1 ta Na va 1 ta Cl atomi bor.',
      'Ar(Na) = 23, Ar(Cl) = 35,5. В формуле поваренной соли по одному атому Na и Cl.',
      'Ar(Na) = 23, Ar(Cl) = 35.5. Table salt has one Na and one Cl atom in its formula.',
    )),
    fx('n = c · V', t(
      'c — molyar konsentratsiya (mol/l), V — hajm (l). Masalan, 30 ml (0,03 l) 5,5 mol/l tuzli eritmada n = 5,5 · 0,03 = 0,165 mol NaCl bor.',
      'c — молярная концентрация (моль/л), V — объём (л). Например, в 30 мл (0,03 л) раствора 5,5 моль/л: n = 5,5 · 0,03 = 0,165 моль NaCl.',
      'c — molar concentration (mol/L), V — volume (L). For example, 30 mL (0.03 L) of 5.5 mol/L brine contains n = 5.5 · 0.03 = 0.165 mol of NaCl.',
    )),
  ],
  homework:[
    hwChoice('hw1', t('Qum va tuzli suv aralashmasidan qum qanday ajratiladi?', 'Как отделить песок от смеси с солёной водой?', 'How is sand separated from a mixture with salt water?'),
      [
        t('Filtrlash', 'Фильтрованием', 'Filtration'),
        t('Qumni magnit bilan tortish', 'Притянуть песок магнитом', 'Pull the sand out with a magnet'),
        t('Suvni muzlatish', 'Заморозить воду', 'Freeze the water'),
        t('Aralashmaga shakar qo‘shish', 'Добавить сахар в смесь', 'Add sugar to the mixture'),
      ], 0,
      t('Qum suvda erimaydi, shuning uchun filtr qog‘ozida qoladi. Tuz suvda eriydi va tuzli eritma bilan filtratga o‘tadi.', 'Песок не растворяется в воде и остаётся на фильтре. Соль растворяется и вместе с водой проходит в фильтрат.', 'Sand does not dissolve in water, so it stays on the filter paper. Salt dissolves and passes into the filtrate with the water.')),
    hwNumber('hw2', t('Osh tuzining 5,85 g massasida necha mol NaCl bor? (Ar: Na = 23, Cl = 35,5)', 'Сколько моль NaCl в 5,85 г поваренной соли? (Ar: Na = 23, Cl = 35,5)', 'How many moles of NaCl are in 5.85 g of table salt? (Ar: Na = 23, Cl = 35.5)'),
      0.1, 'mol', 0.001, t('M(NaCl) = 23 + 35,5 = 58,5 g/mol; n = 5,85 / 58,5 = 0,1 mol.', 'M(NaCl) = 23 + 35,5 = 58,5 г/моль; n = 5,85 / 58,5 = 0,1 моль.', 'M(NaCl) = 23 + 35.5 = 58.5 g/mol; n = 5.85 / 58.5 = 0.1 mol.')),
    hwNumber('hw3', t('30 ml 5,5 mol/l NaCl eritmasida necha gramm tuz bor? (M(NaCl) = 58,5 g/mol)', 'Сколько граммов NaCl в 30 мл раствора NaCl 5,5 моль/л? (M(NaCl) = 58,5 г/моль)', 'How many grams of NaCl are in 30 mL of 5.5 mol/L NaCl solution? (M(NaCl) = 58.5 g/mol)'),
      9.65, 'g', 0.05, t('n = c · V = 5,5 · 0,030 = 0,165 mol; m = n · M = 0,165 · 58,5 = 9,65 g.', 'n = c · V = 5,5 · 0,030 = 0,165 моль; m = n · M = 0,165 · 58,5 = 9,65 г.', 'n = c · V = 5.5 · 0.030 = 0.165 mol; m = n · M = 0.165 · 58.5 = 9.65 g.')),
    hwNumber('hw4', t('200 g eritmada 20 g tuz bor. Undan 100 g suv bug‘landi. Qolgan eritmaning massa ulushi necha %?', 'В 200 г раствора 20 г соли. Из него выпарили 100 г воды. Какова массовая доля соли в оставшемся растворе (%)?', 'A 200 g solution contains 20 g of salt. 100 g of water evaporate from it. What is the mass fraction of salt in the remaining solution (%)?'),
      20, '%', 0.1, t('Qolgan eritma massasi 200 − 100 = 100 g; w = 20 / 100 · 100 % = 20 %.', 'Масса оставшегося раствора 200 − 100 = 100 г; w = 20 / 100 · 100 % = 20 %.', 'Mass of the remaining solution 200 − 100 = 100 g; w = 20 / 100 · 100 % = 20 %.')),
    hwOpen('hw5', t('Sho‘r suvdan tuzni qanday ajratish mumkin? Har bir bosqichda qaysi modda qoladi va nega?', 'Как выделить соль из солёной воды? Какое вещество остаётся на каждом этапе и почему?', 'How can salt be recovered from salt water? Which substance stays behind at each stage, and why?'),
      t('1) Filtrlash: qum suvda erimaydi, shuning uchun filtr qog‘ozida qoladi, tuzli eritma esa o‘tadi. 2) Bug‘latish: suv bug‘lanib uchadi, tuz esa kristallanadi, chunki u bug‘lanmaydi. 3) Sovitish va ikkinchi filtrlash: tuz kristallari ona eritmadan ajralib, filtrda qoladi va quritiladi.', '1) Фильтрование: песок не растворяется в воде и остаётся на фильтре, а солёный раствор проходит. 2) Выпаривание: вода испаряется, а соль кристаллизуется, так как она не улетучивается. 3) Охлаждение и второе фильтрование: кристаллы соли отделяются от маточного раствора, остаются на фильтре и высыхают.', '1) Filtration: sand does not dissolve in water, so it stays on the filter paper while the salty solution passes through. 2) Evaporation: the water evaporates and the salt crystallises, because salt does not evaporate. 3) Cooling and second filtration: the salt crystals separate from the mother liquor, stay on the filter and are dried.')),
  ],
}
