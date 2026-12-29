export const Mark = () => <svg width="24" height="24" aria-hidden>
  <path className="f-ink" d="M1 15h3v6H1zM6 11h3v10H6zM11 14h3v7h-3zM21 13h3v8h-3z"/>
  <path className="f-red" d="M16 2h3v19h-3z"/>
</svg>
export const Icon = ({name}:{name:'prev'|'next'|'close'|'theme'|'more'}) =>
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
    {name==='theme'?<><rect x="3.5" y="3.5" width="13" height="13"/><path fill="currentColor" d="M10 3.5h6.5v13H10z"/></>
      :<path d={{prev:'M12 4l-6 6 6 6',next:'M7 4l6 6-6 6',close:'M4 4l12 12M16 4L4 16',more:'M3 10h3m3 0h3m3 0h3'}[name]}/>}
  </svg>
export const Zoom = ({index}:{index:number}) => {
  const width=[1,2,4,14][index]
  return <svg width="14" height="12" fill="currentColor" aria-hidden>
    {Array.from({length:[6,4,3,1][index]},(_,i)=><rect key={i} x={i*[2.6,4,5,14][index]} width={width} height="12"/>)}
  </svg>
}
