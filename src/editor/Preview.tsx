import { useRef } from 'react'
import type { ReactNode } from 'react'
import { useSize } from './useSize'
import './editor.css'

const PAGE_WIDTH_MM = 210
const PX_PER_MM = 96 / 25.4

export function Preview({ pageHeightMm, children }: { pageHeightMm: number; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const box = useSize(ref)

  const width = PAGE_WIDTH_MM * PX_PER_MM
  const height = pageHeightMm * PX_PER_MM
  const scale = Math.min(box.width / width, box.height / height)

  return (
    <div className="ed-preview" ref={ref}>
      <div className="ed-sheet" style={{ width: width * scale, height: height * scale }}>
        <div
          className="ed-page"
          style={{ width: `${PAGE_WIDTH_MM}mm`, height: `${pageHeightMm}mm`, transform: `scale(${scale})` }}
        >
          {children}
        </div>
      </div>
    </div>
  )
}
