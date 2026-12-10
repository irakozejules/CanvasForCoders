import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navigation from './components/Navigation'
import Loader from './components/Loader'
import Footer from './components/Footer'
import ErrorBoundary from './components/ErrorBoundary'
import Hero from './sections/Hero'
import About from './sections/About'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import Education from './sections/Education'
import Skills from './sections/Skills'
import Contact from './sections/Contact'
import { useReducedMotion } from './hooks/useReducedMotion'
import { useCoarsePointer, useIsMobile } from './hooks/useMediaQuery'
import { useActiveSection } from './hooks/useActiveSection'
import { sceneState, setActiveNode } from './lib/store'
import { scrollToSection } from './lib/scroll'

// Three.js is split into its own chunk so the loader paints immediately.
const MainScene = lazy(() => import('./scenes/MainScene'))

const SECTION_IDS = ['home', 'about', 'work', 'experience', 'education', 'skills', 'contact']

export default function App() {
  const reduced = useReducedMotion()
  const mobile = useIsMobile()
  const touch = useCoarsePointer()
  const active = useActiveSection(SECTION_IDS)

  const [fontsReady, setFontsReady] = useState(false)
  const [sceneReady, setSceneReady] = useState(false)
  const [webglFailed, setWebglFailed] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const [heroActive, setHeroActive] = useState(true)

  // Readiness: fonts + WebGL context, with a safety timeout.
  useEffect(() => {
    document.fonts?.ready.then(() => setFontsReady(true))
    const t = setTimeout(() => {
      setFontsReady(true)
      setSceneReady(true)
    }, 6000)
    return () => clearTimeout(t)
  }, [])

  // Lock scrolling while the loader is up.
  useEffect(() => {
    document.documentElement.classList.toggle('is-loading', !loaded)
  }, [loaded])

  // Scroll → scene progress (no React re-render except when crossing the hero boundary).
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const p = window.scrollY / Math.max(1, window.innerHeight)
      sceneState.heroProgress = Math.min(p, 1.5)
      document.documentElement.style.setProperty('--hero-p', Math.min(p, 1.5).toFixed(4))
      setHeroActive(p < 1.15)
      if (p > 0.55 && sceneState.activeNode) {
        setActiveNode(null)
        document.body.style.cursor = ''
      }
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

  // Pointer → normalised coordinates for the camera and parallax.
  useEffect(() => {
    const onMove = (e) => {
      sceneState.pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      sceneState.pointer.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  const onLoaderDone = useCallback(() => {
    window.scrollTo(0, 0)
    sceneState.introAt = performance.now() / 1000 - (reduced ? 100 : 0)
    setLoaded(true)
  }, [reduced])

  // After the loader: recompute scroll triggers. (Every visit starts on the home screen.)
  useEffect(() => {
    if (!loaded) return
    ScrollTrigger.refresh()
  }, [loaded])

  const onSceneError = useCallback(() => setWebglFailed(true), [])
  const onSceneReady = useCallback(() => setSceneReady(true), [])

  return (
    <>
      <a className="skip-link" href="#about" onClick={(e) => (e.preventDefault(), scrollToSection('about'))}>
        Skip to content
      </a>

      {!loaded && <Loader ready={fontsReady && (sceneReady || webglFailed)} reduced={reduced} onDone={onLoaderDone} />}

      <Navigation active={active} visible={loaded} reduced={reduced} />

      <div className="scene-layer" aria-hidden="true">
        {webglFailed ? (
          <div className="scene-fallback" />
        ) : (
          <ErrorBoundary onError={onSceneError} fallback={<div className="scene-fallback" />}>
            <Suspense fallback={null}>
              <MainScene active={heroActive} reduced={reduced} mobile={mobile} onReady={onSceneReady} />
            </Suspense>
          </ErrorBoundary>
        )}
        <div className="scene-vignette" />
      </div>

      <main id="main">
        <Hero started={loaded} reduced={reduced} touch={touch} />
        <div className="content">
          <About reduced={reduced} />
          <Projects reduced={reduced} />
          <Experience reduced={reduced} mobile={mobile} />
          <Education reduced={reduced} mobile={mobile} />
          <Skills />
          <Contact />
        </div>
      </main>

      <Footer />
    </>
  )
}
