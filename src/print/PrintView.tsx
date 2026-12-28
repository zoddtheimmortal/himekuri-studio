import { useEffect, useEffectEvent, type ReactNode } from 'react'
import { getTemplate } from '../templates'
import type { DayData, Project } from '../types'
import { PAGE_WIDTH_MM, sheetLayout, stackOrder } from './layout'
import { StackingGuide } from './Stacking'
import './print.css'

const TICK_MM = 5
const TICK_THICKNESS_MM = 0.2
// Browsers round the paper height down, and a sheet even slightly taller spills onto the next page.
const PAGE_ROUNDING_MM = 0.2

const nextFrame = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))

type Layout = ReturnType<typeof sheetLayout>

function cutTicks({ sheetW, sheetH, cols, rows, slotW, slotH }: Layout) {
  const ticks: ReactNode[] = []
  for (let c = 1; c < cols; c++) {
    for (const top of [0, sheetH - TICK_MM]) {
      ticks.push(
        <div
          key={`v${c}-${top}`}
          className="print-tick"
          style={{ left: `${c * slotW - TICK_THICKNESS_MM / 2}mm`, top: `${top}mm`, width: `${TICK_THICKNESS_MM}mm`, height: `${TICK_MM}mm` }}
        />,
      )
    }
  }
  for (let r = 1; r < rows; r++) {
    for (const left of [0, sheetW - TICK_MM]) {
      ticks.push(
        <div
          key={`h${r}-${left}`}
          className="print-tick"
          style={{ top: `${r * slotH - TICK_THICKNESS_MM / 2}mm`, left: `${left}mm`, width: `${TICK_MM}mm`, height: `${TICK_THICKNESS_MM}mm` }}
        />,
      )
    }
  }
  return ticks
}

function Ruler() {
  return (
    <div className="print-ruler">
      <svg viewBox="0 0 50 3.4">
        <path d="M0 0V3M10 1V3M20 1V3M30 1V3M40 1V3M50 0V3M0 3H50" />
      </svg>
      This line should be exactly 5 cm. If not, set the print scale to 100%.
    </div>
  )
}

interface Props {
  project: Project
  days: DayData[]
  testPage?: number
  onDone: () => void
}

// With `testPage`, prints only the sheet that page is on, plus a ruler.
export function PrintView({ project, days, testPage, onDone }: Props) {
  const { settings } = project
  const { CoverPage, DailyPage } = getTemplate(settings.templateId)
  const layout = sheetLayout(settings.paper, settings.perSheet)
  const pages: ReactNode[] = [
    ...(settings.cover ? [<CoverPage key="cover" settings={settings} dayCount={days.length} />] : []),
    ...days.map((day) => <DailyPage key={day.iso} day={day} settings={settings} />),
  ]
  const allSheets = stackOrder(pages.length, settings.perSheet)
  const testing = testPage !== undefined
  const sheets = testing ? [allSheets[testPage % allSheets.length]] : allSheets
  const sheetSize = { width: `${layout.sheetW}mm`, height: `${layout.sheetH - PAGE_ROUNDING_MM}mm` }
  const finish = useEffectEvent(onDone)

  useEffect(() => {
    let cancelled = false
    const onAfterPrint = () => finish()
    window.addEventListener('afterprint', onAfterPrint)
    // Fonts only start loading once the pages have been laid out, so wait a frame before checking.
    nextFrame()
      .then(() => document.fonts.ready)
      .then(nextFrame)
      .then(() => {
        if (!cancelled) window.print()
      })
    return () => {
      cancelled = true
      window.removeEventListener('afterprint', onAfterPrint)
    }
  }, [])

  return (
    <>
      <style>{`@page { size: ${layout.sheetW}mm ${layout.sheetH}mm; margin: 0 }`}</style>
      {settings.perSheet > 1 && !testing && (
        <div className="print-sheet" style={{ ...sheetSize, breakAfter: 'page' }}>
          <StackingGuide perSheet={settings.perSheet} />
        </div>
      )}
      {sheets.map((sheet, s) => (
        <div
          key={s}
          className="print-sheet"
          style={{
            ...sheetSize,
            breakAfter: s < sheets.length - 1 ? 'page' : 'auto',
          }}
        >
          {sheet.map((page, k) => (
            <div
              key={k}
              className="print-slot"
              style={{
                left: `${(k % layout.cols) * layout.slotW}mm`,
                top: `${Math.floor(k / layout.cols) * layout.slotH}mm`,
                width: `${layout.slotW}mm`,
                height: `${layout.slotH}mm`,
              }}
            >
              {page !== null && (
                <div
                  className="print-page"
                  style={{
                    width: `${PAGE_WIDTH_MM}mm`,
                    height: `${layout.pageH}mm`,
                    transform: `scale(${layout.scale})`,
                  }}
                >
                  {pages[page]}
                </div>
              )}
            </div>
          ))}
          {cutTicks(layout)}
          {testing && <Ruler />}
        </div>
      ))}
    </>
  )
}
