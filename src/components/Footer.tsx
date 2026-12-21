import { Link } from 'react-router-dom'
import { mailtoLink, relatedSites, site, telLink, whatsappLink } from '../data/site'
import { Logo } from './Logo'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo />
            <p>
              Collaborative welding robots from {site.legalName}, configured to material, thickness,
              and production target. Industrial cells and laser welders available when the part needs
              them.
            </p>
          </div>
          <div className="footer-col">
            <h3>Products</h3>
            <Link to="/products/collaborative-welding-robot">Collaborative welding robots</Link>
            <Link to="/products/teaching-free-welding-robot">Teaching-free welding robots</Link>
            <Link to="/products/handheld-laser-welding-machine">Handheld laser welders</Link>
            <Link to="/applications">Applications</Link>
          </div>
          <div className="footer-col">
            <h3>Guides</h3>
            <Link to="/guides/what-is-collaborative-welding-robot">What is a cobot welder</Link>
            <Link to="/guides/cobot-vs-industrial-welding-robot">Cobot vs industrial robot</Link>
            <Link to="/guides/how-to-choose-welding-robot">How to choose a cobot</Link>
            <Link to="/guides/teaching-free-welding-robot">Teaching-free robot</Link>
            <Link to="/blog">Blog</Link>
          </div>
          <div className="footer-col">
            <h3>Contact</h3>
            <a href={mailtoLink}>{site.email}</a>
            <a href={telLink}>{site.phoneDisplay}</a>
            <a href={whatsappLink} target="_blank" rel="noreferrer">
              WhatsApp {site.whatsappDisplay}
            </a>
            <p>{site.address}</p>
          </div>
        </div>
        <div className="footer-col" style={{ marginTop: 28 }}>
          <h3>Related equipment</h3>
          {relatedSites.map((item) => (
            <a key={item.href} href={item.href} rel="noopener noreferrer">
              {item.label}
            </a>
          ))}
        </div>
        <div className="footer-bottom">
          <span>
            {site.legalName} · {site.domain}
          </span>
          <span>
            <Link to="/privacy">Privacy</Link>
            {' · '}
            <Link to="/terms">Terms</Link>
            {' · '}
            <a href="/llms.txt">llms.txt</a>
            {' · '}
            <a href="/sitemap.xml">Sitemap</a>
          </span>
        </div>
      </div>
    </footer>
  )
}
