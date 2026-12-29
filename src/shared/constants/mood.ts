export const SCORES = [1,2,3,4,5] as const
export type MoodScore = typeof SCORES[number]
export const MOOD = ['', '힘든 날', '별로인 날', '그냥 그런 날', '좋은 날', '빨간 날']
export const SHORT = ['', '힘든 날', '별로', '그냥', '좋은 날', '빨간 날']
export const WEEK = ['일','월','화','수','목','금','토']
