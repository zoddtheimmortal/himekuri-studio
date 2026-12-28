export function Sky() {
  return <svg className="ml-sky"><rect width="100%" height="100%" /></svg>
}

export function TearStrip() {
  return (
    <div className="ml-tear">
      一日一枚 · 切り取り線 · TEAR HERE
      <svg><line y1="50%" x2="100%" y2="50%" /></svg>
    </div>
  )
}
