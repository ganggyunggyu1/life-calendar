import {memo, type KeyboardEvent, type MouseEvent} from 'react'
import type { Chart } from './chart'

export const Marks = memo(({plot}:{plot:Chart})=>{
  const {bars,phone,base,max,width,now}=plot
  const remaining=now?bars.length-bars.indexOf(now)-1:0
  const left='앞으로 '+remaining.toLocaleString('ko-KR')+'칸 남았어요'
  const next=now&&(now.r+1)
  const tx=now?base(now.r+1):0
  const flip=tx+34>width
  return <g aria-hidden>
    {bars.map(({key,rect,color})=><rect key={key} {...rect} className={'f-'+color}/>)}
    {bars.map(({key,title,pos,r})=>{
      if(!title)return null
      const end=pos>width-95
      const x=phone?base(r)+max-1:pos,y=phone?pos:base(r)-max-6
      return <g key={key}><circle cx={x} cy={y} r="3" className="f-ink" stroke="var(--paper)" strokeWidth={phone?1:0}/>
        {!phone&&<text x={x+(end?-7:8)} y={y+4} fontSize="13" fontWeight="700" textAnchor={end?'end':'start'}>{title.slice(0,10)}</text>}</g>
    })}
    {now&&(phone?<g transform={'translate('+(flip?base(now.r):tx)+' '+now.pos+')'}>
      <path d={flip?'M2 0l-8 -5v10z':'M-5 0l8 -5v10z'} className="f-ink"/>
      <text x={flip?-8:6} y="5" textAnchor={flip?'end':'start'} fontSize="13" fontWeight="800">오늘</text></g>:
      <g transform={'translate('+now.pos+' '+base(now.r)+')'}>
        <path d="M-5 9h10l-5 -7z" className="f-ink"/>
        <text x={now.pos<95?25:5} y="21" textAnchor="end" fontSize="13" fontWeight="800">오늘</text></g>)}
    {next&&next<10&&<text className="f-sub" fontSize={phone?13:14}
      transform={phone?'translate('+(base(next)+14)+' 24) rotate(90)':'translate(60 '+(base(next)-12)+')'}>{left}</text>}
  </g>
})
Marks.displayName='Marks'

export const Years = ({plot,open}:{plot:Chart,open:(year:number)=>void})=>{
  const {years,base,phone,row,col,now}=plot
  return years.map((year,r)=>{
    const select=(e:MouseEvent<SVGGElement>)=>{
      if(!phone||!e.detail)return open(year)
      const svg=e.currentTarget.ownerSVGElement!
      const index=Math.floor((e.clientX-svg.getBoundingClientRect().left-26)/col)
      open(years[Math.min(9,Math.max(0,index))])
    }
    const keyDown=(e:KeyboardEvent)=>{
      if(e.key==='Enter'||e.key===' '){e.stopPropagation();e.preventDefault();open(year)}
    }
    return <g key={year} role="button" aria-label={year+'년 열기'} tabIndex={0} className="year-link"
      transform={'translate('+(phone?base(r):0)+' '+(phone?12:base(r))+')'} onClick={select} onKeyDown={keyDown}>
      <rect fill="transparent" x={phone?Math.min(0,(col-44)/2):0} y={phone?-32:6-row} width={phone?Math.max(44,col):60} height={phone?44:row}/>
      <text fontSize={phone?14:now?.r===r?19:17} fontWeight={now?.r===r?800:600}
        className={now&&r>now.r?'f-sub':'f-ink'}>{phone?'’'+String(year).slice(-2):year}</text></g>
  })
}
