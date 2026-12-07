import Button from '../common/Button'
import HandwrittenName from '../common/HandwrittenName'
import CyclingText from '../common/CyclingText'
import Parallax from '../common/Parallax'
import { site } from '../../data/site'
import heroPhoto from '../../assets/images/profile/profile_pic_1.jpg'

const FOCUS = ['Applications', 'Business systems', 'Automation', 'AI solutions']

export default function Hero() {
  return (
    <section className="hero" aria-label="Introduction">
      <div className="container hero__grid">
        <div className="hero__text">
          <HandwrittenName />
          <p className="hero__role"><span className="pill">{site.title}</span></p>
          <span className="hero__rule" aria-hidden="true" />
          <p className="hero__focus">
            Focused on <CyclingText phrases={FOCUS} />
          </p>
          <p className="hero__lead">
            I’m a Software Engineer from Addis Ababa, focused on building software that
            solves real problems: applications, business systems, automation and
            AI-powered solutions. I start by understanding the problem and the people it
            affects, then design something reliable, clear and easy to use. I work across
            the full stack, and I’m always exploring how AI and automation can make
            everyday work faster and smarter.
          </p>
          <div className="hero__actions">
            <Button to="/projects" variant="primary">View projects</Button>
            <Button to="/contact" variant="outline">Get in touch</Button>
          </div>
        </div>

        <div className="hero__media">
          <span className="hero__block" aria-hidden="true" />
          <Parallax className="hero__photo">
            <img
              src={heroPhoto}
              alt="Temesgen Belay standing on a balcony, wearing a burgundy sweater"
              width="1136"
              height="938"
            />
          </Parallax>
        </div>
      </div>
    </section>
  )
}
