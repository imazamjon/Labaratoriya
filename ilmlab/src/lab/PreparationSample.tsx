import type { Lesson } from '../contracts/types'
export function PreparationSample({lesson,step}:{lesson:Lesson;step:number}){
  const crystals=['table-salt','potassium-sulfate','beet-sugar'].includes(lesson.id)
  const grain=(x:number,y:number,i:number)=><rect key={i} x={x} y={y} width="7" height="7" rx="1" fill="#fffaf1" stroke="#8ea8b7" transform={`rotate(${i*19} ${x+3} ${y+3})`}/>
  return <g transform="translate(-355 -132)" pointerEvents="none">
      <ellipse cx="417" cy="183" rx="67" ry="10" fill="#d4e0de" stroke="#788c93"/>
      {crystals && step===3 && Array.from({length:30},(_,i)=>grain(379+(i*17)%70,179-Math.sin(i/29*Math.PI)*((i*11)%17),i))}
      {step===0 && lesson.id==='potassium-sulfate' && Array.from({length:16},(_,i)=>grain(385+i*3,176-i%4*2,i))}
      {step===0 && lesson.id==='beet-sugar' && <g fill="#e9dfbd" stroke="#ae9772"><ellipse cx="413" cy="165" rx="22" ry="17"/><path d="M406 151q-16-24 3-22l6 19q4-30 21-21l-15 24" fill="#728d53"/></g>}
      {lesson.id==='rubber' && step>0 && (step===3?<ellipse cx="417" cy="174" rx="33" ry="11" fill="none" stroke="#43504b" strokeWidth="9"/>:<rect x="387" y="161" width="61" height="20" rx={step===1?10:4} fill="#ceaf76"/>)}
      {lesson.id==='starch-paste' && (step===0?<path d="M381 181q30-31 68 0Z" fill="#fffaf0"/>:<g><path d="m365 166 74-7 30 19-75 8Z" fill="#fffdf2" stroke="#b1a58a"/>{step===3 && <path d="m385 169 44-4 17 10-47 4Z" fill="#e2d3a6"/>}</g>)}
  </g>
}
