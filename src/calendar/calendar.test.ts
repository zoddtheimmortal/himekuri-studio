import { describe, expect, it } from 'vitest'
import { defaultProject } from '../defaults'
import { buildDay } from './buildDay'
import { rangeDays, toIso, toNum } from './dates'
import { lunarDate } from './lunar'

const proverbs = Array.from({ length: 366 }, (_, i) => ({ jp: `jp${i}`, en: `en${i}` }))
const day = (iso: string, project = defaultProject()) => buildDay(iso, project, proverbs)

it('reproduces the reference close-up (2027-05-19)', () => {
  const d = day('2027-05-19')
  expect(d).toMatchObject({
    weekdayEn: 'WEDNESDAY', weekdayJp: '水曜日', longMonth: true, holiday: null,
    sign: { branch: '戌', jp: '戊戌', kana: 'つちのえいぬ', en: 'Earth Dog' },
    sun: { rise: '04:33', set: '18:42', daylightMin: 848 },
    lunar: { month: 4, day: 14, leap: false },
    rokuyo: { kanji: '大安', romaji: 'Taian' },
    term: { kanji: '立夏', romaji: 'Rikka', starts: false },
    moon: { waxing: true },
    words: { jp: 'jp139', en: 'en139' },
  })
  expect(d.moon.age).toBeCloseTo(12.7, 1)
})

it('reproduces the reference daily page (2027-01-01)', () => {
  const d = day('2027-01-01')
  expect(d).toMatchObject({
    weekdayEn: 'FRIDAY', weekdayJp: '金曜日', monthEn: 'JANUARY',
    eraJp: '令和9年', eraEn: 'REIWA 9 · 2027',
    holiday: { jp: '元日', en: "New Year's Day" }, rokuyo: { kanji: '仏滅' },
  })
  expect(d.thisMonth.cells.slice(0, 7)).toEqual([
    null, null, null, null, null,
    { day: 1, holiday: true, today: true }, { day: 2, holiday: false, today: false },
  ])
  expect(d.nextMonth.month).toBe(2)
  expect(d.nextMonth.cells.filter((c) => c?.holiday).map((c) => c!.day)).toEqual([11, 23])
  expect(d.nextMonth.cells.length % 7).toBe(0)
})

describe('lunar calendar', () => {
  it('starts months on NAOJ 2027 new-moon dates', () => {
    const starts = rangeDays('2027-01-01', '2027-12-31').filter((iso) => lunarDate(iso).day === 1)
    expect(starts).toEqual([
      '2027-01-08', '2027-02-07', '2027-03-08', '2027-04-07', '2027-05-06', '2027-06-05', '2027-07-04',
      '2027-08-02', '2027-09-01', '2027-09-30', '2027-10-29', '2027-11-28', '2027-12-28',
    ])
  })

  it('is continuous and places leap months correctly 2020-2035', () => {
    const leaps: string[] = []
    let prev = lunarDate('2019-12-31')
    for (const iso of rangeDays('2020-01-01', '2035-12-31')) {
      const cur = lunarDate(iso)
      if (cur.day === 1) {
        expect([29, 30]).toContain(prev.day)
        if (cur.leap) leaps.push(`${iso} ${cur.month}`)
      } else {
        expect(cur).toEqual({ ...prev, day: prev.day + 1 })
      }
      prev = cur
    }
    expect(leaps).toEqual([
      '2020-05-23 4', '2023-03-22 2', '2025-07-25 6', '2028-06-23 5', '2031-04-22 3', '2033-12-22 11',
    ])
  })
})

it.each([
  ['2027-02-04', '立春'], ['2027-06-21', '夏至'], ['2027-12-22', '冬至'],
])('starts the solar term on %s', (iso, kanji) => {
  expect(day(iso).term).toMatchObject({ kanji, starts: true })
  expect(day(toIso(toNum(iso) - 1)).term.kanji).not.toBe(kanji)
})

it('names principal moon phases on their JST day', () => {
  expect(day('2027-05-06').moon.name).toBe('New moon')
  expect(day('2027-05-13').moon.name).toBe('First quarter')
  expect(day('2027-05-20').moon.name).toBe('Full moon')
  expect(day('2027-05-28').moon.name).toBe('Last quarter')
  expect(day('2027-05-19').moon.name).toBe('Waxing gibbous')
})

it('returns null sun times when the sun does not rise or set', () => {
  const p = defaultProject()
  p.settings.city = { name: 'Longyearbyen', lat: 78.22, lon: 15.65, tz: 'Arctic/Longyearbyen' }
  expect(day('2027-06-21', p).sun).toEqual({ rise: null, set: null, daylightMin: null })
})

it('applies events and overrides', () => {
  const p = defaultProject()
  p.events = [
    { id: 'a', date: '1990-05-19', yearly: true, label: 'Birthday' },
    { id: 'c', date: '2027-05-19', yearly: false, label: ' ' },
    { id: 'b', date: '2026-05-19', yearly: false, label: 'Other year' },
  ]
  p.overrides['2027-05-19'] = { en: 'Mine', note: 'Dentist' }
  const d = day('2027-05-19', p)
  expect(d.events).toEqual(['Birthday'])
  expect(d.words).toEqual({ jp: 'jp139', en: 'Mine', credit: 'Japanese proverb' })
  expect(d.note).toBe('Dentist')

  p.overrides['2027-05-19'] = { jp: '自分の言葉' }
  expect(day('2027-05-19', p).words.credit).toBe('')
})

it('handles leap years and invalid ranges', () => {
  expect(rangeDays('2028-01-01', '2028-12-31')).toHaveLength(366)
  expect(rangeDays('2027-02-01', '2027-01-01')).toEqual([])
  expect(rangeDays('', '2027-01-01')).toEqual([])
})
