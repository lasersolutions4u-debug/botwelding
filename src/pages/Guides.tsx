import { Link } from 'react-router-dom'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { PageMeta } from '../components/PageMeta'
import { guides } from '../data/guides'

export function Guides() {
  return (
    <>
      <PageMeta
        title="Collaborative Welding Robot Guides"
        description="Buyer guides for collaborative welding robots, with comparison pages for industrial cells and handheld laser welders."
        path="/guides"
      />
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Guides' }]} />
          <div className="eyebrow">Guides</div>
          <h1>Collaborative welding robot guides</h1>
          <p className="lead">Start with the cobot definition and selection pages. Comparison guides cover industrial cells and handheld laser welders.</p>
        </div>
      </section>
      <section className="section">
        <div className="container card-grid">
          {guides.map((guide) => (
            <Link key={guide.slug} to={`/guides/${guide.slug}`} className="card">
              <div className="card-body">
                <div className="eyebrow">{guide.eyebrow}</div>
                <h2>{guide.title}</h2>
                <p className="muted">{guide.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
