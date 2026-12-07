import Reveal from '../common/Reveal'
import Button from '../common/Button'
import photo from '../../assets/images/profile/profile_pic_2.jpg'
import { Hammer, Users, Lightbulb } from 'lucide-react'

const TILES = [
  { Cmp: Hammer, title: 'Builder', text: 'Ideas turned into working products' },
  { Cmp: Users, title: 'Collaborator', text: 'Clear communication, dependable delivery' },
  { Cmp: Lightbulb, title: 'Problem solver', text: 'Complex challenges, broken into clear steps' },
]

export default function AboutPreview() {
  return (
    <section className="section section--gold" aria-labelledby="about-preview-title">
      <div className="container">
        <div className="about-preview">
          <Reveal from="left" className="about-preview__media">
            <span className="about-preview__block" aria-hidden="true" />
            <img
              src={photo}
              alt="Temesgen Belay at his desk in a bright office"
              width="896"
              height="1200"
              loading="lazy"
            />
          </Reveal>

          <Reveal from="right" delay={120} className="about-preview__body">
            <h2 id="about-preview-title" className="about-preview__title">
              Built with care, delivered with purpose
            </h2>
            <span className="section-heading__rule" aria-hidden="true" />
            <p>
              My work covers the full life of a product, from the first conversation about
              what is needed to the day it goes live and people start relying on it. I take
              responsibility for the details that make the difference: a sound structure,
              dependable behavior and a clean experience for the end user.
            </p>
            <p>
              I work best when the goal is clear and the details are respected. I break
              large goals into manageable steps, communicate openly with the people
              involved and focus on results that last. Technology keeps moving, so I keep
              learning, and I’m especially interested in how AI and automation can make
              everyday work smarter. I’m always looking for the next challenge worth
              building.
            </p>
            <Button to="/about" variant="solid">More about me</Button>
          </Reveal>
        </div>

        <div className="trait-tiles">
          {TILES.map(({ Cmp, title, text }, i) => (
            <Reveal key={title} delay={i * 100} className="trait-tile">
              <span className="trait-tile__icon"><Cmp size={26} aria-hidden="true" /></span>
              <h3 className="trait-tile__title">{title}</h3>
              <p className="trait-tile__text">{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
