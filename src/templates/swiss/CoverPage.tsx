import type { CSSProperties } from 'react'
import type { CoverPageProps } from '../../types'
import { coverYears } from '../shared'
import { Numeral } from './Numeral'
import { TearStrip } from './parts'

export function CoverPage({ settings, dayCount }: CoverPageProps) {
  const years = coverYears(settings)
  const lines = years.length === 4 ? [years.slice(0, 2), years.slice(2)] : [years.slice(2, 4), years.slice(-2)]
  return (
    <article className="swiss-page swiss-cover" style={{ '--accent': settings.accent } as CSSProperties}>
      <TearStrip />
      <header className="swiss-row swiss-large">
        <div>Daily calendar<br />{years}</div>
        <div lang="ja">日めくり<br />{dayCount}日</div>
      </header>
      <Numeral lines={lines} color="var(--accent)" />
    </article>
  )
}
