import { faqs } from './faq'
import type { Product } from './products'
import { absoluteUrl, site } from './site'

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: `${site.brand} ${site.productLine}`,
  legalName: site.legalName,
  url: site.origin,
  logo: absoluteUrl('/brand/icon-512.png'),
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

export function productSchema(product: Product) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `EUCHIO ${product.name}`,
    description: product.summary,
    image: absoluteUrl(product.image),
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
