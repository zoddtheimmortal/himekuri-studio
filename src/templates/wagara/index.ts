import '@fontsource/kaisei-tokumin/500.css'
import '@fontsource/kaisei-tokumin/700.css'
import '@fontsource/shippori-mincho-b1/500.css'
import '@fontsource/shippori-mincho-b1/800.css'
import type { Template } from '../../types'
import { CoverPage } from './CoverPage'
import { DailyPage } from './DailyPage'
import './wagara.css'

export const wagara: Template = { id: 'wagara', name: 'Wagara', accent: '#1F3A6E', DailyPage, CoverPage }
