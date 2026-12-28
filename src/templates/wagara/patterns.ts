type Point = (dx: number, dy: number) => string
type Draw = (p: Point) => string

interface Pattern {
  jp: string
  romaji: string
  en: string
  w: number
  h: number
  fill?: Draw
  line?: Draw
  weight?: number
}

const ROOT3 = Math.sqrt(3)

// Paths are written in whole hundredths of a millimetre, which keeps a year of pages small.
export const UNITS = 100
const units = (n: number) => Math.round(n * UNITS)

const polyline = (p: Point, points: number[][]) => 'M' + points.map(([x, y]) => p(x, y)).join('L')
const polygon = (p: Point, points: number[][]) => polyline(p, points) + 'Z'

// A circular arc of up to 90° as one cubic, true to 2 microns here. Chromium prints `A` commands at ten times the size.
function arc(p: Point, cx: number, cy: number, r: number, from: number, to: number) {
  const pull = (4 / 3) * Math.tan((to - from) / 4)
  const at = (angle: number, lead: number) =>
    p(cx + r * (Math.cos(angle) - lead * Math.sin(angle)), cy + r * (Math.sin(angle) + lead * Math.cos(angle)))
  return `C${at(from, pull)} ${at(to, -pull)} ${at(to, 0)}`
}

const shift = (points: number[][], x: number, y: number) => points.map(([px, py]) => [px + x, py + y])

// The inner outline runs the other way round, so it is left open.
const ring = (p: Point, outer: number[][], inner: number[][]) => polygon(p, outer) + polygon(p, inner.toReversed())

function kikko(): Pattern {
  const side = 20 / 3
  const w = side * ROOT3
  const h = side * 3
  const corners = (s: number) => {
    const half = (s * ROOT3) / 2
    return [[-half, -s / 2], [0, -s], [half, -s / 2], [half, s / 2], [0, s], [-half, s / 2]]
  }
  const both = (draw: (x: number, y: number) => string) => draw(0, 0) + draw(w / 2, h / 2)
  return {
    jp: '亀甲', romaji: 'Kikkō', en: 'Tortoiseshell', w, h, weight: 1,
    line: (p) => both((x, y) => polyline(p, shift(corners(side).slice(0, 4), x, y))),
    fill: (p) => both((x, y) => ring(p, shift(corners(side * 0.68), x, y), shift(corners(side * 0.58), x, y))),
  }
}

function uroko(): Pattern {
  const h = 10
  const w = (2 * h) / ROOT3
  return {
    jp: '鱗', romaji: 'Uroko', en: 'Fish scales', w, h: h * 2,
    fill: (p) =>
      polygon(p, [[0, 0], [w, 0], [w / 2, h]]) + polygon(p, [[-w / 2, h], [w / 2, h], [0, h * 2]]),
  }
}

function hishi(): Pattern {
  const h = 12
  const w = h * ROOT3
  const lozenge = (s: number) => [[0, (-h / 2) * s], [(w / 2) * s, 0], [0, (h / 2) * s], [(-w / 2) * s, 0]]
  const nest = (p: Point, x: number, y: number) =>
    ring(p, shift(lozenge(0.74), x, y), shift(lozenge(0.62), x, y)) + polygon(p, shift(lozenge(0.38), x, y))
  return {
    jp: '菱', romaji: 'Hishi', en: 'Diamonds', w, h, weight: 0.8,
    line: (p) => polyline(p, [[0, 0], [w, h]]) + polyline(p, [[0, h], [w, 0]]),
    fill: (p) => nest(p, w / 2, 0) + nest(p, 0, h / 2),
  }
}

function tatewaku(): Pattern {
  const pitch = 7.5
  const swing = 2.2
  const h = 20
  // Tiles meet halfway between bulges, where the line is straight and the join cannot show.
  const wave = (p: Point, x: number, bulge: number) => {
    const lead = h / (2 * Math.PI) * (4 / 3)
    const reach = (bulge * 4) / 3
    return `M${p(x, 0)}C${p(x + reach, lead)} ${p(x + reach, h / 2 - lead)} ${p(x, h / 2)}` +
      `S${p(x - reach, h - lead)} ${p(x, h)}`
  }
  return {
    jp: '立涌', romaji: 'Tatewaku', en: 'Rising steam', w: pitch * 2, h, weight: 1.1,
    line: (p) => wave(p, -pitch / 2, -swing) + wave(p, pitch / 2, swing),
  }
}

