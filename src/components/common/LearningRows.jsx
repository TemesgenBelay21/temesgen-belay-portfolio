import Reveal from './Reveal'
import { learning } from '../../data/education'

// Three full-width rows: round logo and name on the left, a paragraph on the right.
export default function LearningRows({ full = false }) {
  return (
    <div className="learning">
      {learning.map((item, i) => (
        <Reveal key={item.id} className="learning__row" delay={i * 80}>
          <div className="learning__who">
            <span className="learning__logo">
              <img src={item.logo} alt={item.logoAlt} width="84" height="84" loading="lazy" />
            </span>
            <div>
              <h3 className="learning__name">{item.name}</h3>
              <p className="learning__sub">{item.sub}</p>
            </div>
          </div>
          <p className="learning__text">{full ? item.full : item.short}</p>
        </Reveal>
      ))}
    </div>
  )
}
