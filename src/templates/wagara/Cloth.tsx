import { PATTERNS, repeatTile, UNITS } from './patterns'

interface ClothProps { month: number; width: number; height: number; reversed?: boolean }

const cache = new Map<string, { line?: string; fill?: string }>()

function paths({ month, width, height }: ClothProps) {
  const key = `${month}/${width}/${height}`
  const cached = cache.get(key)
  if (cached) return cached
  const pattern = PATTERNS[month - 1]
  const made = {
    line: pattern.line && repeatTile(pattern, pattern.line, width, height),
    fill: pattern.fill && repeatTile(pattern, pattern.fill, width, height),
  }
  cache.set(key, made)
  return made
}

// A length of patterned cloth, sized in millimetres. A box shorter than `height` crops the bottom.
// The outline is a selvedge: it closes the edge where the pattern runs into white paper.
export function Cloth(props: ClothProps) {
  const { month, width, height, reversed } = props
  const { line, fill } = paths(props)
  const [ground, dye] = reversed ? ['#fff', 'var(--accent)'] : ['var(--accent)', '#fff']
  return (
    <svg className="wg-cloth" aria-hidden="true">
      <svg viewBox={`0 0 ${width * UNITS} ${height * UNITS}`} preserveAspectRatio="xMidYMin slice">
        <rect width="100%" height="100%" fill={ground} />
        {line && (
          <path d={line} fill="none" stroke={dye} strokeWidth={PATTERNS[month - 1].weight! * UNITS} strokeLinecap="square" />
        )}
        {fill && <path d={fill} fill={dye} />}
      </svg>
      <rect width="100%" height="100%" />
    </svg>
  )
}
