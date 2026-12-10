import { setConsoleFunction } from 'three'

/**
 * React Three Fiber 9.8 still creates a THREE.Clock for every <Canvas>, and
 * three r183+ warns that Clock is deprecated. That warning comes from the
 * library, not from this project, so it is filtered here through three's own
 * console hook. Every other three.js message is passed through unchanged.
 * Remove this file once React Three Fiber switches to THREE.Timer.
 */
const IGNORED = ['THREE.Clock: This module has been deprecated']

setConsoleFunction((type, message, ...params) => {
  if (type === 'warn' && IGNORED.some((m) => String(message).startsWith(m))) return
  const fn = console[type] ?? console.log
  // Keep three's stack-trace objects readable, as its default handler does.
  if (params[0]?.isStackTrace) fn(params[0].getError(message))
  else fn(message, ...params)
})
