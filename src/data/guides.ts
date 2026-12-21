export type Guide = {
  slug: string
  title: string
  description: string
  h1: string
  eyebrow: string
  definition: string
  sections: { heading: string; body: string[]; table?: { headers: string[]; rows: string[][] } }[]
  faqs: { q: string; a: string }[]
  related: { to: string; label: string }[]
}

export const guides: Guide[] = [
  {
    slug: 'what-is-collaborative-welding-robot',
    title: 'What Is a Collaborative Welding Robot?',
    description:
      'A collaborative welding robot is a cobot packaged with a welding source and torch. See payload, reach, teaching method, and when a cobot fits a fabrication shop.',
    h1: 'What is a collaborative welding robot?',
    eyebrow: 'Definition',
    definition:
      'A collaborative welding robot is a cobot arm integrated with a welding power source, torch, and teaching interface so operators can automate repeating seams without building a full industrial cell. EUCHIO stations use GCR5-910-W (5 kg, 917 mm) or GCR10-1300-W (10 kg, 1300 mm) arms with drag teaching.',
    sections: [
      {
        heading: 'How cobot welding works',
        body: [
          'The operator moves the station to the fixture, clamps the magnetic base on a steel table when required, and drag-teaches the seam. The documented GCR10 station then runs a 500 A water-cooled torch on carbon steel or stainless steel.',
          'Cobots are specified for high-mix work. They are not a substitute for a rail-mounted industrial cell on long structural members.',
        ],
      },
      {
        heading: 'EUCHIO cobot welding specs',
        body: ['Use these figures from the product sheets when you compare stations.'],
        table: {
          headers: ['Item', 'GCR5-910-W', 'GCR10-1300-W'],
          rows: [
            ['Payload', '5 kg', '10 kg'],
            ['Reach', '917 mm', '1300 mm'],
            ['Repeatability', '±0.02 mm', '±0.03 mm'],
            ['Arm IP', 'IP54', 'IP65'],
            ['Typical use', 'Compact fixtures', 'Mobile 500 A station'],
          ],
        },
      },
      {
        heading: 'When a cobot is the first station to quote',
        body: [
          'Start with a cobot when the shop runs mixed parts, short batches, and fixtures that change during the day. The GCR10 station is documented as a mobile cart with a magnetic base for carbon-steel platforms.',
          'Move to a teaching-free industrial cell when the member is long or the layout needs a rail or gantry. Use a handheld laser welder when the seam is thin sheet or repair work, then return repeating fixture seams to the cobot.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can a collaborative welding robot work beside people?',
        a: 'The cobot sheets list 16 TÜV-certified safety functions, including collision detection and force monitoring. A welding arc still needs the usual PPE, fume control, and a site risk assessment.',
      },
    ],
    related: [
      { to: '/products/gcr10-1300-w', label: 'GCR10-1300-W station' },
      { to: '/guides/cobot-vs-industrial-welding-robot', label: 'Cobot vs industrial robot' },
    ],
  },
  {
    slug: 'cobot-vs-industrial-welding-robot',
    title: 'Cobot vs Industrial Welding Robot',
    description:
      'Compare collaborative welding robots and teaching-free industrial welding robots by batch size, programming, reach, and typical parts.',
    h1: 'Cobot vs industrial welding robot',
    eyebrow: 'Comparison',
    definition:
      'A cobot welding station fits high-mix, smaller batches and movable fixtures. A teaching-free industrial welding robot fits longer structural parts, 3D vision path generation, and rail or gantry layouts. EUCHIO supplies both, so the part envelope and batch pattern decide the cell.',
    sections: [
      {
        heading: 'Side-by-side comparison',
        body: ['The product manual compares the two approaches for fabrication shops.'],
        table: {
          headers: ['Criterion', 'Collaborative robot', 'Industrial / teaching-free cell'],
          rows: [
            ['Batch pattern', 'High mix, smaller batches', 'Repeating structural work'],
            ['Programming', 'Drag teaching', '3D scan and path generation'],
            ['Reach example', '917 mm or 1300 mm', '2010 mm arm plus rail'],
            ['Mobility', 'Cart and magnetic base', 'Fixed rail or gantry'],
            ['Typical parts', 'Frames, cabinets, fittings', 'H-beams, ship assemblies'],
          ],
        },
      },
      {
        heading: 'How to choose',
        body: [
          'If one operator must move the welder between jobs in a day, start with the cobot station. The cobot manual places collaborative robots on small-batch, non-standard, and repair work, and notes that payload and continuous welding capacity limit heavy thick-plate production.',
          'If the part is a long beam or a ship assembly, start with the teaching-free rail or gantry cell. The industrial brochure lists automobiles, ships, steel structures, construction machinery, aerospace, and pipelines.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can a cobot replace an industrial welding robot?',
        a: 'Not on every job. The cobot manual states that heavy, thick-plate continuous production still belongs on an industrial robot, while flexible small-batch work belongs on a cobot.',
      },
    ],
    related: [
      { to: '/products/collaborative-welding-robot', label: 'Collaborative welding robots' },
      { to: '/products/teaching-free-welding-robot', label: 'Teaching-free welding robot' },
    ],
  },
  {
    slug: 'handheld-laser-welding-machine',
    title: 'Handheld Laser Welding Machine Guide',
    description:
      'What a handheld fiber laser welding machine does, which FMW-E powers EUCHIO supplies, and when to choose air-cooled or water-cooled models.',
    h1: 'Handheld laser welding machine',
    eyebrow: 'Buyer guide',
    definition:
      'A handheld laser welding machine uses a fiber laser and a handheld torch to join metal with a narrow seam and limited post-grind work. EUCHIO FMW-E machines cover air-cooled models up to 1800 W and water-cooled models from 1200 W to 3000 W.',
    sections: [
      {
        heading: 'Where handheld laser welding is used',
        body: [
          'The product sheets list hardware, sheet metal, kitchenware, auto parts, stainless furniture, railings, cabinets, and repair work.',
          'Both series include a wire feeder. Wire diameters are 0.8, 1.0, 1.2, and 1.6 mm.',
        ],
      },
      {
        heading: 'Air-cooled vs water-cooled',
        body: ['Match cooling and power to thickness and duty cycle.'],
        table: {
          headers: ['Item', 'Air-cooled FMW-E', 'Water-cooled FMW-E'],
          rows: [
            ['Power range', '≤700–1800 W', '1200–3000 W'],
            ['Typical thickness', '<6 mm', '<7 mm'],
            ['Supply', '220 V', '220 V or 380 V'],
            ['Weight', '40–54 kg', 'About 70–120 kg'],
            ['Torch', 'SUP31F', 'SUP21T'],
          ],
        },
      },
    ],
    faqs: [
      {
        q: 'Is handheld laser welding a replacement for TIG?',
        a: 'On many thin stainless and carbon-steel seams, shops use handheld laser welding to raise travel speed and reduce grinding. Joint design, gap, and material still decide the process. Send a sample if the joint is critical.',
      },
    ],
    related: [
      { to: '/products/air-cooled-laser-welder', label: 'Air-cooled laser welder' },
      { to: '/products/water-cooled-laser-welder', label: 'Water-cooled laser welder' },
      { to: '/guides/air-cooled-vs-water-cooled-laser-welder', label: 'Air vs water cooling' },
    ],
  },
  {
    slug: 'air-cooled-vs-water-cooled-laser-welder',
    title: 'Air-Cooled vs Water-Cooled Laser Welder',
    description:
      'Choose an air-cooled or water-cooled handheld fiber laser welder by power, thickness, voltage, weight, and duty cycle.',
    h1: 'Air-cooled vs water-cooled laser welder',
    eyebrow: 'Comparison',
    definition:
      'Air-cooled handheld laser welders are lighter 220 V machines up to 1800 W. Water-cooled machines add a chiller, reach 3000 W, and are specified for longer duty. Both EUCHIO FMW-E series include a wire feeder and can mount the torch on a cobot.',
    sections: [
      {
        heading: 'Decision table',
        body: ['Use the published sheets, not a generic wattage chart.'],
        table: {
          headers: ['Need', 'Prefer'],
          rows: [
            ['Mobile repair, thin sheet, 220 V only', 'Air-cooled FMW-E31 to E61'],
            ['Higher power or longer duty', 'Water-cooled FMW-E15 to E35'],
            ['Named laser source on the sheet', 'Water-cooled, Raycus C-series'],
            ['Later cobot automation', 'Either series, torch mounted on the arm'],
          ],
        },
      },
    ],
    faqs: [
      {
        q: 'Does water cooling always mean thicker plate?',
        a: 'The sheets list typical thickness under 6 mm for air-cooled and under 7 mm for water-cooled, both material dependent. Power and duty cycle are the clearer split.',
      },
    ],
    related: [
      { to: '/products/air-cooled-laser-welder', label: 'Air-cooled models' },
      { to: '/products/water-cooled-laser-welder', label: 'Water-cooled models' },
    ],
  },
  {
    slug: 'teaching-free-welding-robot',
    title: 'Teaching-Free Welding Robot Explained',
    description:
      'How a teaching-free welding robot uses 3D vision to scan parts and generate weld paths for steel structures and ship assemblies.',
    h1: 'What is a teaching-free welding robot?',
    eyebrow: 'Definition',
    definition:
      'A teaching-free welding robot scans the workpiece with 3D vision, identifies seams, and generates the weld path without jogging every point by hand. The EUCHIO cell uses a 2010 mm, 12 kg arm, vision accuracy of ≤0.5 mm, and ground-rail, inverted-rail, or gantry structures.',
    sections: [
      {
        heading: 'Process flow',
        body: [
          'With a 3D model: prepare the cell, import the file, roughly locate the part, remap, then weld.',
          'Without a drawing: scan the part, reverse-model it, generate the welding file, then weld.',
        ],
      },
      {
        heading: 'Layout limits from the brochure',
        body: ['The brochure states these envelope limits.'],
        table: {
          headers: ['Layout', 'Typical part limit', 'Notes'],
          rows: [
            ['Ground rail', 'Width ≤1.4 m, height ≤500 mm', 'Crane girders, H-columns, roof beams'],
            ['Inverted rail', 'Width ≤3 m, height ≤500 mm', 'Bridge diaphragms; optional 9-axis cantilever'],
            ['Gantry', 'Depends on design', 'Ship assemblies; one to four robots'],
          ],
        },
      },
    ],
    faqs: [
      {
        q: 'Does teaching-free mean no operator?',
        a: 'No. Operators still load, confirm the process, and start the weld. The system removes most manual teach-pendant programming on repeating structural seams.',
      },
    ],
    related: [
      { to: '/products/teaching-free-welding-robot', label: 'Teaching-free cell specs' },
      { to: '/applications', label: 'Applications' },
    ],
  },
  {
    slug: 'how-to-choose-welding-robot',
    title: 'How to Choose a Collaborative Welding Robot',
    description:
      'A practical selection path that starts with EUCHIO collaborative welding robots, then checks industrial cells and handheld laser welders.',
    h1: 'How to choose a collaborative welding robot',
    eyebrow: 'Selection',
    definition:
      'Start with a collaborative welding robot unless the part envelope rules it out. Envelope, thickness, batch size, and whether the station must move decide between GCR5, GCR10, a teaching-free industrial cell, and a handheld fiber laser welder.',
    sections: [
      {
        heading: 'Selection path',
        body: [
          '1. Record material, thickness, joint, and the largest part envelope.',
          '2. If the batch is mixed and the fixture moves, start with a cobot station.',
          '3. Choose GCR5-910-W for compact fixtures inside 917 mm and 5 kg. Choose GCR10-1300-W for 10 kg, 1300 mm, or the documented 500 A mobile station.',
          '4. If the part is a long structural member, move to a teaching-free rail or gantry cell.',
          '5. If the seam is thin sheet and cosmetic, quote a handheld laser welder as the supporting option.',
          '6. Send photos or drawings so the quotation can name the arm, source, and torch.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What should I send for a first quotation?',
        a: 'Material, thickness, joint type, photos or drawings, daily output, available voltage, and whether the station must move. Email sales@botwelding.com.',
      },
    ],
    related: [
      { to: '/products/collaborative-welding-robot', label: 'Cobot stations' },
      { to: '/contact', label: 'Request a quote' },
    ],
  },
]

export const guideBySlug = (slug: string) => guides.find((g) => g.slug === slug)
