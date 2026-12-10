import { lazy, Suspense, useEffect, useRef } from 'react'
import gsap from 'gsap'
import Placeholder from './Placeholder'
import ErrorBoundary from './ErrorBoundary'
import ProjectPreview from './ProjectPreview'
import ProjectVideo from './ProjectVideo'
import { scrollToSection } from '../lib/scroll'
import { imagesFor } from '../lib/projectImages'

const ProjectVisual = lazy(() => import('../scenes/projects/ProjectVisual'))

/**
 * Full-screen project view (modal dialog). Escape or the close button
 * returns focus to the project that opened it; arrows move between projects.
 */
export default function ProjectDetail({ project, projects, onClose, onNavigate, reduced }) {
  const root = useRef(null)
  const closeBtn = useRef(null)
  const idx = projects.findIndex((p) => p.id === project.id)
  const prev = projects[(idx - 1 + projects.length) % projects.length]
  const next = projects[(idx + 1) % projects.length]
  // With real photos, the first leads beside the text and the rest form the
  // gallery; without any, a procedural visual stands in.
  const images = imagesFor(project)
  const [lead, ...rest] = images
  const poster = project.video && (images.find((img) => img.name === project.video.poster) ?? lead)

  // Entrance animation + body scroll lock.
  useEffect(() => {
    document.body.classList.add('dialog-open')
    const el = root.current
    if (!reduced) {
      gsap.fromTo(el, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 0.9, ease: 'expo.inOut' })
    }
    closeBtn.current?.focus()
    return () => document.body.classList.remove('dialog-open')
  }, [reduced])

  // Content transition when moving between projects.
  useEffect(() => {
    if (reduced) return
    const items = root.current.querySelectorAll('[data-animate]')
    gsap.fromTo(items, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'expo.out', stagger: 0.05, delay: 0.2 })
    root.current.querySelector('.detail__scroll')?.scrollTo({ top: 0 })
  }, [project.id, reduced])

  // Keyboard: Escape closes, arrows navigate, Tab stays inside the dialog.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNavigate(next.id)
      if (e.key === 'ArrowLeft') onNavigate(prev.id)
      if (e.key === 'Tab') {
        const f = root.current.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])')
        if (!f.length) return
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, onNavigate, next.id, prev.id])

  const followLink = (href) => (e) => {
    if (href.startsWith('#')) {
      e.preventDefault()
      onClose()
      requestAnimationFrame(() => scrollToSection(href.slice(1)))
    }
  }

  return (
    <div className="detail" ref={root} role="dialog" aria-modal="true" aria-labelledby="detail-title">
      <div className="detail__bar">
        <span className="detail__crumb">
          Selected Work <span aria-hidden="true">/</span> {project.index}
        </span>
        <button ref={closeBtn} type="button" className="detail__close" onClick={onClose}>
          Close <span aria-hidden="true">✕</span>
        </button>
      </div>

      <div className="detail__scroll">
        <div className="detail__grid">
          <div className="detail__text">
            <p className="detail__index" data-animate>
              {project.index} — {project.category}
            </p>
            <h2 id="detail-title" className="detail__title" data-animate>
              {project.title}
            </h2>
            <p className="detail__subtitle" data-animate>
              {project.subtitle}
            </p>
            {project.video && (
              <a
                className="detail__watch"
                href="#project-video"
                data-animate
                onClick={(e) => {
                  e.preventDefault()
                  root.current.querySelector('#project-video')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' })
                  root.current.querySelector('.video__play')?.focus({ preventScroll: true })
                }}
              >
                <span className="video__icon" aria-hidden="true" /> Watch the summary of the play
              </a>
            )}
            <div className="detail__body" data-animate>
              {project.description.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
            {project.details?.length > 0 && (
              <div className="detail__blocks" data-animate>
                {project.details.map((d) => (
                  <section key={d.label} className="detail__block">
                    <h3>{d.label}</h3>
                    {Array.isArray(d.body) ? (
                      <ul>
                        {d.body.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    ) : (
                      <p>{d.body}</p>
                    )}
                  </section>
                ))}
              </div>
            )}
            <dl className="detail__meta" data-animate>
              <div>
                <dt>Technologies</dt>
                <dd>
                  <ul className="tags">
                    {project.technologies.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div>
                <dt>Links</dt>
                <dd>
                  {project.links.length ? (
                    <ul className="detail__links">
                      {project.links.map((l) => (
                        <li key={l.href}>
                          {l.href.startsWith('#') ? (
                            <a href={l.href} onClick={followLink(l.href)}>
                              {l.label} →
                            </a>
                          ) : (
                            <a href={l.href} target="_blank" rel="noreferrer">
                              {l.label} ↗ <span className="visually-hidden">(opens in a new tab)</span>
                            </a>
                          )}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <span className="mute">No public links listed yet.</span>
                  )}
                </dd>
              </div>
            </dl>
          </div>

          <div className="detail__visual" data-animate>
            {lead ? (
              <img key={lead.src} className="detail__photo" src={lead.src} alt={lead.alt} decoding="async" />
            ) : (
              <ErrorBoundary fallback={<div className="detail__fallback"><ProjectPreview variant={project.visual} /></div>}>
                <Suspense fallback={<div className="detail__fallback"><ProjectPreview variant={project.visual} /></div>}>
                  <ProjectVisual key={project.id} variant={project.visual} reduced={reduced} />
                </Suspense>
              </ErrorBoundary>
            )}
          </div>
        </div>

        {project.video && (
          <div className="detail__video" data-animate>
            <ProjectVideo video={project.video} poster={poster?.src} />
          </div>
        )}

        {rest.length > 0 && (
          <div className={`detail__gallery${rest.length > 2 ? ' detail__gallery--many' : ''}`} data-animate>
            {rest.map((img) => (
              <img key={img.src} src={img.src} alt={img.alt} loading="lazy" decoding="async" />
            ))}
          </div>
        )}
        {!lead && (
          <div className="detail__gallery" data-animate>
            <Placeholder
              ratio="16 / 10"
              label="Project documentation image"
              hint={`Drop photos into src/assets/projects/${project.id}/ — they appear automatically`}
            />
            <Placeholder ratio="4 / 5" label="Detail / process image" hint="Replace with your own photograph or screenshot" />
          </div>
        )}

        <nav className="detail__pager" aria-label="More projects">
          <button type="button" onClick={() => onNavigate(prev.id)}>
            <span className="mute">← Previous</span>
            <span>{prev.title}</span>
          </button>
          <button type="button" onClick={() => onNavigate(next.id)}>
            <span className="mute">Next →</span>
            <span>{next.title}</span>
          </button>
        </nav>
      </div>
    </div>
  )
}
