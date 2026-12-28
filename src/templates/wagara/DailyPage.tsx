import type { CSSProperties, ReactNode } from 'react'
import type { DailyPageProps } from '../../types'
import { moonPath } from '../shared'
import { Cloth } from './Cloth'
import { MiniCalendar } from './MiniCalendar'
import { Rule, TearStrip } from './parts'
import { PATTERNS } from './patterns'

const MEMO_LINES = 16
const SIZE = 86
// Kaisei Tokumin's left side bearing for each digit, in ems, so every numeral starts flush with the margin.
const BEARING = [0.051, 0.1, 0.045, 0.048, 0.023, 0.051, 0.049, 0.052, 0.037, 0.043]

const kanji = (n: number) => {
  const tens = Math.floor(n / 10)
  return (tens > 1 ? '〇一二三'[tens] : '') + (tens ? '十' : '') + (n % 10 ? '〇一二三四五六七八九'[n % 10] : '')
}

function Mark({ children }: { children: string }) {
  return (
    <svg className="wg-mark" viewBox="0 0 10 10">
      <rect width="10" height="10" rx="1.2" fill="var(--accent)" />
      <text x="5" y="7.6" textAnchor="middle" fontSize="7.2" fill="#fff">{children}</text>
    </svg>
  )
}

function Fact({ label, title, children }: { label: string; title: ReactNode; children: ReactNode }) {
  return (
    <div className="wg-fact">
      <div className="wg-label">{label}</div>
      <div className="wg-fact-title">{title}</div>
      <div>{children}</div>
    </div>
  )
}

export function DailyPage({ day, settings }: DailyPageProps) {
  const { moon, lunar, rokuyo, term, words } = day
  const pattern = PATTERNS[day.month - 1]
  return (
    <article className="wg-page" style={{ '--accent': settings.accent } as CSSProperties}>
      <TearStrip />

      <div className="wg-band">
        <Cloth month={day.month} width={187} height={60} />
        <div className="wg-pattern">
          <b>{pattern.jp}</b>
          <span>{pattern.romaji} · {pattern.en}</span>
        </div>
      </div>

      <section className="wg-date">
        <svg className="wg-day" viewBox="0 0 100 64" role="img" aria-label={String(day.day)}>
          <text x={-SIZE * BEARING[Number(String(day.day)[0])]} y="62" fontSize={SIZE} fill="var(--accent)">{day.day}</text>
        </svg>
        <div className="wg-when">
          <div className="wg-month">
            <b>{day.month}月</b>
            <div>{day.monthEn}<br />{day.year} · {day.eraJp}</div>
          </div>
          <div className="wg-weekday"><b>{day.weekdayJp}</b><div>{day.weekdayEn}</div></div>
          <MiniCalendar month={day.thisMonth} />
        </div>
      </section>

      {(day.holiday || day.events.length > 0) && (
        <section className="wg-occasions">
          {day.holiday && <div className="wg-holiday"><Mark>祝</Mark><b>{day.holiday.jp}</b><span>{day.holiday.en}</span></div>}
          {day.events.map((event, i) => <div key={i}><Mark>記</Mark><b>{event}</b></div>)}
        </section>
      )}

      <section className="wg-facts">
        <Rule />
        <Fact label="六曜 Rokuyō" title={rokuyo.kanji}>
          {rokuyo.romaji}, {rokuyo.title}<br />{rokuyo.jp}
        </Fact>
        <Fact label="二十四節気 Solar term" title={term.kanji}>
          {term.romaji}, {term.en}<br />{term.starts && '本日より Begins today'}
        </Fact>
        <Fact label="旧暦 Lunar date" title={`${lunar.leap ? '閏' : ''}${kanji(lunar.month)}月${kanji(lunar.day)}日`}>
          {lunar.leap ? 'Leap month' : 'Month'} {lunar.month}, day {lunar.day}
        </Fact>
        <Fact
          label="月齢 Moon"
          title={
            <>
              <svg className="wg-moon" viewBox="-10.5 -10.5 21 21">
                <circle r="10" fill="#fff" stroke="var(--accent)" strokeWidth="0.7" />
                <path d={moonPath(moon, 10)} fill="var(--accent)" />
              </svg>
              {moon.age.toFixed(1)}
            </>
          }
        >
          {moon.name}<br />{Math.round(moon.lit * 100)}% lit
        </Fact>
      </section>

      <section className="wg-words">
        <Rule />
        <div className="wg-words-jp">{words.jp}</div>
        <div className="wg-words-en">
          <div>{words.en}</div>
          {words.credit && <span>— {words.credit}</span>}
        </div>
      </section>

      <section className="wg-memo">
        <svg className="wg-frame"><rect width="100%" height="100%" /></svg>
        <div className="wg-label">覚え書き Memo</div>
        {day.note && <div className="wg-note">{day.note}</div>}
        <div className="wg-memo-lines">
          {Array.from({ length: MEMO_LINES }, (_, i) => <div key={i} />)}
        </div>
      </section>
    </article>
  )
}
