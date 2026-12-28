import '@fontsource/inter-tight/500.css'
import '@fontsource/inter-tight/600.css'
import '@fontsource/inter-tight/700.css'
import '@fontsource/noto-sans-jp/500.css'
import '@fontsource/noto-sans-jp/700.css'
import type { Template } from '../../types'
import { CoverPage } from './CoverPage'
import { DailyPage } from './DailyPage'
import './swiss.css'

export const swiss: Template = { id: 'swiss', name: 'Swiss Minimal', accent: '#E3120B', DailyPage, CoverPage }
