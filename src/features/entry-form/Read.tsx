import {useAtomValue,useSetAtom} from 'jotai'
import {displayAtom,modalAtom} from '@/shared/stores/entries'
import {info} from '@/shared/ui/bar'
import {Icon} from '@/shared/ui/Mark'
import {Strip} from '@/shared/ui/Strip'
import {addDays,formatDate,getDaysInMonth,toDateString} from '@/shared/lib/date-utils'

type Props={date:Date,close:()=>void,edit:()=>void,remove:()=>void}
export const Read=({date,close,edit,remove}:Props)=>{
  const data=useAtomValue(displayAtom),modal=useSetAtom(modalAtom)
  const {key,name,summary,note}=info(data,date)
  const y=date.getFullYear(),m=date.getMonth()
  const days=Array.from({length:getDaysInMonth(y,m)},(_,i)=>toDateString(new Date(y,m,i+1)))
  return <div className="read">
    <div className="row"><span>{data.sample?'예시 기록':''}</span>
      <button className="ib" onClick={close} aria-label="닫기"><Icon name="close"/></button></div>
    <h2>{name}</h2><p>{summary}</p>{note&&<p>{note}</p>}
    <div className="strip"><Strip days={days} entries={data.entries} selected={key}/>
      <div className="cap"><span>{m+1}월 1일</span><span>{days.length}일</span></div></div>
    <div className="end">{data.sample?[-1,1].map(step=>{
      const next=addDays(date,step)
      const open=()=>modal({date:next})
      return <button key={step} className="btn line" onClick={open}>{formatDate(next,'M월 D일')}</button>
    }):<><button className="txt" onClick={remove}>지우기</button>
      <button className="btn" onClick={edit}>고치기</button></>}</div>
  </div>
}
