import type { Paper, PerSheet } from '../types'

export const PAPER_MM: Record<Paper, { w: number; h: number }> = {
  A4: { w: 210, h: 297 },
  Letter: { w: 215.9, h: 279.4 },
}

export const PAGE_WIDTH_MM = 210

export function sheetLayout(paper: Paper, perSheet: PerSheet) {
  const { w, h } = PAPER_MM[paper]
  const [sheetW, sheetH] = perSheet === 2 ? [h, w] : [w, h]
  const cols = perSheet === 1 ? 1 : 2
  const rows = perSheet === 4 ? 2 : 1
  const slotW = sheetW / cols
  const slotH = sheetH / rows
  const scale = slotW / PAGE_WIDTH_MM
  return { sheetW, sheetH, cols, rows, slotW, slotH, scale, pageH: slotH / scale }
}

export function stackOrder(pageCount: number, perSheet: PerSheet): (number | null)[][] {
  const sheetCount = Math.ceil(pageCount / perSheet)
  return Array.from({ length: sheetCount }, (_, s) =>
    Array.from({ length: perSheet }, (_, k) => {
      const page = k * sheetCount + s
      return page < pageCount ? page : null
    }),
  )
}