function yagasuri(): Pattern {
  const c = 10
  const l = 15
  const slope = 5
  const shaft = 0.3
  const feather = (p: Point, x: number, y: number) =>
    [-1, 1]
      .map((side) =>
        polygon(p, [
          [x + side * shaft, y + (slope * shaft * 2) / c], [x + (side * c) / 2, y + slope],
          [x + (side * c) / 2, y + slope + l], [x + side * shaft, y + l + (slope * shaft * 2) / c],
        ]),
      )
      .join('') + polygon(p, [[x - shaft, y + l], [x + shaft, y + l], [x + shaft, y + l * 2 + 0.2], [x - shaft, y + l * 2 + 0.2]])
  return {
    jp: '矢絣', romaji: 'Yagasuri', en: 'Arrow feathers', w: c * 2, h: l * 2,
    fill: (p) => feather(p, 0, 0) + feather(p, c, l),
  }
}

function ajiro(): Pattern {
  const q = 2.5
  const planks = 3
  // Two sides of each slat; its neighbours supply the others.
  const slat = (p: Point, corners: number[][]) => polyline(p, corners.map(([x, y]) => [(x - y) * q, (x + y) * q]))
  return {
    jp: '網代', romaji: 'Ajiro', en: 'Wickerwork', w: planks * 2 * q, h: 2 * q, weight: 0.7,
    line: (p) =>
      slat(p, [[0, 1], [0, 0], [planks, 0]]) + slat(p, [[planks, 1], [planks, 1 - planks], [planks + 1, 1 - planks]]),
  }
}

function seigaiha(): Pattern {
  const r = 10
  const weight = 0.95
  // Each ring is drawn only as far as the neighbouring wave in front of it.
  const waves = (p: Point, x: number, y: number) =>
    [1, 0.76, 0.52, 0.28]
      .map((k) => {
        const a = Math.acos((0.25 + k * k) / (Math.sqrt(5) * k)) - Math.atan(0.5) + weight / 2 / (k * r)
        const top = -Math.PI / 2
        const start = p(x - k * r * Math.cos(a), y - k * r * Math.sin(a))
        return `M${start}${arc(p, x, y, k * r, a - Math.PI, top)}${arc(p, x, y, k * r, top, -a)}`
      })
      .join('')
  return {
    jp: '青海波', romaji: 'Seigaiha', en: 'Blue ocean waves', w: r * 2, h: r, weight,
    line: (p) => waves(p, 0, 0) + waves(p, r, r / 2),
  }
}

function asanoha(): Pattern {
  const h = 15
  const w = h * ROOT3
  const star = (p: Point, x: number, y: number, corners: number[][]) =>
    corners.map((corner) => polyline(p, [[x, y], corner])).join('')
  const [mid, half] = [w / 2, h / 2]
  return {
    jp: '麻の葉', romaji: 'Asanoha', en: 'Hemp leaf', w, h, weight: 0.6,
    line: (p) =>
      polyline(p, [[0, 0], [0, h]]) + polyline(p, [[mid, -half], [mid, half]]) +
      polyline(p, [[0, 0], [w, h]]) + polyline(p, [[0, h], [w, 0]]) +
      star(p, w / 6, half, [[0, 0], [0, h], [mid, half]]) +
      star(p, (w * 5) / 6, half, [[w, 0], [w, h], [mid, half]]) +
      star(p, w / 3, 0, [[mid, -half], [mid, half], [0, 0]]) +
      star(p, (w * 2) / 3, 0, [[mid, -half], [mid, half], [w, 0]]),
  }
}

