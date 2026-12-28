import type { DayData } from '../../types'
import { moonPath } from '../shared'

export function MoonIcon({ moon }: { moon: DayData['moon'] }) {
  return (
    <svg viewBox="-11 -11 22 22" className="hk-moon">
      <circle r="10" fill="#fff" stroke="currentColor" strokeWidth="0.8" />
      <path d={moonPath(moon, 10)} fill="currentColor" />
    </svg>
  )
}
