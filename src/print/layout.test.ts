import { describe, expect, it } from 'vitest'
import { sheetLayout, stackOrder } from './layout'

describe('stackOrder', () => {
  it('orders pages so each cut stack reads in sequence', () => {
    expect(stackOrder(5, 1)).toEqual([[0], [1], [2], [3], [4]])
    expect(stackOrder(5, 2)).toEqual([[0, 3], [1, 4], [2, null]])
    expect(stackOrder(8, 4)).toEqual([[0, 2, 4, 6], [1, 3, 5, 7]])
    expect(stackOrder(17, 8)[0]).toEqual([0, 3, 6, 9, 12, 15, null, null])
    expect(stackOrder(0, 4)).toEqual([])
  })
})

describe('sheetLayout', () => {
  it('sizes A4 and Letter sheets for each pages-per-sheet count', () => {
    expect(sheetLayout('A4', 2)).toMatchObject({ sheetW: 297, sheetH: 210, cols: 2, rows: 1, slotW: 148.5, slotH: 210 })
    expect(sheetLayout('Letter', 1).pageH).toBeCloseTo(271.8, 1)
    expect(sheetLayout('Letter', 2).pageH).toBeCloseTo(324.5, 1)
  })

  it('tiles four pages as a 2x2 portrait grid', () => {
    expect(sheetLayout('A4', 4)).toMatchObject({ sheetW: 210, sheetH: 297, cols: 2, rows: 2, slotW: 105, slotH: 148.5 })
  })

  it('tiles eight pages as a 4x2 landscape grid', () => {
    expect(sheetLayout('A4', 8)).toMatchObject({ sheetW: 297, sheetH: 210, cols: 4, rows: 2, slotW: 74.25, slotH: 105 })
    expect(sheetLayout('Letter', 8).pageH).toBeCloseTo(324.5, 1)
  })
})
