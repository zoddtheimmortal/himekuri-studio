import type { ReactNode } from 'react'
import type { DayData } from '../../types'
import { moonPath } from '../shared'

export function TearStrip() {
  return (
    <div className="sumi-tear">
      一日一枚 · Tear off one page a day
      <svg><line x2="100%" /></svg>
    </div>
  )
}

export function Seal({ text }: { text: string }) {
  return (
    <svg className="sumi-seal" viewBox="0 0 120 196" role="img" aria-label={text}>
      <path d="M7 4 38 2.5 71 4.5 113 3 117.5 9 116 52 118 97 116.5 121 118 160 116 189 109 193.5 74 192 70 194.5 41 193 10 194 3 188 4.5 149 2 118 4 71 2.5 33 3.5 9Z" />
      <text x="60" y="87" textAnchor="middle">{text[0]}</text>
      <text x="60" y="176" textAnchor="middle">{text[1]}</text>
    </svg>
  )
}

export function HolidayMark() {
  return (
    <svg className="sumi-mark" viewBox="0 0 80 80" role="img" aria-label="祝">
      <path d="M8 3 42 2 73 4 78 10 76.5 43 78 72 72 77 38 78 7 76.5 2 70 3.5 37 2 9Z" />
      <text x="40" y="63" textAnchor="middle">祝</text>
    </svg>
  )
}

export function Moon({ moon }: { moon: DayData['moon'] }) {
  return (
    <svg className="sumi-moon" viewBox="-10.5 -10.5 21 21">
      <circle r="10" />
      <path d={moonPath(moon, 9.55)} />
    </svg>
  )
}

export function Caption({ left, centre, right }: { left: ReactNode; centre: ReactNode; right: ReactNode }) {
  return (
    <footer className="sumi-caption">
      <div className="sumi-caption-left">{left}</div>
      <div className="sumi-caption-centre">{centre}</div>
      <div className="sumi-caption-right">{right}</div>
    </footer>
  )
}
