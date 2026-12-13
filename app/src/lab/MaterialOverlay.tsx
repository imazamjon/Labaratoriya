import type { LessonId } from '../contracts/types'
export function ProcessProp({id,phase}:{id:string;phase:string}){
  if(id==='paper') return <g stroke="#baaa87"><path d="m8 127 79-13 27 21-82 14Z" fill="#fff8de"/><path d={phase==='quiz'||phase==='dry'?'m28 122 54-7 20 16-52 9Z':'m58 107 52-7 10 13-50 10Z'} fill="#e4eac6"/></g>
  if(id==='press')return <g stroke="#344d5e" strokeWidth="3"><rect x="2" y="25" width="116" height="122" rx="7" fill="#738c98"/><rect x="15" y="54" width="90" height="67" rx="3" fill="#233d48"/><path d="M23 65h73v13H23Z" fill="#bbcbd0"/><circle cx="94" cy="39" r="6" fill={phase==='cure'?'#f5b860':'#88d5b7'}/></g>
  return <g><ellipse cx="60" cy="124" rx="54" ry="18" fill="#70848a"/><ellipse cx="60" cy="121" rx="36" ry="10" fill="none" stroke={['load','cycle','cure'].includes(phase)?'#b79b64':phase==='release'||phase==='quiz'?'#333f42':'#b8c7ca'} strokeWidth="9"/></g>
}
export function MaterialOverlay({lesson,id,phase,w,h,crystals,cold}:{lesson:LessonId;id:string;phase:string;w:number;h:number;crystals:boolean;cold:boolean}){
  if(lesson==='potassium-sulfate'){
    const funnel=id==='collector'||(id==='filtrate' && !['cool','collect','dry','quiz'].includes(phase))
    return <g pointerEvents="none">
      {funnel && <path d={`M${w/2-27} -19h54l-23 24v7h-8V5Z`} fill="#fff8e8" stroke="#78919a"/>}
      {((id==='beaker'&&!['off','filter','cool','collect','dry','quiz'].includes(phase))||(id==='filtrate'&&cold)||crystals) && <text x={w/2} y={id==='collector'?-18:h-8} textAnchor="middle" fill="#466276">◇ K₂SO₄ ◇</text>}
      {crystals && phase==='quiz' && <g transform={`translate(${w+30} ${h-5})`}><ellipse rx="38" ry="7" fill="#dcebef"/><text textAnchor="middle">◇ ◇ ◇</text></g>}
    </g>
  }
  if(lesson==='rubber' && id==='latex' && ['lift','form'].includes(phase))return <ellipse cx="60" cy="126" rx="28" ry="10" fill="#f2dba0"/>
  if(id==='spatula' && (lesson==='rubber'&&phase==='form'||lesson==='starch-paste'&&phase==='spread'))return <ellipse cx={w*.5} cy={h*.84} rx="8" ry="6" fill="#e2d5a6"/>
  if(lesson==='starch-paste'&&id==='beaker'&&['ppe','water','mix'].includes(phase))return <path d="M26 141q25-25 54 0Z" fill="#f8f4de" stroke="#c8c5b7"/>
  return null
}
