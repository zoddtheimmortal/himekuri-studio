import type { MiniMonth } from '../../types'
import { Cell } from './parts'

const tone = (column: number, holiday = false) =>
  holiday || column === 0 ? 'showa-red' : column === 6 ? 'showa-blue' : undefined

export function MiniCalendar({ month }: { month: MiniMonth }) {
  return (
    <Cell className="showa-mini">
      <div className="showa-mini-head"><b>{month.month}月</b>{month.nameEn}</div>
      <div className="showa-mini-grid">
        {[...'日月火水木金土'].map((d, i) => <b key={d} className={tone(i)}>{d}</b>)}
        {month.cells.map((cell, i) => (
          <span key={i} className={cell?.today ? 'showa-today' : tone(i % 7, cell?.holiday)}>
            {cell?.today && <svg><rect width="100%" height="100%" /></svg>}
            <i>{cell?.day}</i>
          </span>
        ))}
      </div>
    </Cell>
  )
}
