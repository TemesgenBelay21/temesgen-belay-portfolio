import PageHeader from '../components/common/PageHeader'
import LearningRows from '../components/common/LearningRows'
import CertificateGallery from '../components/common/CertificateGallery'
import Reveal from '../components/common/Reveal'
import usePageTitle from '../hooks/usePageTitle'
import { educationIntro } from '../data/education'

export default function Education() {
  usePageTitle('Education & Certifications')
  return (
    <>
      <PageHeader title="Education & Certifications" lead={educationIntro.text} />

      <section className="section" aria-label="Where I learn">
        <div className="container">
          <LearningRows full />
        </div>
      </section>

      <section className="section section--gold" aria-label="Certificates">
        <div className="container">
          <Reveal className="exp-head">
            <h2 className="section-heading__title">Certificates</h2>
            <span className="section-heading__rule" aria-hidden="true" />
            <p className="section-heading__lead">Select a certificate to view it in full.</p>
          </Reveal>
          <CertificateGallery />
        </div>
      </section>
    </>
  )
}
