// Inter Tight Bold metrics, in 1/1000 em
const ADVANCE = [655, 399, 597, 627, 645, 614, 630, 551, 631, 630]
const LEFT_BEARING = [34, 29, 35, 36, 32, 45, 34, 21, 34, 34]
const DIGIT_HEIGHT = 728
const TRACKING = -40

const SIZE = 162
const LINE = (DIGIT_HEIGHT * SIZE) / 1000
const LEADING = LINE + 7

// How far the last line runs off the page, in mm. With a 4mm printer margin on top,
// the bottom strokes of 2, 3, 5, 6, 8, 9 and 0 are still partly there.
const CROP = 10

// x of each digit, with the ink of the first one exactly on the left margin.
function positions(line: string) {
  let x = -LEFT_BEARING[Number(line[0])]
  return [...line].map((d) => {
    const at = x
    x += ADVANCE[Number(d)] + TRACKING
    return (at * SIZE) / 1000
  })
}

export function Numeral({ lines, color }: { lines: string[]; color: string }) {
  const height = LINE + (lines.length - 1) * LEADING - CROP
  return (
    <svg className="swiss-numeral" viewBox={`0 0 190 ${height}`} preserveAspectRatio="xMinYMax" role="img" aria-label={lines.join(' ')}>
      {lines.map((line, i) => (
        <text key={i} x={positions(line).join(' ')} y={LINE + i * LEADING} fontSize={SIZE} fill={color}>{line}</text>
      ))}
    </svg>
  )
}
