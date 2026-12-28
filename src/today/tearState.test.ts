import { expect, it } from 'vitest'
import { afterTear, dayLabel, localIso, openingDay, parseTearState } from './tearState'

const fresh = parseTearState(null)

it('uses the local calendar date', () => {
  expect(localIso(new Date(2026, 11, 28, 0, 5))).toBe('2026-12-28')
  expect(localIso(new Date(2026, 11, 28, 23, 55))).toBe('2026-12-28')
})

it("opens on yesterday's page until today has been reached", () => {
  expect(openingDay(fresh, '2027-01-01')).toBe('2026-12-31')
  const torn = afterTear(fresh, '2026-12-31', '2027-01-01')
  expect(openingDay(torn, '2027-01-01')).toBe('2027-01-01')
  expect(openingDay(torn, '2027-01-02')).toBe('2027-01-01')
})

it('does not skip a future morning after tearing ahead for fun', () => {
  let state = fresh
  for (const iso of ['2026-12-31', '2027-01-01', '2027-01-02']) state = afterTear(state, iso, '2027-01-01')
  expect(state.torn).toBe(3)
  expect(openingDay(state, '2027-01-02')).toBe('2027-01-01')
})

it('counts every page but keeps only the last few for the pile', () => {
  let state = fresh
  for (let i = 1; i <= 9; i++) state = afterTear(state, `2027-01-0${i}`, '2027-01-01')
  expect(state.torn).toBe(9)
  expect(state.pile.at(-1)).toEqual({ id: 9, iso: '2027-01-09' })
  expect(state.pile).toHaveLength(5)
})

it.each(['', '{', '[]', '{"torn":"x"}', '{"torn":1,"pile":[{"id":1,"iso":"nope"}]}'])('ignores unreadable saved data: %s', (json) => {
  expect(parseTearState(json)).toEqual(fresh)
})

it('describes a day relative to today', () => {
  const labels = ['2026-12-29', '2026-12-31', '2027-01-01', '2027-01-02', '2027-01-04'].map((d) => dayLabel(d, '2027-01-01'))
  expect(labels).toEqual(['3 days ago', 'Yesterday', 'Today', 'Tomorrow', 'In 3 days'])
})
