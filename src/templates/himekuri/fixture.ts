import type { DayData, MiniMonth } from '../../types'

const month = (n: number, nameEn: string, offset: number, days: number, holidays: number[], today?: number): MiniMonth => ({
  month: n,
  nameEn,
  cells: Array.from({ length: Math.ceil((offset + days) / 7) * 7 }, (_, i) => {
    const day = i - offset + 1
    return day < 1 || day > days ? null : { day, holiday: holidays.includes(day), today: day === today }
  }),
})

export const FIXTURE_DAY: DayData = {
  iso: '2027-05-19',
  year: 2027,
  month: 5,
  day: 19,
  weekdayEn: 'WEDNESDAY',
  weekdayJp: '水曜日',
  monthEn: 'MAY',
  eraJp: '令和9年',
  eraEn: 'REIWA 9 · 2027',
  longMonth: true,
  holiday: null,
  events: [],
  thisMonth: month(5, 'MAY', 6, 31, [3, 4, 5], 19),
  nextMonth: month(6, 'JUNE', 2, 30, []),
  sign: { branch: '戌', jp: '戊戌', kana: 'つちのえいぬ', en: 'Earth Dog' },
  moon: { age: 12.7, lit: 0.97, waxing: true, name: 'Waxing gibbous' },
  sun: { rise: '04:33', set: '18:42', daylightMin: 848 },
  lunar: { month: 4, day: 14, leap: false },
  rokuyo: {
    kanji: '大安',
    romaji: 'Taian',
    title: 'the luckiest day',
    en: 'Good for everything, all day long — a favourite for weddings and new beginnings.',
    jp: '万事に吉、終日よし',
  },
  term: { kanji: '立夏', romaji: 'Rikka', en: 'Start of Summer', starts: false },
  words: { jp: '人は見かけによらぬもの', en: 'People are not what they seem.', credit: 'Japanese proverb' },
  note: '',
}
