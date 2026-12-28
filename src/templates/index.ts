import type { Template } from '../types'
import { himekuri } from './himekuri'
import { moonlight } from './moonlight'
import { showa } from './showa'
import { sumi } from './sumi'
import { swiss } from './swiss'
import { wagara } from './wagara'

export const TEMPLATES: Template[] = [himekuri, showa, swiss, sumi, moonlight, wagara]

export const getTemplate = (id: string): Template => TEMPLATES.find((t) => t.id === id) ?? TEMPLATES[0]
