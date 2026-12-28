import { afterEach, describe, expect, it, vi } from 'vitest'
import { defaultProject } from '../defaults'
import { parseProject } from './projectFile'
import { loadProject } from './useProject'

const withSettings = (patch: object) => {
  const p = defaultProject()
  return JSON.stringify({ ...p, settings: { ...p.settings, ...patch } })
}

describe('parseProject', () => {
  it('round-trips a project', () => {
    const p = defaultProject()
    p.events = [{ id: 'a', date: '1990-05-19', yearly: true, label: 'Birthday' }]
    p.overrides = { '2027-05-19': { en: 'Mine' } }
    expect(parseProject(JSON.stringify(p))).toEqual(p)
  })

  it('accepts a cleared date, so a reload does not discard the project', () => {
    expect(parseProject(withSettings({ start: '' })).settings.start).toBe('')
  })

  it.each([
    ['malformed JSON', '{', 'not valid JSON'],
    ['missing settings', '{"overrides":{},"events":[]}', 'settings'],
    ['unknown paper', withSettings({ paper: 'A3' }), 'paper'],
    ['perSheet of 3', withSettings({ perSheet: 3 }), 'pages per sheet'],
    ['malformed date', withSettings({ start: '2027-1-1' }), 'dates'],
    ['impossible date', withSettings({ end: '2027-02-30' }), 'dates'],
    ['unsupported year', withSettings({ end: '2051-01-01' }), 'dates'],
    ['non-hex accent', withSettings({ accent: 'red' }), 'accent'],
    ['invalid time zone', withSettings({ city: { name: 'X', lat: 0, lon: 0, tz: 'Mars/Base' } }), 'time zone'],
    ['malformed event', JSON.stringify({ ...defaultProject(), events: [null] }), 'events'],
  ])('rejects %s', (_, json, message) => {
    expect(() => parseProject(json)).toThrow(message)
  })
})

describe('loadProject', () => {
  afterEach(() => vi.unstubAllGlobals())

  it('restores stored data and falls back to the default if it does not parse', () => {
    vi.stubGlobal('localStorage', { getItem: () => withSettings({ paper: 'Letter' }) })
    expect(loadProject().settings.paper).toBe('Letter')
    vi.stubGlobal('localStorage', { getItem: () => 'garbage' })
    expect(loadProject()).toEqual(defaultProject())
  })

  it('survives localStorage throwing', () => {
    vi.stubGlobal('localStorage', {
      getItem: () => {
        throw new Error('blocked')
      },
    })
    expect(loadProject()).toEqual(defaultProject())
  })
})
