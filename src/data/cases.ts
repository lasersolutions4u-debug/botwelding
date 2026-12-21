export type CaseStudy = {
  id: string
  title: string
  industry: string
  image: string
  summary: string
  facts: { label: string; value: string }[]
  productPath: string
  productLabel: string
}

export const cases: CaseStudy[] = [
  {
    id: 'sheet-metal-laser',
    title: 'Sheet-metal laser welding on a cobot table',
    industry: 'Sheet metal',
    image: '/images/cobot-laser-welding-sheet-metal-workstation.jpg',
    summary:
      'The cobot manual documents a GCR10-1300 laser-welding station for sheet metal. The arm is floor-mounted on a laser welding workstation or worktable. Laser sources named on that page are Raycus, BWT, and Maxphotonics.',
    facts: [
      { label: 'Arm', value: 'GCR10-1300' },
      { label: 'Process', value: 'Laser welding' },
      { label: 'Mounting', value: 'Floor mount, mainly' },
      { label: 'Layout', value: 'Laser welding workstation or worktable' },
    ],
    productPath: '/products/gcr10-1300-w',
    productLabel: 'GCR10-1300-W station',
  },
  {
    id: 'front-frame',
    title: 'Front-frame stations: spot, fillet, and door-panel welds',
    industry: 'Frames and vehicle structures',
    image: '/images/cobot-front-frame-welding-line.jpg',
    summary:
      'A documented GCR5-910 line uses inverted mounting for front-frame and door-panel stations. The process is touch sensing plus MAG welding. Named components include a Megmeet power source, a Chuangxiang sensor, a Shibo torch and torch cleaner, and Profinet communication.',
    facts: [
      { label: 'Arm', value: 'GCR5-910' },
      { label: 'Mounting', value: 'Inverted' },
      { label: 'Process', value: 'Touch sensing + MAG' },
      { label: 'Stations', value: 'Front frame straight/fillet, top frame spot, door panel spot' },
    ],
    productPath: '/products/gcr5-910-w',
    productLabel: 'GCR5-910-W cobot',
  },
  {
    id: 'steel-corner',
    title: 'Steel-structure corner fillet welds',
    industry: 'Steel structures',
    image: '/images/cobot-steel-structure-fillet-weld.jpg',
    summary:
      'The manual shows a two-station steel-structure cell for corner fillet welds. The documented arm on that page is GCR3-620, floor-mounted on a magnetic base, with a Megmeet power source and a TRM torch. Current catalogue cobots on this site are GCR5-910-W and GCR10-1300-W; send the part if you need the same fillet layout on a listed arm.',
    facts: [
      { label: 'Documented arm', value: 'GCR3-620' },
      { label: 'Mounting', value: 'Floor mount, magnetic base' },
      { label: 'Stations', value: '2' },
      { label: 'Weld', value: 'Fillet / swing weld' },
    ],
    productPath: '/products/collaborative-welding-robot',
    productLabel: 'Collaborative welding robots',
  },
  {
    id: 'ship-multi-pass',
    title: 'Ship fairlead and bollard, multi-layer multi-pass',
    industry: 'Shipbuilding',
    image: '/images/cobot-ship-fairlead-bollard-multi-pass.jpg',
    summary:
      'A shipbuilding case lists fairleads and bollards in AH36, thickness 36 mm, to GB712-2000. Joints are deep-penetration bevel, flat, and fillet welds, run as multi-layer multi-pass. The documented envelope is 1750 × 940 × 1445 mm. The welding system is a GCR5-910 cobot with teaching.',
    facts: [
      { label: 'Parts', value: 'Fairlead / cable hole and bollard' },
      { label: 'Material', value: 'AH36, t = 36 mm, GB712-2000' },
      { label: 'Envelope', value: '1750 × 940 × 1445 mm' },
      { label: 'System', value: 'GCR5-910 + teaching' },
    ],
    productPath: '/products/gcr5-910-w',
    productLabel: 'GCR5-910-W cobot',
  },
  {
    id: 'teaching-free-frames',
    title: 'Teaching-free cells on frames and long members',
    industry: 'Steel structures and machinery',
    image: '/images/teaching-free-welding-robot-inverted-rail-frame.jpg',
    summary:
      'The teaching-free brochure shows rail cells welding steel frames, with 3D vision locating the workpiece and generating the weld path. Ground-rail, inverted-rail, and gantry layouts cover different part widths. The brochure lists automobiles, ships, steel structures, construction machinery, aerospace, and pipelines as applicable industries.',
    facts: [
      { label: 'Method', value: 'Scan, then weld; no point-by-point teaching on typical seams' },
      { label: 'Arm', value: '12 kg, 2010 mm, ±0.07 mm' },
      { label: 'Layouts', value: 'Ground rail, inverted rail, gantry' },
      { label: 'Vision accuracy', value: '≤0.5 mm' },
    ],
    productPath: '/products/teaching-free-welding-robot',
    productLabel: 'Teaching-free welding robot',
  },
]

export const weldSamples = [
  {
    src: '/images/cobot-weld-flange-sample.jpg',
    alt: 'Cobot-welded circular flange sample from the product manual',
  },
  {
    src: '/images/cobot-weld-multi-pass-sample.jpg',
    alt: 'Multi-pass cobot weld sample from the product manual',
  },
  {
    src: '/images/cobot-weld-pipe-flange-sample.jpg',
    alt: 'Pipe-to-flange cobot weld sample from the product manual',
  },
  {
    src: '/images/cobot-weld-fillet-sample.jpg',
    alt: 'Fillet weld sample from the cobot product manual',
  },
]
