import { useEffect, useState } from 'react'
import type { PerSheet } from '../types'
import { GRID } from './layout'
import './stacking.css'

const W = 26
const H = 36
const CENTRE = { x: 80, y: 60 }
const GAP = 14
const TINTS = ['#f8cdd0', '#fbe3b0', '#cfe6c9', '#c9dcf2', '#dfd0f2', '#fbd3ba', '#c5e8e2', '#ebe7ae']
const VIEW: Record<PerSheet, string> = { 1: '', 2: '38 27 84 66', 4: '28 10 104 100', 8: '2 -5 156 130' }
const CUT_S = 0.7
const STACK_S = 0.35

const cutTime = (perSheet: PerSheet) => (GRID[perSheet].cols + GRID[perSheet].rows - 2) * CUT_S + 0.3

const stepMs = (perSheet: PerSheet, step: number) =>
  [1800, cutTime(perSheet) * 1000 + 1600, perSheet * STACK_S * 1000 + 1600, 2600][step]

const captions = (perSheet: PerSheet) => [
  'Print single-sided. Keep the sheets in order, first sheet on top.',
  'Cut the whole stack at once along the edge marks.',
  `Stack the piles in number order: 1 on top, ${perSheet} at the bottom.`,
  'Done! The days are in order, with any blanks at the back.',
]

function pilePosition(k: number, perSheet: PerSheet, step: number) {
  const { cols, rows } = GRID[perSheet]
  if (step < 2) {
    const gap = step === 1 ? GAP : 0
    return {
      x: CENTRE.x - W / 2 + ((k % cols) - (cols - 1) / 2) * (W + gap),
      y: CENTRE.y - H / 2 + (Math.floor(k / cols) - (rows - 1) / 2) * (H + gap),
    }
  }
  const offset = step === 2 ? 12 : 3
  return { x: CENTRE.x - W / 2, y: CENTRE.y - (H + offset * (perSheet - 1)) / 2 + k * offset }
}

function Face({ step }: { step: number }) {
  const happy = step === 3
  return (
    <g fill="none" stroke="#1a1a1a" strokeWidth="1" strokeLinecap="round">
      <path d={happy ? 'M7.5 15q1.5-2 3 0M15.5 15q1.5-2 3 0' : 'M9 14v1M17 14v1'} />
      {step === 1 ? <circle cx="13" cy="19" r="1.3" /> : <path d={happy ? 'M10.5 17.5q2.5 4 5 0' : 'M11 18q2 1.8 4 0'} />}
      <path d="M5.5 18h1.5M19 18h1.5" stroke="#e58a94" strokeWidth="1.6" />
    </g>
  )
}

function Scissors({ x, y, angle, shown, delay }: { x: number; y: number; angle: number; shown: boolean; delay: number }) {
  return (
    <g className="stack-scissors" style={{ transform: `translate(${x}px, ${y}px)`, opacity: shown ? 1 : 0, transitionDelay: `${delay}s` }}>
      <g transform={`rotate(${angle})`} fill="#fff" stroke="#1a1a1a" strokeWidth="1.3" strokeLinecap="round">
        <path d="M-2.2-7 2 4M2.2-7-2 4" />
        <circle cx="-3" cy="-9" r="2.4" />
        <circle cx="3" cy="-9" r="2.4" />
      </g>
    </g>
  )
}

