import { Link } from 'react-router-dom'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { PageMeta } from '../components/PageMeta'
import { SiteImage } from '../components/SiteImage'
import { cases } from '../data/cases'
import { products } from '../data/products'

const copy = {
  cobot: {
    path: '/products/collaborative-welding-robot',
    title: 'Collaborative Welding Robot Stations',
    h1: 'Collaborative welding robots',
    description:
      'EUCHIO collaborative welding robots: GCR5-910-W with 5 kg payload and GCR10-1300-W with 10 kg payload, drag teaching, and 500 A packages.',
    lead: 'A collaborative welding robot is a cobot packaged with a welding source and torch. Use GCR5 for compact fixtures and GCR10 for a mobile 500 A station. The cobot manual places these stations on small-batch, non-standard, and mixed-fixture work.',
  },
  laser: {
    path: '/products/handheld-laser-welding-machine',
    title: 'Handheld Laser Welding Machine FMW-E',
    h1: 'Handheld laser welding machines',
    description:
      'EUCHIO FMW-E handheld fiber laser welding machines: air-cooled 700–1800 W and water-cooled 1200–3000 W, with integrated wire feeder.',
    lead: 'Supporting line for thin sheet, cabinets, furniture, and repair. Repeating fixture seams usually stay on a collaborative welding robot. Choose air-cooled for lighter 220 V work, or water-cooled for higher power and longer duty.',
  },
} as const

export function Family({ family }: { family: 'cobot' | 'laser' }) {
  const meta = copy[family]
  const list = products.filter((p) => p.family === family)
  const cobotCases = cases.filter((item) => item.productPath.includes('gcr') || item.id !== 'teaching-free-frames')
  return (
    <>
      <PageMeta title={meta.title} description={meta.description} path={meta.path} image={list[0]?.image} />
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs
            items={[
              { label: 'Home', path: '/' },
              { label: 'Products', path: '/products' },
              { label: meta.h1 },
            ]}
          />
          <div className="eyebrow">Product family</div>
          <h1>{meta.h1}</h1>
          <p className="lead">{meta.lead}</p>
        </div>
      </section>
      <section className="section">
        <div className="container product-grid">
          {list.map((product) => (
            <Link key={product.id} to={`/products/${product.id}`} className="product-card">
              <SiteImage src={product.image} sizes="(max-width: 960px) 100vw, 360px" />
              <div className="product-card-body">
                <div className="eyebrow">{product.code}</div>
                <h3>{product.name}</h3>
                <p className="muted">{product.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
      {family === 'cobot' ? (
        <>
          <section className="section band">
            <div className="container split">
              <div>
                <h2>How a cobot station is chosen</h2>
                <p>
                  The cobot manual compares collaborative and industrial welding robots. Collaborative
                  stations fit small batches, non-standard parts, changing fixtures, and repair
                  stations. They use drag teaching, take less floor space, and can work beside people
                  without a full industrial fence. Payload and continuous welding capacity still limit
                  heavy thick-plate production.
                </p>
                <p>
                  The documented GCR10 station is a mobile 500 A package: drag teaching, water-cooled
                  torch, magnetic base, and cart. GCR5-910-W stays the compact arm for smaller
                  envelopes, including the inverted front-frame case and the ship-fitting case in the
                  manual.
                </p>
              </div>
              <div className="media-frame">
                <SiteImage
                  src="/images/collaborative-welding-robot-gcr10-cart-station.jpg"
                  caption
                  sizes="(max-width: 960px) 100vw, 520px"
                />
              </div>
            </div>
          </section>
          <section className="section">
            <div className="container">
              <h2>Documented cobot cases</h2>
              <div className="card-grid">
                {cobotCases.slice(0, 3).map((item) => (
                  <article key={item.id} className="card">
                    <SiteImage src={item.image} sizes="(max-width: 960px) 100vw, 360px" />
                    <div className="card-body">
                      <div className="eyebrow">{item.industry}</div>
                      <h3>{item.title}</h3>
                      <p className="muted">{item.summary}</p>
                    </div>
                  </article>
                ))}
              </div>
              <p style={{ marginTop: 20 }}>
                <Link to="/applications">See all applications and cases</Link>
              </p>
            </div>
          </section>
        </>
      ) : null}
    </>
  )
}
