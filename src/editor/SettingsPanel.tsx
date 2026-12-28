import { useState } from 'react'
import { MAX_DATE, MIN_DATE } from '../defaults'
import type { City, Paper, PerSheet, Settings, Template } from '../types'
import { DraftInput } from './DraftInput'
import { isCoordinate, isRangeDate } from './projectFile'
import './editor.css'

interface Props {
  settings: Settings
  onChange(patch: Partial<Settings>): void
  cities: City[]
  templates: Template[]
}

const firstYear = Number(MIN_DATE.slice(0, 4))
const YEARS = Array.from({ length: Number(MAX_DATE.slice(0, 4)) - firstYear + 1 }, (_, i) => String(firstYear + i))
const ZONES = Intl.supportedValuesOf('timeZone')

export function SettingsPanel({ settings, onChange, cities, templates }: Props) {
  const { start, end, city } = settings
  const [choseCustom, setChoseCustom] = useState(false)
  const listed = cities.findIndex(
    (c) => c.name === city.name && c.lat === city.lat && c.lon === city.lon && c.tz === city.tz,
  )
  const custom = choseCustom || listed < 0
  const year = start.slice(0, 4)
  const wholeYear = start === `${year}-01-01` && end === `${year}-12-31`

  const accentOf = (id: string) => (templates.find((t) => t.id === id) ?? templates[0]).accent
  const usesDefaultAccent = settings.accent.toLowerCase() === accentOf(settings.templateId).toLowerCase()
  const changeTemplate = (templateId: string) =>
    onChange(usesDefaultAccent ? { templateId, accent: accentOf(templateId) } : { templateId })

  const setCity = (patch: Partial<City>) => onChange({ city: { ...city, ...patch } })
  const coordinate = (label: string, key: 'lat' | 'lon', limit: number) => (
    <label>
      {label}
      <DraftInput
        type="number"
        step="any"
        min={-limit}
        max={limit}
        value={String(city[key])}
        isValid={(text) => text !== '' && isCoordinate(Number(text), limit)}
        onCommit={(text) => setCity({ [key]: Number(text) })}
      />
    </label>
  )
  const date = (label: string, key: 'start' | 'end') => (
    <label>
      {label}
      <DraftInput
        type="date"
        min={MIN_DATE}
        max={MAX_DATE}
        value={settings[key]}
        isValid={isRangeDate}
        onCommit={(text) => onChange({ [key]: text })}
      />
    </label>
  )

  return (
    <section className="ed-panel" aria-label="Settings">
      <h2>Settings</h2>
      <label>
        Template
        <select value={settings.templateId} onChange={(e) => changeTemplate(e.target.value)}>
          {templates.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
        </select>
      </label>
      <label>
        Whole year
        <select
          value={wholeYear ? year : ''}
          onChange={(e) => onChange({ start: `${e.target.value}-01-01`, end: `${e.target.value}-12-31` })}
        >
          <option value="" disabled>
            Custom range
          </option>
          {YEARS.map((y) => (
            <option key={y}>{y}</option>
          ))}
        </select>
      </label>
      <div className="ed-pair">
        {date('Start date', 'start')}
        {date('End date', 'end')}
      </div>
      {(!start || !end || end < start) && (
        <p className="ed-error" role="alert">
          {!start || !end ? 'Choose a start and end date.' : 'The end date is before the start date.'}
        </p>
      )}
      <label>
        Paper
        <select value={settings.paper} onChange={(e) => onChange({ paper: e.target.value as Paper })}>
          <option value="A4">A4</option>
          <option value="Letter">US Letter</option>
        </select>
      </label>
      <label>
        Pages per sheet
        <select value={settings.perSheet} onChange={(e) => onChange({ perSheet: Number(e.target.value) as PerSheet })}>
          <option value={1}>1</option>
          <option value={2}>2</option>
          <option value={4}>4</option>
        </select>
      </label>
      {settings.perSheet > 1 && (
        <div className="ed-stacking">
          <div className="ed-piles" aria-hidden="true">
            {Array.from({ length: settings.perSheet }, (_, i) => (
              <span key={i}>{i + 1}</span>
            ))}
          </div>
          <ol>
            <li>Print single-sided and keep the sheets in order, first sheet on top.</li>
            <li>Cut the whole stack at once along the edge marks.</li>
            <li>
              Stack the piles with 1 on top{settings.perSheet === 4 && ', then 2, 3'} and {settings.perSheet} at the bottom.
            </li>
          </ol>
          <p>The days are then in order, so dates on one sheet are not consecutive. Any blanks end up at the back.</p>
        </div>
      )}
      <div className="ed-row">
        <label>
          Accent colour
          <input type="color" value={settings.accent} onChange={(e) => onChange({ accent: e.target.value })} />
        </label>
        <button type="button" onClick={() => onChange({ accent: accentOf(settings.templateId) })}>
          Reset colour
        </button>
      </div>
      <label>
        City (sunrise and sunset)
        <select
          value={custom ? 'custom' : listed}
          onChange={(e) => {
            const isCustom = e.target.value === 'custom'
            setChoseCustom(isCustom)
            if (!isCustom) onChange({ city: cities[Number(e.target.value)] })
          }}
        >
          {cities.map((c, i) => (
            <option key={c.name} value={i}>
              {c.name}
            </option>
          ))}
          <option value="custom">Custom…</option>
        </select>
      </label>
      {custom && (
        <fieldset>
          <legend>Custom city</legend>
          <label>
            Name
            <input value={city.name} onChange={(e) => setCity({ name: e.target.value })} />
          </label>
          <div className="ed-pair">
            {coordinate('Latitude', 'lat', 90)}
            {coordinate('Longitude', 'lon', 180)}
          </div>
          <label>
            Time zone
            <select value={city.tz} onChange={(e) => setCity({ tz: e.target.value })}>
              {/* Some valid zones (UTC, Asia/Kolkata) are not listed by every browser. */}
              {(ZONES.includes(city.tz) ? ZONES : [city.tz, ...ZONES]).map((zone) => (
                <option key={zone}>{zone}</option>
              ))}
            </select>
          </label>
        </fieldset>
      )}
      <label className="ed-check">
        <input type="checkbox" checked={settings.cover} onChange={(e) => onChange({ cover: e.target.checked })} />
        Include cover page
      </label>
    </section>
  )
}
