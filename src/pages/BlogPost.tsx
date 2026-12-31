import { Link, useParams } from 'react-router-dom'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { JsonLd } from '../components/JsonLd'
import { PageMeta } from '../components/PageMeta'
import { SiteImage } from '../components/SiteImage'
import { Updated } from '../components/Updated'
import { postBySlug, type BlogBlock } from '../data/blog'
import { articleSchema } from '../data/schema'
import { NotFound } from './NotFound'

function InlineText({ text }: { text: string }) {
  const nodes: Array<string | { href: string; label: string } | { bold: string }> = []
  const pattern = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g
  let lastIndex = 0
  let match: RegExpExecArray | null

  while ((match = pattern.exec(text))) {
    if (match.index > lastIndex) nodes.push(text.slice(lastIndex, match.index))
    const token = match[0]
    if (token.startsWith('**')) {
      nodes.push({ bold: token.slice(2, -2) })
    } else {
      const link = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
      if (link) nodes.push({ href: link[2], label: link[1] })
    }
    lastIndex = match.index + token.length
  }
  if (lastIndex < text.length) nodes.push(text.slice(lastIndex))

  return (
    <>
      {nodes.map((node, index) => {
        if (typeof node === 'string') return <span key={index}>{node}</span>
        if ('bold' in node) return <strong key={index}>{node.bold}</strong>
        if (node.href.startsWith('http')) {
          return (
            <a key={index} className="article-inline-link" href={node.href} rel="noopener noreferrer">
              {node.label}
            </a>
          )
        }
        return (
          <Link key={index} className="article-inline-link" to={node.href}>
            {node.label}
          </Link>
        )
      })}
    </>
  )
}

function CompareTable({ headers, rows }: { headers: string[]; rows: string[][] }) {
  return (
    <table className="compare-table">
      <thead>
        <tr>
          {headers.map((header) => (
            <th key={header}>{header}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.join('-')}>
            {row.map((cell) => (
              <td key={cell}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function SectionBlocks({ blocks }: { blocks: BlogBlock[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        if (block.type === 'p') {
          return (
            <p key={index}>
              <InlineText text={block.text} />
            </p>
          )
        }
        if (block.type === 'ul') {
          return (
            <ul key={index}>
              {block.items.map((item) => (
                <li key={item}>
                  <InlineText text={item} />
                </li>
              ))}
            </ul>
          )
        }
        if (block.type === 'ol') {
          return (
            <ol key={index}>
              {block.items.map((item) => (
                <li key={item}>
                  <InlineText text={item} />
                </li>
              ))}
            </ol>
          )
        }
        return <CompareTable key={index} headers={block.headers} rows={block.rows} />
      })}
    </>
  )
}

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
              {section.blocks ? (
                <SectionBlocks blocks={section.blocks} />
              ) : (
                <>
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {section.table ? <CompareTable headers={section.table.headers} rows={section.table.rows} /> : null}
                </>
              )}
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
