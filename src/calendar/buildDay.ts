import holiday_jp from '@holiday-jp/holiday_jp'
import type { DayData, MiniMonth, Project } from '../types'
import { daySign, moon, solarTerm, sun } from './astro'
import { toIso, toNum } from './dates'
import { lunarDate } from './lunar'
import { MONTHS, ROKUYO, WEEKDAYS } from './names'

const holidayOn = (iso: string) => holiday_jp.holidays[iso as keyof typeof holiday_jp.holidays]

const daysInMonth = (year: number, month: number) => new Date(Date.UTC(year, month, 0)).getUTCDate()

// `month` may be 13, meaning January of the following year.
function miniMonth(year: number, month: number, today: string): MiniMonth {
  const first = new Date(Date.UTC(year, month - 1, 1))
  const firstNum = first.getTime() / 86_400_000
  const actualMonth = first.getUTCMonth() + 1
  const days = Array.from({ length: daysInMonth(year, month) }, (_, i) => {
    const iso = toIso(firstNum + i)
    return { day: i + 1, holiday: Boolean(holidayOn(iso)), today: iso === today }
  })
  const lead = first.getUTCDay()
  const cells = Array.from({ length: Math.ceil((lead + days.length) / 7) * 7 }, (_, i) => days[i - lead] ?? null)
  return { month: actualMonth, nameEn: MONTHS[actualMonth - 1], cells }
}

export function buildDay(iso: string, project: Project, proverbs: { jp: string; en: string }[]): DayData {
  const n = toNum(iso)
  const [year, month, day] = iso.split('-').map(Number)
  const monthDay = iso.slice(5)
  const [weekdayEn, weekdayJp] = WEEKDAYS[new Date(n * 86_400_000).getUTCDay()]
  const holiday = holidayOn(iso)
  const lunar = lunarDate(iso)
  const override = project.overrides[iso] ?? {}
  const jp = override.jp?.trim()
  // Day of year in a leap year, so a proverb stays on the same date every year.
  const proverb = proverbs[toNum(`2024-${monthDay}`) - toNum('2024-01-01')]

  return {
    iso,
    year,
    month,
    day,
    weekdayEn,
    weekdayJp,
    monthEn: MONTHS[month - 1],
    eraJp: `令和${year - 2018}年`,
    eraEn: `REIWA ${year - 2018} · ${year}`,
    longMonth: daysInMonth(year, month) === 31,
    holiday: holiday ? { jp: holiday.name, en: holiday.name_en } : null,
    events: project.events
      .filter((e) => (e.yearly ? e.date.slice(5) === monthDay : e.date === iso))
      .map((e) => e.label.trim())
      .filter(Boolean),
    thisMonth: miniMonth(year, month, iso),
    nextMonth: miniMonth(year, month + 1, iso),
    sign: daySign(n),
    moon: moon(n),
    sun: sun(iso, project.settings.city),
    lunar,
    rokuyo: ROKUYO[(lunar.month + lunar.day) % 6],
    term: solarTerm(n),
    words: {
      jp: jp || proverb.jp,
      en: override.en?.trim() || proverb.en,
      credit: override.credit?.trim() || (jp ? '' : 'Japanese proverb'),
    },
    note: override.note?.trim() ?? '',
  }
}
