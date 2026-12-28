let context: AudioContext | undefined

// Filtered noise with a crackling envelope sounds close enough to tearing paper.
export function playRip() {
  context ??= new AudioContext()
  void context.resume()
  const seconds = 0.38
  const buffer = context.createBuffer(1, context.sampleRate * seconds, context.sampleRate)
  const data = buffer.getChannelData(0)
  let crackle = 1
  for (let i = 0; i < data.length; i++) {
    if (i % 90 === 0) crackle = 0.25 + Math.random() * 0.75
    data[i] = (Math.random() * 2 - 1) * crackle * (1 - i / data.length)
  }
  const source = new AudioBufferSourceNode(context, { buffer })
  const filter = new BiquadFilterNode(context, { type: 'bandpass', frequency: 2600, Q: 0.6 })
  filter.frequency.linearRampToValueAtTime(5200, context.currentTime + seconds)
  source.connect(filter).connect(new GainNode(context, { gain: 0.35 })).connect(context.destination)
  source.start()
}
