import { defaultProject } from '../defaults'
import type { CustomEvent } from '../types'
import { DraftInput } from './DraftInput'
import { isDate } from './projectFile'
import './editor.css'

interface Props {
  events: CustomEvent[]
  defaultDate: string
  onChange(next: CustomEvent[]): void
}

// Birthdays can be long ago; the floor rejects half-typed years.
const EARLIEST = '1900-01-01'

export function EventsPanel({ events, defaultDate, onChange }: Props) {
  const update = (id: string, patch: Partial<CustomEvent>) =>
    onChange(events.map((e) => (e.id === id ? { ...e, ...patch } : e)))
  const add = () =>
    onChange([
      ...events,
      { id: crypto.randomUUID(), date: defaultDate || defaultProject().settings.start, yearly: false, label: '' },
    ])

  return (
    <section className="ed-panel" aria-label="Events">
      <h2>Events</h2>
      {events.length === 0 && <p>No events yet.</p>}
      <ul className="ed-events">
        {events.map((event) => (
          <li key={event.id}>
            <label>
              Name
              <input value={event.label} onChange={(e) => update(event.id, { label: e.target.value })} />
            </label>
            <label>
              Date
              <DraftInput
                type="date"
                min={EARLIEST}
                value={event.date}
                isValid={(text) => isDate(text) && text >= EARLIEST}
                onCommit={(date) => update(event.id, { date })}
              />
            </label>
            <div className="ed-row">
              <label className="ed-check">
                <input
                  type="checkbox"
                  checked={event.yearly}
                  onChange={(e) => update(event.id, { yearly: e.target.checked })}
                />
                Repeat yearly
              </label>
              <button
                type="button"
                aria-label={`Delete ${event.label || 'event'}`}
                onClick={() => onChange(events.filter((e) => e.id !== event.id))}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
      <button type="button" className="ed-primary" onClick={add}>
        Add event
      </button>
    </section>
  )
}
