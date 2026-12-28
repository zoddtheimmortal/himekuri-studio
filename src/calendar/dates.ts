const DAY = 86_400_000

export function toNum(iso: string): number {
  const [year, month, day] = iso.split('-').map(Number)
  return Date.UTC(year, month - 1, day) / DAY
}

export const toIso = (num: number): string => new Date(num * DAY).toISOString().slice(0, 10)

export function rangeDays(start: string, end: string): string[] {
  if (!start || !end) return []
  const first = toNum(start)
  return Array.from({ length: Math.max(0, toNum(end) - first + 1) }, (_, i) => toIso(first + i))
}