function Scene({ perSheet, step }: { perSheet: PerSheet; step: number }) {
  const { cols, rows } = GRID[perSheet]
  const width = cols * W
  const height = rows * H
  const left = CENTRE.x - width / 2
  const top = CENTRE.y - height / 2
  const cutting = step === 1
  const partDelay = cutting ? cutTime(perSheet) : 0
  return (
    <svg viewBox={VIEW[perSheet]} className="stack-scene" aria-hidden="true">
      <g className="stack-sheet" style={{ opacity: step === 0 ? 1 : 0, transitionDelay: `${partDelay}s` }}>
        {[4, 2].map((d) => (
          <rect key={d} x={left + d} y={top + d} width={width} height={height} fill="#fff" stroke="#1a1a1a" strokeWidth="0.7" />
        ))}
      </g>
      {Array.from({ length: perSheet }, (_, i) => perSheet - 1 - i).map((k) => {
        const { x, y } = pilePosition(k, perSheet, step)
        const delay = step === 2 ? (perSheet - 1 - k) * STACK_S : partDelay
        return (
          <g key={k} className="stack-pile" style={{ transform: `translate(${x}px, ${y}px)`, transitionDelay: `${delay}s` }}>
            {[2, 1, 0].map((layer) => (
              <rect
                key={layer}
                y={step === 0 ? 0 : layer * 1.1}
                width={W}
                height={H}
                fill={TINTS[k]}
                stroke="#1a1a1a"
                strokeWidth="0.7"
              />
            ))}
            <path d={`M2 5H${W - 2}`} stroke="#1a1a1a" strokeWidth="0.6" strokeDasharray="0.6 1.4" />
            <Face step={step} />
            <text x={W / 2} y="33.5" textAnchor="middle" fontSize="9" fontWeight="800" fill="#1a1a1a">{k + 1}</text>
          </g>
        )
      })}
      {Array.from({ length: cols - 1 }, (_, i) => {
        const fromCentre = i + 1 - cols / 2
        return (
          // The cut follows the gap as the piles move apart.
          <g key={i} className="stack-pile" style={{ transform: `translate(${cutting ? fromCentre * GAP : 0}px, 0px)`, transitionDelay: `${partDelay}s` }}>
            <path className="stack-cut" style={{ opacity: step < 2 ? 1 : 0 }} d={`M${CENTRE.x + fromCentre * W} ${top - 6}v${height + 12}`} />
            <Scissors x={CENTRE.x + fromCentre * W} y={cutting ? top + height + 4 : top - 4} angle={0} shown={cutting} delay={cutting ? i * CUT_S : 0} />
          </g>
        )
      })}
      {rows === 2 && (
        <>
          <path className="stack-cut" style={{ opacity: step < 2 ? 1 : 0 }} d={`M${left - 6} ${CENTRE.y}h${width + 12}`} />
          <Scissors x={cutting ? left + width + 6 : left - 4} y={CENTRE.y} angle={-90} shown={cutting} delay={cutting ? (cols - 1) * CUT_S : 0} />
        </>
      )}
      <g className="stack-done" style={{ opacity: step === 3 ? 1 : 0, transitionDelay: step === 3 ? '0.6s' : '0s' }}>
        <rect x={CENTRE.x - 6} y={pilePosition(0, perSheet, 3).y - 2.5} width="12" height="5" rx="1" fill="#1a1a1a" />
        {[[52, 38], [108, 34], [112, 74], [49, 78]].map(([x, y]) => (
          <path key={x} transform={`translate(${x} ${y})`} d="M0-5Q.8-.8 5 0 .8.8 0 5-.8.8-5 0-.8-.8 0-5Z" fill="#e9a820" />
        ))}
      </g>
    </svg>
  )
}

export function StackingAnimation({ perSheet }: { perSheet: PerSheet }) {
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    if (!playing) return
    const timer = setTimeout(() => setStep((step + 1) % 4), stepMs(perSheet, step))
    return () => clearTimeout(timer)
  }, [perSheet, playing, step])

  return (
    <div className="stack-live">
      <Scene perSheet={perSheet} step={step} />
      <ol>
        {captions(perSheet).map((text, i) => (
          <li key={i} className={i === step ? 'stack-current' : undefined}>{text}</li>
        ))}
      </ol>
      <button type="button" onClick={() => setPlaying(!playing)}>
        {playing ? 'Pause' : 'Play'}
      </button>
    </div>
  )
}

export function StackingGuide({ perSheet }: { perSheet: PerSheet }) {
  return (
    <div className="stack-guide">
      <h2>How to put your calendar together</h2>
      <p>Set this sheet aside first. It is not part of the calendar.</p>
      <ol style={{ gridTemplateColumns: `repeat(${perSheet === 4 ? 2 : 4}, 1fr)` }}>
        {captions(perSheet).map((text, i) => (
          <li key={i}>
            <Scene perSheet={perSheet} step={i} />
            <span><b>{i + 1}</b> {text}</span>
          </li>
        ))}
      </ol>
      <p>Dates on one sheet are not consecutive. That is what puts them in order once the piles are stacked.</p>
    </div>
  )
}
