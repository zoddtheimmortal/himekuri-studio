import '@fontsource/kaisei-tokumin/500.css'
import '@fontsource/kaisei-tokumin/700.css'
import '@fontsource/noto-serif-jp/700.css'
import '@fontsource/source-serif-4/500.css'
import '@fontsource/source-serif-4/600.css'
import '@fontsource/source-serif-4/500-italic.css'
import type { Template } from '../../types'
import { CoverPage } from './CoverPage'
import { DailyPage } from './DailyPage'
import './moonlight.css'

export const moonlight: Template = { id: 'moonlight', name: 'Moonlight', accent: '#E8D9A8', DailyPage, CoverPage }
