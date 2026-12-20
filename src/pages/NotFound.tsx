import { Link } from 'react-router-dom'
import { PageMeta } from '../components/PageMeta'

export function NotFound() {
  return (
    <>
      <PageMeta title="Page not found" description="The requested page was not found." path="/404" noindex />
      <section className="section">
        <div className="container narrow">
          <h1>Page not found</h1>
          <p className="lead">The page you requested is not on this site.</p>
          <Link to="/" className="btn btn-primary">
            Back to home
          </Link>
        </div>
      </section>
    </>
  )
}
