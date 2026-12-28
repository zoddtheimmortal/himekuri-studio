import type { CSSProperties } from 'react'
import type { CoverPageProps } from '../../types'
import { coverYears } from '../shared'
import { Moon } from './Moon'
import { Night } from './Night'
import { Sky, TearStrip } from './parts'

const PHASES = Array.from({ length: 13 }, (_, i) => ({ lit: (1 - Math.cos((i * Math.PI) / 6)) / 2, waxing: i <= 6 }))

export function CoverPage({ settings, dayCount }: CoverPageProps) {
  const years = coverYears(settings)
  return (
    <article className="ml-page ml-cover" style={{ '--accent': settings.accent } as CSSProperties}>
      <Sky />
      <TearStrip />
      <section className="ml-hero">
        <Night moon={{ lit: 0.11, waxing: true }} seed={Number(settings.start.slice(0, 4))} />
        <div className={years.length > 4 ? 'ml-cover-year ml-cover-years' : 'ml-cover-year'}>{years}</div>
      </section>
      <section className="ml-cover-foot">
        <svg className="ml-cover-phases" viewBox="-6 -5 180 10">
          {PHASES.map((moon, i) => <g key={i} transform={`translate(${i * 14}) scale(0.045)`}><Moon moon={moon} /></g>)}
        </svg>
        <div className="ml-cover-title">月の日めくり</div>
        <div className="ml-cover-name">A JAPANESE DAILY CALENDAR</div>
        <div className="ml-cover-count">{dayCount} days, and the moon on every one of them</div>
      </section>
    </article>
  )
}
