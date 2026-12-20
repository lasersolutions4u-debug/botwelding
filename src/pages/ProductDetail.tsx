import { Link, useParams } from 'react-router-dom'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { JsonLd } from '../components/JsonLd'
import { PageMeta } from '../components/PageMeta'
import { QuoteForm } from '../components/QuoteForm'
import { Updated } from '../components/Updated'
import { productById } from '../data/products'
import { faqPageSchema, productSchema } from '../data/schema'
import { NotFound } from './NotFound'

export function ProductDetail() {
  const { id = '' } = useParams()
  const product = productById(id)
  if (!product) return <NotFound />

  return (
    <>
      <PageMeta
        title={product.name}
        description={product.summary}
        path={`/products/${product.id}`}
        image={product.image}
        type="product"
      />
      <JsonLd id="product" data={productSchema(product)} />
      <JsonLd id="product-faq" data={faqPageSchema(product.faqs)} />
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs
            items={[
              { label: 'Home', path: '/' },
              { label: 'Products', path: '/products' },
              { label: product.shortName },
            ]}
          />
        </div>
      </section>
      <section className="section" style={{ paddingTop: 12 }}>
        <div className="container split">
          <div>
            <div className="eyebrow">{product.code}</div>
            <h1>{product.name}</h1>
            <Updated />
            <p className="lead">{product.definition}</p>
            <ul>
              {product.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="btn-group">
              <Link to="/contact" className="btn btn-primary">
                Request a quote
              </Link>
            </div>
          </div>
          <div className="media-frame">
            <img src={product.image} alt={product.name} />
          </div>
        </div>
      </section>
      <section className="section band">
        <div className="container split">
          <div>
            <h2>Technical data</h2>
            <table className="spec-table">
              <tbody>
                {product.specs.map((row) => (
                  <tr key={row.label}>
                    <th>{row.label}</th>
                    <td>{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div>
            <h2>Typical applications</h2>
            <ul>
              {product.applications.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="gallery">
              {product.gallery.map((src) => (
                <img key={src} src={src} alt={`${product.shortName} detail`} />
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container split">
          <div>
            <h2>Questions on this model</h2>
            <div className="faq-list">
              {product.faqs.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
          <div>
            <h2>Ask for this configuration</h2>
            <QuoteForm
              defaultProduct={
                product.family === 'cobot'
                  ? 'Collaborative welding robot'
                  : product.family === 'industrial'
                    ? 'Teaching-free industrial welding robot'
                    : product.id.includes('air')
                      ? 'Air-cooled handheld laser welder'
                      : 'Water-cooled handheld laser welder'
              }
            />
          </div>
        </div>
      </section>
    </>
  )
}
