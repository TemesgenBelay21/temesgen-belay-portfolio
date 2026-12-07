import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import PageHeader from '../components/common/PageHeader'
import Reveal from '../components/common/Reveal'
import usePageTitle from '../hooks/usePageTitle'
import { experience, experienceIntro } from '../data/experience'

const GROUPS = [
  { name: 'Leadership', lead: 'Organizations I help run today.' },
  { name: 'Professional work', lead: 'Websites and software built for organizations.' },
]

export default function Experience() {
  usePageTitle('Experience')
  return (
    <>
      <PageHeader title="Experience" lead={experienceIntro} />

      {GROUPS.map((group, g) => (
        <section
          key={group.name}
          className={`section ${g % 2 === 1 ? 'section--gold' : ''}`}
          aria-label={group.name}
        >
          <div className="container">
            <Reveal className="exp-head">
              <h2 className="section-heading__title">{group.name}</h2>
              <span className="section-heading__rule" aria-hidden="true" />
              <p className="section-heading__lead">{group.lead}</p>
            </Reveal>
            <ol className="timeline">
              {experience
                .filter((e) => e.group === group.name)
                .map((item) => (
                  <Reveal as="li" className="timeline__item" key={item.id}>
                    <div className="timeline__period">{item.period}</div>
                    <div className={`timeline__body ${item.photo ? 'timeline__body--photo' : ''}`}>
                      <div className="timeline__main">
                        <p className="timeline__type">{item.type}</p>
                        <h3>{item.role}</h3>
                        <p className="timeline__org">{item.org}</p>
                        <p>{item.text}</p>
                        {item.tech && (
                          <ul className="chips">
                            {item.tech.map((t) => (
                              <li key={t} className="chip">{t}</li>
                            ))}
                          </ul>
                        )}
                        {item.link?.href && (
                          <a className="textlink" href={item.link.href} target="_blank" rel="noreferrer">
                            {item.link.label} <ArrowUpRight size={18} aria-hidden="true" />
                          </a>
                        )}
                        {item.link?.to && (
                          <Link className="textlink" to={item.link.to}>
                            {item.link.label}
                          </Link>
                        )}
                      </div>
                      {item.photo && (
                        <img className="timeline__photo" src={item.photo} alt={item.photoAlt} loading="lazy" />
                      )}
                    </div>
                  </Reveal>
                ))}
            </ol>
          </div>
        </section>
      ))}
    </>
  )
}
