import type { CSSProperties } from 'react'
import type { CoverPageProps } from '../../types'
import { coverYears } from '../shared'
import { Cloth } from './Cloth'
import { Rule, TearStrip } from './parts'
import { PATTERNS } from './patterns'

// Six columns of 35mm by five rows, whose height follows the paper.
const PATCHES = [
  { month: 7, at: '1 / 1', rows: 2, cols: 2 },
  { month: 1, at: '1 / 3', rows: 1, cols: 2, reversed: true },
  { month: 5, at: '1 / 5', rows: 2, cols: 1 },
  { month: 11, at: '1 / 6', rows: 1, cols: 1 },
  { month: 2, at: '2 / 6', rows: 1, cols: 1 },
  { month: 4, at: '3 / 1', rows: 2, cols: 1, reversed: true },
  { month: 3, at: '3 / 2', rows: 1, cols: 1 },
  { month: 10, at: '3 / 5', rows: 1, cols: 2, reversed: true },
  { month: 12, at: '4 / 2', rows: 1, cols: 1, reversed: true },
  { month: 8, at: '4 / 5', rows: 2, cols: 2 },
  { month: 9, at: '5 / 1', rows: 1, cols: 2 },
  { month: 6, at: '5 / 3', rows: 1, cols: 2, reversed: true },
]

export function CoverPage({ settings, dayCount }: CoverPageProps) {
  return (
    <article className="wg-page" style={{ '--accent': settings.accent } as CSSProperties}>
      <TearStrip />
      <div className="wg-patchwork">
        {PATCHES.map(({ month, at, rows, cols, reversed }) => (
          <div key={month} style={{ gridArea: `${at} / span ${rows} / span ${cols}` }}>
            <Cloth month={month} width={cols * 35} height={rows * 50} reversed={reversed} />
          </div>
        ))}
        <div className="wg-title"><svg className="wg-frame"><rect width="100%" height="100%" /></svg><b>日めくり</b></div>
      </div>
      <div className="wg-imprint">
        <b>{coverYears(settings)}</b>
        <div>Japanese daily tear-off calendar<br />{dayCount} days in twelve traditional patterns</div>
      </div>
      <div className="wg-key">
        <Rule />
        {PATTERNS.map(({ jp, romaji }, i) => <div key={romaji}>{i + 1}月<b>{jp}</b>{romaji}</div>)}
      </div>
    </article>
  )
}
