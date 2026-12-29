import { atom } from 'jotai'
import { make } from '../lib/sample-data'
import { readArchive, saveArchive, type Archive } from '../lib/migrate-keys'
import { toDateString } from '../lib/date-utils'
import type { MoodScore } from '../constants/mood'

export const archiveAtom = atom<Archive>({entries:{},events:[],started:false})
export const entriesAtom = atom(get=>get(archiveAtom).entries)
export const eventsAtom = atom(get=>get(archiveAtom).events)
export const readyAtom = atom<'loading'|'error'|'ready'>('loading')
export const todayAtom = atom(new Date())
export const modalAtom = atom<{date:Date,mood?:MoodScore}|'all'|null>(null)
export const loadAtom = atom(null,(_,set)=>{
  try {
    set(archiveAtom,readArchive(localStorage))
    set(todayAtom,new Date())
    set(readyAtom,'ready')
  }catch{set(readyAtom,'error')}
})
export const persistAtom = atom(null, (get,set,data:Archive)=>{
  if(get(readyAtom)!=='ready') throw Error('Unavailable')
  saveArchive(localStorage,data)
  set(archiveAtom,data)
})
export const displayAtom = atom(get=>{
  const archive = get(archiveAtom)
  const sample = !archive.started
  const today = get(todayAtom)
  const {entries,events} = sample ? make(today) : archive
  const titles:Record<string,string> = {}
  for(const event of events) titles[event.startDate] = event.title.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u,'')
  return {entries,titles,sample,today:toDateString(today),empty:!sample&&!events.length&&!Object.keys(entries).length}
})
export type Display = ReturnType<typeof displayAtom.read>
