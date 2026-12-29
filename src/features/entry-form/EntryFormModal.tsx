import {useState,type FormEvent,type ChangeEvent} from 'react'
import {useAtomValue,useSetAtom} from 'jotai'
import {archiveAtom,displayAtom,modalAtom,persistAtom} from '@/shared/stores/entries'
import {info} from '@/shared/ui/bar'
import {Dialog} from '@/shared/ui/Dialog'
import {Icon} from '@/shared/ui/Mark'
import {Moods} from '@/shared/ui/Moods'
import type {MoodScore} from '@/shared/constants/mood'
import {formatDate} from '@/shared/lib/date-utils'
import {DeleteEntries} from '../delete-entries/DeleteEntries'
import {Read} from './Read'

export const EntryFormModal=({date,mood}:{date:Date,mood?:MoodScore})=>{
  const data=useAtomValue(displayAtom),archive=useAtomValue(archiveAtom)
  const persist=useSetAtom(persistAtom),modal=useSetAtom(modalAtom)
  const day=info(data,date)
  const {key,label,weekday,current}=day
  const entry=archive.entries[key],event=archive.events.find(e=>e.startDate===key)
  const [editing,setEditing]=useState<boolean>(!data.sample&&!entry&&!event)
  const [deleting,setDeleting]=useState(false)
  const [score,choose]=useState(mood??day.score)
  const [summary,setSummary]=useState(day.summary??'')
  const [note,setNote]=useState(day.note??'')
  const [title,setTitle]=useState(event?.title??'')
  const [error,fail]=useState(false)
  const dirty=summary!==(day.summary??'')||note!==(day.note??'')||score!==day.score||title!==(event?.title??'')
  const close=()=>{if(!editing||!dirty||confirm('쓰던 기록을 저장하지 않고 닫을까요?'))modal(null)}
  const edit=()=>setEditing(true)
  const remove=()=>setDeleting(true)
  const cancel=()=>setDeleting(false)
  const changeSummary=(e:ChangeEvent<HTMLInputElement>)=>setSummary(e.target.value)
  const changeNote=(e:ChangeEvent<HTMLTextAreaElement>)=>setNote(e.target.value)
  const changeTitle=(e:ChangeEvent<HTMLInputElement>)=>setTitle(e.target.value)
  const enabled=!!(summary.trim()||note.trim()||score||title.trim())
  const save=(e:FormEvent)=>{
    e.preventDefault()
    if(!enabled)return
    const blocks=(entry?.blocks??[]).filter(b=>b.type!=='note')
    if(note.trim())blocks.push({id:'1',type:'note',content:note})
    const entries={...archive.entries,[key]:{...entry,tags:entry?.tags??[],date:key,summaryText:summary,moodScore:score,blocks}}
    const events=archive.events.filter(item=>item!==event)
    if(title.trim())events.push({id:key,color:'',...event,startDate:key,title:title.trim()})
    try{persist({entries,events,started:true});modal(null)}catch{fail(true)}
  }
  if(deleting)return <DeleteEntries date={date} cancel={cancel}/>
  return <Dialog cancel={close} label={label+(editing?' 적기':' 기록')}>
    <section className="sheet"><div className={score===5?'leaf red':'leaf'}>
      <i className={score===5?'fill r':'fill'} style={{height:(score||0)*20+'%'}}/>
      <div className="mt"><span>{formatDate(date,'YYYY년 M월')}</span>
        <button className="ib mob" aria-label="닫기" onClick={close}><Icon name="close"/></button></div>
      <b>{date.getDate()}</b><span className="desk">{weekday}{current?', 오늘':day.mood?', '+day.mood:''}</span>
    </div>
    {editing?<form onSubmit={save}>
      <div className="row"><h2>{current?'오늘':label}은 어떤 날이었어요?</h2>
        <button className="ib desk" type="button" aria-label="닫기" onClick={close}><Icon name="close"/></button></div>
      <Moods score={score} choose={choose}/>
      <label htmlFor="summary">한 줄로 적기</label><input id="summary" className="in" value={summary} onChange={changeSummary}/>
      <label htmlFor="note">더 적기</label><textarea id="note" className="in" value={note} onChange={changeNote}/>
      <label htmlFor="title">이날의 이름</label><input id="title" className="in" value={title} onChange={changeTitle}
        placeholder="첫 출근, 이사처럼 이름을 붙일 만한 날이면"/>
      {error&&<p role="alert">저장하지 못했어요. 쓴 글은 그대로 있으니 다시 눌러 주세요.</p>}
      <div className="end"><button type="button" className="btn line desk" onClick={close}>닫기</button>
        <button className="btn" disabled={!enabled}>저장하기</button></div>
    </form>:<Read date={date} close={close} edit={edit} remove={remove}/>}
    </section>
  </Dialog>
}
