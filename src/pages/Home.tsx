import { Link } from 'react-router-dom'
import { PageMeta } from '../components/PageMeta'
import { applications } from '../data/applications'
import { faqs } from '../data/faq'
import { guides } from '../data/guides'
import { families, products } from '../data/products'
import { faqPageSchema } from '../data/schema'
import { JsonLd } from '../components/JsonLd'

const cobotProducts = products.filter((product) => product.family === 'cobot')
const otherFamilies = families.filter((family) => family.id !== 'cobot')
const homeGuides = [
  'what-is-collaborative-welding-robot',
  'cobot-vs-industrial-welding-robot',
  'how-to-choose-welding-robot',
]
  .map((slug) => guides.find((guide) => guide.slug === slug))
  .filter((guide): guide is (typeof guides)[number] => Boolean(guide))

export function Home() {
  return (
    <>
      <PageMeta
        title="Collaborative Welding Robots"
        description="EUCHIO collaborative welding robots for fabrication shops: GCR5-910-W and GCR10-1300-W cobot stations with drag teaching, plus industrial cells and handheld laser welders when the part needs them."
        path="/"
      />
      <JsonLd id="faq-home" data={faqPageSchema(faqs.slice(0, 4))} />

      <section className="hero">
        <div className="container hero-grid">
          <div>
            <div className="eyebrow">EUCHIO · Collaborative welding</div>
            <h1>Collaborative welding robots for fabrication shops</h1>
            <p className="hero-lead">
              GCR5 and GCR10 cobot stations for high-mix MIG/MAG work. Drag teaching, mobile carts,
              and named power source and torch on the quotation. Industrial cells and handheld laser
              welders stay available when the part envelope asks for them.
            </p>
            <div className="btn-group">
              <Link to="/contact" className="btn btn-primary">
                Request a cobot quote
              </Link>
              <Link to="/products/collaborative-welding-robot" className="btn btn-ghost">
                View cobot stations
              </Link>
            </div>
          </div>
          <div className="hero-media">
            <img
              src="/images/collaborative-welding-robot-gcr10-1300-station.jpg"
              alt="EUCHIO GCR10-1300-W collaborative welding robot station"
              width={800}
              height={800}
            />
          </div>
        </div>
        <div className="container spec-strip">
          <span>GCR5: 5 kg, 917 mm</span>
          <span>GCR10: 10 kg, 1300 mm</span>
          <span>Drag teaching</span>
          <span>GCR10 station: 500 A</span>
        </div>
      </section>

      <section className="section band">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Definition</div>
            <h2>What is a collaborative welding robot?</h2>
            <p>
              A collaborative welding robot is a cobot arm packaged with a welding power source,
              torch, and teaching interface. EUCHIO BotWelding specifies GCR5-910-W for compact
              fixtures and GCR10-1300-W for a mobile 500 A station. Each quotation names the arm,
              power source, and torch listed on the product sheet.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Main line</div>
            <h2>Two cobot stations, specified from the sheets</h2>
          </div>
          <div className="product-grid">
            {cobotProducts.map((product) => (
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
        </div>
      </section>

      <section className="section band">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">When the cobot is not the fit</div>
            <h2>Industrial cells and handheld laser welders</h2>
            <p>
              Long structural members go to a teaching-free industrial cell. Thin sheet and repair
              work can start on a handheld fiber laser welder. Both stay on this site as supporting
              lines.
            </p>
          </div>
          <div className="card-grid">
            {otherFamilies.map((family) => (
              <Link key={family.id} to={family.path} className="card">
                <img
                  src={
                    family.id === 'industrial'
                      ? '/images/teaching-free-industrial-welding-robot-rail-cell.jpg'
                      : '/images/fmw-e-air-cooled-handheld-fiber-laser-welding-machine.jpg'
                  }
                  alt={family.title}
                />
                <div className="card-body">
                  <h3>{family.title}</h3>
                  <p className="muted">{family.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Applications</div>
            <h2>Where cobot welding stations run</h2>
          </div>
          <div className="app-grid">
            {applications.slice(0, 3).map((item) => (
              <article key={item.id} className="app-card">
                <img src={item.image} alt={item.title} />
                <div className="app-card-body">
                  <h3>{item.title}</h3>
                  <p className="muted">{item.text}</p>
                </div>
              </article>
            ))}
          </div>
          <p style={{ marginTop: 20 }}>
            <Link to="/applications">See all applications</Link>
          </p>
        </div>
      </section>

      <section className="section band">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Guides</div>
            <h2>Buyer guides for cobot welding</h2>
          </div>
          <div className="card-grid">
            {homeGuides.map((guide) => (
              <Link key={guide.slug} to={`/guides/${guide.slug}`} className="card">
                <div className="card-body">
                  <h3>{guide.title}</h3>
                  <p className="muted">{guide.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container split">
          <div>
            <h2>Send the part. Get the cobot station.</h2>
            <p>Name, email, thickness, and a photo are enough. We reply with GCR5 or GCR10, or say if another cell fits better.</p>
          </div>
          <div className="btn-group">
            <Link to="/contact" className="btn btn-primary">
              Request a quote
            </Link>
            <Link to="/guides/what-is-collaborative-welding-robot" className="btn btn-ghost">
              Read the cobot guide
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
