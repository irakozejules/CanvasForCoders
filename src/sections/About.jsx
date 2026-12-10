import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionTitle from '../components/SectionTitle'
import Reveal from '../components/Reveal'
import Placeholder from '../components/Placeholder'
import { portrait } from '../data/site'

gsap.registerPlugin(ScrollTrigger)

const LEAD =
  'I love solving problems. My background spans engineering, art, technology, and business, and I want to bring them together in consulting and strategy.'

const DISCIPLINES = [
  'Strategy & Consulting',
  'Business & Finance',
  'Data & AI',
  'Mechanical Engineering',
  'Creative Technology',
  'Interactive Media',
  'Software Development',
  'Art & Design',
]

export default function About({ reduced }) {
  const lead = useRef(null)

  // Words light up one by one as the statement scrolls through the viewport.
  useLayoutEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about__word',
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: 'none',
          scrollTrigger: { trigger: lead.current, start: 'top 80%', end: 'bottom 45%', scrub: 0.6 },
        },
      )
    }, lead)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <SectionTitle index="01" label="About" title="A practice" italic="between systems" id="about-title" />

      <div className="about__grid">
        <p className="about__lead" ref={lead}>
          {LEAD.split(' ').map((w, i) => (
            <span key={i} className="about__word">
              {w}{' '}
            </span>
          ))}
        </p>

        <Reveal className="about__portrait">
          {portrait ? (
            <img src={portrait} alt="Portrait of Jean Jules Irakoze" loading="lazy" />
          ) : (
            <Placeholder ratio="4 / 5" label="Portrait" hint="Set `portrait` in src/data/site.js" />
          )}
        </Reveal>

        <div className="about__cols">
          <Reveal as="p" className="about__para">
            Currently, I’m pursuing my master’s in Interactive Telecommunications at NYU while taking business and finance
            courses at Stern, building on my background in mechanical engineering from the University of Rwanda.
          </Reveal>
          <Reveal as="p" className="about__para" delay={0.1}>
            Along the way I have led a 100+ member organization through a strategic growth plan, managed a $200,000
            production budget, and presented analytical recommendations to cross-functional stakeholders: work where
            clear analysis becomes decisions people can act on.
          </Reveal>
        </div>

        <Reveal as="dl" className="about__facts" delay={0.1}>
          <div>
            <dt>Focus</dt>
            <dd>Consulting and strategy: solving problems across engineering, art, technology, and business</dd>
          </div>
          <div>
            <dt>Currently</dt>
            <dd>MPS, Interactive Telecommunications — NYU Tisch School of the Arts</dd>
          </div>
          <div>
            <dt>Also</dt>
            <dd>Business and finance courses — NYU Stern School of Business</dd>
          </div>
          <div>
            <dt>Foundation</dt>
            <dd>BSc (Hons) Mechanical Engineering — University of Rwanda</dd>
          </div>
        </Reveal>
      </div>

      <div className="marquee" aria-label="Disciplines">
        <div className="marquee__track">
          {[0, 1].map((k) => (
            <ul key={k} aria-hidden={k === 1 ? 'true' : undefined}>
              {DISCIPLINES.map((d) => (
                <li key={d}>
                  {d}
                  <span className="marquee__sep" aria-hidden="true">
                    ✳
                  </span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  )
}
