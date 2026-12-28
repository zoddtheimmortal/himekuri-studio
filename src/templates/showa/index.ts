import '@fontsource/dela-gothic-one/400.css'
import '@fontsource/kaisei-tokumin/800.css'
import '@fontsource/noto-sans-jp/500.css'
import '@fontsource/noto-sans-jp/700.css'
import '@fontsource/noto-sans-jp/900.css'
import type { Template } from '../../types'
import { CoverPage } from './CoverPage'
import { DailyPage } from './DailyPage'
import './showa.css'

export const showa: Template = { id: 'showa', name: 'Shōwa Retro', accent: '#1F6B45', DailyPage, CoverPage }
