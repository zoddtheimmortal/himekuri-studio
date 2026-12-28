import type { DayData, Settings } from '../types'

export const pad = (n: number) => String(n).padStart(2, '0')

export function occasion(day: DayData) {
  if (day.holiday) return { caption: '国民の祝日', label: day.holiday.jp }
  if (day.events.length) return { caption: '記念日', label: day.events[0] }
  if (day.term.starts) return { caption: '二十四節気', label: day.term.kanji }
  return null
}

export const occasionsEn = (day: DayData) => [...(day.holiday ? [day.holiday.en] : []), ...day.events]

export function coverYears({ start, end }: Settings) {
  const from = start.slice(0, 4)
  const to = end.slice(0, 4)
  return from === to ? from : `${from}–${to}`
}

// Outline of the lit part of a moon centred on 0,0, as seen from the northern hemisphere.
export function moonPath({ lit, waxing }: DayData['moon'], r: number) {
  const rx = Math.abs(1 - 2 * lit) * r
  const [outer, inner] = waxing ? [1, lit > 0.5 ? 1 : 0] : [0, lit > 0.5 ? 0 : 1]
  return `M0 ${-r}A${r} ${r} 0 0 ${outer} 0 ${r}A${rx} ${r} 0 0 ${inner} 0 ${-r}Z`
}
