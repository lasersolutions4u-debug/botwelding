import { Breadcrumbs } from '../components/Breadcrumbs'
import { JsonLd } from '../components/JsonLd'
import { PageMeta } from '../components/PageMeta'
import { SiteImage } from '../components/SiteImage'
import { QuoteForm } from '../components/QuoteForm'
import { faqs } from '../data/faq'
import { faqPageSchema } from '../data/schema'
import { mailtoLink, site, telLink, whatsappLink } from '../data/site'
import { trackEvent } from '../lib/analytics'

const contactFaqs = faqs.filter((item) =>
  ['How do I request a configuration?', 'Do you quote named components?', 'When should I choose GCR5-910-W or GCR10-1300-W?'].includes(
    item.q,
  ),
)

export function Contact() {
  return (
    <>
      <PageMeta
        title="Request a Cobot Welding Quote"
        description="Request an EUCHIO collaborative welding robot quote. Send material, thickness, and a photo. Email sales@botwelding.com or WhatsApp +86 186 1558 4502."
        path="/contact"
      />
      <JsonLd id="contact-faq" data={faqPageSchema(contactFaqs)} />
      <section className="page-hero contact-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Contact' }]} />
          <div className="eyebrow">Quote request</div>
          <h1>Get a collaborative welding robot quote</h1>
          <p className="lead">
            Send material, thickness, joint, and a photo. We reply with a GCR5 or GCR10 station, or say if an
            industrial cell or laser welder fits the part better.
          </p>
        </div>
      </section>
      <section className="section contact-section">
        <div className="container contact-grid">
          <div className="contact-aside">
            <div className="media-frame">
              <SiteImage
                src="/images/collaborative-welding-robot-gcr10-1300-station.jpg"
                priority
                caption
                sizes="(max-width: 960px) 100vw, 420px"
              />
            </div>
            <h2>What to send</h2>
            <ul className="contact-list">
              <li>Material and thickness</li>
              <li>Joint type and part photo or drawing</li>
              <li>Target output, if you have one</li>
            </ul>
            <div className="contact-actions">
              <a
                className="btn btn-primary"
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackEvent('whatsapp_click', { location: 'contact' })}
              >
                WhatsApp {site.whatsappDisplay}
              </a>
              <a className="btn btn-ghost" href={mailtoLink}>
                {site.email}
              </a>
            </div>
            <p>
              Phone: <a href={telLink}>{site.phoneDisplay}</a>
            </p>
            <p className="muted">
              {site.legalName}
              <br />
              {site.address}
            </p>
            <div className="faq-list contact-faq">
              {contactFaqs.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
          <div className="contact-form-card">
            <h2>Request a quote</h2>
            <p className="muted">Name, email, product, and a short note are enough to start.</p>
            <QuoteForm defaultProduct="Collaborative welding robot" />
          </div>
        </div>
      </section>
    </>
  )
}
