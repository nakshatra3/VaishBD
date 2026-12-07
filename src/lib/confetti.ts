import confetti from 'canvas-confetti'

const COLORS = ['#d9bf8c', '#b38f55', '#f2d9d3', '#d9a3a0', '#7a2e3a', '#fffaf3']

const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

/** A light, elegant burst — used on the birthday reveal. */
export function softBurst() {
  if (reducedMotion()) return
  confetti({
    particleCount: 80,
    spread: 80,
    startVelocity: 30,
    gravity: 0.65,
    ticks: 280,
    scalar: 0.85,
    origin: { x: 0.5, y: 0.32 },
    colors: COLORS,
    disableForReducedMotion: true,
  })
}

/** A longer celebration from both sides — used when the gift opens. */
export function celebration() {
  if (reducedMotion()) return
  const end = Date.now() + 1800
  const frame = () => {
    confetti({ particleCount: 4, angle: 60, spread: 60, startVelocity: 45, origin: { x: 0, y: 0.75 }, colors: COLORS, scalar: 0.9 })
    confetti({ particleCount: 4, angle: 120, spread: 60, startVelocity: 45, origin: { x: 1, y: 0.75 }, colors: COLORS, scalar: 0.9 })
    if (Date.now() < end) requestAnimationFrame(frame)
  }
  frame()
  setTimeout(() => {
    confetti({ particleCount: 120, spread: 100, startVelocity: 38, gravity: 0.7, ticks: 320, origin: { x: 0.5, y: 0.45 }, colors: COLORS, scalar: 0.9 })
  }, 350)
}
