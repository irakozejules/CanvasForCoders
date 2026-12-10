import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { navItems } from '../data/site'
import { scrollToSection } from '../lib/scroll'

/**
 * Fixed minimal navigation with an active-section indicator and a
 * full-screen menu on small screens.
 */
export default function Navigation({ active, visible, reduced }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const overlay = useRef(null)
  const toggle = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Animate the mobile menu.
  useEffect(() => {
    const el = overlay.current
    if (!el) return
    document.body.classList.toggle('menu-open', open)
    if (open) {
      gsap.fromTo(
        el.querySelectorAll('.menu__link'),
        { yPercent: 110 },
        { yPercent: 0, duration: reduced ? 0 : 0.9, ease: 'expo.out', stagger: reduced ? 0 : 0.06 },
      )
      el.querySelector('.menu__link')?.focus()
      const onKey = (e) => {
        if (e.key === 'Escape') {
          setOpen(false)
          toggle.current?.focus()
        }
      }
      window.addEventListener('keydown', onKey)
      return () => window.removeEventListener('keydown', onKey)
    }
  }, [open, reduced])

  const go = (id) => (e) => {
    e.preventDefault()
    setOpen(false)
    scrollToSection(id)
  }

  return (
    <header className={`nav${scrolled ? ' nav--scrolled' : ''}${visible ? ' is-ready' : ''}`}>
      <a className="nav__mark" href="#home" onClick={go('home')} aria-label="Jean Jules Irakoze — back to top">
        <span className="nav__mark-dot" aria-hidden="true" />
        JJI
      </a>

      <nav className="nav__links" aria-label="Primary">
        <ol>
          {navItems.map((item, i) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={go(item.id)}
                className={active === item.id ? 'is-active' : ''}
                aria-current={active === item.id ? 'true' : undefined}
              >
                <span className="nav__num" aria-hidden="true">
                  {String(i).padStart(2, '0')}
                </span>
                {item.label}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <button
        ref={toggle}
        type="button"
        className={`nav__toggle${open ? ' is-open' : ''}`}
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
      >
        <span className="visually-hidden">{open ? 'Close menu' : 'Open menu'}</span>
        <span className="nav__toggle-line" aria-hidden="true" />
        <span className="nav__toggle-line" aria-hidden="true" />
      </button>

      <div id="mobile-menu" ref={overlay} className={`menu${open ? ' is-open' : ''}`} hidden={!open}>
        <ol>
          {navItems.map((item, i) => (
            <li key={item.id}>
              <span className="menu__mask">
                <a className="menu__link" href={`#${item.id}`} onClick={go(item.id)}>
                  <span className="menu__num">{String(i).padStart(2, '0')}</span>
                  {item.label}
                </a>
              </span>
            </li>
          ))}
        </ol>
        <p className="menu__foot">Between Systems — Jean Jules Irakoze</p>
      </div>
    </header>
  )
}
