import { Link } from 'react-router-dom'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { PageMeta } from '../components/PageMeta'
import { SiteImage } from '../components/SiteImage'
import { posts } from '../data/blog'

export function Blog() {
  return (
    <>
      <PageMeta
        title="Welding Robot Blog"
        description="Notes on EUCHIO collaborative welding robots, teaching-free industrial cells, documented cases, and station setup. New posts can be added here as the line develops."
        path="/blog"
      />
      <section className="page-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Home', path: '/' }, { label: 'Blog' }]} />
          <div className="eyebrow">Blog</div>
          <h1>Welding notes, cases, and station setup</h1>
          <p className="lead">
            Buyer guides stay on the Guides pages. This blog is for documented cases, process notes,
            and later shop updates. Each post starts from the product manuals.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container card-grid">
          {posts.map((post) => (
            <Link key={post.slug} to={`/blog/${post.slug}`} className="card">
              <SiteImage src={post.image} sizes="(max-width: 960px) 100vw, 360px" />
              <div className="card-body">
                <div className="eyebrow">
                  {post.eyebrow} · {post.date}
                </div>
                <h2>{post.title}</h2>
                <p className="muted">{post.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
