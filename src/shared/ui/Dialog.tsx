import {useEffect,useRef,type ReactNode,type SyntheticEvent} from 'react'

export const Dialog=({children,cancel,label}:{children:ReactNode,cancel:()=>void,label:string})=>{
  const ref=useRef<HTMLDialogElement>(null)
  useEffect(()=>{
    const dialog=ref.current!
    dialog.showModal()
    dialog.querySelector<HTMLElement>('[data-first]')?.focus()
    return ()=>dialog.close()
  },[])
  const escape=(event:SyntheticEvent)=>{event.preventDefault();cancel()}
  const outside=(event:SyntheticEvent)=>{if(event.target===event.currentTarget)cancel()}
  return <dialog ref={ref} aria-label={label} onCancel={escape} onClick={outside}>{children}</dialog>
}
