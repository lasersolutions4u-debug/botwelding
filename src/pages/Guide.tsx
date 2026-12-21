import { Link, useParams } from 'react-router-dom'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { JsonLd } from '../components/JsonLd'
import { PageMeta } from '../components/PageMeta'
import { Updated } from '../components/Updated'
import { guideBySlug } from '../data/guides'
import { articleSchema, faqPageSchema } from '../data/schema'
import { NotFound } from './NotFound'

export function Guide() {
  const { slug = '' } = useParams()
  const guide = guideBySlug(slug)
  if (!guide) return <NotFound />

  return (
    <>
      <PageMeta title={guide.title} description={guide.description} path={`/guides/${guide.slug}`} type="article" />
      <JsonLd id="guide-faq" data={faqPageSchema(guide.faqs)} />
      <JsonLd
        id="guide-article"
        data={articleSchema({
          title: guide.title,
          description: guide.description,
          h1: guide.h1,
          slug: guide.slug,
        })}
      />
      <section className="page-hero">
        <div className="container narrow">
          <Breadcrumbs
            items={[
              { label: 'Home', path: '/' },
              { label: 'Guides', path: '/guides' },
              { label: guide.title },
            ]}
          />
          <div className="eyebrow">{guide.eyebrow}</div>
          <h1>{guide.h1}</h1>
          <Updated />
          <p className="lead">{guide.definition}</p>
        </div>
      </section>
      <section className="section">
        <div className="container narrow prose">
          {guide.sections.map((section) => (
            <div key={section.heading} style={{ marginBottom: 32 }}>
              <h2>{section.heading}</h2>
              {section.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {section.table ? (
                <table className="compare-table">
                  <thead>
                    <tr>
                      {section.table.headers.map((h) => (
                        <th key={h}>{h}</th>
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
          ))}
          <h2>FAQ</h2>
          <div className="faq-list">
            {guide.faqs.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
          <p>
            {guide.related.map((item) => (
              <span key={item.to}>
                <Link to={item.to}>{item.label}</Link>
                {' · '}
              </span>
            ))}
            <Link to="/contact">Request a quote</Link>
          </p>
        </div>
      </section>
    </>
  )
}
