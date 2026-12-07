import PageHeader from '../components/common/PageHeader'
import ContactRows from '../components/common/ContactRows'
import usePageTitle from '../hooks/usePageTitle'

export default function Contact() {
  usePageTitle('Contact')
  return (
    <>
      <PageHeader
        title="Contact"
        lead="Have a project in mind, an idea worth discussing, or simply want to connect? I’m always interested in meaningful conversations around technology, software development and building useful solutions. Reach me through any of the channels below."
      />
      <section className="section section--gold" aria-label="Ways to reach me">
        <div className="container">
          <ContactRows cards />
        </div>
      </section>
    </>
  )
}
