import type { CSSProperties, ReactNode } from 'react'

export function Page({ accent, children }: { accent: string; children: ReactNode }) {
  return (
    <article className="showa-page" lang="ja" style={{ '--day': accent } as CSSProperties}>
      <div className="showa-tear">
        <span>切り取り線 · TEAR HERE</span>
        <svg><line x2="100%" /></svg>
      </div>
      <div className="showa-frame">
        <svg className="showa-frame-line"><rect width="100%" height="100%" /></svg>
        {children}
      </div>
    </article>
  )
}

// Neighbouring cells share an edge, so their strokes print on top of each other as one rule.
export function Cell({ className = '', children }: { className?: string; children?: ReactNode }) {
  return (
    <div className={`showa-cell ${className}`}>
      <svg className="showa-rule"><rect width="100%" height="100%" /></svg>
      {children}
    </div>
  )
}

export function Label({ jp, en }: { jp: string; en: string }) {
  return <div className="showa-label"><strong>{jp}</strong> {en}</div>
}

export function Lines() {
  return (
    <svg className="showa-lines">
      {Array.from({ length: 10 }, (_, i) => <line key={i} x2="100%" y1={`${i * 8 + 6}mm`} y2={`${i * 8 + 6}mm`} />)}
    </svg>
  )
}

// Dela Gothic One metrics, in 1/1000 em
const ADVANCE = [917, 588, 835, 881, 924, 884, 856, 777, 876, 856]
const DIGIT_HEIGHT = 736

// Fills its box: wide numbers are condensed, and the height follows the page.
export function Numeral({ value, width, height }: { value: string; width: number; height: number }) {
  const size = (height / DIGIT_HEIGHT) * 1000
  const natural = [...value].reduce((w, c) => w + ADVANCE[Number(c)], 0) * (size / 1000)
  return (
    <svg className="showa-numeral" viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" role="img" aria-label={value}>
      <text
        transform={`translate(${width / 2} ${height}) scale(${Math.min(1, width / natural)} 1)`}
        fontSize={size}
        textAnchor="middle"
        style={{ fontKerning: 'none' }}
      >
        {value}
      </text>
    </svg>
  )
}

interface FitProps { text: string; length: number; depth: number; max: number; className?: string }

// Largest type that fits `length` mm per line and `depth` mm of lines; text too long even at the minimum is cut.
export function Fit({ text, length, depth, max, className = '' }: FitProps) {
  const min = 2.4
  const em = (c: string) => (/[\p{Lu}\d]/u.test(c) ? 0.85 : c < '\u2000' ? 0.62 : 1)
  const ems = (s: string) => [...s].reduce((w, c) => w + em(c), 0)
  const fits = (s: string, size: number) =>
    Math.ceil((ems(s) * size) / (length * (ems(s) * size > length ? 0.9 : 1))) * size * 1.35 <= depth
  let size = max
  while (size > min && !fits(text, size)) size = Math.max(min, size - 0.2)
  let shown = text
  while (shown.length > 2 && !fits(shown, size)) shown = `${[...shown].slice(0, -2).join('').trimEnd()}…`
  return <div className={`showa-fit ${className}`} style={{ fontSize: `${size}mm` }}>{shown}</div>
}
