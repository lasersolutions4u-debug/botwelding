import { posts } from './blog'
import { guides } from './guides'
import { landers } from './landers'
import { products } from './products'
import { site } from './site'

export type RouteMeta = {
  title: string
  description: string
  path: string
  image?: string
  noindex?: boolean
}

const brandSuffix = `| ${site.brand} · ${site.productLine}`

export const routeMetaList: RouteMeta[] = [
  {
    path: '/',
    title: `Collaborative Welding Robots ${brandSuffix}`,
    description:
      'EUCHIO collaborative welding robots for fabrication shops: GCR5-910-W and GCR10-1300-W cobot stations with drag teaching, plus industrial cells and handheld laser welders when the part needs them.',
    image: '/images/collaborative-welding-robot-gcr10-1300-station.jpg',
  },
  {
    path: '/products',
    title: `Collaborative Welding Robots and Supporting Cells ${brandSuffix}`,
    description:
      'EUCHIO collaborative welding robots first, then teaching-free industrial welding robots and FMW-E handheld fiber laser welders for parts the cobot does not cover.',
  },
  {
    path: '/products/collaborative-welding-robot',
    title: `Collaborative Welding Robot Stations ${brandSuffix}`,
    description:
      'EUCHIO collaborative welding robots: GCR5-910-W with 5 kg payload and GCR10-1300-W with 10 kg payload, drag teaching, and 500 A packages.',
    image: '/images/collaborative-welding-robot-gcr10-1300-station.jpg',
  },
  {
    path: '/products/handheld-laser-welding-machine',
    title: `Handheld Laser Welding Machine FMW-E ${brandSuffix}`,
    description:
      'EUCHIO FMW-E handheld fiber laser welding machines: air-cooled 700–1800 W and water-cooled 1200–3000 W, with integrated wire feeder.',
    image: '/images/fmw-e-air-cooled-handheld-fiber-laser-welding-machine.jpg',
  },
  ...products.map((p) => ({
    path: `/products/${p.id}`,
    title: `${p.name} ${brandSuffix}`,
    description: p.summary,
    image: p.image,
  })),
  {
    path: '/applications',
    title: `Collaborative Welding Robot Applications ${brandSuffix}`,
    description:
      'Where EUCHIO cobot welding stations fit: mixed frames, short batches, cabinets, ship fittings, and steel structures, with industrial cells or laser welders when the envelope changes.',
  },
  {
    path: '/guides',
    title: `Collaborative Welding Robot Guides ${brandSuffix}`,
    description:
      'Buyer guides for collaborative welding robots, with comparison pages for industrial cells and handheld laser welders.',
  },
  ...guides.map((g) => ({
    path: `/guides/${g.slug}`,
    title: `${g.title} ${brandSuffix}`,
    description: g.description,
  })),
  {
    path: '/blog',
    title: `Welding Robot Blog ${brandSuffix}`,
    description:
      'Notes on EUCHIO collaborative welding robots, teaching-free industrial cells, documented cases, and station setup.',
  },
  ...posts.map((p) => ({
    path: `/blog/${p.slug}`,
    title: `${p.title} ${brandSuffix}`,
    description: p.description,
    image: p.image,
  })),
  {
    path: '/about',
    title: `About EUCHIO Collaborative Welding ${brandSuffix}`,
    description:
      'Jinan Euchio Machinery supplies collaborative welding robots configured to material, thickness, and production target.',
  },
  {
    path: '/faq',
    title: `Collaborative Welding Robot FAQ ${brandSuffix}`,
    description:
      'Answers on collaborative welding robots, when to use an industrial cell or laser welder, thickness, and quotations.',
  },
  {
    path: '/contact',
    title: `Request a Cobot Welding Quote ${brandSuffix}`,
    description:
      'Request an EUCHIO collaborative welding robot quote. Send material, thickness, and a photo. Email sales@botwelding.com or WhatsApp +86 186 1558 4502.',
  },
  {
    path: '/privacy',
    title: `Privacy Policy ${brandSuffix}`,
    description: 'How EUCHIO BotWelding handles inquiry and contact data.',
  },
  {
    path: '/terms',
    title: `Terms of Use ${brandSuffix}`,
    description: 'Website terms for EUCHIO BotWelding product information and inquiries.',
  },
  {
    path: '/thank-you',
    title: `Thank You ${brandSuffix}`,
    description: 'Your welding equipment inquiry has been received.',
    noindex: true,
  },
  ...landers.map((l) => ({
    path: `/lp/${l.slug}`,
    title: `${l.title} ${brandSuffix}`,
    description: l.description,
    image: l.image,
    noindex: true,
  })),
]

export function getRouteMeta(pathname: string): RouteMeta | undefined {
  const normalized = pathname.endsWith('/') && pathname !== '/' ? pathname.slice(0, -1) : pathname
  return routeMetaList.find((m) => m.path === normalized)
}
