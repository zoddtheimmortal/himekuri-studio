import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, PointerEvent } from 'react'
import { buildDay } from '../calendar/buildDay'
import { toIso, toNum } from '../calendar/dates'
import { PROVERBS } from '../data/proverbs'
import { MAX_DATE } from '../defaults'
import { useSize } from '../editor/useSize'
import { Face } from '../print/Stacking'
import { TINTS } from '../print/tints'
import { getTemplate } from '../templates'
import type { DayData, Project } from '../types'
import { playRip } from './ripSound'
import { afterTear, dayLabel, localIso, openingDay, parseTearState } from './tearState'
import type { TornPage } from './tearState'
import './today.css'

const KEY = 'himekuri-today'
const MM = 96 / 25.4
const PAGE = { width: 210 * MM, height: 297 * MM }
const TEAR_Y = 20.4 * MM
const RIP_ANGLE = 13

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const clampDate = (iso: string) => (iso > MAX_DATE ? MAX_DATE : iso)
const localToday = () => clampDate(localIso(new Date()))

function loadState() {
  try {
    return parseTearState(localStorage.getItem(KEY))
  } catch {
    return parseTearState(null)
  }
}

function useToday() {
  const [today, setToday] = useState(localToday)
  useEffect(() => {
    const update = () => setToday(localToday())
    const timer = setInterval(update, 30_000)
    document.addEventListener('visibilitychange', update)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', update)
    }
  }, [])
  return today
}

const ragged = (depth: number) =>
  Array.from({ length: 71 }, (_, i) => `${((i / 70) * PAGE.width).toFixed(1)}px ${(TEAR_Y + Math.sin(i * 12.9) * 1.1 + Math.sin(i * 4.1) * 0.9 + depth).toFixed(1)}px`)

const SHEET_CLIP = `polygon(${ragged(0).join(',')}, 100% 100%, 0 100%)`
const STUB_CLIP = `polygon(0 ${TEAR_Y - 2}px, 100% ${TEAR_Y - 2}px, ${ragged(4).reverse().join(',')})`

interface Drag {
  startX: number
  startY: number
  side: 1 | -1
  lever: number
  free: { x: number; y: number } | null
}

interface Loose { serial: number; iso: string; id: number }

function pose(sheet: HTMLElement, side: 1 | -1, angle: number, x = 0, y = 0) {
  sheet.style.transformOrigin = `${side === 1 ? 0 : PAGE.width}px ${TEAR_Y}px`
  sheet.style.transform = `translate(${x}px, ${y}px) rotate(${side * angle}deg)`
  sheet.classList.add('today-tearing')
}

function Buddy({ page, hop }: { page: TornPage; hop: boolean }) {
  return (
    <svg viewBox="-1 -1 28 38" className={hop ? 'today-buddy today-hop' : 'today-buddy'} style={{ rotate: `${((page.id * 37) % 15) - 7}deg` }}>
      <rect width="26" height="36" rx="1" fill={TINTS[page.id % TINTS.length]} stroke="#1a1a1a" strokeWidth="0.9" />
      <Face step={3} />
      <text x="13" y="33" textAnchor="middle" fontSize="9" fontWeight="800" fill="#1a1a1a">{Number(page.iso.slice(8))}</text>
    </svg>
  )
}

