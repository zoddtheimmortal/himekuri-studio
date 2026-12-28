import type { DailyPageProps, DayData } from '../../types'
import { moonPath, pad } from '../shared'
import { MiniCalendar } from './MiniCalendar'
import { Cell, Fit, Label, Lines, Numeral, Page } from './parts'

function dayColour({ holiday, weekdayEn }: DayData, accent: string) {
  if (holiday || weekdayEn === 'SUNDAY') return 'var(--red)'
  return weekdayEn === 'SATURDAY' ? 'var(--blue)' : accent
}

function Flags() {
  return (
    <svg viewBox="-18 -12 36 24" className="showa-flags">
      {[-1, 1].map((side) => (
        <g key={side} transform={`scale(${side} 1) rotate(28 0 8)`}>
          <path d="M0 11V-9" />
          <rect y="-8.5" width="11" height="7.6" />
          <circle cx="5.5" cy="-4.7" r="2.3" />
        </g>
      ))}
    </svg>
  )
}

function Special({ caption, jp, en }: { caption: string; jp: string; en: string }) {
  return (
    <Cell className="showa-special">
      {caption === '祝日' && <Flags />}
      <div>
        <div className="showa-special-caption">{caption}</div>
        <Fit className="showa-heading" text={jp} length={caption === '祝日' ? 50 : 68} depth={12} max={9} />
        <div>{en}</div>
      </div>
    </Cell>
  )
}

export function DailyPage({ day, settings }: DailyPageProps) {
  const { sun, moon, lunar, rokuyo, term, words, sign, holiday, events, note } = day
  const special = holiday
    ? { caption: '祝日', ...holiday }
    : term.starts && { caption: '節気入り', jp: term.kanji, en: `${term.romaji} · ${term.en}` }
  const eventText = events.length > 1 ? events.map((e) => `●\u00a0${e}`).join('　') : (events[0] ?? '')
  const both = Boolean(eventText && note)
  // Long events and notes take over the memo space rather than being cut.
  const crowded = both && Math.max(eventText.length, note.length) > 90
  const depth = both && !crowded ? 10 : 28

  return (
    <Page accent={dayColour(day, settings.accent)}>
      <div className="showa-row showa-head">
        <Cell className="showa-side"><b>{day.eraJp}</b>{day.eraEn}</Cell>
        <Cell className="showa-month">
          <b>{day.month}月</b>
          <svg viewBox="-10 -10 20 20">
            <circle r="10" />
            <text y="4.6" textAnchor="middle" fontSize="12.5">{day.longMonth ? '大' : '小'}</text>
          </svg>
          <span>{day.monthEn}</span>
        </Cell>
        <Cell className="showa-side"><b>{day.year}</b>西暦 · A.D.</Cell>
      </div>

      <div className="showa-row showa-main">
        <div className="showa-column">
          <Cell>
            <Label jp="六曜" en="ROKUYŌ" />
            <b>{rokuyo.kanji}</b>
            <span>{rokuyo.romaji}</span>
          </Cell>
          <Cell>
            <Label jp="旧暦" en="LUNAR" />
            <b className="showa-lunar">{lunar.leap && '閏'}{lunar.month}月<br />{lunar.day}日</b>
          </Cell>
          <Cell>
            <Label jp="干支" en="DAY SIGN" />
            <b>{sign.jp}</b>
            <span>{sign.kana}<br />{sign.en}</span>
          </Cell>
        </div>
        <Cell className="showa-day"><Numeral value={String(day.day)} width={126} height={92} /></Cell>
        <Cell className="showa-saying">
          <Label jp="今日の言葉" en="" />
          <Fit text={words.jp} length={80} depth={19} max={13} />
        </Cell>
      </div>

      <div className={special ? 'showa-row showa-weekday showa-weekday-short' : 'showa-row showa-weekday'}>
        <Cell className="showa-band"><b>{day.weekdayJp}</b><span>{day.weekdayEn}</span></Cell>
        {special && <Special {...special} />}
      </div>

      <div className="showa-row showa-sky">
        <Cell className="showa-term">
          <b>{term.kanji}</b>
          <div><Label jp="二十四節気" en="" />{term.romaji}<br />{term.en}</div>
        </Cell>
        <Cell className="showa-moon">
          <svg viewBox="-11 -11 22 22">
            <circle r="10" />
            <path d={moonPath(moon, 9.5)} />
          </svg>
          <div><Label jp="月齢" en={moon.age.toFixed(1)} />{moon.name}<br />{Math.round(moon.lit * 100)}% lit</div>
        </Cell>
        <Cell><Label jp="日の出" en="SUNRISE" /><b>{sun.rise ?? '—'}</b></Cell>
        <Cell><Label jp="日の入" en="SUNSET" /><b>{sun.set ?? '—'}</b></Cell>
        <Cell>
          <Label jp="昼" en="DAYLIGHT" />
          <b>{sun.daylightMin === null ? '—' : `${Math.floor(sun.daylightMin / 60)}h${pad(sun.daylightMin % 60)}`}</b>
        </Cell>
      </div>

      <div className="showa-row showa-months">
        <MiniCalendar month={day.thisMonth} />
        <div className="showa-column">
          <Cell className="showa-words">
            <div className="showa-label">WORDS FOR TODAY</div>
            <Fit text={words.en} length={86} depth={14} max={6} />
            {words.credit && <span>— {words.credit}</span>}
          </Cell>
          <Cell className="showa-luck">
            <b>{rokuyo.romaji} — {rokuyo.title}</b>
            <span>{rokuyo.en}</span>
            <span>{rokuyo.jp}</span>
          </Cell>
        </div>
        <MiniCalendar month={day.nextMonth} />
      </div>

      <div className="showa-row showa-foot">
        {(eventText || note) && (
          <div className={crowded ? 'showa-column showa-crowded' : 'showa-column'}>
            {eventText && (
              <Cell className="showa-events">
                <Label jp="予定" en="TODAY" />
                <Fit className="showa-heading" text={eventText} length={86} depth={depth} max={6} />
              </Cell>
            )}
            {note && (
              <Cell className="showa-events">
                <Label jp="覚え" en="NOTE" />
                <Fit text={note} length={86} depth={depth} max={5} />
              </Cell>
            )}
          </div>
        )}
        {!crowded && <Cell className="showa-memo"><Label jp="メモ" en="MEMO" /><Lines /></Cell>}
      </div>
    </Page>
  )
}
