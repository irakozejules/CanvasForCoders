/**
 * A tiny mutable store shared between the DOM and the WebGL scene.
 * It is read inside useFrame (every frame) so it is deliberately NOT React
 * state — mutating it never causes a React re-render.
 */
export const sceneState = {
  /** 0 at the top of the page, 1 once the hero has scrolled out of view. */
  heroProgress: 0,
  /** Normalised pointer position (-1..1), smoothed in the scene. */
  pointer: { x: 0, y: 0 },
  /** id of the system node currently highlighted (hover or keyboard focus). */
  activeNode: null,
  /** Time (seconds, performance.now based) when the loader finished; null while loading. */
  introAt: null,
}

const listeners = new Set()

export function setActiveNode(id) {
  if (sceneState.activeNode === id) return
  sceneState.activeNode = id
  listeners.forEach((fn) => fn(id))
}

export function subscribeActiveNode(fn) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}
