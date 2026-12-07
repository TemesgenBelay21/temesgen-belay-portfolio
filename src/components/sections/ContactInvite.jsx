import Reveal from '../common/Reveal'
import Button from '../common/Button'
import ContactRows from '../common/ContactRows'
import { homeContactIds } from '../../data/site'

export default function ContactInvite() {
  return (
    <section className="section section--gold" aria-labelledby="contact-invite-title">
      <div className="container contact-invite">
        <Reveal from="left" className="contact-invite__intro">
          <h2 id="contact-invite-title" className="section-heading__title">
            Let’s build something useful
          </h2>
          <span className="section-heading__rule" aria-hidden="true" />
          <p className="section-heading__lead">
            I’m open to meaningful conversations about software, collaboration and ideas
            worth building. If you have a project in mind, a question about my work, or
            simply want to connect, reach out through any of the channels.
          </p>
          <Button to="/contact" variant="outline">All contact options</Button>
        </Reveal>
        <ContactRows ids={homeContactIds} />
      </div>
    </section>
  )
}
