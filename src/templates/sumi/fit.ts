// Brush sizes are in millimetres on an A4 page; the stylesheet scales them to the page height.
const LINE = 1.4
const FILL = 1.2
const MIN_SIZE = 2.65
const MIN_CAPTION = 2.4

// The proverb's box is always 50mm wide, so its A4 width is what remains once the tallest page has scaled the type up.
const PROVERB = { width: 45.7, height: 155 }
// Ems a column can lose at a line break. Longer text wraps anywhere, because phrases can lose far more.
const SLACK = 3.5
const EVENTS = { width: 27, height: 128 }

const ems = (text: string) => [...text].reduce((w, c) => w + (c < '\u2e80' ? 0.58 : 1.05), 0)

const area = ({ width, height }: { width: number; height: number }) => (width * height) / (LINE * FILL)

function cut(text: string, max: number) {
  const chars = [...text]
  let width = 0
  const end = chars.findIndex((c) => (width += ems(c)) > max)
  return end < 0 ? text : `${chars.slice(0, end).join('')}…`
}

// Short sayings stand in one column, two or three clauses take a stepped column each, and the rest wraps.
export function fitProverb(text: string) {
  const { width, height } = PROVERB
  const clauses = text.split(/(?<=[、。])/)
  const count = clauses.length
  const longest = Math.max(...clauses.map(ems))
  if (longest <= 12.7 && count <= 3) {
    return { size: Math.min(22, height / (longest + (count - 1) * 1.5), width / (count * LINE)), columns: clauses, phrases: true }
  }
  const total = ems(text)
  let size = height / (total / 2 + SLACK)
  if (total > 24) {
    size = 16
    while (size > MIN_SIZE && Math.ceil(total / (height / size - SLACK)) * size * LINE > width) size -= 0.2
  }
  return { size: Math.max(MIN_SIZE, Math.min(16, size)), columns: [cut(text, area(PROVERB) / MIN_SIZE ** 2)], phrases: total <= 24 }
}

export function fitEvents(events: string[]) {
  const { width, height } = EVENTS
  for (let size = 6.4; size > MIN_SIZE; size -= 0.2) {
    const columns = events.reduce((n, e) => n + Math.ceil((ems(e) * size * 1.1) / height), 0)
    if (columns * size * LINE <= width) return { size, events }
  }
  return { size: MIN_SIZE, events: [cut(events.join(' ・ '), area(EVENTS) / MIN_SIZE ** 2)] }
}

// `room` is the length, in ems, that still fits at full size.
export const fitCaption = (text: string, size: number, room: number) =>
  Math.max(MIN_CAPTION, size * Math.min(1, Math.sqrt(room / ems(text))))
