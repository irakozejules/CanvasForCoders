import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

/**
 * Opening screen. The counter tracks real readiness (fonts loaded + WebGL
 * context created) and never waits more than a few seconds.
 */
export default function Loader({ ready, reduced, onDone }) {
  const root = useRef(null)
  const counter = useRef({ v: 0 })
  const [value, setValue] = useState(0)
  const done = useRef(false)

  useEffect(() => {
    // Creep toward 80% while waiting.
    const tween = gsap.to(counter.current, {
      v: 80,
      duration: reduced ? 0.2 : 2.4,
      ease: 'power2.out',
      onUpdate: () => setValue(Math.round(counter.current.v)),
    })
    return () => tween.kill()
  }, [reduced])

  useEffect(() => {
    if (!ready || done.current) return
    done.current = true
    const tl = gsap.timeline({ onComplete: onDone })
    tl.to(counter.current, {
      v: 100,
      duration: reduced ? 0.1 : 0.6,
      ease: 'power2.inOut',
      onUpdate: () => setValue(Math.round(counter.current.v)),
    })
    if (reduced) {
      tl.to(root.current, { autoAlpha: 0, duration: 0.3 })
    } else {
      tl.to(root.current.querySelectorAll('.loader__row'), { yPercent: -120, duration: 0.7, ease: 'expo.in', stagger: 0.05 }, '+=0.15')
      tl.to(root.current, { clipPath: 'inset(0 0 100% 0)', duration: 0.9, ease: 'expo.inOut' }, '-=0.25')
    }
    return () => tl.kill()
  }, [ready, reduced, onDone])

  return (
    <div className="loader" ref={root} role="status" aria-label="Loading the portfolio">
      <div className="loader__inner">
        <div className="loader__mask">
          <p className="loader__row loader__label">Between Systems</p>
        </div>
        <div className="loader__mask">
          <p className="loader__row loader__count" aria-hidden="true">
            {String(value).padStart(3, '0')}
          </p>
        </div>
        <div className="loader__mask">
          <p className="loader__row loader__label loader__label--mute">Assembling the space</p>
        </div>
      </div>
      <div className="loader__bar" aria-hidden="true">
        <span style={{ transform: `scaleX(${value / 100})` }} />
      </div>
    </div>
  )
}
