import { Breadcrumbs } from '../components/Breadcrumbs'
import { PageMeta } from '../components/PageMeta'
import { QuoteForm } from '../components/QuoteForm'
import { mailtoLink, site, telLink, whatsappLink } from '../data/site'

export function Contact() {
  return (
    <>
      <PageMeta
        title="Request a Cobot Welding Quote"
        description="Request an EUCHIO collaborative welding robot quote. Email sales@botwelding.com or WhatsApp +86 186 1558 4502."
        path="/contact"
      />
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Contact' }]} />
          <div className="eyebrow">Contact</div>
          <h1>Request a collaborative welding robot quote</h1>
          <p className="lead">Send material, thickness, joint, and a photo or drawing. We reply with a GCR5 or GCR10 station, or another cell if the cobot is not the fit.</p>
        </div>
      </section>
      <section className="section">
        <div className="container split">
          <div>
            <h2>Sales desk</h2>
            <p>
              Email: <a href={mailtoLink}>{site.email}</a>
            </p>
            <p>
              Phone: <a href={telLink}>{site.phoneDisplay}</a>
            </p>
            <p>
              WhatsApp:{' '}
              <a href={whatsappLink} target="_blank" rel="noreferrer">
                {site.whatsappDisplay}
              </a>
            </p>
            <p>{site.address}</p>
            <p className="muted">{site.legalName}</p>
          </div>
          <QuoteForm defaultProduct="Collaborative welding robot" />
        </div>
      </section>
    </>
  )
}
