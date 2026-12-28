export const WEEKDAYS = [
  ['SUNDAY', '日曜日'], ['MONDAY', '月曜日'], ['TUESDAY', '火曜日'], ['WEDNESDAY', '水曜日'],
  ['THURSDAY', '木曜日'], ['FRIDAY', '金曜日'], ['SATURDAY', '土曜日'],
]

export const MONTHS = [
  'JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE',
  'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER',
]

export const STEMS = [...'甲乙丙丁戊己庚辛壬癸']
export const STEM_KANA = ['きのえ', 'きのと', 'ひのえ', 'ひのと', 'つちのえ', 'つちのと', 'かのえ', 'かのと', 'みずのえ', 'みずのと']
export const ELEMENTS = ['Wood', 'Fire', 'Earth', 'Metal', 'Water']

export const BRANCHES = [...'子丑寅卯辰巳午未申酉戌亥']
export const BRANCH_KANA = ['ね', 'うし', 'とら', 'う', 'たつ', 'み', 'うま', 'ひつじ', 'さる', 'とり', 'いぬ', 'い']
export const ANIMALS = [
  'Rat', 'Ox', 'Tiger', 'Rabbit', 'Dragon', 'Snake', 'Horse', 'Goat', 'Monkey', 'Rooster', 'Dog', 'Boar',
]

// Indexed by solar longitude / 15°.
export const SOLAR_TERMS = [
  { kanji: '春分', romaji: 'Shunbun', en: 'Spring Equinox' },
  { kanji: '清明', romaji: 'Seimei', en: 'Clear and Bright' },
  { kanji: '穀雨', romaji: 'Kokuu', en: 'Grain Rain' },
  { kanji: '立夏', romaji: 'Rikka', en: 'Start of Summer' },
  { kanji: '小満', romaji: 'Shōman', en: 'Lesser Fullness' },
  { kanji: '芒種', romaji: 'Bōshu', en: 'Grain in Ear' },
  { kanji: '夏至', romaji: 'Geshi', en: 'Summer Solstice' },
  { kanji: '小暑', romaji: 'Shōsho', en: 'Lesser Heat' },
  { kanji: '大暑', romaji: 'Taisho', en: 'Greater Heat' },
  { kanji: '立秋', romaji: 'Risshū', en: 'Start of Autumn' },
  { kanji: '処暑', romaji: 'Shosho', en: 'End of Heat' },
  { kanji: '白露', romaji: 'Hakuro', en: 'White Dew' },
  { kanji: '秋分', romaji: 'Shūbun', en: 'Autumn Equinox' },
  { kanji: '寒露', romaji: 'Kanro', en: 'Cold Dew' },
  { kanji: '霜降', romaji: 'Sōkō', en: 'Frost Descends' },
  { kanji: '立冬', romaji: 'Rittō', en: 'Start of Winter' },
  { kanji: '小雪', romaji: 'Shōsetsu', en: 'Lesser Snow' },
  { kanji: '大雪', romaji: 'Taisetsu', en: 'Greater Snow' },
  { kanji: '冬至', romaji: 'Tōji', en: 'Winter Solstice' },
  { kanji: '小寒', romaji: 'Shōkan', en: 'Lesser Cold' },
  { kanji: '大寒', romaji: 'Daikan', en: 'Greater Cold' },
  { kanji: '立春', romaji: 'Risshun', en: 'Start of Spring' },
  { kanji: '雨水', romaji: 'Usui', en: 'Rain Water' },
  { kanji: '啓蟄', romaji: 'Keichitsu', en: 'Insects Awaken' },
]

// Indexed by (lunar month + lunar day) % 6.
export const ROKUYO = [
  {
    kanji: '大安', romaji: 'Taian', title: 'the luckiest day',
    en: 'Good for everything, all day long — a favourite for weddings and new beginnings.',
    jp: '万事に吉、終日よし',
  },
  {
    kanji: '赤口', romaji: 'Shakkō', title: 'handle with care',
    en: 'Unlucky except around noon. Take care with fire and blades.',
    jp: '正午のみ吉、火の元に注意',
  },
  {
    kanji: '先勝', romaji: 'Senshō', title: 'the early bird wins',
    en: 'Good luck in the morning, less so after noon. Act early.',
    jp: '午前は吉、午後は凶',
  },
  {
    kanji: '友引', romaji: 'Tomobiki', title: 'luck shared with friends',
    en: 'Good morning and evening, poor at noon. Funerals are avoided.',
    jp: '朝夕は吉、正午は凶',
  },
  {
    kanji: '先負', romaji: 'Senbu', title: 'patience pays',
    en: 'Keep calm in the morning; luck improves after noon.',
    jp: '午前は凶、午後は吉',
  },
  {
    kanji: '仏滅', romaji: 'Butsumetsu', title: 'a day to lie low',
    en: 'Considered unlucky for celebrations. Rest and let things go.',
    jp: '万事に凶、控えめに',
  },
]
