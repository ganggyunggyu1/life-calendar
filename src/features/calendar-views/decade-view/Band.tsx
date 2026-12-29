import {useAtomValue,useSetAtom} from 'jotai'
import {displayAtom,modalAtom,todayAtom} from '@/shared/stores/entries'
import {Legend,Moods} from '@/shared/ui/Moods'
import {info} from '@/shared/ui/bar'
import type {MoodScore} from '@/shared/constants/mood'

export const Band=({date,open}:{date:Date,open:(date:Date)=>void})=>{
  const data=useAtomValue(displayAtom),today=useAtomValue(todayAtom),modal=useSetAtom(modalAtom)
  const {name,weekday,summary,label,red,current}=info(data,date)
  const choose=(mood:MoodScore)=>modal({date:today,mood})
  const read=()=>open(date)
  return <section className="band">
    {data.empty?<div><h1>오늘부터<br className="desk"/> 한 칸씩 채워요</h1>
      <p className="desk note">지난 일도 적을 수 있어요. 아무 칸이나 눌러 보세요.</p></div>:
      <div><h1><span className="desk">10년을 한눈에 보는 달력,<br/></span>빨간 날은 내가 정해요</h1>
        <div className="sub mob"><span>10년 달력이에요. 길수록 좋은 날이었어요</span>{data.sample&&<span>예시 기록</span>}</div>
        <Legend/></div>}
    {data.empty&&current?<div className="first"><b>{date.getDate()}</b><div className="pk">
      <strong>오늘은 어떤 날이었어요?</strong><Moods quick choose={choose}/></div></div>:
      <button className={'day'+(red?' red':'')} onClick={read} aria-live="polite" aria-atomic="true">
        <b>{date.getDate()}</b><div><time className="desk">{date.getFullYear()}년 {label} {weekday}</time>
          <strong>{name}</strong><time className="mob">{date.getFullYear()}년 {date.getMonth()+1}월, {weekday}</time>
          <p>{summary}</p></div></button>}
  </section>
}
