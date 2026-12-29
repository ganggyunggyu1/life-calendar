import Link from 'next/link'
import { Mark } from '@/shared/ui/Mark'

const NotFound=()=> <>
  <header className="top"><Link href="/" className="brand"><Mark/>라이프 캘린더</Link></header>
  <main className="missing"><b>32</b><h1>달력에 없는 날이에요</h1>
    <p>주소를 다시 보거나 10년 달력으로 돌아가 주세요.</p>
    <div><Link className="btn" href="/">10년 달력으로</Link></div></main>
</>
export default NotFound
