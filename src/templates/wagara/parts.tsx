export function TearStrip() {
  return (
    <div className="wg-tear">
      <span>切り取り線 Tear along the dotted line</span>
      <svg viewBox="0 0 210 1">
        <path d="M0.6 0.5H210" stroke="var(--grey)" strokeWidth="0.35" strokeDasharray="0 1.4" strokeLinecap="round" />
      </svg>
    </div>
  )
}

// SVG, because Chromium rounds CSS borders to whole pixels.
export function Rule() {
  return <svg className="wg-rule"><line x2="100%" /></svg>
}
