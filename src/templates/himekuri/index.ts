import type { Template } from '../../types'
import { CoverPage } from './CoverPage'
import { DailyPage } from './DailyPage'
import './himekuri.css'

export const himekuri: Template = { id: 'himekuri', name: 'Himekuri', DailyPage, CoverPage }
