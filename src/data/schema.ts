import { faqs } from './faq'
import { imageRecord } from './images'
import type { Product } from './products'
import { absoluteUrl, site } from './site'

function imageObject(src: string) {
  const image = imageRecord(src)
  return {
    '@type': 'ImageObject',
    url: absoluteUrl(image.src),
    contentUrl: absoluteUrl(image.src),
    width: image.width,
    height: image.height,
    caption: image.caption,
    name: image.alt,
  }
}

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: `${site.brand} ${site.productLine}`,
  legalName: site.legalName,
  url: site.origin,
  logo: absoluteUrl('/brand/euchio-logo-whitebg.png'),
  email: site.email,
  telephone: site.phoneDisplay,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Jinan',
    addressRegion: 'Shandong',
    addressCountry: 'CN',
  },
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: site.email,
      telephone: site.phoneDisplay,
      availableLanguage: ['English', 'Chinese'],
    },
  ],
  areaServed: 'Worldwide',
  description: site.tagline,
  sameAs: ['https://www.euchio.com'],
} as const

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: `${site.brand} · ${site.productLine}`,
  url: site.origin,
  description: site.tagline,
  publisher: {
    '@type': 'Organization',
    name: site.legalName,
    url: site.origin,
  },
  inLanguage: 'en',
} as const

export function faqPageSchema(items = faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }
}

export function breadcrumbSchema(items: { label: string; path?: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.label,
      ...(item.path ? { item: absoluteUrl(item.path) } : {}),
    })),
  }
}

export function articleSchema(article: {
  title: string
  description: string
  h1: string
  slug?: string
  path?: string
  image?: string
  date?: string
}) {
  const path = article.path ?? `/guides/${article.slug}`
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.h1,
    description: article.description,
    datePublished: article.date ?? site.updated,
    dateModified: article.date ?? site.updated,
    inLanguage: 'en',
    ...(article.image ? { image: imageObject(article.image) } : {}),
    author: {
      '@type': 'Organization',
      name: site.legalName,
      url: site.origin,
    },
    publisher: {
      '@type': 'Organization',
      name: `${site.brand} ${site.productLine}`,
      logo: {
        '@type': 'ImageObject',
        url: absoluteUrl('/brand/euchio-logo-whitebg.png'),
      },
    },
    mainEntityOfPage: absoluteUrl(path),
  }
}

export function productSchema(product: Product) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `EUCHIO ${product.name}`,
    description: product.summary,
    image: [product.image, ...product.gallery]
      .filter((src, index, list) => list.indexOf(src) === index)
      .map((src) => imageObject(src)),
    brand: { '@type': 'Brand', name: site.brand },
    manufacturer: {
      '@type': 'Organization',
      name: site.legalName,
      url: site.origin,
    },
    category:
      product.family === 'laser'
        ? 'Handheld laser welding machine'
        : product.family === 'cobot'
          ? 'Collaborative welding robot'
          : 'Industrial welding robot',
    url: absoluteUrl(`/products/${product.id}`),
    additionalProperty: product.specs.slice(0, 8).map((row) => ({
      '@type': 'PropertyValue',
      name: row.label,
      value: row.value,
    })),
  }
}
