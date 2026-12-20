import { Link } from 'react-router-dom'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { PageMeta } from '../components/PageMeta'
import { applications } from '../data/applications'

export function Applications() {
  return (
    <>
      <PageMeta
        title="Collaborative Welding Robot Applications"
        description="Where EUCHIO cobot welding stations fit: mixed frames, short batches, cabinets, and fittings, with industrial cells or laser welders when the envelope changes."
        path="/applications"
      />
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Applications' }]} />
          <div className="eyebrow">Applications</div>
          <h1>Where collaborative welding robots fit</h1>
          <p className="lead">Cobot stations come first for mixed frames, short batches, and movable fixtures. Industrial cells and laser welders are named only when the envelope asks for them.</p>
        </div>
      </section>
      <section className="section">
        <div className="container app-grid">
          {applications.map((item) => (
            <article key={item.id} className="app-card" id={item.id}>
              <img src={item.image} alt={item.title} />
              <div className="app-card-body">
                <h2>{item.title}</h2>
                <p className="muted">{item.text}</p>
                <p>
                  <strong>Typical fit:</strong> {item.recommend}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="cta-band">
        <div className="container split">
          <div>
            <h2>Match the cell to the part</h2>
            <p>Send envelope, thickness, and batch size. We recommend cobot, teaching-free cell, or laser welder.</p>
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
