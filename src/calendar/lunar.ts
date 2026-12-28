import { MakeTime, SearchMoonPhase, SearchSunLongitude, SunPosition } from 'astronomy-engine'
import type { AstroTime } from 'astronomy-engine'
import { toNum } from './dates'

const DAY = 86_400_000
const JST = 9 * 3_600_000

export const jstMidnight = (n: number) => MakeTime(new Date(n * DAY - JST))
const jstDay = (t: AstroTime) => Math.floor((t.date.getTime() + JST) / DAY)
export const sunLongitude = (n: number) => SunPosition(jstMidnight(n)).elon

function newMoonOnOrBefore(n: number) {
  return jstDay(SearchMoonPhase(0, jstMidnight(n + 1), -32)!)
}
function newMoonAfter(n: number) {
  return jstDay(SearchMoonPhase(0, jstMidnight(n + 1), 32)!)
}
function month11Start(year: number) {
  const solstice = SearchSunLongitude(270, MakeTime(new Date(Date.UTC(year, 11, 1))), 40)!
  return newMoonOnOrBefore(jstDay(solstice))
}
const hasPrincipalTerm = (start: number, end: number) =>
  Math.floor(sunLongitude(start) / 30) !== Math.floor(sunLongitude(end) / 30)

interface LunarMonth { start: number; month: number; leap: boolean }
const cache = new Map<number, LunarMonth[]>()

// Lunar months from month 11 of `year` up to month 11 of the next year.
function cycle(year: number): LunarMonth[] {
  const cached = cache.get(year)
  if (cached) return cached
  const last = month11Start(year + 1)
  const starts = [month11Start(year)]
  while (starts.at(-1)! < last) starts.push(newMoonAfter(starts.at(-1)!))
  let needsLeap = starts.length === 14
  let month = 11
  const months = starts.slice(0, -1).map((start, i) => {
    const leap = i > 0 && needsLeap && !hasPrincipalTerm(start, starts[i + 1])
    if (leap) needsLeap = false
    else if (i > 0) month = (month % 12) + 1
    return { start, month, leap }
  })
  cache.set(year, months)
  return months
}

export function lunarDate(iso: string) {
  const n = toNum(iso)
  const year = Number(iso.slice(0, 4))
  const months = cycle(cycle(year)[0].start <= n ? year : year - 1)
  const { start, month, leap } = months.findLast((m) => m.start <= n)!
  return { month, day: n - start + 1, leap }
}
