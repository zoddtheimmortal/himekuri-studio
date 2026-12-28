import type { CSSProperties } from 'react'
import type { DailyPageProps } from '../../types'
import { BrushNumeral, Vertical } from './Brush'
import { fitCaption, fitEvents, fitProverb } from './fit'
import { eraYear, kanji } from './kanji'
import { Caption, HolidayMark, Moon, Seal, TearStrip } from './parts'

const title = (s: string) => s[0] + s.slice(1).toLowerCase()
const size = (value: number) => ({ '--size': value }) as CSSProperties

export function DailyPage({ day, settings }: DailyPageProps) {
  const { moon, lunar, rokuyo, term, words, holiday } = day
  const proverb = fitProverb(words.jp)
  const events = fitEvents(day.events)
  return (
    <article className="sumi-page" style={{ '--accent': settings.accent } as CSSProperties}>
      <TearStrip />

      <section className="sumi-scroll" lang="ja">
        <div className="sumi-era">{eraYear(day.year)}</div>
        <div className="sumi-month">{kanji(day.month)}月</div>
        <div className="sumi-day"><BrushNumeral value={kanji(day.day)} /></div>
        <div className="sumi-weekday">
          {day.weekdayJp}
          {holiday && <><HolidayMark /><Vertical text={holiday.jp} /></>}
        </div>

        <div className={proverb.phrases ? 'sumi-proverb sumi-phrases' : 'sumi-proverb'} style={size(proverb.size)}>
          {proverb.columns.map((column, i) => <p key={i}><Vertical text={column} /></p>)}
        </div>

        <div className="sumi-events" style={size(events.size)}>
          {events.events.map((event, i) => <p key={i}><Vertical text={event} /></p>)}
        </div>
        <div className="sumi-sky">
          <Moon moon={moon} />
          <p>旧暦{lunar.leap && '閏'}{kanji(lunar.month)}月{kanji(lunar.day)}日</p>
          <p className={term.starts ? 'sumi-today' : undefined}>{term.starts ? `今日より${term.kanji}` : `${term.kanji}の候`}</p>
        </div>
        <Seal text={rokuyo.kanji} />
      </section>

      <Caption
        left={
          <>
            <p><b>{rokuyo.romaji}</b>, {rokuyo.title}</p>
            <p>{term.starts && 'Today: '}{term.en} ({term.romaji})</p>
            <p>{moon.name}, {Math.round(moon.lit * 100)}% lit</p>
            <p>Lunar {lunar.leap && 'leap '}month {lunar.month}, day {lunar.day}</p>
          </>
        }
        centre={
          <>
            <p className="sumi-en" style={size(fitCaption(words.en, 4.1, 43))}>{words.en}</p>
            {words.credit && <p className="sumi-credit">{words.credit}</p>}
          </>
        }
        right={
          <>
            <div className="sumi-date">
              <div className="sumi-western">{day.day}</div>
              <div>
                <p>{title(day.weekdayEn)}</p>
                <p>{title(day.monthEn)} {day.year}</p>
                {holiday && <p><b>{holiday.en}</b></p>}
              </div>
            </div>
            {day.note && <p className="sumi-note" style={size(fitCaption(day.note, 4, 52))}>{day.note}</p>}
          </>
        }
      />
    </article>
  )
}
