import { sceneState } from './store'

const clamp01 = (v) => Math.min(1, Math.max(0, v))
export const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3)
export const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

/**
 * 0 → 1 progress of the hero intro for an element that starts `delay`
 * seconds after the loader finishes. Returns 0 while the loader is showing.
 */
export function introAmount(delay = 0, duration = 1.6) {
  if (sceneState.introAt == null) return 0
  const t = (performance.now() / 1000 - sceneState.introAt - delay) / duration
  return easeOutCubic(clamp01(t))
}

export const smoothstep = (a, b, v) => {
  const t = clamp01((v - a) / (b - a))
  return t * t * (3 - 2 * t)
}
