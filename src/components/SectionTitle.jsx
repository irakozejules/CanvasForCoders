import Reveal from './Reveal'

/** Editorial section header: index, label and a large title with an optional italic tail. */
export default function SectionTitle({ index, label, title, italic, id }) {
  return (
    <header className="section-title">
      <Reveal as="p" className="section-title__meta">
        <span className="section-title__index">({index})</span>
        <span>{label}</span>
      </Reveal>
      <Reveal as="h2" className="section-title__heading" id={id} delay={0.08}>
        {title} {italic && <em>{italic}</em>}
      </Reveal>
    </header>
  )
}
