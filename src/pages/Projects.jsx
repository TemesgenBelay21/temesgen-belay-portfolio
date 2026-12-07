import { useState } from 'react'
import PageHeader from '../components/common/PageHeader'
import ProjectShowcase from '../components/common/ProjectShowcase'
import usePageTitle from '../hooks/usePageTitle'
import { CATEGORIES, projects } from '../data/projects'

const FILTERS = ['All', ...CATEGORIES]

export default function Projects() {
  usePageTitle('Projects')
  const [active, setActive] = useState('All')
  const visible = active === 'All' ? CATEGORIES : [active]

  return (
    <>
      <PageHeader
        title="Projects"
        lead="Websites, web applications and systems I’ve built, from public sites for organizations to full platforms with accounts, payments and admin tools."
      />

      <section className="section" aria-label="All projects">
        <div className="container">
          <div className="filters" role="group" aria-label="Filter projects by category">
            {FILTERS.map((name) => {
              const count = name === 'All' ? projects.length : projects.filter((p) => p.category === name).length
              return (
                <button
                  key={name}
                  type="button"
                  className={`filters__btn ${active === name ? 'is-active' : ''}`}
                  aria-pressed={active === name}
                  onClick={() => setActive(name)}
                >
                  {name}
                  <span className="filters__count">{count}</span>
                </button>
              )
            })}
          </div>

          {visible.map((category) => {
            const items = projects.filter((p) => p.category === category)
            if (items.length === 0) return null
            return (
              <div key={`${active}-${category}`} className="project-group">
                <h2 className="project-group__title">{category}</h2>
                <div className="showcase-list">
                  {items.map((project, i) => (
                    <ProjectShowcase key={project.id} project={project} flip={i % 2 === 1} />
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </>
  )
}