function kagome(): Pattern {
  const edge = 10 / ROOT3
  const strip = 1.9
  const gap = 0.45
  const h = edge * ROOT3 * 2
  // A bamboo strip passing over one crossing and cut short, along the slant, where it goes under the next.
  const over = (p: Point, x: number, y: number, degrees: number) => {
    const [cos, sin] = [Math.cos((degrees * Math.PI) / 180), Math.sin((degrees * Math.PI) / 180)]
    const reach = edge - (strip / 2 + gap) / (ROOT3 / 2)
    const at = (t: number, s: number) => {
      const along = t - s / ROOT3
      return [x + along * cos - s * sin, y + along * sin + s * cos]
    }
    return polygon(p, [at(-reach, -strip / 2), at(reach, -strip / 2), at(reach, strip / 2), at(-reach, strip / 2)])
  }
  const weave = (p: Point, x: number, y: number) =>
    over(p, x, y, 0) + over(p, x + edge / 2, y + h / 4, 60) + over(p, x + edge, y, 120)
  return {
    jp: '籠目', romaji: 'Kagome', en: 'Basket weave', w: edge * 2, h,
    fill: (p) => weave(p, 0, h / 4) + weave(p, edge, (h * 3) / 4),
  }
}

function sayagata(): Pattern {
  const u = 2.4
  // Steps along the two axes from one manji to the next, and the same path turned a quarter at a time.
  const steps = [[1, 0], [0, 1], [1, 0], [0, -7], [-1, 0], [0, 1], [-1, 0]]
  const arm = (p: Point, turns: number) => {
    let [a, b] = [0, 0]
    const points = [[0, u / 2]]
    for (let [da, db] of steps) {
      for (let i = 0; i < turns; i++) [da, db] = [-db, da]
      a += da
      b += db
      points.push([((a + b) * u * ROOT3) / 2, ((a - b) * u) / 2 + u / 2])
    }
    return polyline(p, points)
  }
  return {
    jp: '紗綾形', romaji: 'Sayagata', en: 'Silk key fret', w: 5 * ROOT3 * u, h: 5 * u, weight: 0.85,
    line: (p) => [0, 1, 2, 3].map((turns) => arm(p, turns)).join(''),
  }
}

function ichimatsu(): Pattern {
  const c = 10
  const square = (p: Point, x: number, y: number) => polygon(p, [[x, y], [x + c, y], [x + c, y + c], [x, y + c]])
  return {
    jp: '市松', romaji: 'Ichimatsu', en: 'Checks', w: c * 2, h: c * 2,
    fill: (p) => square(p, 0, 0) + square(p, c, c),
  }
}

function shippo(): Pattern {
  const r = 7.5
  // The lens where a circle centred on x,y meets the one diagonally below it.
  const petal = (p: Point, x: number, y: number, side: number) => {
    const quarter = Math.PI / 2
    return side > 0
      ? `M${p(x + r, y)}${arc(p, x, y, r, 0, quarter)}${arc(p, x + r, y + r, r, quarter * 2, quarter * 3)}Z`
      : `M${p(x, y + r)}${arc(p, x, y, r, quarter, quarter * 2)}${arc(p, x - r, y + r, r, -quarter, 0)}Z`
  }
  return {
    jp: '七宝', romaji: 'Shippō', en: 'Seven treasures', w: r * 2, h: r * 2,
    fill: (p) => petal(p, 0, 0, 1) + petal(p, r * 2, 0, -1) + petal(p, r, r, 1) + petal(p, r, r, -1),
  }
}

// January to December: long life for New Year, scales against evil at Setsubun, hishimochi for the Dolls'
// Festival, spring haze, Boys' Day arrows, summer matting, the sea, Obon hemp, baskets of autumn grasses,
// lined silk after the change of clothes, the kabuki season opening, and circles that close the year.
export const PATTERNS = [
  kikko(), uroko(), hishi(), tatewaku(), yagasuri(), ajiro(),
  seigaiha(), asanoha(), kagome(), sayagata(), ichimatsu(), shippo(),
]

// Chromium prints <pattern> fills as bitmaps, so every tile is written out into a single path instead.
export function repeatTile({ w, h }: Pattern, draw: Draw, width: number, height: number) {
  const cols = Math.ceil(width / 2 / w) + 1
  const rows = Math.ceil(height / h) + 1
  let d = ''
  for (let row = -1; row < rows; row++) {
    for (let col = -cols; col < cols; col++) {
      d += draw((dx, dy) => `${units(width / 2 + col * w + dx)} ${units(row * h + dy)}`)
    }
  }
  return d
}
