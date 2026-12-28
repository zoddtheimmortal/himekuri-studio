import type { MiniMonth } from '../../types'

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S']

export function MiniCalendar({ month }: { month: MiniMonth }) {
  return (
    <div className={month.cells.length > 35 ? 'hk-mini hk-mini-six' : 'hk-mini'}>
      <div className="hk-mini-head">
        <b>{month.month}月</b> ({month.nameEn})
      </div>
      <div className="hk-mini-grid">
        {WEEKDAYS.map((d, i) => (
          <span key={i} className="hk-mini-dow">{d}</span>
        ))}
        {month.cells.map((cell, i) => (
          <span key={`c${i}`} className={!cell ? 'hk-mini-blank' : cell.today ? 'hk-mini-today' : undefined}>
            {(cell?.today || cell?.holiday) && (
              <svg viewBox="-10 -10 20 20">
                <circle r="9.3" fill={cell.today ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.2" />
              </svg>
            )}
            <i>{cell ? cell.day : '*'}</i>
          </span>
        ))}
      </div>
    </div>
  )
}
