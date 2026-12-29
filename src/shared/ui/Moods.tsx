import { MOOD,SCORES,SHORT,type MoodScore } from '../constants/mood'
import type { KeyboardEvent } from 'react'

export const Legend = () => <div className="key desk" aria-label="막대 읽는 법">
  {SCORES.map(n=><span key={n} className={n===5?'r':''}><i style={{height:n*6}}/>{MOOD[n]}</span>)}
</div>
type Props = {score?:MoodScore,choose:(score:MoodScore)=>void,quick?:boolean}
export const Moods = ({score,choose,quick}:Props) => <>
  <div className="pick" role={quick?'group':'radiogroup'} aria-label="기분">
    {SCORES.map(n=>{
      const select=()=>choose(n)
      const move=(e:KeyboardEvent<HTMLButtonElement>)=>{
        const step=['ArrowLeft','ArrowUp'].includes(e.key)?-1:['ArrowRight','ArrowDown'].includes(e.key)?1:0
        if(!step||quick)return
        e.preventDefault()
        const index=(n+4+step)%5
        const target=e.currentTarget.parentElement?.children[index] as HTMLButtonElement
        target.focus()
        choose(SCORES[index])
      }
      return <button key={n} type="button" role={quick?undefined:'radio'} aria-checked={quick?undefined:n===score}
        tabIndex={quick||n===(score||1)?0:-1} aria-label={MOOD[n]} onKeyDown={move} onClick={select}>
        <i style={{height:n*19+'%'}}/></button>
    })}
  </div>
  <div className="lab" aria-hidden>{SCORES.map(n=><span key={n} className={(n===score||quick&&n===5?'on ':'')+(n===5?'r':'')}>{SHORT[n]}</span>)}</div>
</>
