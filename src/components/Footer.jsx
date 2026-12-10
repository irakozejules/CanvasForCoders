import { contact } from '../data/site'
import { scrollToSection } from '../lib/scroll'

const LINKS = [
  { key: 'linkedin', label: 'LinkedIn' },
  { key: 'github', label: 'GitHub' },
]

export default function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Jean Jules Irakoze</p>
      <ul className="footer__links" aria-label="Elsewhere">
        {contact.email && (
          <li>
            <a href={`mailto:${contact.email}`}>Email</a>
          </li>
        )}
        {LINKS.filter((l) => contact[l.key]).map((l) => (
          <li key={l.key}>
            <a href={contact[l.key]} target="_blank" rel="noreferrer">
              {l.label} <span className="visually-hidden">(opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
      <button type="button" className="link-button" onClick={() => scrollToSection('home')}>
        Back to top ↑
      </button>
    </footer>
  )
}
