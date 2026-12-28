import type { ComponentType } from 'react'

export type Paper = 'A4' | 'Letter'
export type PerSheet = 1 | 2 | 4 | 8

export interface City { name: string; lat: number; lon: number; tz: string }

export interface CustomEvent { id: string; date: string; yearly: boolean; label: string }

export interface DayOverride { jp?: string; en?: string; credit?: string; note?: string }

export interface Settings {
  templateId: string
  start: string
  end: string
  paper: Paper
  perSheet: PerSheet
  accent: string
  city: City
  cover: boolean
}

export interface Project {
  settings: Settings
  overrides: Record<string, DayOverride>
  events: CustomEvent[]
}

export interface MiniCell { day: number; holiday: boolean; today: boolean }
export interface MiniMonth { month: number; nameEn: string; cells: (MiniCell | null)[] }

export interface DayData {
  iso: string
  year: number
  month: number
  day: number
  weekdayEn: string
  weekdayJp: string
  monthEn: string
  eraJp: string
  eraEn: string
  longMonth: boolean
  holiday: { jp: string; en: string } | null
  events: string[]
  thisMonth: MiniMonth
  nextMonth: MiniMonth
  sign: { branch: string; jp: string; kana: string; en: string }
  moon: { age: number; lit: number; waxing: boolean; name: string }
  sun: { rise: string | null; set: string | null; daylightMin: number | null }
  lunar: { month: number; day: number; leap: boolean }
  rokuyo: { kanji: string; romaji: string; title: string; en: string; jp: string }
  term: { kanji: string; romaji: string; en: string; starts: boolean }
  words: { jp: string; en: string; credit: string }
  note: string
}

export interface DailyPageProps { day: DayData; settings: Settings }
export interface CoverPageProps { settings: Settings; dayCount: number }

export interface Template {
  id: string
  name: string
  accent: string
  DailyPage: ComponentType<DailyPageProps>
  CoverPage: ComponentType<CoverPageProps>
}
