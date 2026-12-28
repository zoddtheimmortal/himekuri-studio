import type { CSSProperties, ReactNode } from 'react'
import type { DailyPageProps, DayData } from '../../types'
import { MiniCalendar } from './MiniCalendar'
import { MoonIcon } from './MoonIcon'
import { Numeral } from './Numeral'
import { Frame, Rules, TearStrip } from './parts'

const MEMO_LINES = 16
const pad = (n: number) => String(n).padStart(2, '0')

function occasion(day: DayData) {
  if (day.holiday) return { caption: '国民の祝日', label: day.holiday.jp }
  if (day.events.length) return { caption: '記念日', label: day.events[0] }
  if (day.term.starts) return { caption: '二十四節気', label: day.term.kanji }
  return null
}

function Occasion({ caption, label }: { caption: string; label: string }) {
  // A curly apostrophe stands upright in vertical text and breaks up the word.
  const text = label.replaceAll('’', "'")
  const ems = [...text].reduce((w, c) => w + (c < '\u2000' ? 0.6 : 1.1), 0)
  return (
    <div className="hk-occasion">
      <b style={{ fontSize: `${Math.min(5.8, Math.max(3.4, 56 / ems))}mm` }}>{text}</b>
      <span>{caption}</span>
    </div>
  )
}

function SunIcon({ set }: { set?: boolean }) {
  return (
    <svg viewBox="0 0 24 17" className="hk-sun" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M5 14.5a7 7 0 0 1 14 0" fill={set ? 'none' : 'currentColor'} />
      <path d="M1.5 15h21" />
      <path d={set ? 'M12 0.5v5M9.3 3.4 12 6.1l2.7-2.7' : 'M12 6.5v-5M9.3 4 12 1.3 14.7 4'} strokeWidth="1.3" />
    </svg>
  )
}

function Stat({ en, jp, children }: { en: string; jp: string; children: ReactNode }) {
  return (
    <div className="hk-stat">
      <div className="hk-stat-label">{en}<br /><b>{jp}</b></div>
      <div className="hk-stat-box"><Frame />{children}</div>
    </div>
  )
}

export function DailyPage({ day, settings }: DailyPageProps) {
  const { sun, moon, lunar, rokuyo, term, words, sign } = day
  const special = occasion(day)
  const month = String(day.month)
  const extras = [...(day.holiday ? [day.holiday.en] : []), ...day.events]
  return (
    <article className="hk-page" style={{ '--accent': settings.accent } as CSSProperties}>
      <TearStrip />

      <section className="hk-upper">
        <div className="hk-weekday"><Rules />{day.weekdayEn}</div>
        <div className="hk-left">
          <div className="hk-weekday-jp">{day.weekdayJp}</div>
          <div className="hk-side-proverb">{words.jp}</div>
        </div>
        <div className="hk-left-foot">
          <MiniCalendar month={day.nextMonth} />
          <div className="hk-sign">
            <div className="hk-sign-box"><Frame />{sign.branch}</div>
            <div>
              <div className="hk-label">DAY SIGN · 干支</div>
              <div className="hk-sign-en">{sign.en}</div>
              <div className="hk-sign-jp">{sign.jp}・{sign.kana}</div>
            </div>
          </div>
        </div>

        <div className="hk-day">
          <Numeral value={String(day.day)} width={98} height={118} color="var(--accent)" />
        </div>

        <div className="hk-era">
          <Rules />
          <b>{day.eraJp}</b>
          <span>{day.eraEn}</span>
        </div>
        <div className="hk-right">
          {special && <Occasion {...special} />}
          <div className="hk-month">
            <svg viewBox="0 0 90 90" className="hk-month-size">
              <circle cx="45" cy="45" r="45" fill="currentColor" />
              <text x="45" y="64" textAnchor="middle" fontSize="52" fill="#fff">{day.longMonth ? '大' : '小'}</text>
            </svg>
            <div className={month.length > 1 ? 'hk-month-num hk-month-wide' : 'hk-month-num'}>{month}</div>
            <div className="hk-month-num">月</div>
            <div className="hk-month-en">{day.monthEn}</div>
          </div>
        </div>
        <div className="hk-right-foot">
          <MiniCalendar month={day.thisMonth} />
        </div>
      </section>

      <section className="hk-band">
        <Rules />
        <div className="hk-stats">
          <div className="hk-stat-row">
            <Stat en="MOON" jp="月齢"><MoonIcon lit={moon.lit} waxing={moon.waxing} /><small>{moon.age.toFixed(1)}</small></Stat>
            <Stat en="SUNRISE" jp="日の出"><SunIcon /><small>{sun.rise ?? '—'}</small></Stat>
            <Stat en="SUNSET" jp="日の入"><SunIcon set /><small>{sun.set ?? '—'}</small></Stat>
            <Stat en="DAYLIGHT" jp="昼の長さ">
              {sun.daylightMin === null ? <strong>—</strong> : (
                <><strong>{Math.floor(sun.daylightMin / 60)}h</strong><small>{pad(sun.daylightMin % 60)}m</small></>
              )}
            </Stat>
            <Stat en="LUNAR" jp="旧暦"><strong>{lunar.leap && '閏'}{lunar.month}/{lunar.day}</strong><small>month/day</small></Stat>
          </div>
          <div className="hk-caption">
            {moon.name} · {Math.round(moon.lit * 100)}% lit · Sunrise &amp; sunset for {settings.city.name} · Old lunar calendar date
          </div>
        </div>
        <div className="hk-rokuyo-label">六曜</div>
        <div className="hk-rokuyo"><Frame />{rokuyo.kanji}</div>
        <div className="hk-luck">
          <div className="hk-label">TODAY'S LUCK · ROKUYŌ</div>
          <div className="hk-luck-title">{rokuyo.romaji} — {rokuyo.title}</div>
          <div className="hk-luck-en">{rokuyo.en}</div>
          <div className="hk-luck-jp">{rokuyo.jp}</div>
          <div className="hk-term"><b>{term.en}</b> · {[term.romaji, 'solar term', ...extras].join(' · ')}</div>
        </div>
      </section>

      <section className="hk-words">
        <div className="hk-words-label">WORDS FOR TODAY · 今日の言葉</div>
        <div className="hk-words-jp">{words.jp}</div>
        <div className="hk-words-en">“{words.en}”</div>
        {words.credit && <div className="hk-words-credit">— {words.credit}</div>}
        {day.note && <div className="hk-note">{day.note}</div>}
      </section>

      <section className="hk-memo">
        <div className="hk-memo-head">
          <b>MEMO</b>
          <span>{day.weekdayEn.slice(0, 3)} · {pad(day.day)} · {pad(day.month)} · {day.year}</span>
        </div>
        <div className="hk-memo-lines">
          {Array.from({ length: MEMO_LINES }, (_, i) => <div key={i} />)}
        </div>
      </section>
    </article>
  )
}
