import type { CoverPageProps } from '../../types'
import { Cell, Label, Lines, Numeral, Page } from './parts'

const WEEKDAYS = [...'日月火水木金土']
const LONG_MONTHS = [1, 3, 5, 7, 8, 10, 12]

export function CoverPage({ settings, dayCount }: CoverPageProps) {
  const from = settings.start.slice(0, 4)
  const to = settings.end.slice(0, 4)
  const [era, eraTo] = [Number(from) - 2018, Number(to) - 2018]
  const lines = from === to ? [from.slice(0, 2), from.slice(2)] : [from, to]
  return (
    <Page accent={settings.accent}>
      <div className="showa-row showa-head">
        <Cell className="showa-side"><b>令和{era}年</b>REIWA {era}{from !== to && `–${eraTo}`}</Cell>
        <Cell className="showa-month"><b>日めくり</b></Cell>
        <Cell className="showa-side"><b>{dayCount}枚</b>{dayCount} DAYS</Cell>
      </div>

      <div className="showa-row showa-main showa-cover">
        <Cell className="showa-vertical">家内安全</Cell>
        <Cell className="showa-day showa-years">
          {lines.map((line, i) => <Numeral key={i} value={line} width={126} height={58} />)}
        </Cell>
        <Cell className="showa-vertical">商売繁盛</Cell>
      </div>

      <div className="showa-row showa-weekday">
        <Cell className="showa-band"><b>一日一枚</b><span>ONE PAGE A DAY</span></Cell>
      </div>

      <div className="showa-row showa-week">
        {WEEKDAYS.map((d, i) => (
          <Cell key={d} className={i === 0 ? 'showa-red' : i === 6 ? 'showa-blue' : ''}>{d}</Cell>
        ))}
      </div>

      <div className="showa-row showa-year">
        {Array.from({ length: 12 }, (_, i) => (
          <Cell key={i}><b>{i + 1}</b>{LONG_MONTHS.includes(i + 1) ? '大' : '小'}</Cell>
        ))}
      </div>

      <div className="showa-row showa-foot">
        <Cell className="showa-imprint">
          <b>JAPANESE DAILY<br />TEAR-OFF CALENDAR</b>
          <span>祝日・六曜・干支・旧暦・二十四節気・月齢・日の出入</span>
          Holidays · Rokuyō · Day signs · Lunar dates · Solar terms · Moon · Sun times
        </Cell>
        <Cell className="showa-memo"><Label jp="贈" en="WITH COMPLIMENTS" /><Lines /></Cell>
      </div>
    </Page>
  )
}
