import '@fontsource/yuji-boku/400.css'
import '@fontsource/shippori-mincho-b1/500.css'
import type { Template } from '../../types'
import { CoverPage } from './CoverPage'
import { DailyPage } from './DailyPage'
import './sumi.css'

export const sumi: Template = { id: 'sumi', name: 'Sumi Ink', accent: '#B3261E', DailyPage, CoverPage }
