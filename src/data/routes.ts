import { guides } from './guides'
import { landers } from './landers'
import { products } from './products'

export const prerenderRoutes = [
  '/',
  '/products',
  '/products/collaborative-welding-robot',
  '/products/handheld-laser-welding-machine',
  ...products.map((p) => `/products/${p.id}`),
  '/applications',
  '/guides',
  ...guides.map((g) => `/guides/${g.slug}`),
  '/about',
  '/faq',
  '/contact',
  '/privacy',
  '/terms',
  '/thank-you',
  ...landers.map((l) => `/lp/${l.slug}`),
]
