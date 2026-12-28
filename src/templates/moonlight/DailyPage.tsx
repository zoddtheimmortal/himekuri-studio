import type { CSSProperties, ReactNode } from 'react'
import type { DailyPageProps, DayData } from '../../types'
import { Moon } from './Moon'
import { Night } from './Night'
import { Sky, TearStrip } from './parts'

const PHASES_JP: Record<string, string> = {
  'New moon': '新月', 'First quarter': '上弦の月', 'Full moon': '満月', 'Last quarter': '下弦の月',
  'Waxing crescent': '満ちゆく月', 'Waxing gibbous': '満ちゆく月', 'Waning gibbous': '欠けゆく月', 'Waning crescent': '欠けゆく月',
}

const STATIONS = [
  { lit: 0, waxing: true }, { lit: 0.5, waxing: true }, { lit: 1, waxing: true }, { lit: 0.5, waxing: false }, { lit: 0, waxing: false },
]
const STATION_GAP = 37.2

// Today's place between one new moon and the next, by the angle that the lit part implies.
function Cycle({ moon }: { moon: DayData['moon'] }) {
  const half = Math.acos(1 - 2 * moon.lit) / Math.PI
  const x = (moon.waxing ? half : 2 - half) * 2 * STATION_GAP
  return (
    <svg className="ml-cycle" viewBox={`0 -4 ${STATION_GAP * 4} 8`}>
      <line x2={STATION_GAP * 4} />
      {STATIONS.map((station, i) => Math.abs(x - i * STATION_GAP) > 9 && (
        <g key={i} transform={`translate(${i * STATION_GAP}) scale(0.015)`}>
          <circle r="200" className="ml-gap" />
          <Moon moon={station} />
        </g>
      ))}
      <circle cx={x} r="4.2" className="ml-gap" />
      <g transform={`translate(${x}) scale(0.03)`}><Moon moon={moon} /></g>
    </svg>
  )
}

function Fact({ jp, en, value, note, bright }: { jp: string; en: string; value: ReactNode; note: string; bright?: boolean }) {
  return (
    <div className={bright ? 'ml-fact ml-bright' : 'ml-fact'}>
      <div className="ml-label"><b>{jp}</b> {en}</div>
      <div className="ml-value">{value}</div>
      <div className="ml-small">{note}</div>
    </div>
  )
}

export function DailyPage({ day, settings }: DailyPageProps) {
  const { moon, sun, lunar, rokuyo, term, words, holiday } = day
  return (
    <article className="ml-page" style={{ '--accent': settings.accent } as CSSProperties}>
      <Sky />
      <TearStrip />

      <section className="ml-hero">
        <Night moon={moon} seed={Number(day.iso.replaceAll('-', ''))} />
        <div className="ml-phase">
          <b>{PHASES_JP[moon.name]}</b>
          {moon.name}
        </div>
        <div className="ml-phase ml-phase-right">
          <b>{Math.round(moon.lit * 100)}%</b>
          lit · 月齢 {moon.age.toFixed(1)}
        </div>
      </section>

      <section className="ml-below">
        <div className="ml-date">
          <div className="ml-month">
            <b>{day.month}月</b>
            {day.monthEn}
          </div>
          <div className="ml-day">{day.day}</div>
          <div className="ml-weekday">
            <b>{day.weekdayJp}</b>
            {day.weekdayEn}
          </div>
        </div>
        <div className="ml-year">{day.year} · {day.eraJp}</div>

        <div className="ml-occasions">
          {holiday && <div className="ml-holiday"><b>{holiday.jp}</b> {holiday.en}</div>}
          {day.events.map((event, i) => <div key={i}>{event}</div>)}
        </div>

        <div className="ml-facts">
          <Cycle moon={moon} />
          <Fact jp="旧暦" en="LUNAR" value={`${lunar.leap ? '閏' : ''}${lunar.month}月${lunar.day}日`} note={`${lunar.leap ? 'leap ' : ''}month ${lunar.month}, day ${lunar.day}`} />
          <Fact jp="日の出" en="SUNRISE" value={sun.rise ?? '—'} note={settings.city.name} />
          <Fact jp="日の入" en="SUNSET" value={sun.set ?? '—'} note={settings.city.name} />
          <Fact jp="六曜" en="ROKUYŌ" value={rokuyo.kanji} note={`${rokuyo.romaji}, ${rokuyo.title}`} />
          <Fact jp="節気" en={term.starts ? 'NEW SOLAR TERM' : 'SOLAR TERM'} value={term.kanji} note={`${term.romaji}, ${term.en}`} bright={term.starts} />
        </div>

        <div className="ml-words">
          <div className="ml-words-jp">{words.jp}</div>
          <div className="ml-words-en">{words.en}</div>
          {words.credit && <div className="ml-small">{words.credit}</div>}
        </div>

        {day.note && <div className="ml-note">{day.note}</div>}
      </section>
    </article>
  )
}
