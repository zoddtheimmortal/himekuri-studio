export function TearStrip() {
  return <div className="hk-tear">TEAR ALONG THE DOTTED LINE · ONE PAGE A DAY · 切り取り線</div>
}

// Chromium rounds CSS borders down to whole pixels, which prints every rule at the same weight.
// Rules that must differ in weight are therefore SVG strokes.
export function Rules() {
  return (
    <svg className="hk-rules">
      <line x2="100%" />
      <line y1="100%" x2="100%" y2="100%" />
    </svg>
  )
}

export function Frame() {
  return <svg className="hk-rules"><rect width="100%" height="100%" /></svg>
}
