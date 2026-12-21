import { Link } from 'react-router-dom'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { PageMeta } from '../components/PageMeta'
import { SiteImage } from '../components/SiteImage'
import { families, products } from '../data/products'

export function Products() {
  return (
    <>
      <PageMeta
        title="Collaborative Welding Robots and Supporting Cells"
        description="EUCHIO collaborative welding robots first, then teaching-free industrial welding robots and FMW-E handheld fiber laser welders for parts the cobot does not cover."
        path="/products"
      />
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Products' }]} />
          <div className="eyebrow">Products</div>
          <h1>Collaborative welding robots first</h1>
          <p className="lead">
            Start with GCR5 or GCR10 cobot stations. Teaching-free industrial cells and handheld
            laser welders stay listed for long members and thin sheet. Open a model for payload,
            reach, power, thickness, package contents, and the components named on the quotation.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          {families.map((family) => (
            <div key={family.id} style={{ marginBottom: 48 }}>
              <h2>{family.title}</h2>
              <p className="muted">{family.summary}</p>
              <div className="product-grid">
                {products
                  .filter((p) => p.family === family.id)
                  .map((product) => (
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
            </div>
          ))}
        </div>
      </section>
      <section className="cta-band">
        <div className="container split">
          <div>
            <h2>Send the part. Get the process.</h2>
            <p>Material, thickness, joint, and a photo are enough for a first configuration.</p>
          </div>
          <div className="btn-group">
            <Link to="/contact" className="btn btn-primary">
              Request a quote
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
