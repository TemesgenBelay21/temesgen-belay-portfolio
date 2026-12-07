import SectionHeading from '../common/SectionHeading'
import SkillTiles from '../common/SkillTiles'
import Reveal from '../common/Reveal'
import Button from '../common/Button'
import { skillsIntro } from '../../data/skills'

export default function SkillsSnapshot() {
  return (
    <section className="section section--paper" aria-labelledby="skills-snapshot-title">
      <div className="container">
        <Reveal>
          <SectionHeading id="skills-snapshot-title" title={skillsIntro.title} lead={skillsIntro.text} />
        </Reveal>
        <SkillTiles />
        <div className="section__cta">
          <Button to="/skills" variant="outline">Skills in detail</Button>
        </div>
      </div>
    </section>
  )
}
