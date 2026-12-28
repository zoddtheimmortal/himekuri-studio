import type { CSSProperties } from 'react'
import type { CoverPageProps } from '../../types'
import { coverYears } from '../shared'
import { Numeral } from './Numeral'
import { Rules, TearStrip } from './parts'

export function CoverPage({ settings, dayCount }: CoverPageProps) {
  return (
    <article className="hk-page hk-cover" style={{ '--accent': settings.accent } as CSSProperties}>
      <TearStrip />
      <div className="hk-cover-title"><Rules />日めくり</div>
      <div className="hk-cover-count">
        <Numeral value={String(dayCount)} width={108} height={74} color="var(--accent)" />
      </div>
      <div className="hk-cover-foot">
        <div className="hk-cover-year">
          <Numeral value={coverYears(settings)} width={150} height={30} color="currentColor" />
        </div>
        <div className="hk-cover-name"><Rules />JAPANESE DAILY TEAR-OFF CALENDAR</div>
        <div className="hk-cover-features">Japanese holidays · 24 solar terms · Rokuyō daily luck · Moon phases</div>
      </div>
      <div className="hk-cover-tear">TEAR ONE PAGE OFF EVERY DAY OF THE YEAR</div>
    </article>
  )
}
