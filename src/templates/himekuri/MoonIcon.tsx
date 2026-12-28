export function MoonIcon({ lit, waxing }: { lit: number; waxing: boolean }) {
  const r = 10
  const rx = Math.abs(1 - 2 * lit) * r
  return (
    <svg viewBox="-11 -11 22 22" className="hk-moon">
      <circle r={r} fill="#fff" stroke="currentColor" strokeWidth="0.8" />
      <path
        transform={waxing ? undefined : 'scale(-1 1)'}
        d={`M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${rx} ${r} 0 0 ${lit > 0.5 ? 1 : 0} 0 ${-r}Z`}
        fill="currentColor"
      />
    </svg>
  )
}
