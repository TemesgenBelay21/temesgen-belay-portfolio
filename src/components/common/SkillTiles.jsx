import Reveal from './Reveal'
import Icon from './Icon'
import { skillGroups } from '../../data/skills'

// Five burgundy tiles with gold text. `withText` adds each group's description.
export default function SkillTiles({ withText = false }) {
  return (
    <div className="skill-tiles">
      {skillGroups.map((group, i) => (
        <Reveal
          key={group.id}
          delay={i * 90}
          className={`skill-tile skill-tile--${group.span}`}
        >
          <span className="skill-tile__icon"><Icon name={group.icon} size={30} /></span>
          <h3 className="skill-tile__title">{group.title}</h3>
          {withText && <p className="skill-tile__text">{group.text}</p>}
          <ul className="skill-tile__chips">
            {group.items.map((item, n) => (
              <li key={item} className="chip chip--gold" style={{ '--n': n }}>{item}</li>
            ))}
          </ul>
        </Reveal>
      ))}
    </div>
  )
}
