// Ink top and bottom of each Yuji Boku glyph, in 1/1000 em above the baseline
const INK: Record<string, [number, number]> = {
  一: [457, 286], 二: [608, 71], 三: [676, 12], 四: [651, 36], 五: [724, -5],
  六: [716, 2], 七: [753, 0], 八: [665, 47], 九: [793, -43], 十: [799, -83],
}
const GAP = 95

// Sets a kanji numeral as a column spaced by its ink, as a calligrapher would, instead of in equal squares.
export function BrushNumeral({ value }: { value: string }) {
  let y = 0
  const glyphs = [...value].map((char, i) => {
    const [top, bottom] = INK[char]
    const baseline = y + top
    y += top - bottom + GAP
    return <text key={i} x="500" y={baseline} textAnchor="middle">{char}</text>
  })
  const height = y - GAP
  return (
    <svg className="sumi-numeral" viewBox={`0 0 1000 ${height}`} style={{ aspectRatio: `1000 / ${height}` }} role="img" aria-label={value}>
      {glyphs}
    </svg>
  )
}

const LATIN = /([!-\u024f\u2010-\u201f]+(?: +[!-\u024f\u2010-\u201f]+)*)/
const JAPANESE = /[\u3040-\u30ff\u3400-\u9fff]/

// Lays Latin words on their side, curly quotes included, and stands short numbers upright among kanji.
export function Vertical({ text }: { text: string }) {
  const japanese = JAPANESE.test(text)
  return text.split(LATIN).map((run, i) => {
    if (i % 2 === 0) return run
    const upright = japanese && /^[A-Z0-9]{1,2}$/.test(run)
    return <span key={i} className={upright ? 'sumi-upright' : 'sumi-sideways'}>{run}</span>
  })
}
