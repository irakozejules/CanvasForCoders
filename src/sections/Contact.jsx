import Reveal from '../components/Reveal'
import { contact } from '../data/site'

const CHANNELS = [
  { key: 'email', label: 'Email', href: (v) => `mailto:${v}`, display: (v) => v },
  // Profile links show a short label, not the raw URL.
  { key: 'linkedin', label: 'LinkedIn', href: (v) => v, display: () => 'Connect on LinkedIn' },
  { key: 'github', label: 'GitHub', href: (v) => v, display: (v) => `@${v.replace(/\/+$/, '').split('/').pop()}` },
]

export default function Contact() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <Reveal as="p" className="section-title__meta">
        <span className="section-title__index">(06)</span>
        <span>Contact</span>
      </Reveal>
      <h2 id="contact-title" className="contact__title">
        <Reveal as="span" className="contact__line">
          Have an idea?
        </Reveal>
        <Reveal as="span" className="contact__line contact__line--indent" delay={0.1}>
          Let&rsquo;s <em>explore</em> it.
        </Reveal>
      </h2>
      <Reveal as="p" className="contact__text" delay={0.15}>
        I love solving problems. I&rsquo;m open to conversations about consulting and strategy, where engineering, art,
        technology, and business come together.
      </Reveal>

      <ul className="contact__list">
        {CHANNELS.map((c, i) => {
          const value = contact[c.key]
          return (
            <Reveal as="li" key={c.key} delay={0.1 + i * 0.06}>
              {value ? (
                <a
                  className="contact__row"
                  href={c.href(value)}
                  {...(c.key === 'email' ? {} : { target: '_blank', rel: 'noreferrer' })}
                >
                  <span className="contact__label">{c.label}</span>
                  <span className="contact__value">
                    {c.display(value)}
                    {c.key !== 'email' && <span className="visually-hidden"> (opens in a new tab)</span>}
                  </span>
                  <span className="contact__arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              ) : (
                <div className="contact__row contact__row--placeholder">
                  <span className="contact__label">{c.label}</span>
                  <span className="contact__value">
                    <span className="placeholder__tag">Placeholder</span> Add your {c.label} in src/data/site.js
                  </span>
                </div>
              )}
            </Reveal>
          )
        })}
      </ul>
    </section>
  )
}
