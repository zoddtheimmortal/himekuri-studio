import type { MiniMonth } from '../../types'

export function MiniCalendar({ month }: { month: MiniMonth }) {
  return (
    <div className="wg-mini">
      {[...'日月火水木金土'].map((d, i) => <span key={d} className={i ? undefined : 'wg-mini-off'}>{d}</span>)}
      {month.cells.map((cell, i) => (
        <span key={i} className={cell?.today ? 'wg-mini-today' : cell?.holiday || i % 7 === 0 ? 'wg-mini-off' : undefined}>
          {cell?.today && <svg viewBox="-10 -10 20 20"><circle r="9.8" fill="var(--accent)" /></svg>}
          <i>{cell?.day}</i>
        </span>
      ))}
    </div>
  )
}
