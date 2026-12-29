import type { DayEntry, TimelineEvent } from '../types/calendar'
import { addDays, toDateString } from './date-utils'

export type Archive = { entries: Record<string, DayEntry>, events: TimelineEvent[], started: boolean }
const PREFIX = 'life-archive:'
const ENTRY = PREFIX+'entries'
const VERSION = PREFIX+'keyVersion'
const BACKUP = ENTRY+':v1'
const valid = (key:string) => /^\d{4}-\d{2}-\d{2}$/.test(key) && toDateString(new Date(key+'T00:00:00'))===key

const commit = (storage:Storage, changes:Record<string,string>) => {
  const undo = new Map<string,string|null>()
  try {
    for(const [key,value] of Object.entries(changes)){
      const old = storage.getItem(key)
      if(old===value) continue
      storage.setItem(key,value)
      undo.set(key,old)
    }
  } catch(error){
    for(const [key,value] of [...undo].reverse()){
      if(value===null) storage.removeItem(key)
      else storage.setItem(key,value)
    }
    throw error
  }
}

export const readArchive = (storage:Storage):Archive => {
  const raw = storage.getItem(ENTRY) ?? '{}'
  const entries:Archive['entries'] = JSON.parse(raw)
  const events:TimelineEvent[] = JSON.parse(storage.getItem(PREFIX+'events')??'[]')
  const started = JSON.parse(storage.getItem(PREFIX+'started')??'false')
  if(typeof started!=='boolean'|| !entries || typeof entries!=='object'||Array.isArray(entries) ||
    !Array.isArray(events)||events.some(e=>!valid(e.startDate)||typeof e.title!=='string')||
    Object.entries(entries).some(([key,e])=>!valid(key)||e.date!==key||
      (e.summaryText!=null&&typeof e.summaryText!=='string')||
      (e.moodScore!=null&&![1,2,3,4,5].includes(e.moodScore))||
      (e.blocks!=null&&(!Array.isArray(e.blocks)||e.blocks.some(b=>typeof b.content!=='string'))))
  ) throw Error('Invalid archive')
  const hasEntries = Object.keys(entries).length>0
  const archive = {entries,events,started:started||hasEntries||events.length>0}
  if(!hasEntries||new Date().getTimezoneOffset()!==-540||storage.getItem(VERSION)==='2') return archive
  const shifted:Archive['entries'] = {}
  for(const [key,item] of Object.entries(entries)){
    const date = toDateString(addDays(new Date(key+'T00:00:00'),1))
    shifted[date]={...item,date}
  }
  commit(storage,{[BACKUP]:raw,[ENTRY]:JSON.stringify(shifted),[VERSION]:'2'})
  return {...archive,entries:shifted}
}

export const saveArchive = (storage:Storage,{entries,events,started}:Archive) =>
  commit(storage,{[ENTRY]:JSON.stringify(entries),[PREFIX+'events']:JSON.stringify(events),
    [PREFIX+'started']:JSON.stringify(started),[VERSION]:'2'})
