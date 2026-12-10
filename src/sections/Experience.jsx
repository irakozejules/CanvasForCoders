import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionTitle from '../components/SectionTitle'
import Reveal from '../components/Reveal'
import ImpactBlock from '../components/ImpactBlock'
import { experience } from '../data/experience'
import { projects } from '../data/projects'

gsap.registerPlugin(ScrollTrigger)

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'professional', label: 'Professional' },
  { id: 'extracurricular', label: 'Extracurricular' },
]

function Role({ item, i, open, onToggle }) {
  const id = `role-${i}`
  const project = item.project && projects.find((p) => p.id === item.project)
  return (
    <li className={`role${open ? ' is-open' : ''}`}>
      <h3 className="role__head">
        <button type="button" aria-expanded={open} aria-controls={id} onClick={onToggle}>
          <span className="role__period">{item.period}</span>
          <span className="role__main">
            <span className="role__title">{item.role}</span>
            <span className="role__org">
              {item.org} <span className="mute">— {item.location}</span>
            </span>
          </span>
          <span className="role__tag">{item.tag}</span>
          <span className="role__icon" aria-hidden="true" />
        </button>
      </h3>
      <div id={id} className="role__body" role="region" aria-label={`${item.role} details`} inert={!open}>
        <div className="role__clip">
          <ul>
            {item.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          {project && (
            <p className="role__project">
              <a className="link-button" href={`#work/${project.id}`}>
                View the project — {project.title} →
              </a>
              {project.video && (
                <a className="link-button" href={project.video.url} target="_blank" rel="noreferrer">
                  Watch the summary ↗<span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              )}
            </p>
          )}
        </div>
      </div>
    </li>
  )
}

export default function Experience({ reduced, mobile }) {
  const [open, setOpen] = useState(() => new Set([0]))
  const [filter, setFilter] = useState('all')
  const section = useRef(null)

  const visible = experience.map((item, i) => ({ item, i })).filter(({ item }) => filter === 'all' || item.kind === filter)

  const toggle = (i) =>
    setOpen((prev) => {
      const next = new Set(prev)
      next.has(i) ? next.delete(i) : next.add(i)
      return next
    })

  const allOpen = visible.every(({ i }) => open.has(i))

  // Timeline spine fills as the section scrolls.
  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.timeline__progress',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: '.timeline', start: 'top 70%', end: 'bottom 60%', scrub: 0.4 },
        },
      )
    }, section)
    return () => ctx.revert()
  }, [reduced])

  // The page below changes height when filtering or expanding: re-measure triggers.
  useEffect(() => {
    const t = setTimeout(() => ScrollTrigger.refresh(), 750)
    return () => clearTimeout(t)
  }, [filter, open])

  return (
    <section id="experience" className="section experience" ref={section} aria-labelledby="experience-title">
      <SectionTitle index="03" label="Experience" title="Work &" italic="leadership" id="experience-title" />
      <ImpactBlock reduced={reduced} mobile={mobile} />
      <div className="experience__bar">
        <div className="experience__filters" role="group" aria-label="Filter experience">
          {FILTERS.map((f) => {
            const count = f.id === 'all' ? experience.length : experience.filter((e) => e.kind === f.id).length
            return (
              <button key={f.id} type="button" className="chip" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
                {f.label} <span className="experience__count">{String(count).padStart(2, '0')}</span>
              </button>
            )
          })}
        </div>
        <p className="mute experience__place">New York &amp; Kigali</p>
        <button
          type="button"
          className="link-button"
          onClick={() =>
            setOpen((prev) => {
              const next = new Set(prev)
              visible.forEach(({ i }) => (allOpen ? next.delete(i) : next.add(i)))
              return next
            })
          }
        >
          {allOpen ? 'Collapse all' : 'Expand all'}
        </button>
      </div>
      <Reveal className="timeline">
        <span className="timeline__spine" aria-hidden="true">
          <span className="timeline__progress" />
        </span>
        <ol>
          {visible.map(({ item, i }) => (
            <Role key={item.role + item.period} item={item} i={i} open={open.has(i)} onToggle={() => toggle(i)} />
          ))}
        </ol>
      </Reveal>
    </section>
  )
}
