import SectionHeading from '../common/SectionHeading'
import LearningRows from '../common/LearningRows'
import CertificateGallery from '../common/CertificateGallery'
import Reveal from '../common/Reveal'
import Button from '../common/Button'
import { educationIntro } from '../../data/education'

export default function EducationSnapshot() {
  return (
    <section className="section" aria-labelledby="education-snapshot-title">
      <div className="container">
        <Reveal>
          <SectionHeading
            id="education-snapshot-title"
            title={educationIntro.title}
            lead={educationIntro.text}
          />
        </Reveal>
        <LearningRows />
        <h3 className="subhead">Certificates</h3>
        <CertificateGallery />
        <div className="section__cta">
          <Button to="/education" variant="solid">Education in detail</Button>
        </div>
      </div>
    </section>
  )
}
