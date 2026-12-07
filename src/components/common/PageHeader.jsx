// Light band at the top of every inner page.
export default function PageHeader({ title, lead }) {
  return (
    <section className="page-header">
      <div className="container">
        <h1 className="page-header__title">{title}</h1>
        <span className="page-header__rule" aria-hidden="true" />
        {lead && <p className="page-header__lead">{lead}</p>}
      </div>
    </section>
  )
}
