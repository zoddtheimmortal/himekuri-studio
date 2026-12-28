import type { City, Project } from './types'

export const TOKYO: City = { name: 'Tokyo', lat: 35.6895, lon: 139.6917, tz: 'Asia/Tokyo' }
export const MIN_DATE = '2020-01-01'
export const MAX_DATE = '2049-12-31'

export const defaultProject = (): Project => ({
  settings: {
    templateId: 'himekuri',
    start: '2027-01-01',
    end: '2027-12-31',
    paper: 'A4',
    perSheet: 1,
    accent: '#B0002D',
    city: TOKYO,
    cover: true,
  },
  overrides: {},
  events: [],
})
