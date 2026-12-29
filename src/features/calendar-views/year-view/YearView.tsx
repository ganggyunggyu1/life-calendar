import { useAtomValue } from 'jotai'
import { displayAtom } from '@/shared/stores/entries'
import { useCalendar } from '@/shared/hooks/use-calendar'
import { getDaysInMonth } from '@/shared/lib/date-utils'
import { info } from '@/shared/ui/bar'

export const YearView=()=>{
  const data=useAtomValue(displayAtom)
  const {focusDate,setScaleTo,goToDate}=useCalendar()
  const year=focusDate.getFullYear()
  return <>
    <div className="saym mob">달을 누르면 한 달이 열려요{data.sample&&<span>예시 기록</span>}</div>
    <main className="year">{Array.from({length:12},(_,m)=>{
      const days=Array.from({length:getDaysInMonth(year,m)},(_,i)=>info(data,new Date(year,m,i+1)))
      const count=days.filter(day=>day.red).length
      const enter=()=>{goToDate(new Date(year,m,1));setScaleTo('month')}
      return <button key={m} className="mon" aria-label={year+'년 '+(m+1)+'월 열기'} onClick={enter}>
        <header><h2>{m+1}</h2><span>{count?'빨간 날 '+count:''}</span></header>
        <div className="g">{days.map(({key,height,color,current,title},i)=>
          <div key={key}><i style={{height:height?height+'%':2,background:'var(--'+(color==='red'?'red-text':color)+')'}}/>
            {title&&<strong className={i>19?'end-label':''}><span className="desk">{title}</span></strong>}
            {current&&<b/>}{(i===0||i%10===9)&&<small className="desk">{i+1}</small>}</div>)}</div>
      </button>
    })}</main>
  </>
}
