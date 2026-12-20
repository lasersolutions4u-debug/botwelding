export type Lander = {
  slug: string
  title: string
  description: string
  h1: string
  lead: string
  image: string
  bullets: string[]
  productPath: string
  productLabel: string
}

export const landers: Lander[] = [
  {
    slug: 'collaborative-welding-robot',
    title: 'Collaborative Welding Robot Quote',
    description:
      'Request a quote for an EUCHIO collaborative welding robot. GCR5 and GCR10 cobot stations with drag teaching and 500 A packages.',
    h1: 'Collaborative welding robot for high-mix fabrication',
    lead: 'Send the part photo and thickness. We reply with a GCR5 or GCR10 station recommendation and a named-component quotation.',
    image: '/images/collaborative-welding-robot-gcr10-1300-station.jpg',
    bullets: [
      '5 kg / 917 mm or 10 kg / 1300 mm cobot arms',
      'Drag teaching and documented safety functions',
      'GCR10 station: 500 A water-cooled torch, magnetic base, mobile cart',
      'Carbon steel and stainless steel, 3–30 mm on the documented package',
    ],
    productPath: '/products/gcr10-1300-w',
    productLabel: 'See GCR10-1300-W specs',
  },
  {
    slug: 'handheld-laser-welder',
    title: 'Handheld Laser Welding Machine Quote',
    description:
      'Request a quote for an EUCHIO handheld fiber laser welding machine. Air-cooled 700–1800 W and water-cooled 1200–3000 W FMW-E models.',
    h1: 'Handheld fiber laser welding machine',
    lead: 'Tell us the material and thickness. We match an air-cooled or water-cooled FMW-E model and confirm voltage, torch, and wire feeder.',
    image: '/images/fmw-e-air-cooled-handheld-fiber-laser-welding-machine.jpg',
    bullets: [
      'Air-cooled models up to 1800 W, 220 V, 40–54 kg',
      'Water-cooled models 1200–3000 W with Raycus sources',
      'Integrated wire feeder, 0.8–1.6 mm wire',
      'Torch can later mount on a collaborative robot',
    ],
    productPath: '/products/handheld-laser-welding-machine',
    productLabel: 'Compare laser welder models',
  },
  {
    slug: 'industrial-welding-robot',
    title: 'Industrial Welding Robot Quote',
    description:
      'Request a quote for an EUCHIO teaching-free industrial welding robot with 3D vision, rail, or gantry layout.',
    h1: 'Teaching-free industrial welding robot',
    lead: 'For H-beams, machinery frames, and ship assemblies. Send the member size and we recommend ground rail, inverted rail, or gantry.',
    image: '/images/teaching-free-industrial-welding-robot-rail-cell.jpg',
    bullets: [
      '2010 mm reach, 12 kg payload, ±0.07 mm repeatability',
      '3D vision scan then weld-path generation',
      'Ground rail, inverted rail, or gantry layouts',
      'Vision accuracy ≤0.5 mm on the published sheet',
    ],
    productPath: '/products/teaching-free-welding-robot',
    productLabel: 'See teaching-free cell specs',
  },
]

export const landerBySlug = (slug: string) => landers.find((l) => l.slug === slug)
