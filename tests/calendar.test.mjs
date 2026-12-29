import test from 'node:test'
import assert from 'node:assert/strict'
import { toDateString, addMonths } from '../.next/calendar-test/lib/date-utils.js'
import { readArchive } from '../.next/calendar-test/lib/migrate-keys.js'

const entry = 'life-archive:entries'
const version = 'life-archive:keyVersion'
const events = 'life-archive:events'
const raw = '{"2026-12-28":{"date":"2026-12-28","blocks":[],"tags":[]}}'
const memory = () => {
  const data = new Map([[entry, raw],[events,'[{"startDate":"2026-12-29","title":"기념일"}]']])
  return {getItem:key=>data.get(key)??null,setItem:(k,v)=>data.set(k,v),removeItem:k=>data.delete(k)}
}

for(const zone of ['Asia/Seoul','UTC','America/New_York']){
  test(zone,()=>{
    process.env.TZ=zone
    for(const time of ['00:00:01','23:59:59']){
      assert.equal(toDateString(new Date('2026-12-29T'+time)),'2026-12-29')
    }
    assert.equal(toDateString(addMonths(new Date(2024,0,31),1)),'2024-02-29')
    const store=memory()
    const result=readArchive(store)
    const local=zone==='Asia/Seoul'
    const key=local?'2026-12-29':'2026-12-28'
    assert.equal(result.entries[key].date,key)
    assert.equal(result.events[0].startDate,'2026-12-29')
    assert.equal(store.getItem(entry+':v1'),local?raw:null)
    assert.deepEqual(readArchive(store),result)
    const current=memory()
    current.setItem(version,'2')
    assert.ok(readArchive(current).entries['2026-12-28'])
    assert.equal(current.getItem(entry),raw)
  })
}
test('failed migration and corrupt events preserve original data',()=>{
  process.env.TZ='Asia/Seoul'
  const store=memory()
  const write=store.setItem
  store.setItem=(k,v)=>{if(k===version) throw Error('quota');write(k,v)}
  assert.throws(()=>readArchive(store),/quota/)
  assert.equal(store.getItem(entry),raw)
  write(events,'{')
  assert.throws(()=>readArchive(store),SyntaxError)
  assert.equal(store.getItem(entry),raw)
})
