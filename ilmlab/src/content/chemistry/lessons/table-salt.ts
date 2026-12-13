import type { Lesson, LessonStep, LocalizedText, StepGoal } from '../../../contracts/types'
import { heatingWater } from './heating-water'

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
  id:'table-salt',order:16,durationMin:12,level:'basic',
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
  quiz:[{id:'salt-filter',question:quiz,options:[t('Qum','Песок','Sand'),t('Tuz kristallari','Кристаллы соли','Salt crystals'),t('Ona eritma','Маточный раствор','Mother liquor')],correct:1,explanation:collect}]
}
