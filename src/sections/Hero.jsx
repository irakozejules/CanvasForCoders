import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { systemNodes } from '../data/site'
import { setActiveNode, subscribeActiveNode } from '../lib/store'
import { scrollToSection } from '../lib/scroll'
import HeroPortrait from '../components/HeroPortrait'

/**
 * Hero overlay. The 3D scene lives behind it (fixed canvas); this layer only
 * holds type and an accessible index of the scene's interactive objects.
 */
export default function Hero({ started, reduced, touch }) {
  const root = useRef(null)
  const [active, setActive] = useState(null)
  useEffect(() => subscribeActiveNode(setActive), [])

  // Layout effect: the start states are set before the first started frame paints.
  useLayoutEffect(() => {
    if (!started) return
    const el = root.current
    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set('.hero__line-inner', { y: 0, yPercent: 0 })
        gsap.set('.hero__fade', { y: 0, opacity: 1 })
        return
      }
      // Portrait slices slide in alternately from above and below.
      gsap.fromTo(
        '.hero-portrait__slice img',
        { yPercent: (i) => (i % 2 ? 102 : -102) },
        { yPercent: 0, duration: 1.4, ease: 'expo.inOut', stagger: { each: 0.07, from: 'center' }, delay: 0.05 },
      )
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      // y: 0 clears the pixel offset GSAP parses from the CSS start transform.
      tl.fromTo('.hero__line-inner', { y: 0, yPercent: 115 }, { y: 0, yPercent: 0, duration: 1.5, stagger: 0.09 }, 0.1)
      tl.fromTo('.hero__fade', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, stagger: 0.07 }, 0.6)
    }, el)
    return () => ctx.revert()
  }, [started, reduced])

  return (
    <section id="home" className={`hero${started ? ' is-started' : ''}`} ref={root} aria-labelledby="hero-title">
      <div className="hero__inner">
        <HeroPortrait reduced={reduced} />
        <p className="hero__eyebrow hero__fade">
          <span className="dot" aria-hidden="true" /> Between Systems
          <span className="hero__eyebrow-sep" aria-hidden="true" />
          <span className="mute">Engineering · Art · Technology · Business</span>
        </p>

        <h1 id="hero-title" className="hero__title">
          <span className="hero__line">
            <span className="hero__line-inner">Jean Jules</span>
          </span>
          <span className="hero__line hero__line--indent">
            <span className="hero__line-inner">
              Irakoze<em aria-hidden="true">*</em>
            </span>
          </span>
        </h1>

        <p className="hero__tagline hero__fade">
          Bridging engineering, art, technology, and business to solve problems through consulting and strategy.
        </p>

        <div className="hero__bottom">
          <button type="button" className="hero__scroll hero__fade" onClick={() => scrollToSection('about')}>
            <span className="hero__scroll-line" aria-hidden="true" />
            Scroll to explore
          </button>

          <div className="hero__index hero__fade">
            <p className="hero__index-title">
              <span className="mute">*</span> {touch ? 'Tap an object' : 'Hover the objects, click to travel'}
            </p>
            <ul aria-label="Explore the space">
              {systemNodes.map((n, i) => (
                <li key={n.id}>
                  <button
                    type="button"
                    className={active === n.id ? 'is-active' : ''}
                    onMouseEnter={() => setActiveNode(n.id)}
                    onMouseLeave={() => setActiveNode(null)}
                    onFocus={() => setActiveNode(n.id)}
                    onBlur={() => setActiveNode(null)}
                    onClick={() => {
                      setActiveNode(null)
                      scrollToSection(n.target)
                    }}
                    aria-label={`${n.label} — go to ${n.targetLabel}`}
                  >
                    <span className="mute">{String(i + 1).padStart(2, '0')}</span>
                    <span>{n.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
