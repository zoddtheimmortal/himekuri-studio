import type { CSSProperties } from 'react'
import type { DailyPageProps, DayData } from '../../types'
import { moonPath } from '../shared'
import { Numeral } from './Numeral'
import { Rule, TearStrip } from './parts'

const sentence = (s: string) => s[0] + s.slice(1).toLowerCase()

// Long text drops to the small size. A Japanese character is about as wide as two Latin ones.
const isLong = (s: string) => [...s].reduce((n, c) => n + (c < '\u3000' ? 1 : 2), 0) > 105
const sizeClass = (s: string) => (isLong(s) ? 'swiss-small swiss-clamp' : 'swiss-clamp')

function Moon({ moon }: { moon: DayData['moon'] }) {
  return (
    <svg viewBox="-10 -10 20 20" className="swiss-moon">
      <path d={moonPath(moon, 10)} fill="var(--accent)" />
      <circle r="9.9" fill="none" stroke="currentColor" strokeWidth="0.2" />
    </svg>
  )
}

export function DailyPage({ day, settings }: DailyPageProps) {
  const { holiday, events, term, words, rokuyo, moon, note } = day
  const showTerm = term.starts && !holiday?.jp.startsWith(term.kanji)
  const restDay = holiday || day.weekdayEn === 'SUNDAY'
  return (
    <article className="swiss-page" style={{ '--accent': settings.accent } as CSSProperties}>
      <TearStrip />

      <header className="swiss-row swiss-large">
        <div>{sentence(day.weekdayEn)}<br />{sentence(day.monthEn)} {day.year}</div>
        <div lang="ja">{day.weekdayJp}<br />{day.eraJp}{day.month}月</div>
      </header>

      <section className="swiss-today">
        {holiday && (
          <div className="swiss-row">
            <Rule />
            <div>{holiday.en}</div>
            <div lang="ja">{holiday.jp}</div>
          </div>
        )}
        {showTerm && (
          <div className="swiss-row">
            <Rule />
            <div>{term.en}</div>
            <div lang="ja">{term.kanji}</div>
          </div>
        )}
        {(events.length > 0 || note) && (
          <div className="swiss-row">
            <Rule />
            {events.length > 0 && (
              <ul className={events.length > 3 || isLong(events.join()) ? 'swiss-small' : undefined}>
                {events.map((e, i) => <li key={i}>{e}</li>)}
              </ul>
            )}
            {note && <div className={sizeClass(note)}>{note}</div>}
          </div>
        )}
      </section>

      <section className="swiss-row swiss-words">
        <Rule />
        <div>
          <div className={sizeClass(words.en)}>{words.en}</div>
          {words.credit && <div className="swiss-small">{words.credit}</div>}
        </div>
        <div className={sizeClass(words.jp)} lang="ja">{words.jp}</div>
      </section>

      <section className="swiss-row swiss-facts">
        <Rule />
        <div>
          {rokuyo.romaji}
          <p>{rokuyo.en}</p>
        </div>
        <div>
          {moon.name}
          <p>{moon.age.toFixed(1)} days old, {Math.round(moon.lit * 100)}% lit</p>
        </div>
        <div lang="ja">
          {rokuyo.kanji}
          <p>{rokuyo.jp}</p>
        </div>
        <Moon moon={moon} />
      </section>

      <Numeral lines={[String(day.day)]} color={restDay ? 'var(--accent)' : 'currentColor'} />
    </article>
  )
}
