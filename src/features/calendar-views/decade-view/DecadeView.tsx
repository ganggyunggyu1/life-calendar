import { useAtomValue,useSetAtom } from 'jotai'
import { useState,useMemo,useRef,useLayoutEffect,type KeyboardEvent,type PointerEvent } from 'react'
import { useCalendar } from '@/shared/hooks/use-calendar'
import { displayAtom,modalAtom } from '@/shared/stores/entries'
import { addDays,addMonths,getDecadeRange,toDateString } from '@/shared/lib/date-utils'
import { chart,type Size } from './chart'
import { Marks,Years } from './Marks'
import { Band } from './Band'

export const DecadeView = () => {
  const data=useAtomValue(displayAtom),modal=useSetAtom(modalAtom)
  const {focusDate,goToDate,setScaleTo}=useCalendar()
  const {start,end}=getDecadeRange(focusDate),year=start.getFullYear()
  end.setHours(23,59,59,999)
  const [hover,setHover]=useState<Date>()
  const initial=data.sample&&year===2020?new Date(2023,9,2):focusDate
  const selected=hover&&hover>=start&&hover<=end?hover:initial
  const section=useRef<HTMLElement>(null),multi=useRef(false)
  const [size,resize]=useState<Size>()
  useLayoutEffect(()=>{
    const node=section.current!
    const measure=()=>{
      const phone=innerWidth<900
      resize({phone,width:node.clientWidth-2*parseFloat(getComputedStyle(node).paddingLeft),
        height:phone?node.clientHeight:innerHeight,dpr:devicePixelRatio})
    }
    const observer=new ResizeObserver(measure)
    observer.observe(node)
    window.addEventListener('resize',measure)
    measure()
    return ()=>{observer.disconnect();window.removeEventListener('resize',measure)}
  },[])
  const plot=useMemo(()=>size&&chart(size,year,data),[size,year,data])
  const selectedKey=toDateString(selected)
  const bar=plot?.bars.find(b=>b.key===selectedKey)
  const open=(date:Date)=>{goToDate(date);modal({date})}
  const openYear=(y:number)=>{goToDate(new Date(y,0,1));setScaleTo('year')}
  const keys=(e:KeyboardEvent)=>{
    if(e.key==='Enter'){e.preventDefault();open(selected);return}
    const step=({ArrowLeft:-1,ArrowRight:1,ArrowUp:-12,ArrowDown:12} as Record<string,number>)[e.key]
    if(!step)return
    e.preventDefault()
    const date=Math.abs(step)===1?addDays(selected,step):addMonths(selected,step)
    setHover(date)
    if(date<start||date>end)goToDate(date)
  }
  const move=(e:PointerEvent<SVGSVGElement>)=>{
    if(e.type==='pointerdown')multi.current=!e.isPrimary
    if(e.button>0)return
    if(!plot||multi.current||(e.target as Element).closest('.year-link'))return
    const box=e.currentTarget.getBoundingClientRect()
    const date=plot.pick(e.clientX-box.left,e.clientY-box.top)
    if(e.type==='pointerup'&&!plot.phone)open(date)
    else if(toDateString(date)!==bar?.key)setHover(date)
  }
  return <>
    <Band date={selected} open={open}/>
    <section ref={section} className="dec" role="group" tabIndex={0} onKeyDown={keys}
      aria-label={year+'년부터 '+(year+9)+'년까지 '+plot?.bars.length+'일. 좌우로 하루, 위아래로 한 해 이동, Enter로 열기'}>
      {plot&&<svg width={plot.width} height={plot.height} onPointerDown={move} onPointerMove={move} onPointerUp={move}>
        <Marks plot={plot}/>
        <g aria-hidden>{plot.months.map((pos,m)=>{
          const active=!plot.phone&&selected.getMonth()===m
          return <text key={m} x={plot.phone?0:pos+(active?8:0)} y={plot.phone?pos+10:13}
            fontSize={plot.phone?12:14} fontWeight={active?800:500} className={'f-'+(active?bar?.color==='red'?'red':'ink':'sub')}>
            {m+1}{!plot.phone&&'월'}</text>
        })}
        {bar&&<path stroke={bar.color==='red'?'var(--red-text)':'var(--ink)'} fill="none"
          d={plot.phone?'M'+(bar.rect.x-2.5)+' 0V'+bar.pos+'h'+(plot.max+4):'M'+bar.pos+' 0V'+bar.rect.y}/>}</g>
        <Years plot={plot} open={openYear}/>
      </svg>}
    </section>
  </>
}
