import SectionHeading from '../common/SectionHeading'
import ProjectShowcase from '../common/ProjectShowcase'
import Reveal from '../common/Reveal'
import Button from '../common/Button'
import { projects } from '../../data/projects'

export default function FeaturedProjects() {
  const featured = projects.filter((p) => p.featured)

  return (
    <section className="section" aria-labelledby="featured-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            id="featured-title"
            title="Work that ships"
            lead="This is a selection of projects I have designed, built and deployed, from public websites for organizations to full systems with accounts, dashboards and admin tools. Each one started as a real need and was built to be used in the real world. Together they show how I approach a problem, structure a system and see the work through to the end, with attention to the details that make a product dependable."
          />
        </Reveal>
        <div className="showcase-list">
          {featured.map((project, i) => (
            <ProjectShowcase key={project.id} project={project} flip={i % 2 === 1} maxFeatures={3} />
          ))}
        </div>
        <div className="section__cta">
          <Button to="/projects" variant="solid">See all projects</Button>
        </div>
      </div>
    </section>
  )
}
