import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import SectionTitle from '../components/SectionTitle'
import Reveal from '../components/Reveal'
import ProjectPreview from '../components/ProjectPreview'
import ProjectDetail from '../components/ProjectDetail'
import { projects } from '../data/projects'
import { imagesFor } from '../lib/projectImages'

function ProjectRow({ project, i, onOpen }) {
  const frame = useRef(null)
  const cover = imagesFor(project)[0]

  // Preview tilts subtly toward the cursor.
  const onMove = (e) => {
    const el = frame.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    el.style.setProperty('--rx', `${(-y * 4).toFixed(2)}deg`)
    el.style.setProperty('--ry', `${(x * 6).toFixed(2)}deg`)
    el.style.setProperty('--mx', `${((x + 0.5) * 100).toFixed(1)}%`)
    el.style.setProperty('--my', `${((y + 0.5) * 100).toFixed(1)}%`)
  }
  const onLeave = () => {
    const el = frame.current
    el?.style.setProperty('--rx', '0deg')
    el?.style.setProperty('--ry', '0deg')
  }

  return (
    <Reveal as="article" className={`project project--${project.ratio} ${i % 2 ? 'project--flip' : ''}`}>
      <button
        type="button"
        className="project__hit"
        onClick={(e) => onOpen(project.id, e.currentTarget)}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        aria-label={`Open project ${project.index}: ${project.title} — ${project.subtitle}`}
      >
        <span className="project__frame" ref={frame}>
          <span className="project__preview">
            {cover ? (
              <img src={cover.src} alt={cover.alt} loading="lazy" decoding="async" />
            ) : (
              <ProjectPreview variant={project.visual} />
            )}
          </span>
          <span className="project__view" aria-hidden="true">
            View project
          </span>
        </span>

        <span className="project__info">
          <span className="project__meta">
            <span className="project__index">{project.index}</span>
            <span>{project.category}</span>
            {project.video && <span className="project__badge">▶ Video summary</span>}
          </span>
          <span className="project__title">{project.title}</span>
          <span className="project__subtitle">{project.subtitle}</span>
          <span className="project__summary">{project.summary}</span>
          <span className="project__tech">{project.technologies.join(' · ')}</span>
          <span className="project__cta">
            Open project <span aria-hidden="true">→</span>
          </span>
        </span>
      </button>
    </Reveal>
  )
}

export default function Projects({ reduced }) {
  const [openId, setOpenId] = useState(null)
  const opener = useRef(null)

  const open = useCallback((id, el) => {
    opener.current = el
    setOpenId(id)
  }, [])
  const close = useCallback(() => {
    setOpenId(null)
    if (window.location.hash.startsWith('#work/')) history.replaceState(null, '', '#work')
    requestAnimationFrame(() => opener.current?.focus({ preventScroll: true }))
  }, [])

  // Deep links like #work/inherited-sorrow open a project (on load and from links on the page).
  useEffect(() => {
    const fromHash = () => {
      const m = window.location.hash.match(/^#work\/(.+)$/)
      if (m && projects.some((p) => p.id === m[1])) {
        opener.current = document.activeElement
        setOpenId(m[1])
      }
    }
    fromHash()
    window.addEventListener('hashchange', fromHash)
    return () => window.removeEventListener('hashchange', fromHash)
  }, [])

  const project = projects.find((p) => p.id === openId)

  return (
    <section id="work" className="section work" aria-labelledby="work-title">
      <SectionTitle index="02" label="Selected Work" title="Selected" italic="projects" id="work-title" />
      <div className="projects">
        {projects.map((p, i) => (
          <ProjectRow key={p.id} project={p} i={i} onOpen={open} />
        ))}
      </div>
      {/* Portalled to <body> so the dialog sits above the fixed navigation. */}
      {project &&
        createPortal(
          <ProjectDetail project={project} projects={projects} onClose={close} onNavigate={setOpenId} reduced={reduced} />,
          document.body,
        )}
    </section>
  )
}
