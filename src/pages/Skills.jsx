import PageHeader from '../components/common/PageHeader'
import SkillTiles from '../components/common/SkillTiles'
import Reveal from '../components/common/Reveal'
import usePageTitle from '../hooks/usePageTitle'
import { professionalSkills, skillsIntro } from '../data/skills'

export default function Skills() {
  usePageTitle('Skills')
  return (
    <>
      <PageHeader title="Skills" lead={skillsIntro.text} />

      <section className="section" aria-label="Technical skills">
        <div className="container">
          <SkillTiles withText />
        </div>
      </section>

      <section className="section section--gold" aria-label="Professional skills">
        <div className="container">
          <Reveal className="exp-head">
            <h2 className="section-heading__title">Professional skills</h2>
            <span className="section-heading__rule" aria-hidden="true" />
            <p className="section-heading__lead">
              Strengths I’ve built through leadership, client work and project delivery.
            </p>
          </Reveal>
          <dl className="pro-skills">
            {professionalSkills.map((skill, i) => (
              <Reveal key={skill.title} className="pro-skills__item" delay={(i % 3) * 90}>
                <dt>{skill.title}</dt>
                <dd>{skill.text}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>
    </>
  )
}
