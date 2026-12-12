let context: AudioContext | undefined
let enabled = false

export function toggleSound() {
  context ??= new AudioContext()
  enabled = !enabled
  if (enabled) {
    void context.resume()
    play('start')
  }
  return enabled
}

export function soundEnabled() {
  return enabled
}

const notes = {
  start: [392, 523, 659],
  draw: [523, 784],
  stand: [392, 330],
  win: [523, 659, 784, 1047],
  loss: [330, 294, 196],
}

export function play(effect: keyof typeof notes) {
  const audio = context
  if (!audio || !enabled) return
  notes[effect].forEach((hz, index) => {
    const oscillator = audio.createOscillator()
    const volume = audio.createGain()
    const start = audio.currentTime + index * 0.085
    oscillator.type = 'square'
    oscillator.frequency.value = hz
    volume.gain.setValueAtTime(0.035, start)
    volume.gain.exponentialRampToValueAtTime(0.0001, start + 0.18)
    oscillator.connect(volume).connect(audio.destination)
    oscillator.start(start)
    oscillator.stop(start + 0.2)
  })
}
