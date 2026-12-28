import type { Template } from '../../types'
import { CoverPage } from './CoverPage'
import { DailyPage } from './DailyPage'
import './himekuri.css'

export const himekuri: Template = { id: 'himekuri', name: 'Himekuri', accent: '#B0002D', DailyPage, CoverPage }
