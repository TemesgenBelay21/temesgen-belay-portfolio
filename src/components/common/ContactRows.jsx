import Reveal from './Reveal'
import Icon from './Icon'
import { contactLinks } from '../../data/site'

// Clickable contact channels. `ids` chooses which ones, `cards` switches to the larger layout.
export default function ContactRows({ ids, cards = false }) {
  const items = ids ? ids.map((id) => contactLinks.find((c) => c.id === id)) : contactLinks
  return (
    <ul className={`contacts ${cards ? 'contacts--cards' : ''}`}>
      {items.map((item, i) => (
        <Reveal as="li" key={item.id} from="right" delay={i * 80}>
          <a
            className="contact"
            href={item.href}
            {...(item.external ? { target: '_blank', rel: 'noreferrer' } : {})}
          >
            <span className="contact__icon"><Icon name={item.icon} size={22} /></span>
            <span className="contact__text">
              <span className="contact__label">{item.label}</span>
              <span className="contact__value">{item.value}</span>
              {cards && <span className="contact__note">{item.note}</span>}
            </span>
            <span className="contact__arrow"><Icon name="arrow" size={22} /></span>
          </a>
        </Reveal>
      ))}
    </ul>
  )
}
