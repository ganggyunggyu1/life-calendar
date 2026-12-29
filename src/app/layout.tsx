import type {Metadata} from 'next'
import localFont from 'next/font/local'
import './globals.css'
import {Providers} from './providers'

const wanted=localFont({src:'./WantedSans-ko.woff2',weight:'400 1000',display:'swap'})
export const metadata:Metadata={
  metadataBase:new URL('https://life-calendar-theta.vercel.app'),
  title:'라이프 캘린더, 10년을 한눈에 보는 달력',
  description:'하루의 기분과 이야기를 막대 하나에 담아요.',
  manifest:'/manifest.json',
  appleWebApp:{capable:true,title:'라이프 캘린더'},
}
const Layout=({children}:{children:React.ReactNode})=>
  <html lang="ko" className={wanted.className}><body><Providers>{children}</Providers></body></html>
export default Layout
