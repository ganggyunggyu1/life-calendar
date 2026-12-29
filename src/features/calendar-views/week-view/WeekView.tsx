import {useAtomValue,useSetAtom} from 'jotai'
import type {CSSProperties} from 'react'
import {displayAtom,modalAtom} from '@/shared/stores/entries'
import {useCalendar} from '@/shared/hooks/use-calendar'
import {getWeekRange,addDays} from '@/shared/lib/date-utils'
import {info} from '@/shared/ui/bar'

export const WeekView=()=>{
  const data=useAtomValue(displayAtom),modal=useSetAtom(modalAtom)
  const {focusDate,goToDate}=useCalendar()
  const {start}=getWeekRange(focusDate)
  return <main className="week">{Array.from({length:7},(_,i)=>{
    const date=addDays(start,i)
    const {key,red,height,weekday,title,summary,note,mood}=info(data,date)
    const open=()=>{goToDate(date);modal({date})}
    return <button key={key} className={red?'wk red':'wk'} onClick={open}>
      {height>0&&<i className={red?'fill r':'fill'} style={{height:height+'%','--h':height+'%'} as CSSProperties}/>}
      <small>{weekday}</small><b>{date.getDate()}</b><div className="tx"><span className="dw mob">{weekday}</span>
        {title&&<em>{title}</em>}<p>{summary}</p>{note&&<q>{note}</q>}</div><span className="lv">{mood}</span>
    </button>
  })}</main>
}
