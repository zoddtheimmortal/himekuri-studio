import { MAX_DATE, MIN_DATE } from '../defaults'
import type { Project } from '../types'

type Json = Record<string, unknown>

const isObject = (v: unknown): v is Json => typeof v === 'object' && v !== null && !Array.isArray(v)
const isString = (v: unknown): v is string => typeof v === 'string'

export function isDate(v: unknown): v is string {
  if (!isString(v) || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return false
  const time = Date.parse(v)
  return !Number.isNaN(time) && new Date(time).toISOString().startsWith(v)
}

// Blank is a legitimate state: it is what a cleared date field saves.
export const isRangeDate = (v: unknown) => v === '' || (isDate(v) && v >= MIN_DATE && v <= MAX_DATE)

export const isCoordinate = (v: unknown, limit: number) => typeof v === 'number' && Math.abs(v) <= limit

function isTimeZone(v: unknown) {
  if (!isString(v)) return false
  try {
    new Intl.DateTimeFormat('en', { timeZone: v })
    return true
  } catch {
    return false
  }
}

function check(ok: boolean, what: string) {
  if (!ok) throw new Error(`Invalid project file: ${what}.`)
}

export function parseProject(json: string): Project {
  let data: unknown
  try {
    data = JSON.parse(json)
  } catch {
    throw new Error('Invalid project file: it is not valid JSON.')
  }
  if (!isObject(data) || !isObject(data.settings)) throw new Error('Invalid project file: settings are missing.')

  const s = data.settings
  check(isString(s.templateId), 'template is missing')
  check(isRangeDate(s.start) && isRangeDate(s.end), `dates must be YYYY-MM-DD from ${MIN_DATE} to ${MAX_DATE}`)
  check(s.paper === 'A4' || s.paper === 'Letter', 'paper must be A4 or Letter')
  check(s.perSheet === 1 || s.perSheet === 2 || s.perSheet === 4, 'pages per sheet must be 1, 2 or 4')
  check(isString(s.accent) && /^#[0-9a-f]{6}$/i.test(s.accent), 'accent must be a colour like #B0002D')
  check(typeof s.cover === 'boolean', 'cover must be true or false')
  const city = s.city
  check(
    isObject(city) && isString(city.name) && isCoordinate(city.lat, 90) && isCoordinate(city.lon, 180) && isTimeZone(city.tz),
    'city needs a name, latitude, longitude and a known time zone',
  )

  check(
    isObject(data.overrides) &&
      Object.values(data.overrides).every((o) => isObject(o) && Object.values(o).every(isString)),
    'day edits are malformed',
  )
  check(
    Array.isArray(data.events) &&
      data.events.every(
        (e) => isObject(e) && isString(e.id) && isDate(e.date) && typeof e.yearly === 'boolean' && isString(e.label),
      ),
    'events are malformed',
  )
  return data as unknown as Project
}

export function downloadProject(project: Project): void {
  const url = URL.createObjectURL(new Blob([JSON.stringify(project, null, 2)], { type: 'application/json' }))
  const link = document.createElement('a')
  link.href = url
  link.download = 'himekuri-project.json'
  link.click()
  URL.revokeObjectURL(url)
}
