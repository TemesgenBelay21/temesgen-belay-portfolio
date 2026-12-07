import Reveal from './Reveal'
import Button from './Button'

function addressOf({ live, repo, name }) {
  try {
    if (live) return new URL(live).host
    if (repo) return repo.replace('https://', '')
  } catch {
    /* fall through */
  }
  return name
}

// One project: a screenshot in a browser frame next to its details.
// `maxFeatures` limits the feature list (Home shows 3, the Projects page shows all).
export default function ProjectShowcase({ project, flip = false, maxFeatures = 99 }) {
  const { name, category, image, imageAlt, imageFit, description, features, tech, live, repo } = project
  const shown = features.slice(0, maxFeatures)

  return (
    <article className={`showcase ${flip ? 'showcase--flip' : ''}`}>
      <Reveal from={flip ? 'right' : 'left'} className="showcase__media">
        <div className={`frame ${imageFit === 'contain' ? 'frame--contain' : ''}`}>
          <div className="frame__bar" aria-hidden="true">
            <span className="frame__dots"><i /><i /><i /></span>
            <span className="frame__address">{addressOf(project)}</span>
          </div>
          <img className="frame__img" src={image} alt={imageAlt} loading="lazy" />
        </div>
      </Reveal>

      <Reveal from={flip ? 'left' : 'right'} delay={120} className="showcase__body">
        <p className="showcase__category">{category}</p>
        <h3 className="showcase__name">{name}</h3>
        <p className="showcase__text">{description}</p>

        {shown.length > 0 && (
          <ul className="showcase__features">
            {shown.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        )}

        {tech.length > 0 && (
          <ul className="chips" aria-label="Technologies used">
            {tech.map((item) => (
              <li key={item} className="chip">{item}</li>
            ))}
          </ul>
        )}

        {(live || repo) && (
          <div className="showcase__links">
            {live && <Button href={live} variant="solid" size="sm">Live site</Button>}
            {repo && <Button href={repo} variant="outline" size="sm">GitHub</Button>}
          </div>
        )}
      </Reveal>
    </article>
  )
}
