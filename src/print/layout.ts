import type { Paper, PerSheet } from '../types'

export const PAPER_MM: Record<Paper, { w: number; h: number }> = {
  A4: { w: 210, h: 297 },
  Letter: { w: 215.9, h: 279.4 },
}

export const PAGE_WIDTH_MM = 210

export const GRID: Record<PerSheet, { cols: number; rows: number }> = {
  1: { cols: 1, rows: 1 },
  2: { cols: 2, rows: 1 },
  4: { cols: 2, rows: 2 },
  8: { cols: 4, rows: 2 },
}

export function sheetLayout(paper: Paper, perSheet: PerSheet) {
  const { w, h } = PAPER_MM[paper]
  const { cols, rows } = GRID[perSheet]
  const [sheetW, sheetH] = cols > rows ? [h, w] : [w, h]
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
