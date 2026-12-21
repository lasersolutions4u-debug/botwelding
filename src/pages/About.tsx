import { Link } from 'react-router-dom'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { PageMeta } from '../components/PageMeta'
import { relatedSites, site } from '../data/site'

export function About() {
  return (
    <>
      <PageMeta
        title="About EUCHIO Collaborative Welding"
        description="Jinan Euchio Machinery supplies collaborative welding robots configured to material, thickness, and production target."
        path="/about"
      />
      <section className="page-hero">
        <div className="container narrow">
          <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'About' }]} />
          <div className="eyebrow">Company</div>
          <h1>Jinan Euchio Machinery Co., Ltd.</h1>
          <p className="lead">
            EUCHIO is the equipment brand of {site.legalName}, based in Jinan, Shandong. This site
            is the collaborative welding robot line: GCR5 and GCR10 cobot stations for high-mix
            fabrication. Teaching-free industrial cells and handheld fiber laser welders are
            specified when reach, duty, or sheet thickness asks for them.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container narrow prose">
          <h2>How we configure a welding station</h2>
          <p>
            Engineering starts with the work, not with a catalogue page. Material, thickness, part
            size, and production target decide the configuration. When a change you asked for will
            not serve the application, we say so before you order it.
          </p>
          <p>
            Every quotation names the components that matter: on a robot, the arm and its
            controller; on a cobot station, the power source and torch; on a water-cooled laser
            welder, the laser source listed on the sheet. You should know what you are buying and
            why it is specified that way.
          </p>
          <h2>What the manuals say about the work</h2>
          <p>
            The collaborative welding robot manual places cobot stations on small-batch,
            non-standard, and mixed-fixture work. Documented cases include sheet-metal laser
            welding, front-frame and door-panel stations, steel-structure corner fillets, and ship
            fairleads and bollards. The teaching-free brochure lists automobiles, ships, steel
            structures, construction machinery, aerospace, and pipelines for rail and gantry cells.
          </p>
          <p>
            Industrial robots on that comparison fit standardized, high-volume thick plate. Cobots
            fit flexible small-batch production. We use that split when we recommend a cell.
          </p>
          <h2>Who we work with</h2>
          <p>
            We serve equipment brands, distributors, and system integrators who need machines
            configured to their specification. We also work with fabricators buying a single
            station who want one straight answer. Both get the same engineering desk.
          </p>
          <h2>Support</h2>
          <p>
            Support begins before anything goes wrong: documentation, operator training at
            handover, and spare and wear parts against the bill of materials. On the GCR10 cobot
            station that includes torch nozzles, contact tips, and wire-feed wear parts listed in
            the product manual, with replacement intervals for each item.
          </p>
          <h2>Related equipment around the welding bay</h2>
          <p>
            Welding rarely sits alone. Laser-cut shops often need edge finishing, assist-gas
            equipment, and sheet handling at the same site.
          </p>
          <ul>
            {relatedSites.map((item) => (
              <li key={item.href}>
                <a href={item.href} rel="noopener noreferrer">
                  {item.label}
                </a>
                {' — '}
                {item.note}
              </li>
            ))}
          </ul>
          <p>
            <Link to="/contact" className="btn btn-primary">
              Share your application
            </Link>
          </p>
        </div>
      </section>
    </>
  )
}
