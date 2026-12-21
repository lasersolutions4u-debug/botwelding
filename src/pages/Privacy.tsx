import { Breadcrumbs } from '../components/Breadcrumbs'
import { PageMeta } from '../components/PageMeta'
import { site } from '../data/site'

export function Privacy() {
  return (
    <>
      <PageMeta title="Privacy Policy" description="How EUCHIO BotWelding handles inquiry and contact data." path="/privacy" type="article" />
      <section className="page-hero">
        <div className="container narrow">
          <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Privacy' }]} />
          <h1>Privacy policy</h1>
        </div>
      </section>
      <section className="section">
        <div className="container narrow prose">
          <p>
            This site is operated by {site.legalName} under the EUCHIO brand, based in {site.address}.
            We collect information you submit when you request a quote: name, company, email, phone,
            country, and details about your parts or process.
          </p>
          <h2>How we use information</h2>
          <ul>
            <li>Respond to inquiries and recommend a welding configuration</li>
            <li>Prepare quotations and technical follow-up</li>
            <li>Improve product pages and documentation</li>
          </ul>
          <h2>Analytics</h2>
          <p>
            This site uses Google Analytics to measure aggregated visit data such as pages viewed and
            inquiry or WhatsApp clicks. We do not send form contents to analytics.
          </p>
          <h2>Sharing</h2>
          <p>We do not sell personal information. We use email and WhatsApp when you choose those channels.</p>
          <h2>Contact</h2>
          <p>
            Questions: <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </div>
      </section>
    </>
  )
}
