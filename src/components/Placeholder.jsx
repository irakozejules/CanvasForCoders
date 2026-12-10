/** A clearly-labelled placeholder for content that still has to be supplied. */
export default function Placeholder({ label, hint, ratio = '4 / 5', className = '' }) {
  return (
    <figure className={`placeholder ${className}`} style={{ aspectRatio: ratio }}>
      <svg className="placeholder__cross" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <line x1="0" y1="0" x2="100" y2="100" />
        <line x1="100" y1="0" x2="0" y2="100" />
      </svg>
      <figcaption>
        <span className="placeholder__tag">Placeholder</span>
        <span className="placeholder__label">{label}</span>
        {hint && <span className="placeholder__hint">{hint}</span>}
      </figcaption>
    </figure>
  )
}
