# 라이프 캘린더

10년을 한 화면에서 보는 달력. 10년, 1년, 한 달, 한 주로 오가며 날마다 기분과 한 줄 일기를 적는다. 기록은 브라우저에만 저장된다.

https://life-calendar-theta.vercel.app

## 실행

```bash
pnpm install
pnpm dev     # http://localhost:5001
pnpm build
```

## 구조

| 자리 | 내용 |
|---|---|
| `src/app` | 화면과 전역 스타일 |
| `src/widgets` | 달력 머리말과 틀 |
| `src/features` | 10년·1년·한 달·한 주 보기, 기록 창 |
| `src/shared` | 상태, 날짜 계산, 공통 UI |

Next.js 16, React 19, Jotai, Tailwind CSS 4, Framer Motion
