import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { buildDay } from './calendar/buildDay'
import { rangeDays } from './calendar/dates'
import { CITIES } from './data/cities'
import { PROVERBS } from './data/proverbs'
import { DayPanel } from './editor/DayPanel'
import { EventsPanel } from './editor/EventsPanel'
import { Preview } from './editor/Preview'
import { downloadProject, parseProject } from './editor/projectFile'
import { SettingsPanel } from './editor/SettingsPanel'
import { useProject } from './editor/useProject'
import { sheetLayout } from './print/layout'
import { PrintView } from './print/PrintView'
import { getTemplate, TEMPLATES } from './templates'
import { TodayView } from './today/TodayView'
import type { DayOverride, Settings } from './types'
import './App.css'

function onHashChange(update: () => void) {
  window.addEventListener('hashchange', update)
  return () => window.removeEventListener('hashchange', update)
}

export default function App() {
  const showToday = useSyncExternalStore(onHashChange, () => location.hash === '#today')
  const [project, setProject] = useProject()
  const [page, setPage] = useState('cover')
  const [printing, setPrinting] = useState<'all' | 'test' | null>(null)
  const [importError, setImportError] = useState('')
  const fileInput = useRef<HTMLInputElement>(null)

  const { settings } = project
  const dates = rangeDays(settings.start, settings.end)
  const pages = settings.cover && dates.length ? ['cover', ...dates] : dates
  const index = Math.max(0, pages.indexOf(page))
  const current = pages[index]
  const day = current && current !== 'cover' ? buildDay(current, project, PROVERBS) : null

  const step = (delta: number) => setPage(pages[Math.min(pages.length - 1, Math.max(0, index + delta))])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (printing || showToday || e.altKey || e.ctrlKey || e.metaKey) return
      if (e.target instanceof HTMLElement && e.target.closest('input, select, textarea')) return
      if (e.key === 'ArrowLeft') step(-1)
      if (e.key === 'ArrowRight') step(1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const changeSettings = (patch: Partial<Settings>) =>
    setProject((p) => ({ ...p, settings: { ...p.settings, ...patch } }))

  const changeOverride = (iso: string, next: DayOverride | null) =>
    setProject((p) => {
      const overrides = { ...p.overrides }
      if (next) overrides[iso] = next
      else delete overrides[iso]
      return { ...p, overrides }
    })

  const importFile = async (file: File) => {
    try {
      const imported = parseProject(await file.text())
      setProject(() => imported)
      setImportError('')
    } catch (e) {
      setImportError(`Could not import ${file.name}: ${(e as Error).message}`)
    }
  }

  if (showToday) return <TodayView project={project} />

  if (printing) {
    return (
      <>
        <div className="app-overlay" role="status">
          {printing === 'test' ? 'Preparing a test sheet…' : `Preparing ${pages.length} pages…`}
        </div>
        <PrintView
          project={project}
          days={dates.map((iso) => buildDay(iso, project, PROVERBS))}
          testPage={printing === 'test' ? index : undefined}
          onDone={() => setPrinting(null)}
        />
      </>
    )
  }

  const { CoverPage, DailyPage } = getTemplate(settings.templateId)

  return (
    <div className="app">
      <header className="app-bar">
        <h1>
          日めくり <span>Himekuri Studio</span>
        </h1>
        <nav aria-label="Pages">
          <button type="button" aria-label="Previous page" disabled={index === 0} onClick={() => step(-1)}>
            ◀
          </button>
          <input
            type="date"
            aria-label="Go to date"
            min={settings.start}
            max={settings.end}
            value={day?.iso ?? ''}
            onChange={(e) => dates.includes(e.target.value) && setPage(e.target.value)}
          />
          <button type="button" aria-label="Next page" disabled={index >= pages.length - 1} onClick={() => step(1)}>
            ▶
          </button>
          <span>{day ? `Day ${dates.indexOf(day.iso) + 1} of ${dates.length}` : pages.length ? 'Cover' : 'No pages'}</span>
        </nav>
        <div className="app-actions">
          <a href="#today">Today</a>
          <button type="button" onClick={() => fileInput.current!.click()}>
            Import
          </button>
          <input
            ref={fileInput}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={(e) => {
              const file = e.target.files?.[0]
              e.target.value = ''
              if (file) void importFile(file)
            }}
          />
          <button type="button" onClick={() => downloadProject(project)}>
            Export JSON
          </button>
          <button
            type="button"
            disabled={!pages.length}
            onClick={() => {
              setPage(current)
              setPrinting('test')
            }}
          >
            Print test sheet
          </button>
          <button
            type="button"
            className="ed-primary"
            disabled={!pages.length}
            onClick={() => {
              setPage(current)
              setPrinting('all')
            }}
          >
            Export PDF
          </button>
        </div>
        <p className="app-hint">In the print dialog choose margins None and scale 100%. Pick Save as PDF, or your printer for a test sheet.</p>
        {importError && (
          <p className="app-error" role="alert">
            {importError}
          </p>
        )}
      </header>
      <aside>
        <SettingsPanel settings={settings} onChange={changeSettings} cities={CITIES} templates={TEMPLATES} />
      </aside>
      <main>
        {pages.length > 0 && (
          <Preview pageHeightMm={sheetLayout(settings.paper, settings.perSheet).pageH}>
            {day ? (
              <DailyPage day={day} settings={settings} />
            ) : (
              <CoverPage settings={settings} dayCount={dates.length} />
            )}
          </Preview>
        )}
      </main>
      <aside>
        {day && (
          <DayPanel
            key={day.iso}
            day={day}
            override={project.overrides[day.iso] ?? {}}
            onChange={(next) => changeOverride(day.iso, next)}
          />
        )}
        <EventsPanel
          events={project.events}
          defaultDate={day?.iso ?? settings.start}
          onChange={(events) => setProject((p) => ({ ...p, events }))}
        />
      </aside>
    </div>
  )
}
