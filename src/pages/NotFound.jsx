import PageHeader from '../components/common/PageHeader'
import Button from '../components/common/Button'
import usePageTitle from '../hooks/usePageTitle'

export default function NotFound() {
  usePageTitle('Page not found')
  return (
    <>
      <PageHeader title="Page not found" lead="The page you’re looking for doesn’t exist or has moved." />
      <section className="section">
        <div className="container">
          <Button to="/" variant="solid">Back to home</Button>
        </div>
      </section>
    </>
  )
}
