import { useEffect, useState } from 'react'
import { defaultProject } from '../defaults'
import type { Project } from '../types'
import { parseProject } from './projectFile'

const KEY = 'himekuri-project'

export function loadProject(): Project {
  try {
    const stored = localStorage.getItem(KEY)
    if (stored) return parseProject(stored)
  } catch {
    // storage is blocked or holds something unreadable
  }
  return defaultProject()
}

export function useProject(): [Project, (update: (p: Project) => Project) => void] {
  const [project, setProject] = useState(loadProject)

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(project))
    } catch {
      // storage is blocked or full: keep working in memory
    }
  }, [project])

  return [project, setProject]
}
