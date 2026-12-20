import { Link } from 'react-router-dom'
import { PageMeta } from '../components/PageMeta'

export function ThankYou() {
  return (
    <>
      <PageMeta title="Thank You" description="Your welding equipment inquiry has been received." path="/thank-you" noindex />
      <section className="section">
        <div className="container narrow">
          <h1>Inquiry received</h1>
          <p className="lead">Thank you. Sales will reply with a configuration recommendation.</p>
          <Link to="/products" className="btn btn-primary">
            Back to products
          </Link>
        </div>
      </section>
    </>
  )
}
