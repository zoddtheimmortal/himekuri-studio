import { pad } from '../templates/shared'
import { toIso, toNum } from '../calendar/dates'
import { isDate } from '../editor/projectFile'

const PILE_SIZE = 5

export interface TornPage { id: number; iso: string }

export interface TearState {
  reached: string
  torn: number
  pile: TornPage[]
  sound: boolean
}

export const localIso = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

export function parseTearState(json: string | null): TearState {
  const fresh = { reached: '', torn: 0, pile: [], sound: false }
  try {
    const s = JSON.parse(json ?? '') as TearState
    const valid =
      Number.isInteger(s.torn) &&
      typeof s.sound === 'boolean' &&
      (s.reached === '' || isDate(s.reached)) &&
      s.pile.every((p) => Number.isInteger(p.id) && isDate(p.iso))
    return valid ? s : fresh
  } catch {
    return fresh
  }
}

export const openingDay = (state: TearState, today: string) =>
  state.reached === today ? today : toIso(toNum(today) - 1)

export function afterTear(state: TearState, iso: string, today: string): TearState {
  const torn = state.torn + 1
  return {
    ...state,
    torn,
    reached: toNum(iso) + 1 >= toNum(today) ? today : state.reached,
    pile: [...state.pile, { id: torn, iso }].slice(-PILE_SIZE),
  }
}

export function dayLabel(iso: string, today: string) {
  const days = toNum(iso) - toNum(today)
  if (days === 0) return 'Today'
  if (days === -1) return 'Yesterday'
  if (days === 1) return 'Tomorrow'
  return days < 0 ? `${-days} days ago` : `In ${days} days`
}
