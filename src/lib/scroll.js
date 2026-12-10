const prefersReduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Smoothly scroll to a section by id and move keyboard focus to it. */
export function scrollToSection(id) {
  const el = document.getElementById(id)
  if (!el) return
  const top = id === 'home' ? 0 : el.getBoundingClientRect().top + window.scrollY
  window.scrollTo({ top, behavior: prefersReduced() ? 'auto' : 'smooth' })
  // Move focus for keyboard and screen-reader users without a second jump.
  el.setAttribute('tabindex', '-1')
  el.focus({ preventScroll: true })
  history.replaceState(null, '', id === 'home' ? location.pathname + location.search : `#${id}`)
}
