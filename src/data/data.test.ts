import { describe, expect, it } from 'vitest'
import { CITIES } from './cities'
import { PROVERBS } from './proverbs'

describe('proverbs', () => {
  it('has one unique entry per day of a leap year', () => {
    expect(PROVERBS).toHaveLength(366)
    expect(new Set(PROVERBS.map((p) => p.jp)).size).toBe(366)
  })

  it('has no blank fields and fits the page', () => {
    const bad = PROVERBS.filter(
      ({ jp, en }) => !jp.trim() || !en.trim() || [...jp].length > 20 || [...en].length > 90,
    )
    expect(bad).toEqual([])
  })
})

describe('cities', () => {
  it.each(CITIES)('$name has a valid timezone and coordinates', ({ name, lat, lon, tz }) => {
    expect(name.trim()).not.toBe('')
    expect(() => new Intl.DateTimeFormat('en-GB', { timeZone: tz })).not.toThrow()
    expect(Math.abs(lat)).toBeLessThanOrEqual(90)
    expect(Math.abs(lon)).toBeLessThanOrEqual(180)
  })
})
