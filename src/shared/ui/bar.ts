import type { Display } from '../stores/entries'
import { MOOD,WEEK } from '../constants/mood'
import { toDateString } from '../lib/date-utils'

export const info = ({entries,titles,today}:Display,date:Date) => {
  const key=toDateString(date)
  const entry=entries[key], title=titles[key], score=entry?.moodScore
  const mood=score?MOOD[score]:''
  const current=key===today
  const name=title||mood||(entry?'기록한 날':current?'오늘':key>today?'아직 오지 않은 날':'적지 않은 날')
  const label=(date.getMonth()+1)+'월 '+date.getDate()+'일'
  const weekday=WEEK[date.getDay()]+'요일'
  const summary=entry?.summaryText
  const note=entry?.blocks?.find(b=>b.type==='note')?.content
  const height=score?score*20:entry||title?20:0
  const color=score===5?'red':score?'ink':height?'sub':'slot'
  return {key,title,score,mood,current,name,label,weekday,summary,note,height,color,red:score===5}
}
