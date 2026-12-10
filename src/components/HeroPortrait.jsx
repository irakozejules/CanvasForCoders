import { useEffect, useRef } from 'react'
import { portrait } from '../data/site'
import { sceneState } from '../lib/store'
import { scrollToSection } from '../lib/scroll'

const SLICES = 7
// How far, and in which direction, each slice drifts with the pointer. The
// middle slices (the face) barely move; the outer ones carry the effect.
const DRIFT = [-1, 0.7, -0.2, 0.08, -0.15, 0.6, -0.95]

/**
 * The hero portrait: a tall editorial frame cut into vertical slices. At rest
 * it reads as one seamless photo; as the pointer moves away the slices drift
 * and part slightly (the scene shows through), then lock back together on
 * hover or focus.
 * The intro reveal is driven by Hero's GSAP timeline (.hero-portrait__slice).
 */
export default function HeroPortrait({ reduced }) {
  const root = useRef(null)

  useEffect(() => {
    const el = root.current
    if (!el || reduced) return
    let raf = 0
    let x = 0
    let y = 0
    const tick = () => {
      raf = requestAnimationFrame(tick)
      if (sceneState.heroProgress > 1) return // off-screen: nothing to update
      const locked = el.matches(':hover, :focus-visible')
      const tx = locked ? 0 : sceneState.pointer.x
      const ty = locked ? 0 : sceneState.pointer.y
      x += (tx - x) * 0.08
      y += (ty - y) * 0.08
      el.style.setProperty('--px', x.toFixed(4))
      el.style.setProperty('--py', y.toFixed(4))
      // Gaps open only as far as the slices drift apart: seamless at rest.
      el.style.setProperty('--spread', Math.min(1, Math.hypot(x, y)).toFixed(4))
    }
    tick()
    return () => cancelAnimationFrame(raf)
  }, [reduced])

  if (!portrait) return null

  return (
    <button
      type="button"
      ref={root}
      className="hero-portrait"
      onClick={() => scrollToSection('about')}
      aria-label="Portrait of Jean Jules Irakoze — go to About"
    >
      <span className="hero-portrait__frame" aria-hidden="true">
        {Array.from({ length: SLICES }, (_, i) => (
          <span key={i} className="hero-portrait__slice" style={{ '--i': i, '--n': SLICES, '--k': DRIFT[i] }}>
            <img src={portrait} alt="" decoding="async" fetchPriority="high" />
          </span>
        ))}
        <span className="hero-portrait__tick hero-portrait__tick--tl" />
        <span className="hero-portrait__tick hero-portrait__tick--br" />
      </span>
      <span className="hero-portrait__caption hero__fade" aria-hidden="true">
        <span>
          <span className="hero-portrait__index">(00)</span> Jean Jules Irakoze
        </span>
        <span className="hero-portrait__go">About →</span>
      </span>
    </button>
  )
}
