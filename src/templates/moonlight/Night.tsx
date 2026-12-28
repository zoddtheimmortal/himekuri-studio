import { useId, type CSSProperties } from 'react'
import type { DayData } from '../../types'
import { Moon } from './Moon'

const STAR_SIZES = [0.7, 1.1, 1.7]

// One zero-length, round-capped stroke per star, grouped by size.
function starPaths(seed: number) {
  let n = seed
  const random = () => (n = (n * 16807) % 2147483647) / 2147483647
  random()
  random()
  const paths = STAR_SIZES.map(() => '')
  // One star in each cell of a 15 × 6 grid, kept off the cell edges so that no two touch.
  for (let i = 0; i < 90; i++) {
    const x = Math.round((i % 15 + 0.1 + random() * 0.8) * 22 - 165)
    const y = Math.round((Math.floor(i / 15) + 0.1 + random() * 0.8) * 25 - 100)
    const size = Math.floor(random() ** 2.2 * STAR_SIZES.length)
    if (Math.hypot(x, y) > 114) paths[size] += `M${x} ${y}h0`
  }
  return paths
}

export function Night({ moon, seed }: { moon: Pick<DayData['moon'], 'lit' | 'waxing'>; seed: number }) {
  const halo = useId()
  return (
    <svg className="ml-night" viewBox="-100 -100 200 200" style={{ '--halo': `${10 + moon.lit * 32}%` } as CSSProperties}>
      <radialGradient id={halo}>
        <stop offset="0.55" className="ml-halo" />
        <stop offset="1" className="ml-halo-end" />
      </radialGradient>
      <circle r="170" fill={`url(#${halo})`} />
      {starPaths(seed).map((d, i) => <path key={i} d={d} className="ml-stars" strokeWidth={STAR_SIZES[i]} />)}
      <Moon moon={moon} detail />
    </svg>
  )
}
