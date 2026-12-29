import {useState} from 'react'
import {useAtomValue,useSetAtom} from 'jotai'
import {archiveAtom,modalAtom,persistAtom} from '@/shared/stores/entries'
import {formatDate,toDateString} from '@/shared/lib/date-utils'
import {Dialog} from '@/shared/ui/Dialog'
import {Strip} from '@/shared/ui/Strip'

export const DeleteEntries=({date,cancel}:{date?:Date,cancel:()=>void})=>{
  const archive=useAtomValue(archiveAtom),persist=useSetAtom(persistAtom),modal=useSetAtom(modalAtom)
  const [error,fail]=useState(false)
  const days=[...new Set([...Object.keys(archive.entries),...archive.events.map(e=>e.startDate)])].sort()
  const title=date?formatDate(date,'M월 D일')+' 기록을 지울까요?':'기록 '+days.length+'개를 모두 지울까요?'
  const remove=()=>{
    const entries={...archive.entries}
    const key=date&&toDateString(date)
    if(key)delete entries[key]
    try{
      persist({entries:key?entries:{},events:key?archive.events.filter(e=>e.startDate!==key):[],started:true})
      modal(null)
    }catch{fail(true)}
  }
  const first=days[0],last=days.at(-1)
  return <Dialog label={title} cancel={cancel}><section className="ask">
    <h2>{title}</h2><p>이 브라우저에만 있는 기록이라 지우면 되돌릴 수 없어요.</p>
    {!date&&first&&last&&<><div className="mini"><Strip days={days} entries={archive.entries}/></div>
      <div className="cap"><span>{formatDate(new Date(first+'T00:00:00'),'YYYY년 M월 D일')}</span>
        <span>{formatDate(new Date(last+'T00:00:00'),'M월 D일')}</span></div></>}
    {error&&<p role="alert">지우지 못했어요. 다시 눌러 주세요.</p>}
    <div className="end"><button className="btn line" disabled={!days.length} onClick={remove}>{date?'지우기':'모두 지우기'}</button>
      <button className="btn" data-first onClick={cancel}>그대로 두기</button></div>
  </section></Dialog>
}
