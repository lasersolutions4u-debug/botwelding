import { Link } from 'react-router-dom'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { PageMeta } from '../components/PageMeta'
import { SiteImage } from '../components/SiteImage'
import { applications } from '../data/applications'
import { cases, weldSamples } from '../data/cases'

export function Applications() {
  return (
    <>
      <PageMeta
        title="Collaborative Welding Robot Applications"
        description="Where EUCHIO cobot welding stations fit: mixed frames, short batches, cabinets, ship fittings, and steel structures, with industrial cells or laser welders when the envelope changes."
        path="/applications"
      />
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Applications' }]} />
          <div className="eyebrow">Applications</div>
          <h1>Where collaborative welding robots fit</h1>
          <p className="lead">
            Cobot stations come first for mixed frames, short batches, and movable fixtures. The
            manuals also document sheet-metal laser tables, front-frame lines, steel corners, and
            ship fittings. Industrial cells and laser welders are named when the envelope asks for
            them.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container app-grid">
          {applications.map((item) => (
            <article key={item.id} className="app-card" id={item.id}>
              <SiteImage src={item.image} sizes="(max-width: 960px) 100vw, 360px" />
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
      <section className="section band">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Manual cases</div>
            <h2>Documented application cases</h2>
            <p>
              Each case below is taken from the collaborative welding robot manual or the
              teaching-free brochure. Component brands are listed only where the manual names them.
            </p>
          </div>
          <div className="case-list">
            {cases.map((item) => (
              <article key={item.id} className="case-card" id={item.id}>
                <SiteImage src={item.image} caption sizes="(max-width: 960px) 100vw, 520px" />
                <div>
                  <div className="eyebrow">{item.industry}</div>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <table className="spec-table">
                    <tbody>
                      {item.facts.map((fact) => (
                        <tr key={fact.label}>
                          <th>{fact.label}</th>
                          <td>{fact.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <p>
                    <Link to={item.productPath}>{item.productLabel}</Link>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">Weld samples</div>
            <h2>Finished seams from the cobot manual</h2>
          </div>
          <div className="gallery sample-gallery">
            {weldSamples.map((item) => (
              <SiteImage key={item.src} src={item.src} caption sizes="(max-width: 960px) 50vw, 260px" />
            ))}
          </div>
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
