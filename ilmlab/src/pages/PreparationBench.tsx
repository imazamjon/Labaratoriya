import { BeakerView } from '../lab/equipment/Beaker'
import type { Lesson } from '../contracts/types'
import { tr, useLang } from '../i18n'

const actions = {
  filter: ['Filtrlash','Фильтровать','Filter'],
  heat: ['Isitish','Нагреть','Heat'],
  dry: ['Kristallarni ajratish','Отделить кристаллы','Collect crystals'],
  extract: ['Sharbat olish','Извлечь сок','Extract juice'],
  syrup: ['Siropni quyultirish','Сгустить сироп','Concentrate syrup'],
  dissolve: ['Eritish','Растворить','Dissolve'],
  cool: ['Filtrlash va sovitish','Фильтровать и охладить','Filter and cool'],
  latex: ['Kauchukni ajratish','Выделить каучук','Separate rubber'],
  shape: ['Aralashtirish va shakl berish','Смешать и сформовать','Blend and shape'],
  cure: ['Vulkanizatsiya','Вулканизация','Vulcanise'],
  mix: ['Suv bilan aralashtirish','Размешать с водой','Mix with water'],
  spread: ['Qog‘ozga surtish','Нанести на бумагу','Spread on paper'],
}
type Station = { operations: (keyof typeof actions)[]; colours: string[]; levels: number[] }
const stations: Partial<Record<Lesson['id'], Station>> = {
  'table-salt': { operations:['filter','heat','dry'], colours:['#aaafa1','#b8e1ed','#b8e1ed',''], levels:[.74,.72,.28,0] },
  'beet-sugar': { operations:['extract','syrup','dry'], colours:['','#d4ad75','#b97b36','#ad7538'], levels:[0,.72,.34,.12] },
  'potassium-sulfate': { operations:['dissolve','cool','dry'], colours:['','#bfdfea','#c8e2ec',''], levels:[0,.72,.63,0] },
  rubber: { operations:['latex','shape','cure'], colours:['#fff9e9','#e9dab7','',''], levels:[.7,.22,0,0] },
  'starch-paste': { operations:['mix','heat','spread'], colours:['','#eae8d9','#efe9c8','#efe9c8'], levels:[0,.68,.6,.46] },
}

export default function PreparationBench({lesson,step,onAction}:{lesson:Lesson;step:number;onAction:(i:number)=>void}){
  const {lang}=useLang()
  const station=stations[lesson.id]
  if(!station)return null
  const language={uz:0,ru:1,en:2}[lang]
  const crystals=['table-salt','potassium-sulfate','beet-sugar'].includes(lesson.id)
  const grain=(x:number,y:number,i:number)=><rect key={i} x={x} y={y} width="7" height="7" rx="1" fill="#fffaf1" stroke="#8ea8b7" transform={`rotate(${i*19} ${x+3} ${y+3})`}/>
  return <section className="my-5 overflow-hidden rounded-2xl border border-line bg-surface">
    <svg viewBox="0 0 620 230" className="block w-full" role="img" aria-label={tr(step?lesson.theory[step-1]:lesson.summary,lang)}>
      <defs><linearGradient id="bench-wall" x2="0" y2="1"><stop stopColor="#dcebea"/><stop offset="1" stopColor="#f5f7ed"/></linearGradient></defs>
      <rect width="620" height="183" fill="url(#bench-wall)"/><path d="M0 183H620V230H0Z" fill="#b6a58f"/><path d="M0 200H620V230H0Z" fill="#927e69"/>
      <ellipse cx="264" cy="184" rx="68" ry="8" fill="#334b5125"/>
      <g transform="translate(203 34)"><BeakerView id="prep-glass" visual={{fill:station.levels[step],liquidColor:station.colours[step]}}/></g>
      <ellipse cx="417" cy="183" rx="67" ry="10" fill="#d4e0de" stroke="#788c93"/>
      {crystals && step===3 && Array.from({length:30},(_,i)=>grain(379+(i*17)%70,179-Math.sin(i/29*Math.PI)*((i*11)%17),i))}
      {crystals && step===2 && Array.from({length:8},(_,i)=>grain(231+i*9,171-i%3,i))}
      {step===0 && lesson.id==='potassium-sulfate' && Array.from({length:16},(_,i)=>grain(385+i*3,176-i%4*2,i))}
      {step===0 && lesson.id==='beet-sugar' && <g fill="#e9dfbd" stroke="#ae9772"><ellipse cx="413" cy="165" rx="22" ry="17"/><path d="M406 151q-16-24 3-22l6 19q4-30 21-21l-15 24" fill="#728d53"/></g>}
      {lesson.id==='rubber' && step>0 && (step===3?<ellipse cx="417" cy="174" rx="33" ry="11" fill="none" stroke="#43504b" strokeWidth="9"/>:<rect x="387" y="161" width="61" height="20" rx={step===1?10:4} fill="#ceaf76"/>)}
      {lesson.id==='starch-paste' && (step===0?<path d="M381 181q30-31 68 0Z" fill="#fffaf0"/>:<g><path d="m365 166 74-7 30 19-75 8Z" fill="#fffdf2" stroke="#b1a58a"/>{step===3 && <path d="m385 169 44-4 17 10-47 4Z" fill="#e2d3a6"/>}</g>)}
      {step===1 && lesson.id==='table-salt' && <path d="M235 18h59l-26 22v12h-7V40Z" fill="#edf3f4" stroke="#78959c"/>}
    </svg>
    <div className="flex flex-wrap gap-2 p-3">{[1,2,0].map(i=><button key={i} disabled={step===3 || i<step} onClick={()=>onAction(i)} className="rounded-lg border border-line bg-canvas px-3 py-2 font-semibold hover:border-brand disabled:opacity-45">{actions[station.operations[i]][language]}</button>)}</div>
  </section>
}
