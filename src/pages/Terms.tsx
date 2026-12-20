import { Breadcrumbs } from '../components/Breadcrumbs'
import { PageMeta } from '../components/PageMeta'
import { site } from '../data/site'

export function Terms() {
  return (
    <>
      <PageMeta title="Terms of Use" description="Website terms for EUCHIO BotWelding product information and inquiries." path="/terms" type="article" />
      <section className="page-hero">
        <div className="container narrow">
          <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Terms' }]} />
          <h1>Terms of use</h1>
        </div>
      </section>
      <section className="section">
        <div className="container narrow prose">
          <p>
            Product data on this site comes from EUCHIO technical sheets. Specifications can change
            with configuration. A quotation, not a web page, is the commercial offer.
          </p>
          <p>
            Images show typical stations and applications. They are not a promise that every option
            is included in a base package.
          </p>
          <p>
            Contact {site.email} if a figure on this site does not match the sheet you were sent.
          </p>
        </div>
      </section>
    </>
  )
}
