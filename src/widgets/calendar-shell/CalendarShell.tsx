'use client'
import {useEffect} from 'react'
import {useAtomValue,useSetAtom} from 'jotai'
import {CalendarHeader,Navigation} from '../calendar-header/CalendarHeader'
import {useCalendar} from '@/shared/hooks/use-calendar'
import {usePinchZoom} from '@/shared/hooks/use-pinch-zoom'
import {archiveAtom,readyAtom,loadAtom,modalAtom,persistAtom,todayAtom} from '@/shared/stores/entries'
import {DecadeView} from '@/features/calendar-views/decade-view/DecadeView'
import {YearView} from '@/features/calendar-views/year-view/YearView'
import {MonthView} from '@/features/calendar-views/month-view/MonthView'
import {WeekView} from '@/features/calendar-views/week-view/WeekView'
import {EntryFormModal} from '@/features/entry-form'
import {DeleteEntries} from '@/features/delete-entries/DeleteEntries'
import {Mark} from '@/shared/ui/Mark'
import {isSameDay} from '@/shared/lib/date-utils'

const Calendar=()=>{
  const {scale,zoomIn,zoomOut,goToToday,navigatePrev,navigateNext}=useCalendar()
  const ref=usePinchZoom<HTMLDivElement>({onZoomIn:zoomIn,onZoomOut:zoomOut})
  const modal=useAtomValue(modalAtom),close=useSetAtom(modalAtom)
  const archive=useAtomValue(archiveAtom),persist=useSetAtom(persistAtom)
  const empty=archive.started&&!Object.keys(archive.entries).length&&!archive.events.length
  const sample=()=>{persist({...archive,started:false});goToToday()}
  const dismiss=()=>close(null)
  const View={decade:DecadeView,year:YearView,month:MonthView,week:WeekView}[scale]||DecadeView
  return <>
    <div ref={ref} className="calendar" inert={!!modal}>
      <CalendarHeader/>
      {scale!=='decade'&&<Navigation/>}
      <View key={String(archive.started)}/>
      {scale==='decade'&&<footer className="foot">
        <span className="desk">막대 하나가 하루예요. 마우스를 올리면 그날이 보이고, 누르면 열려요.</span>
        <button onClick={navigatePrev} className="desk">이전 10년</button>
        <button onClick={navigateNext} className="desk">다음 10년</button>
        {empty?<button onClick={sample}>예시 다시 보기</button>:<span className="desk">기록은 이 브라우저에만 저장돼요</span>}
      </footer>}
    </div>
    {modal==='all'?<DeleteEntries cancel={dismiss}/>:modal&&<EntryFormModal {...modal} key={modal.date.getTime()}/>}
  </>
}

export const CalendarShell=()=>{
  const ready=useAtomValue(readyAtom),load=useSetAtom(loadAtom),setToday=useSetAtom(todayAtom)
  useEffect(()=>{
    load()
    const tick=()=>setToday(old=>isSameDay(old,new Date())?old:new Date())
    const timer=setInterval(tick,30000)
    window.addEventListener('storage',load)
    return ()=>{clearInterval(timer);window.removeEventListener('storage',load)}
  },[load,setToday])
  if(ready==='ready')return <Calendar/>
  return <><header className="top"><Mark/>라이프 캘린더</header>
    <section className="band"><h1>10년을 한눈에 보는 달력,<br/>빨간 날은 내가 정해요</h1></section>
    {ready==='error'?<div className="failure" role="alert">기록을 읽지 못했어요. 지우지 않고 그대로 뒀어요.
      <button className="btn" onClick={load}>다시 열기</button></div>:
      <div className="loading" aria-label="달력을 여는 중">{Array.from({length:10},(_,i)=><hr key={i}/>)}</div>}
  </>
}
