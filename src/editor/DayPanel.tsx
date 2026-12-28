import type { DayData, DayOverride } from '../types'
import './editor.css'

interface Props {
  day: DayData
  override: DayOverride
  onChange(next: DayOverride | null): void
}

export function DayPanel({ day, override, onChange }: Props) {
  const set = (key: keyof DayOverride, value: string) => {
    const next = { ...override, [key]: value }
    if (!value) delete next[key]
    onChange(Object.keys(next).length ? next : null)
  }

  return (
    <section className="ed-panel" aria-label="This day">
      <h2>
        This day <small>{day.iso}</small>
      </h2>
      <label>
        Japanese text
        <input lang="ja" value={override.jp ?? ''} placeholder={day.words.jp} onChange={(e) => set('jp', e.target.value)} />
      </label>
      <label>
        Translation
        <textarea rows={3} value={override.en ?? ''} placeholder={day.words.en} onChange={(e) => set('en', e.target.value)} />
      </label>
      <label>
        Credit
        <input value={override.credit ?? ''} placeholder={day.words.credit} onChange={(e) => set('credit', e.target.value)} />
      </label>
      <label>
        Note
        <input value={override.note ?? ''} placeholder="Optional note" onChange={(e) => set('note', e.target.value)} />
      </label>
      <button type="button" disabled={!Object.keys(override).length} onClick={() => onChange(null)}>
        Reset this day
      </button>
    </section>
  )
}
