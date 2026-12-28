export function TearStrip() {
  return (
    <div className="swiss-tear">
      Tear here <span lang="ja">切り取り線</span>
      <svg className="swiss-dots"><line x2="100%" /></svg>
    </div>
  )
}

export function Rule() {
  return <svg className="swiss-rule"><line x2="100%" /></svg>
}
