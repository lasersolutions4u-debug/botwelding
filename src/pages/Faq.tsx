import { Link } from 'react-router-dom'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { JsonLd } from '../components/JsonLd'
import { PageMeta } from '../components/PageMeta'
import { faqs } from '../data/faq'
import { faqPageSchema } from '../data/schema'

export function Faq() {
  return (
    <>
      <PageMeta
        title="Collaborative Welding Robot FAQ"
        description="Answers on collaborative welding robots, when to use an industrial cell or laser welder, thickness, and quotations."
        path="/faq"
      />
      <JsonLd id="faq" data={faqPageSchema()} />
      <section className="page-hero">
        <div className="container narrow">
          <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'FAQ' }]} />
          <div className="eyebrow">FAQ</div>
          <h1>Collaborative welding robot questions</h1>
        </div>
      </section>
      <section className="section">
        <div className="container narrow faq-list">
          {faqs.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
          <p style={{ marginTop: 28 }}>
            <Link to="/contact" className="btn btn-primary">
              Request a quote
            </Link>
          </p>
        </div>
      </section>
    </>
  )
}
