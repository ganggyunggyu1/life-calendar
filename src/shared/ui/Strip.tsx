import type {DayEntry} from '../types/calendar'
export const Strip=({days,entries,selected}:{days:string[],entries:Record<string,DayEntry>,selected?:string})=>{
  return <div className="histogram" aria-hidden>{days.map(key=>{
    const item=entries[key],score=item?.moodScore
    return <div key={key}><i className={key===selected?'chosen':''} style={{
      background:score===5?'var(--red-text)':score?'var(--ink)':item?'var(--sub)':'var(--slot)',
      height:score?score*18:item?18:3
    }}/></div>
  })}</div>
}
