import type { CSSProperties } from 'react'
import type { CoverPageProps } from '../../types'
import { coverYears } from '../shared'
import { eraYear, kanji } from './kanji'
import { Caption, Seal, TearStrip } from './parts'

export function CoverPage({ settings, dayCount }: CoverPageProps) {
  const from = Number(settings.start.slice(0, 4))
  const to = Number(settings.end.slice(0, 4))
  return (
    <article className="sumi-page sumi-cover" style={{ '--accent': settings.accent } as CSSProperties}>
      <TearStrip />
      <section className="sumi-scroll" lang="ja">
        <div className="sumi-cover-era">
          <p>{eraYear(from)}{to > from && 'より'}</p>
          {to > from && <p>{eraYear(to)}まで</p>}
        </div>
        <h1>日めくり</h1>
        <div className="sumi-cover-days">
          <p>一日一枚</p>
          <p>{kanji(dayCount)}日</p>
        </div>
        <Seal text="日暦" />
      </section>
      <Caption
        left={<><p><b>{dayCount} days</b></p><p>One page for each</p></>}
        centre={<><p className="sumi-en">Himekuri</p><p>A Japanese daily tear-off calendar</p></>}
        right={<div className="sumi-western">{coverYears(settings)}</div>}
      />
    </article>
  )
}
