import { toDateString } from '@/shared/lib/date-utils'
import type { Display } from '@/shared/stores/entries'

export type Size = {width:number,height:number,phone:boolean,dpr:number}
export const chart = ({width,height,phone,dpr}:Size,year:number,data:Display) => {
  const {entries,titles,today,empty}=data
  const row=Math.max(48,Math.min(72,Math.floor((height-344)/10)))
  const col=(width-26)/10
  const max=phone?col-4:Math.round((row-18)/5)*5
  const q=(height-36)/366
  const snap=(v:number)=>Math.floor(v*dpr)/dpr
  const step=phone?(snap(q)<q*.8?snap(q*2)/2:snap(q)):Math.max(2,Math.floor((width-148)/366))
  const gap=phone?snap(Math.min(9,(height-22-366*step)/11)):(width-60-366*step)/11
  const thick=phone?Math.max(1,Math.round(step*dpr*.7))/dpr:step>2?step-1:1.25
  const axis=(n:number,m:number)=>phone?18+n*step+m*gap:60+Math.round(n*step+m*gap)
  const base=(r:number)=>phone?26+col*r:18+row*(r+1)
  const months=Array.from({length:12},(_,m)=>axis((Date.UTC(2020,m,1)-Date.UTC(2020,0,1))/864e5,m))
  const years=Array.from({length:10},(_,r)=>year+r)
  const bars=years.flatMap((y,r)=>Array.from({length:(Date.UTC(y+1,0,1)-Date.UTC(y,0,1))/864e5},(_,n)=>{
    const date=new Date(y,0,n+1),key=toDateString(date),pos=axis(n,date.getMonth())
    const score=entries[key]?.moodScore, title=titles[key]
    const filled=!!entries[key]||!!title
    const length=filled?(score||1)*max/5:empty&&key<=today?(phone?11:9):phone?3:2
    const color=score===5?'red':score?'ink':filled?'sub':'slot'
    const x=phone?base(r):pos,y0=phone?pos:base(r)-length
    const rect={x,y:y0,width:phone?length:thick,height:phone?thick:length}
    return {key,date,title,filled,color,rect,r,pos:pos+thick/2}
  }))
  const pick=(x:number,y:number)=>{
    const r=Math.max(0,Math.min(9,Math.floor(phone?(x-26)/col:(y-24)/row)))
    let distance=Infinity, best=bars[0]
    for(const b of bars){
      if(b.r!==r)continue
      const score=Math.abs(b.pos-(phone?y:x))+(phone&&!b.filled?step*6:0)
      if(score<distance){best=b;distance=score}
    }
    return best.date
  }
  const now=bars.find(b=>b.key===today)
  return {bars,years,months,base,max,row,col,phone,width,height:phone?height:24+row*10,now,pick}
}
export type Chart = ReturnType<typeof chart>
