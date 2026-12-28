// Abril Fatface metrics, in 1/1000 em
const ADVANCE = [664, 425, 552, 573, 603, 540, 616, 510, 611, 616]
const DIGIT_HEIGHT = 721

export function Numeral({ value, width, height, color }: { value: string; width: number; height: number; color: string }) {
  const size = (height / DIGIT_HEIGHT) * 1000
  const natural = [...value].reduce((w, c) => w + (ADVANCE[Number(c)] ?? 500), 0) * (size / 1000)
  const sx = Math.min(1, width / natural)
  return (
    <svg className="hk-numeral" viewBox={`0 0 ${width} ${height}`} role="img" aria-label={value}>
      <text
        transform={`translate(${width / 2} ${height * 0.986}) scale(${sx} 1)`}
        fontSize={size}
        fill={color}
        textAnchor="middle"
        fontFamily="Abril Fatface"
        style={{ fontKerning: 'none' }}
      >
        {value}
      </text>
    </svg>
  )
}
