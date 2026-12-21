import { Link, useParams } from 'react-router-dom'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { JsonLd } from '../components/JsonLd'
import { PageMeta } from '../components/PageMeta'
import { QuoteForm } from '../components/QuoteForm'
import { SiteImage } from '../components/SiteImage'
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
            <SiteImage src={product.image} priority caption sizes="(max-width: 960px) 100vw, 520px" />
          </div>
        </div>
      </section>
      {product.packageItems ? (
        <section className="section band">
          <div className="container">
            <h2>What the documented station includes</h2>
            <ul className="package-list">
              {product.packageItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
      <section className="section">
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
                <SiteImage key={src} src={src} caption sizes="(max-width: 960px) 50vw, 240px" />
              ))}
            </div>
          </div>
        </div>
      </section>
      {product.sections?.map((section) => (
        <section key={section.heading} className="section band">
          <div className={`container ${section.image ? 'split' : 'narrow prose'}`}>
            <div>
              <h2>{section.heading}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.table ? (
                <table className="compare-table">
                  <thead>
                    <tr>
                      {section.table.headers.map((header) => (
                        <th key={header}>{header}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {section.table.rows.map((row) => (
                      <tr key={row.join('-')}>
                        {row.map((cell) => (
                          <td key={cell}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : null}
            </div>
            {section.image ? (
              <div className="media-frame">
                <SiteImage src={section.image} caption sizes="(max-width: 960px) 100vw, 520px" />
              </div>
            ) : null}
          </div>
        </section>
      ))}
      {product.wearParts ? (
        <section className="section">
          <div className="container">
            <h2>Wear parts and replacement intervals</h2>
            <p className="muted">
              The GCR10 manual lists these torch and wire-feed parts. Regular replacement is specified
              to keep the weld stable.
            </p>
            <table className="compare-table">
              <thead>
                <tr>
                  <th>Part</th>
                  <th>Brand</th>
                  <th>Spec</th>
                  <th>Interval</th>
                </tr>
              </thead>
              <tbody>
                {product.wearParts.map((part) => (
                  <tr key={part.name}>
                    <td>{part.name}</td>
                    <td>{part.brand}</td>
                    <td>{part.spec}</td>
                    <td>{part.interval}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : null}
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
