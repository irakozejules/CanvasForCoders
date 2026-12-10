import portraitImage from '../assets/portrait/jean-jules-irakoze.jpg'

/**
 * Site-wide configuration.
 *
 * PLACEHOLDERS — replace these with your real details.
 * Any value left as an empty string is shown on the site as a clearly
 * labelled placeholder instead of a broken link.
 */
export const contact = {
  email: 'mirakozejules@gmail.com',
  linkedin: 'https://www.linkedin.com/in/jean-jules-irakoze-6a475a257/',
  github: 'https://github.com/irakozejules',
}

/** Portrait used in the About section (the hero uses the same file in 3D). */
export const portrait = portraitImage

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

/**
 * The interactive nodes that orbit the hero sculpture.
 * Each one is a discipline and links to the section that shows it.
 */
export const systemNodes = [
  { id: 'engineering', label: 'Engineering', target: 'education', targetLabel: 'Education', shape: 'torus' },
  { id: 'technology', label: 'Technology', target: 'work', targetLabel: 'Selected Work', shape: 'icosa' },
  { id: 'business', label: 'Strategy & Business', target: 'experience', targetLabel: 'Experience', shape: 'octa' },
  { id: 'art', label: 'Art & Design', target: 'work', targetLabel: 'Selected Work', shape: 'sphere' },
  { id: 'data', label: 'Data & AI', target: 'impact', targetLabel: 'Scale of the work', shape: 'dodeca' },
  { id: 'identity', label: 'Identity', target: 'about', targetLabel: 'About', shape: 'box' },
]
