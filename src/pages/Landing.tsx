import { Link, useParams } from 'react-router-dom'
import { PageMeta } from '../components/PageMeta'
import { SiteImage } from '../components/SiteImage'
import { QuoteForm } from '../components/QuoteForm'
import { landerBySlug } from '../data/landers'
import { mailtoLink, site, whatsappLink } from '../data/site'
import { trackEvent } from '../lib/analytics'
import { NotFound } from './NotFound'

export function Landing() {
  const { slug = '' } = useParams()
  const lander = landerBySlug(slug)
  if (!lander) return <NotFound />

  return (
    <>
      <PageMeta
        title={lander.title}
        description={lander.description}
        path={`/lp/${lander.slug}`}
        image={lander.image}
        noindex
      />
      <section className="hero lp-hero">
        <div className="container hero-grid lp-grid">
          <div className="lp-copy">
            <div className="eyebrow">EUCHIO · Quote</div>
            <h1>{lander.h1}</h1>
            <p className="hero-lead">{lander.lead}</p>
            <ul>
              {lander.bullets.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p>
              <Link to={lander.productPath}>{lander.productLabel}</Link>
              {' · '}
              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackEvent('whatsapp_click', { location: 'lp' })}
              >
                WhatsApp {site.whatsappDisplay}
              </a>
            </p>
          </div>
          <div className="lp-form">
            <QuoteForm
              compact
              defaultProduct={
                lander.slug.includes('laser')
                  ? 'Air-cooled handheld laser welder'
                  : lander.slug.includes('industrial')
                    ? 'Teaching-free industrial welding robot'
                    : 'Collaborative welding robot'
              }
            />
          </div>
          <div className="media-frame lp-media">
            <SiteImage src={lander.image} priority caption sizes="(max-width: 960px) 100vw, 520px" />
          </div>
        </div>
      </section>
      <footer className="lp-foot">
        <div className="container">
          <a href={mailtoLink}>{site.email}</a>
          {' · '}
          <a href={whatsappLink} target="_blank" rel="noreferrer">
            WhatsApp {site.whatsappDisplay}
          </a>
          {' · '}
          <Link to="/privacy">Privacy</Link>
          {' · '}
          <a href="https://www.euchio.com/">{site.legalName}</a>
        </div>
      </footer>
    </>
  )
}
