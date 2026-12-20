import { Link } from 'react-router-dom'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { PageMeta } from '../components/PageMeta'
import { products } from '../data/products'

const copy = {
  cobot: {
    path: '/products/collaborative-welding-robot',
    title: 'Collaborative Welding Robot Stations',
    h1: 'Collaborative welding robots',
    description:
      'EUCHIO collaborative welding robots: GCR5-910-W with 5 kg payload and GCR10-1300-W with 10 kg payload, drag teaching, and 500 A packages.',
    lead: 'A collaborative welding robot is a cobot packaged with a welding source and torch. Use GCR5 for compact fixtures and GCR10 for a mobile 500 A station.',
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
              <img src={product.image} alt={product.name} />
              <div className="product-card-body">
                <div className="eyebrow">{product.code}</div>
                <h3>{product.name}</h3>
                <p className="muted">{product.summary}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
