// Heading with a gold line, and an optional paragraph one step below it.
export default function SectionHeading({ title, lead, id, light = false }) {
  return (
    <div className={`section-heading ${light ? 'section-heading--light' : ''}`}>
      <h2 id={id} className="section-heading__title">{title}</h2>
      <span className="section-heading__rule" aria-hidden="true" />
      {lead && <p className="section-heading__lead">{lead}</p>}
    </div>
  )
}
