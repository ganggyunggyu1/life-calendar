import {useAtomValue,useSetAtom} from 'jotai'
import {useState} from 'react'
import {archiveAtom,modalAtom,persistAtom} from '@/shared/stores/entries'
import {SCALE_ORDER} from '@/shared/stores/calendar'
import {useCalendar} from '@/shared/hooks/use-calendar'
import {useTheme} from '@/shared/hooks/use-theme'
import {Icon,Mark,Zoom} from '@/shared/ui/Mark'
import {Legend} from '@/shared/ui/Moods'
import {formatDate,getWeekRange} from '@/shared/lib/date-utils'

export const CalendarHeader=()=>{
  const {scale,setScaleTo,goToToday}=useCalendar()
  const archive=useAtomValue(archiveAtom),persist=useSetAtom(persistAtom),modal=useSetAtom(modalAtom)
  const {setTheme}=useTheme()
  const [error,fail]=useState(false)
  const sample=!archive.started
  const home=()=>{goToToday();setScaleTo('decade')}
  const theme=()=>setTheme(document.documentElement.classList.contains('dark')?'light':'dark')
  const remove=()=>modal('all')
  const start=()=>{
    if(!sample)return modal({date:new Date()})
    try{persist({...archive,started:true});home();fail(false)}
    catch{fail(true)}
  }
  const action=sample?'내 달력 시작하기':'오늘 적기'
  return <>
    <header className="top"><button className="brand" aria-label="라이프 캘린더 처음으로" onClick={home}>
      <Mark/><span>라이프 캘린더</span></button>
      <nav className="tabs" aria-label="보는 폭">{SCALE_ORDER.map((value,i)=>{
        const select=()=>setScaleTo(value)
        return <button key={value} onClick={select} aria-current={value===scale?'page':undefined}>
          <Zoom index={i}/>{['10년','1년','한 달','한 주'][i]}</button>
      })}</nav><div className="sp desk"/>
      <div className="acts">
        {sample&&<span className="note desk">예시 기록을 보고 있어요</span>}
        <button className={sample?'ib':'ib desk'} onClick={theme} aria-label="밝기 전환"><Icon name="theme"/></button>
        {!sample&&<><button className="ib" popoverTarget="settings" aria-label="달력 관리"><Icon name="more"/></button>
          <div popover="auto" id="settings">
            <button className="mob" onClick={theme} popoverTarget="settings">밝기 전환</button>
            <button onClick={remove} popoverTarget="settings">기록 모두 지우기</button>
          </div></>}
        <button className="btn desk" onClick={start}>{action}</button>
      </div>
    </header>
    {error&&<p role="alert">저장하지 못했어요. 이 브라우저의 저장 공간을 확인해 주세요.</p>}
    <div className="bar mob"><button className="btn" onClick={start}>{action}</button></div>
  </>
}

export const Navigation=()=>{
  const {focusDate,scale,navigatePrev,navigateNext,goToToday}=useCalendar()
  const {start,end}=getWeekRange(focusDate)
  const week=formatDate(start,'M월 D일')+'~'+formatDate(end,start.getMonth()===end.getMonth()?'D일':'M월 D일')
  const title=scale==='week'?week:formatDate(focusDate,scale==='year'?'YYYY년':'YYYY년 M월')
  return <div className="head"><h1>{title}</h1>
    <button className="ib" onClick={navigatePrev} aria-label="이전"><Icon name="prev"/></button>
    <button className="ib" onClick={navigateNext} aria-label="다음"><Icon name="next"/></button>
    <button className="now" onClick={goToToday}>오늘</button><div className="say desk"><Legend/></div>
  </div>
}
