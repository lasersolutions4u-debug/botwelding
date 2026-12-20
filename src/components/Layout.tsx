import { Outlet, useLocation } from 'react-router-dom'
import { organizationSchema, websiteSchema } from '../data/schema'
import { Footer } from './Footer'
import { Header } from './Header'
import { JsonLd } from './JsonLd'
import { ScrollToTop } from './ScrollToTop'
import { WhatsAppFloat } from './WhatsAppFloat'
import { Logo } from './Logo'
import { site, telLink } from '../data/site'

export function Layout() {
  const { pathname } = useLocation()
  const isLp = pathname.startsWith('/lp/')

  return (
    <div className={isLp ? 'lp-shell' : undefined}>
      <JsonLd id="organization" data={organizationSchema} />
      <JsonLd id="website" data={websiteSchema} />
      <ScrollToTop />
      {isLp ? (
        <div className="container lp-top">
          <Logo />
          <a href={telLink}>{site.phoneDisplay}</a>
        </div>
      ) : (
        <Header />
      )}
      <main>
        <Outlet />
      </main>
      {isLp ? null : <Footer />}
      <WhatsAppFloat />
    </div>
  )
}
