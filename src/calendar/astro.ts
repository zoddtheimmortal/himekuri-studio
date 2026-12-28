import { Body, Illumination, MoonPhase, SearchMoonPhase } from 'astronomy-engine'
import { getTimes } from 'suncalc'
import type { City } from '../types'
import { toNum } from './dates'
import { jstMidnight, sunLongitude } from './lunar'
import { ANIMALS, BRANCHES, BRANCH_KANA, ELEMENTS, SOLAR_TERMS, STEMS, STEM_KANA } from './names'

const PRINCIPAL_PHASES = ['New moon', 'First quarter', 'Full moon', 'Last quarter']
const BETWEEN_PHASES = ['Waxing crescent', 'Waxing gibbous', 'Waning gibbous', 'Waning crescent']

export function solarTerm(n: number) {
  const index = Math.floor(sunLongitude(n + 1) / 15)
  return { ...SOLAR_TERMS[index], starts: Math.floor(sunLongitude(n) / 15) !== index }
}

export function moon(n: number) {
  const noon = jstMidnight(n).AddDays(0.5)
  const quarter = (day: number) => Math.floor(MoonPhase(jstMidnight(day)) / 90)
  const before = quarter(n)
  const after = quarter(n + 1)
  return {
    age: noon.ut - SearchMoonPhase(0, noon, -35)!.ut,
    lit: Illumination(Body.Moon, noon).phase_fraction,
    waxing: MoonPhase(noon) < 180,
    name: before === after ? BETWEEN_PHASES[before] : PRINCIPAL_PHASES[after],
  }
}

export function sun(iso: string, { lat, lon, tz }: City) {
  // Local solar noon, so suncalc picks the right day at any longitude.
  const noon = new Date(toNum(iso) * 86_400_000 + (12 - lon / 15) * 3_600_000)
  const { sunrise, sunset } = getTimes(noon, lat, lon)
  if (!sunrise || !sunset) return { rise: null, set: null, daylightMin: null }
  const time = new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
  return {
    rise: time.format(sunrise),
    set: time.format(sunset),
    daylightMin: Math.round((sunset.getTime() - sunrise.getTime()) / 60_000),
  }
}

export function daySign(n: number) {
  const index = (n + 2440588 + 49) % 60
  const stem = index % 10
  const branch = index % 12
  return {
    branch: BRANCHES[branch],
    jp: STEMS[stem] + BRANCHES[branch],
    kana: STEM_KANA[stem] + BRANCH_KANA[branch],
    en: `${ELEMENTS[Math.floor(stem / 2)]} ${ANIMALS[branch]}`,
  }
}
