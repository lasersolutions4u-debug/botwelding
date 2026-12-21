import { Link, useParams } from 'react-router-dom'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { JsonLd } from '../components/JsonLd'
import { PageMeta } from '../components/PageMeta'
import { SiteImage } from '../components/SiteImage'
import { Updated } from '../components/Updated'
import { postBySlug } from '../data/blog'
import { articleSchema } from '../data/schema'
import { NotFound } from './NotFound'

export function BlogPost() {
  const { slug = '' } = useParams()
  const post = postBySlug(slug)
  if (!post) return <NotFound />

  return (
    <>
      <PageMeta
        title={post.title}
        description={post.description}
        path={`/blog/${post.slug}`}
        image={post.image}
        type="article"
      />
      <JsonLd
        id="blog-article"
        data={articleSchema({
          title: post.title,
          description: post.description,
          h1: post.h1,
          path: `/blog/${post.slug}`,
          image: post.image,
          date: post.date,
        })}
      />
      <section className="page-hero">
        <div className="container narrow">
          <Breadcrumbs
            items={[
              { label: 'Home', path: '/' },
              { label: 'Blog', path: '/blog' },
              { label: post.title },
            ]}
          />
          <div className="eyebrow">
            {post.eyebrow} · {post.date}
          </div>
          <h1>{post.h1}</h1>
          <Updated />
          <p className="lead">{post.excerpt}</p>
        </div>
      </section>
      <section className="section">
        <div className="container narrow prose">
          <SiteImage className="article-hero" src={post.image} priority caption sizes="(max-width: 960px) 100vw, 760px" />
          {post.sections.map((section) => (
            <div key={section.heading} style={{ marginBottom: 32 }}>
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
          ))}
          <p>
            {post.related.map((item) => (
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
