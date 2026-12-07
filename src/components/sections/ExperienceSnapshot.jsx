import SectionHeading from '../common/SectionHeading'
import Reveal from '../common/Reveal'
import Button from '../common/Button'
import { experience, experienceIntro } from '../../data/experience'

const SHOWN = ['bole-wereda', 'harmony', 'codealpha']

export default function ExperienceSnapshot() {
  const items = SHOWN.map((id) => experience.find((e) => e.id === id))

  return (
    <section className="section section--gold" aria-labelledby="experience-snapshot-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            id="experience-snapshot-title"
            title="Where I’ve put it to work"
            lead={experienceIntro}
          />
        </Reveal>
        <div className="snapshot-grid">
          {items.map((item, i) => (
            <Reveal key={item.id} className="snapshot-card" delay={i * 110}>
              <p className="snapshot-card__period">{item.period}</p>
              <h3 className="snapshot-card__title">{item.role}</h3>
              <p className="snapshot-card__org">{item.org}</p>
              <p className="snapshot-card__text">{item.summary}</p>
            </Reveal>
          ))}
        </div>
        <div className="section__cta">
          <Button to="/experience" variant="solid">Full experience</Button>
        </div>
      </div>
    </section>
  )
}
