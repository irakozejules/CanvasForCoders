import { lazy, Suspense, useState } from 'react'
import Reveal from './Reveal'
import ErrorBoundary from './ErrorBoundary'
import { useInView } from '../hooks/useInView'
import { impact } from '../data/impact'

// Three.js for this block loads only as it approaches the viewport.
const ImpactField = lazy(() => import('../scenes/ImpactField'))

/**
 * "Scale of the work": the résumé's figures as a selectable list, drawn as a
 * 3D unit chart (one dot per person or workshop).
 */
export default function ImpactBlock({ reduced, mobile }) {
  const [activeId, setActiveId] = useState(impact[0].id)
  const [loadRef, near] = useInView({ rootMargin: '500px 0px', once: true })
  const [visRef, visible] = useInView({ rootMargin: '80px 0px' })
  const active = impact.find((m) => m.id === activeId)

  return (
    <div id="impact" className="impact" ref={loadRef}>
      <Reveal as="p" className="impact__eyebrow">
        Scale of the work <span className="mute">— figures from my résumé</span>
      </Reveal>
      <div className="impact__grid">
        <ul className="impact__list" aria-label="Select a figure">
          {impact.map((m) => (
            <li key={m.id}>
              <button type="button" aria-pressed={m.id === activeId} onClick={() => setActiveId(m.id)} onMouseEnter={() => setActiveId(m.id)}>
                <span className="impact__value">
                  {m.value}
                  <span className="impact__plus">+</span>
                </span>
                <span className="impact__unit">{m.unit}</span>
              </button>
            </li>
          ))}
        </ul>

        <figure className="impact__stage" ref={visRef}>
          <div className="impact__canvas">
            {near && (
              <ErrorBoundary fallback={null}>
                <Suspense fallback={null}>
                  <ImpactField value={active.value} each={active.each} running={visible} mobile={mobile} reduced={reduced} />
                </Suspense>
              </ErrorBoundary>
            )}
          </div>
          <figcaption className="impact__caption" aria-live="polite">
            <span className="impact__big">
              {active.value}+ {active.unit}
            </span>{' '}
            {active.text}
            <span className="impact__source">{active.source}</span>
            <span className="impact__key" aria-hidden="true">
              Each dot is one {active.each}
            </span>
          </figcaption>
        </figure>
      </div>
    </div>
  )
}
