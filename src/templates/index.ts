import type { Template } from '../types'
import { himekuri } from './himekuri'

export const TEMPLATES: Template[] = [himekuri]

export const getTemplate = (id: string): Template => TEMPLATES.find((t) => t.id === id) ?? TEMPLATES[0]
