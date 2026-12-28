const DIGITS = [...'〇一二三四五六七八九']
const UNITS: [number, string][] = [[10_000, '万'], [1000, '千'], [100, '百'], [10, '十']]

// 十 / 百 / 千 take no leading 一, but 万 does.
export function kanji(n: number): string {
  if (n < 10) return DIGITS[n]
  const [value, unit] = UNITS.find(([v]) => n >= v)!
  const count = Math.floor(n / value)
  const rest = n % value
  return (count > 1 || value === 10_000 ? kanji(count) : '') + unit + (rest ? kanji(rest) : '')
}

export const eraYear = (year: number) => `令和${kanji(year - 2018)}年`
