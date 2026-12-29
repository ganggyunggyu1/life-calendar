import {useAtomValue,useSetAtom} from 'jotai'
import {displayAtom,modalAtom} from '@/shared/stores/entries'
import {useCalendar} from '@/shared/hooks/use-calendar'
import {WEEK} from '@/shared/constants/mood'
import {getMonthCalendarDays,isSameDay} from '@/shared/lib/date-utils'
import {info} from '@/shared/ui/bar'
import {cn} from '@/shared/lib/cn'

export const MonthView=()=>{
  const data=useAtomValue(displayAtom),modal=useSetAtom(modalAtom)
  const {focusDate,goToDate}=useCalendar()
  const month=focusDate.getMonth(),selected=info(data,focusDate)
  const read=()=>modal({date:focusDate})
  return <>
    <main className="month">{WEEK.map(w=><div key={w} className="wd">{w}</div>)}
      {getMonthCalendarDays(focusDate.getFullYear(),month).map(date=>{
        const {key,label,weekday,name,red,title,summary,current,score,height}=info(data,date)
        const out=date.getMonth()!==month,sel=isSameDay(focusDate,date)
        const select=()=>{
          goToDate(date)
          if(innerWidth>=900||sel)modal({date})
        }
        return <button key={key} className={cn('cell',{out,sel,today:current,red:red&&!out})}
          onClick={select} aria-label={label+' '+weekday+', '+name}>
          {!out&&height>0&&<i className={red?"fill r":"fill"} style={{height:[0,17,35,55,71,100][score||1]+'%'}}/>}
          <b>{date.getDate()}</b>{!out&&title&&<em>{title}</em>}
          {!out&&<p>{summary||(current&&!height?'오늘은 아직 비어 있어요':'')}</p>}
        </button>
      })}
    </main>
    <button className="pickd mob" onClick={read}><b>{focusDate.getDate()}</b>
      <div><time>{selected.weekday}, {selected.name}</time>
        <p>{selected.summary||(selected.current&&!selected.height?'오늘은 아직 비어 있어요':'눌러서 열기')}</p></div></button>
  </>
}