export function TodayView({ project }: { project: Project }) {
  const today = useToday()
  const [state, setState] = useState(loadState)
  const [top, setTop] = useState(() => ({ serial: 0, iso: openingDay(state, today) }))
  const [loose, setLoose] = useState<Loose[]>([])
  const [landed, setLanded] = useState(0)
  const [busy, setBusy] = useState(false)
  const stage = useRef<HTMLDivElement>(null)
  const pad = useRef<HTMLDivElement>(null)
  const pile = useRef<HTMLDivElement>(null)
  const sheet = useRef<HTMLDivElement>(null)
  const drag = useRef<Drag | null>(null)
  const box = useSize(stage)
  const scale = Math.min(box.width / PAGE.width, box.height / PAGE.height)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state))
    } catch {
      // storage is blocked or full: the pile just won't be remembered
    }
  }, [state])

  const { settings } = project
  const { DailyPage } = getTemplate(settings.templateId)
  const nextIso = toIso(toNum(top.iso) + 1)
  const lastPage = top.iso >= MAX_DATE
  const day = buildDay(top.iso, project, PROVERBS)

  const rip = () => {
    if (state.sound) playRip()
  }

  const fall = async (el: HTMLElement) => {
    if (reducedMotion()) {
      await el.animate({ opacity: [1, 0] }, { duration: 250, fill: 'forwards' }).finished
      return
    }
    const from = new DOMMatrix(getComputedStyle(el).transform)
    const angle = (Math.atan2(from.b, from.a) * 180) / Math.PI
    const side = Math.sign(angle) || 1
    const originX = parseFloat(el.style.transformOrigin)
    const padBox = pad.current!.getBoundingClientRect()
    const target = pile.current!.getBoundingClientRect()
    const x = (target.left + target.width / 2 - padBox.left) / scale - originX
    const y = (target.top + target.height / 2 - padBox.top) / scale - TEAR_Y
    const at = (tx: number, ty: number, r: number, s: number) => `translate(${tx}px, ${ty}px) rotate(${r}deg) scale(${s})`
    await el.animate(
      [
        { transform: at(from.e, from.f, angle, 1), easing: 'ease-in-out' },
        { transform: at(from.e - side * 50, from.f + 110, angle - side * 20, 0.86), offset: 0.3, easing: 'ease-in-out' },
        { transform: at(from.e + (x - from.e) * 0.35 + side * 40, from.f + (y - from.f) * 0.45, angle + side * 8, 0.55), offset: 0.62, easing: 'ease-in' },
        { transform: at(x, y, side * 24, 0.06), opacity: 1 },
      ],
      { duration: 1150, fill: 'forwards' },
    ).finished
  }

  const release = (el: HTMLElement) => {
    const page = { ...top, id: state.torn + 1 }
    setState((s) => afterTear(s, page.iso, today))
    setLoose((l) => [...l, page])
    setTop({ serial: top.serial + 1, iso: nextIso })
    void fall(el).then(() => {
      setLoose((l) => l.filter((p) => p.serial !== page.serial))
      setLanded(page.id)
    })
  }

  const tearOff = async () => {
    const el = sheet.current
    if (!el || busy || drag.current || lastPage) return
    if (!reducedMotion()) {
      setBusy(true)
      const side = top.serial % 2 ? -1 : 1
      pose(el, side, RIP_ANGLE)
      rip()
      await el.animate({ transform: ['none', el.style.transform] }, { duration: 340, easing: 'ease-in' }).finished
      setBusy(false)
    } else rip()
    release(el)
  }

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (busy || lastPage || drag.current || e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    const x = (e.clientX - pad.current!.getBoundingClientRect().left) / scale
    const side = x > PAGE.width / 2 ? 1 : -1
    drag.current = { startX: e.clientX, startY: e.clientY, side, lever: side === 1 ? x : PAGE.width - x, free: null }
  }

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d) return
    const pull = Math.max(0, e.clientY - d.startY) / scale
    const angle = (Math.atan2(pull, d.lever) * 180) / Math.PI
    if (!d.free && angle >= RIP_ANGLE) {
      d.free = { x: e.clientX, y: e.clientY }
      rip()
    }
    if (d.free) pose(e.currentTarget, d.side, RIP_ANGLE, (e.clientX - d.free.x) / scale, (e.clientY - d.free.y) / scale)
    else if (pull) pose(e.currentTarget, d.side, angle)
  }

  const onPointerEnd = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d) return
    drag.current = null
    const el = e.currentTarget
    if (d.free) {
      release(el)
      return
    }
    const from = el.style.transform
    el.style.transform = ''
    if (!from) return
    el.animate({ transform: [from, 'none'] }, { duration: reducedMotion() ? 0 : 420, easing: 'cubic-bezier(0.3, 1.6, 0.5, 1)' }).onfinish = () => {
      if (!drag.current) el.classList.remove('today-tearing')
    }
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return
      if (e.key === 'Escape') location.hash = ''
      if (e.key !== ' ' || e.repeat || (e.target as HTMLElement).closest('button, a')) return
      e.preventDefault()
      void tearOff()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const pages: { serial: number; iso: string; role: 'next' | 'top' | 'loose' }[] = [
    ...(lastPage ? [] : [{ serial: top.serial + 1, iso: nextIso, role: 'next' as const }]),
    { ...top, role: 'top' },
    ...loose.map((p) => ({ ...p, role: 'loose' as const })),
  ]
  const label = dayLabel(top.iso, today)
  const onPile = state.pile.filter((p) => !loose.some((l) => l.id === p.id))

  return (
    <div className="today">
      <header className="today-bar">
        <a href="#">← Editor</a>
        <p aria-live="polite">
          <b>{label}</b> <span>{longDate(day)}</span>
        </p>
        <button type="button" aria-pressed={state.sound} onClick={() => {
          if (!state.sound) playRip()
          setState((s) => ({ ...s, sound: !s.sound }))
        }}>
          Sound {state.sound ? 'on' : 'off'}
        </button>
      </header>

      <main className="today-stage" ref={stage}>
        {scale > 0 && (
          <div className="today-pad" ref={pad} style={{ width: PAGE.width * scale, height: PAGE.height * scale }}>
            <div className="today-scaled" style={{ width: PAGE.width, height: PAGE.height, transform: `scale(${scale})` }}>
              <div className="today-thickness" />
              {pages.map(({ serial, iso, role }) => (
                <div
                  key={serial}
                  ref={role === 'top' ? sheet : undefined}
                  className={`today-sheet today-${role}`}
                  aria-hidden={role !== 'top'}
                  onPointerDown={role === 'top' ? onPointerDown : undefined}
                  onPointerMove={role === 'top' ? onPointerMove : undefined}
                  onPointerUp={role === 'top' ? onPointerEnd : undefined}
                  onPointerCancel={role === 'top' ? onPointerEnd : undefined}
                >
                  <div className="today-cut" style={{ '--cut': SHEET_CLIP } as CSSProperties}>
                    <DailyPage day={buildDay(iso, project, PROVERBS)} settings={settings} />
                  </div>
                  {iso < today && role !== 'next' && <div className="today-tag">Tear me off!</div>}
                </div>
              ))}
              {top.serial > 0 && <div className="today-stub"><div style={{ clipPath: STUB_CLIP }} /></div>}
              <div className="today-clip" />
            </div>
          </div>
        )}
      </main>

      <footer className="today-foot">
        <div className="today-actions">
          <button type="button" className="today-primary" disabled={lastPage} onClick={() => void tearOff()}>
            Tear off
          </button>
          {top.iso > today && (
            <button type="button" onClick={() => setTop({ serial: top.serial + 2, iso: today })}>
              Back to today
            </button>
          )}
        </div>
        <div className="today-pile">
          <div ref={pile} aria-hidden="true">
            {onPile.map((p) => <Buddy key={p.id} page={p} hop={p.id === landed} />)}
          </div>
          <span>{state.torn ? `${state.torn} torn off` : 'Drag the page down'}</span>
        </div>
      </footer>
    </div>
  )
}

function longDate({ weekdayEn, day, monthEn, year }: DayData) {
  const name = (s: string) => s[0] + s.slice(1).toLowerCase()
  return `${name(weekdayEn)} ${day} ${name(monthEn)} ${year}`
}
