import PageHeader from '../components/common/PageHeader'
import Reveal from '../components/common/Reveal'
import Button from '../components/common/Button'
import usePageTitle from '../hooks/usePageTitle'
import stairs from '../assets/images/profile/profile_pic_5.jpg'
import suit from '../assets/images/profile/profile_pic_3.jpg'

const blocks = [
  {
    id: 'who',
    title: 'Who I am',
    photo: stairs,
    alt: 'Temesgen Belay leaning on a stone railing in a white shirt',
    paragraphs: [
      'I’m Temesgen Belay, a Software Engineer who likes to start with the problem and work toward the software. I’m drawn to practical solutions: tools that save people time, platforms that help organizations show up online, and systems that make everyday services easier to use.',
      'For me, good software is useful before it is clever. It should be clear to the people using it and sustainable for the people maintaining it.',
    ],
  },
  {
    id: 'journey',
    title: 'My journey into technology',
    paragraphs: [
      'My interest in programming began in Grade 12, when I first started writing code. Earning my first Python certificate through Kibur College confirmed that I wanted to build things this way. Around the same time I began following the people and companies shaping modern technology, which pushed me to think about what software can do beyond the code itself.',
      'After my freshman year I chose Software Engineering. Admission to the field was competitive, and my interest and academic results helped me get there. Since then I’ve kept learning through coursework, independent study and real projects.',
    ],
  },
  {
    id: 'what',
    title: 'What I do',
    photo: suit,
    alt: 'Temesgen Belay in a suit and burgundy tie at an office desk',
    paragraphs: [
      'I build websites, web applications and the systems behind them. My projects range from public websites for organizations to full applications with accounts, payments, dashboards and admin tools.',
      'I work across the stack: React and Angular on the frontend, PHP, Node.js, Laravel and Spring Boot on the backend, and MySQL and PostgreSQL for data. I try to understand how the pieces fit together, from the first request to the database, so the finished product holds up as a whole.',
    ],
  },
  {
    id: 'beyond',
    title: 'Beyond coding',
    paragraphs: [
      'Software is only one part of how I work. Co-founding ET-CAM, a digital marketing agency, showed me how businesses communicate with customers and what they need from a website.',
      'I also lead St. Estifanos Association, where planning, coordination and communication matter as much as technical skill. Both keep me focused on the purpose of what I build: a website or application is valuable when it helps an organization reach its goals.',
    ],
  },
  {
    id: 'approach',
    title: 'My approach',
    paragraphs: [
      'I try to understand the problem before choosing the solution. I plan the work, build it in steps, and pay attention to usability and maintainability, because software that is hard to use or hard to change doesn’t last.',
      'Technology keeps moving, so I treat learning as part of the job. Becoming a better engineer isn’t only about another language. It’s about judging problems well, making sound decisions, working with others and turning ideas into results.',
    ],
  },
]

export default function About() {
  usePageTitle('About')
  return (
    <>
      <PageHeader
        title="About me"
        lead="A Software Engineer interested in using technology to solve real problems for people and businesses."
      />

      {blocks.map((block, i) => {
        const flip = i % 4 === 2
        return (
          <section
            key={block.id}
            className={`section ${i % 2 === 1 ? 'section--gold' : ''}`}
            aria-labelledby={`about-${block.id}`}
          >
            <div className={`container story ${block.photo ? 'story--photo' : ''} ${flip ? 'story--flip' : ''}`}>
              {block.photo && (
                <Reveal from={flip ? 'right' : 'left'} className="story__photo">
                  <img src={block.photo} alt={block.alt} loading="lazy" />
                </Reveal>
              )}
              <Reveal from={block.photo ? (flip ? 'left' : 'right') : 'up'} delay={block.photo ? 120 : 0} className="story__body">
                <h2 id={`about-${block.id}`} className="story__title">{block.title}</h2>
                <span className="section-heading__rule" aria-hidden="true" />
                {block.paragraphs.map((text) => (
                  <p key={text.slice(0, 28)}>{text}</p>
                ))}
              </Reveal>
            </div>
          </section>
        )
      })}

      <section className="section section--paper" aria-label="Next steps">
        <Reveal className="container cta-band">
          <h2 className="section-heading__title">See the work behind the story</h2>
          <span className="section-heading__rule" aria-hidden="true" />
          <p className="section-heading__lead">
            The projects page shows what I’ve built, and the experience page shows where
            I’ve applied it.
          </p>
          <div className="cta-band__actions">
            <Button to="/projects" variant="primary">View projects</Button>
            <Button to="/experience" variant="outline">Experience</Button>
          </div>
        </Reveal>
      </section>
    </>
  )
}
