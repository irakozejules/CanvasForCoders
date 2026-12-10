import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import ErrorBoundary from './ErrorBoundary'
import { useInView } from '../hooks/useInView'
import { JOURNEY_KM, journey, journeyChapters } from '../data/education'
import { smoothstep } from '../lib/intro'

const JourneyGlobe = lazy(() => import('../scenes/JourneyGlobe'))

const N = journeyChapters.length
const km = new Intl.NumberFormat('en-US')

/** Local time in a city, e.g. "14:05". */
function useCityTimes() {
  const read = () =>
    journey.map((c) =>
      new Intl.DateTimeFormat('en-GB', { timeZone: c.timeZone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date()),
    )
  const [times, setTimes] = useState(read)
  useEffect(() => {
    const t = setInterval(() => setTimes(read()), 20000)
    return () => clearInterval(t)
  }, [])
  return times
}

/**
 * "Kigali → New York": a scroll story. The block is several screens tall; its
 * inner frame sticks while you scroll, and the scroll position (0 → 1) drives
 * the globe's camera, the route being drawn, the chapters and the distance.
 */
export default function JourneyBlock({ reduced, mobile }) {
  const track = useRef(null)
  const progress = useRef(0)
  const distance = useRef(null)
  const [chapter, setChapter] = useState(0)
  const [active, setActive] = useState(null)
  const [loadRef, near] = useInView({ rootMargin: '600px 0px', once: true })
  const [visRef, visible] = useInView({ rootMargin: '80px 0px' })
  const times = useCityTimes()

  // Scroll → progress, chapter and the distance counter (no re-render per frame).
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const el = track.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight)))
      progress.current = p
      const c = Math.min(N - 1, Math.floor(p * N))
      setChapter((prev) => (prev === c ? prev : c))
      if (distance.current) distance.current.textContent = km.format(Math.round(smoothstep(0.42, 0.8, p) * JOURNEY_KM))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  /** Scrolls to the middle of chapter i. */
  const goTo = useCallback(
    (i) => {
      const el = track.current
      const top = el.getBoundingClientRect().top + window.scrollY
      const span = el.offsetHeight - window.innerHeight
      window.scrollTo({ top: top + ((i + 0.5) / N) * span, behavior: reduced ? 'auto' : 'smooth' })
    },
    [reduced],
  )
  const onSelect = useCallback((id) => goTo(id === 'kigali' ? 0 : N - 1), [goTo])

  const setRefs = (el) => {
    track.current = el
    loadRef.current = el
  }

  return (
    <div className="journey" ref={setRefs} style={{ '--chapters': N }}>
      <div className="journey__sticky">
        <div className="journey__text">
          <p className="journey__eyebrow">The route</p>
          <p className="journey__title" aria-label="Kigali to New York">
            Kigali <span aria-hidden="true">→</span> <em>New York</em>
          </p>

          <ol className="journey__chapters">
            {journeyChapters.map((c, i) => (
              <li key={c.title} className={`journey__chapter${i === chapter ? ' is-active' : ''}`} aria-current={i === chapter ? 'step' : undefined}>
                <p className="journey__chapter-label">
                  <span>{String(i + 1).padStart(2, '0')}</span> {c.label}
                </p>
                <h3 className="journey__chapter-title">{c.title}</h3>
                <p className="journey__chapter-text">{c.text}</p>
              </li>
            ))}
          </ol>

          <nav className="journey__steps" aria-label="Journey chapters">
            {journeyChapters.map((c, i) => (
              <button
                key={c.title}
                type="button"
                className={i === chapter ? 'is-active' : ''}
                aria-label={`Chapter ${i + 1}: ${c.title}`}
                aria-pressed={i === chapter}
                onClick={() => goTo(i)}
              >
                <span />
              </button>
            ))}
          </nav>

          <dl className="journey__meta">
            <div>
              <dt>Distance</dt>
              <dd>
                <span ref={distance}>0</span> km
              </dd>
            </div>
            {journey.map((c, i) => (
              <div key={c.id}>
                <dt>{c.name}</dt>
                <dd>
                  <time>{times[i]}</time>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="journey__stage" ref={visRef}>
          {near && (
            <ErrorBoundary fallback={null}>
              <Suspense fallback={null}>
                <JourneyGlobe
                  cities={journey}
                  progress={progress}
                  active={active}
                  setActive={setActive}
                  onSelect={onSelect}
                  running={visible}
                  reduced={reduced}
                  mobile={mobile}
                />
              </Suspense>
            </ErrorBoundary>
          )}
          <p className="journey__hint" aria-hidden="true">
            Scroll to travel · select a city
          </p>
        </div>
      </div>
    </div>
  )
}
