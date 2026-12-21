export const site = {
  brand: 'EUCHIO',
  productLine: 'BotWelding',
  legalName: 'Jinan Euchio Machinery Co., Ltd.',
  tagline: 'Collaborative welding robots for fabrication shops, with industrial cells and laser welders when the part needs them',
  email: 'sales@botwelding.com',
  phone: '+8618615584520',
  phoneDisplay: '+86 186 1558 4520',
  whatsapp: '+8618615584502',
  whatsappDisplay: '+86 186 1558 4502',
  address: 'Jinan, Shandong, China',
  domain: 'botwelding.com',
  origin: 'https://botwelding.com',
  defaultOgImage: '/images/collaborative-welding-robot-gcr10-1300-station.jpg',
  locale: 'en_US',
  updated: '2026-12-21',
} as const

export const absoluteUrl = (path = '/') => {
  if (path.startsWith('http')) return path
  let normalized = path.startsWith('/') ? path : `/${path}`
  if (normalized === '/') return `${site.origin}/`
  if (/\.[a-zA-Z0-9]+$/.test(normalized)) return `${site.origin}${normalized}`
  if (!normalized.endsWith('/')) normalized += '/'
  return `${site.origin}${normalized}`
}

export const whatsappLink = `https://wa.me/${site.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(
  'Hello EUCHIO, I need a collaborative welding robot quote. Material / thickness / photos attached if possible.',
)}`
export const mailtoLink = `mailto:${site.email}`
export const telLink = `tel:${site.phone}`

export const nav = [
  { to: '/products', label: 'Products' },
  { to: '/applications', label: 'Applications' },
  { to: '/guides', label: 'Guides' },
  { to: '/blog', label: 'Blog' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
] as const

export const relatedSites = [
  {
    href: 'https://www.euchio.com',
    label: 'EUCHIO sheet metal equipment',
    note: 'Laser cutting, bending, and related fabrication machines',
  },
  {
    href: 'https://gasmixtech.com',
    label: 'Gas mixing for laser processing',
    note: 'Assist-gas mixing units used around laser cutting and welding lines',
  },
  {
    href: 'https://deburringtech.com',
    label: 'Metal deburring machines',
    note: 'Edge finishing after laser cutting, before or after welding',
  },
  {
    href: 'https://smart-hoist.com',
    label: 'Servo hoists and light cranes',
    note: 'Sheet and fixture handling at welding and cutting stations',
  },
] as const
