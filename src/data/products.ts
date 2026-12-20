export type SpecRow = { label: string; value: string }

export type Product = {
  id: string
  family: 'cobot' | 'industrial' | 'laser'
  code: string
  name: string
  shortName: string
  summary: string
  definition: string
  image: string
  gallery: string[]
  highlights: string[]
  specs: SpecRow[]
  applications: string[]
  faqs: { q: string; a: string }[]
}

export const products: Product[] = [
  {
    id: 'gcr5-910-w',
    family: 'cobot',
    code: 'GCR5-910-W',
    name: 'GCR5-910-W Collaborative Welding Robot',
    shortName: 'GCR5-910-W cobot',
    summary:
      '5 kg payload, 917 mm reach collaborative welding robot for compact stations, fixtures, and mixed-part MIG/MAG work.',
    definition:
      'The EUCHIO GCR5-910-W is a 6-axis collaborative welding robot with 5 kg payload and 917 mm working radius. It is specified for welding stations that need drag teaching, collision detection, and a smaller envelope than a 10 kg cobot.',
    image: '/images/collaborative-welding-robot-station-side.jpg',
    gallery: [
      '/images/collaborative-welding-robot-station-side.jpg',
      '/images/cobot-welding-bench-samples.jpg',
      '/images/cobot-welding-heavy-frame.jpg',
    ],
    highlights: [
      '5 kg payload and 917 mm reach for compact weldments',
      '16 TÜV-certified safety functions including collision detection',
      'Drag teaching to reduce programming time',
      '2D/3D vision can be integrated when the fixture needs it',
      'Floor, inverted, or cantilever mounting',
    ],
    specs: [
      { label: 'Max payload', value: '5 kg' },
      { label: 'Degrees of freedom', value: '6' },
      { label: 'Reach', value: '917 mm' },
      { label: 'Repeatability', value: '±0.02 mm' },
      { label: 'Max TCP speed', value: '3.6 m/s' },
      { label: 'Max straight-line speed', value: '1.5 m/s' },
      { label: 'Robot weight', value: '22 kg' },
      { label: 'Robot IP class', value: 'IP54' },
      { label: 'Typical power', value: 'About 200 W' },
      { label: 'Ambient temperature', value: '10°C to 50°C' },
      { label: 'Control cabinet IP', value: 'IP54' },
      { label: 'Teach pendant', value: '10.4 inch, IP54' },
      { label: 'Fieldbus', value: 'TCP/IP, Modbus/TCP, Profinet, Ethernet/IP, CAN, RS485' },
    ],
    applications: [
      'Sheet-metal cabinets and small frames',
      'Bench fixtures and sample welding',
      'Stations where a 10 kg cobot is larger than the part envelope',
    ],
    faqs: [
      {
        q: 'When should I choose GCR5-910-W instead of GCR10-1300-W?',
        a: 'Choose GCR5-910-W when the weld envelope fits inside 917 mm and the torch package stays within 5 kg. Choose GCR10-1300-W when you need 10 kg payload or 1300 mm reach.',
      },
      {
        q: 'Can this cobot weld carbon steel and stainless steel?',
        a: 'Yes. The welding package is specified for carbon steel and stainless steel with 1.0, 1.2, or 1.6 mm wire, depending on the station configuration.',
      },
    ],
  },
  {
    id: 'gcr10-1300-w',
    family: 'cobot',
    code: 'GCR10-1300-W',
    name: 'GCR10-1300-W Collaborative Welding Robot',
    shortName: 'GCR10-1300-W cobot',
    summary:
      'Mobile 10 kg / 1300 mm collaborative welding station with 500 A water-cooled torch, magnetic base, and drag teaching.',
    definition:
      'The EUCHIO GCR10-1300-W collaborative welding robot is a mobile MIG/MAG station. The documented package uses a GCR10-1300-W cobot, a 500 A welding power source, a water-cooled 500 A torch, a magnetic base, and a cart that can be moved between fixtures.',
    image: '/images/collaborative-welding-robot-gcr10-1300-station.jpg',
    gallery: [
      '/images/collaborative-welding-robot-gcr10-1300-station.jpg',
      '/images/collaborative-welding-robot-station-side.jpg',
      '/images/cobot-welding-steel-structure-plate.jpg',
      '/images/cobot-welding-heavy-frame.jpg',
    ],
    highlights: [
      '10 kg payload and 1300 mm reach',
      '±0.03 mm repeatability, IP65 arm',
      '500 A water-cooled torch package',
      'Single weld envelope 2000 mm × 900 mm on the documented station',
      'Magnetic base for steel platforms; cart for moving between jobs',
      'Force-control drag teaching module on the torch handle',
    ],
    specs: [
      { label: 'Max payload', value: '10 kg' },
      { label: 'Degrees of freedom', value: '6' },
      { label: 'Reach', value: '1300 mm' },
      { label: 'Repeatability', value: '±0.03 mm' },
      { label: 'Robot weight / shipping', value: '37.8 kg / 46 kg' },
      { label: 'Robot IP class', value: 'IP65' },
      { label: 'Typical robot power', value: 'About 400 W' },
      { label: 'Welding power source', value: 'NBC-500RP Plus, 500 A class' },
      { label: 'Torch', value: 'TRM605WHD water-cooled, 500 A Mix / 550 A CO2' },
      { label: 'Weldable seam envelope', value: '2000 mm length × 900 mm width' },
      { label: 'Materials', value: 'Carbon steel, stainless steel' },
      { label: 'Plate thickness', value: '3–30 mm; bevel required above 12 mm' },
      { label: 'Wire diameter', value: '1.0 / 1.2 / 1.6 mm' },
      { label: 'Shielding gas', value: '100% CO2 or 80% Ar + 20% CO2' },
      { label: 'Station power', value: '380 V ±10%, 50/60 Hz' },
      { label: 'Packed size / weight', value: '2000 × 1020 × 1900 mm, 300 kg' },
      { label: 'Arm certifications listed', value: 'TÜV, CE, UKCA, NRTL, KCs, ISC' },
    ],
    applications: [
      'Steel structure plates and frames',
      'Shipyard fittings and heavy frames',
      'High-mix, medium-batch fabrication',
      'Shops moving one station across several fixtures',
    ],
    faqs: [
      {
        q: 'What is included in the GCR10-1300-W welding station?',
        a: 'The documented station includes the cobot, control cabinet, teach pendant, force-control drag-teach module, 500 A welding power source with water tank and wire feeder, 500 A water-cooled torch, mobile cart, magnetic base, and the listed cables and gas hose.',
      },
      {
        q: 'Does the magnetic base work on every table?',
        a: 'The magnetic base is specified for carbon-steel platforms. Plate thickness should be at least 10 mm, and the contact faces must be clean before clamping.',
      },
    ],
  },
  {
    id: 'teaching-free-welding-robot',
    family: 'industrial',
    code: 'TF-WELD',
    name: 'Teaching-Free Industrial Welding Robot',
    shortName: 'Teaching-free welding robot',
    summary:
      '3D-vision industrial welding cell that scans the workpiece, generates weld paths, and runs on ground rail, inverted rail, or gantry layouts.',
    definition:
      'A teaching-free welding robot uses 3D vision to locate the workpiece and generate weld trajectories without manual point-by-point teaching. The EUCHIO cell is built around a 12 kg, 2010 mm industrial arm, near-field and far-field laser vision, and rail or gantry structures for steel structures, ships, and machinery frames.',
    image: '/images/teaching-free-industrial-welding-robot-rail-cell.jpg',
    gallery: [
      '/images/teaching-free-industrial-welding-robot-rail-cell.jpg',
      '/images/teaching-free-welding-robot-inverted-rail.jpg',
    ],
    highlights: [
      'Scan first, then weld — no manual teach pendant programming for typical seams',
      '12 kg payload, 2010 mm reach, ±0.07 mm repeatability',
      'Vision accuracy ≤0.5 mm; resistant to 180,000 Lux ambient light',
      'Ground rail for parts up to 1.4 m wide and 500 mm high',
      'Inverted rail for parts up to 3 m wide; gantry for ship assemblies',
      'Import 3D models or reverse-model from the scan',
    ],
    specs: [
      { label: 'Arm reach', value: '2010 mm' },
      { label: 'Payload', value: '12 kg' },
      { label: 'Repeatability', value: '±0.07 mm' },
      { label: 'Robot weight', value: '250 kg' },
      { label: 'Wrist protection', value: 'IP65' },
      { label: 'Near-field vision', value: '461 × 255 mm at 300 mm' },
      { label: 'Far-field vision', value: '1150 × 660 mm at 800 mm' },
      { label: 'Vision accuracy', value: '≤0.5 mm' },
      { label: 'Z single-point repeatability', value: '0.015 mm at 300 mm; 0.1 mm at 800 mm' },
      { label: 'Full-frame capture', value: '0.2–0.8 s, max 6 FPS' },
      { label: 'Power supply', value: '3 × 380 V ±10%, 50 Hz' },
      { label: 'Ground-rail envelope', value: 'Part width ≤1.4 m, height ≤500 mm' },
      { label: 'Inverted-rail envelope', value: 'Part width ≤3 m, height ≤500 mm' },
      { label: 'Ground-rail axes / power', value: '7 axes; 35 kW single robot, 75 kW dual robot' },
      { label: 'Welding source options', value: 'NBC-400RP Plus or NBC-500RP Plus' },
    ],
    applications: [
      'H-beams, crane girders, and roof beams',
      'Bridge diaphragms and long structural members',
      'Ship assemblies on gantry layouts',
      'Construction machinery frames',
    ],
    faqs: [
      {
        q: 'What does teaching-free mean on this cell?',
        a: 'The vision system scans the workpiece, identifies seams, and generates the weld path. Operators still prepare the fixture, confirm the process, and start the weld. They do not jog the robot through every point on a repeating structural part.',
      },
      {
        q: 'Which layout should I choose?',
        a: 'Ground rail suits parts up to about 1.4 m wide. Inverted rail covers wider parts up to about 3 m. Gantry hanging layouts are specified for large ship assemblies and multi-robot work.',
      },
    ],
  },
  {
    id: 'air-cooled-laser-welder',
    family: 'laser',
    code: 'FMW-E Air-Cooled',
    name: 'FMW-E Air-Cooled Handheld Fiber Laser Welder',
    shortName: 'Air-cooled laser welder',
    summary:
      'Portable air-cooled handheld fiber laser welding machines from 700 W to 1800 W, with integrated wire feeder and SUP31F torch.',
    definition:
      'The EUCHIO FMW-E air-cooled handheld fiber laser welder is a compact continuous-wave laser welding machine for sheet metal, cabinets, furniture, and repair work. Models FMW-E31 to FMW-E61 cover output up to 700–1800 W, with air cooling, a standard wire feeder, and a 5 m fiber.',
    image: '/images/fmw-e-air-cooled-handheld-fiber-laser-welding-machine.jpg',
    gallery: [
      '/images/fmw-e-air-cooled-handheld-fiber-laser-welding-machine.jpg',
      '/images/fmw-e-handheld-laser-welder-workshop-welding.jpg',
      '/images/fmw-e-air-cooled-laser-welded-samples.jpg',
      '/images/fmw-e-sup31f-welding-gun-parts-labeled.jpg',
      '/images/fmw-e-laser-welder-dimensions-front-side-rear.jpg',
    ],
    highlights: [
      'Four models: FMW-E31, E41, E51, E61',
      'Air-cooled, 220 V, 40–54 kg',
      'Integrated wire feeder, 0.8–1.6 mm wire',
      'Thickness typically under 6 mm, depending on material',
      'Can be mounted on a collaborative robot for automated seams',
    ],
    specs: [
      { label: 'Models', value: 'FMW-E31 / E41 / E51 / E61' },
      { label: 'Output power', value: '≤700 W / ≤1200 W / ≤1500 W / ≤1800 W' },
      { label: 'Wavelength', value: '1080 ±3 nm' },
      { label: 'Mode', value: 'Continuous / pulse' },
      { label: 'Fiber core', value: '20 μm' },
      { label: 'Fiber length', value: '5 m standard, 10 m optional' },
      { label: 'Welding speed', value: '0–40 mm/s' },
      { label: 'Typical thickness', value: '<6 mm, material dependent' },
      { label: 'Wire feed', value: '38–600 mm/min; 0.8 / 1.0 / 1.2 / 1.6 mm' },
      { label: 'Cooling', value: 'Air' },
      { label: 'Rated power', value: '<3 kW (E31/E41); <5 kW (E51/E61)' },
      { label: 'Supply', value: '220 V' },
      { label: 'Dimensions', value: '360×575×570 mm or 385×575×570 mm' },
      { label: 'Weight', value: '40 kg or 54 kg' },
      { label: 'Torch', value: 'SUP31F' },
      { label: 'Environment', value: '5–40°C, humidity <70%, no condensation' },
    ],
    applications: [
      'Stainless furniture and kitchenware',
      'Sheet-metal cabinets and hardware',
      'Doors, windows, and railings',
      'Repair and short-run fabrication',
    ],
    faqs: [
      {
        q: 'When is an air-cooled laser welder the right choice?',
        a: 'Air-cooled FMW-E machines suit thinner sheet, mobile work, and shops that want a 220 V machine without a separate chiller. For thicker sections or longer duty cycles, the water-cooled FMW-E series is the documented alternative.',
      },
      {
        q: 'Can the handheld torch be used on a cobot?',
        a: 'Yes. The product sheet states the torch can be fixed on a collaborative robot to reduce operator load and keep travel speed consistent.',
      },
    ],
  },
  {
    id: 'water-cooled-laser-welder',
    family: 'laser',
    code: 'FMW-E Water-Cooled',
    name: 'FMW-E Water-Cooled Handheld Fiber Laser Welder',
    shortName: 'Water-cooled laser welder',
    summary:
      'Water-cooled handheld fiber laser welders from 1200 W to 3000 W, with Raycus sources, integrated chiller, and SUP21T torch.',
    definition:
      'The EUCHIO FMW-E water-cooled handheld fiber laser welder is specified for higher power and longer duty than the air-cooled series. Models FMW-E15 to FMW-E35 use Raycus sources from 1200 W to 3000 W, a 10 m fiber, and a SUP21T welding head.',
    image: '/images/fmw-water-cooled-handheld-fiber-laser-welding-machine.jpg',
    gallery: [
      '/images/fmw-water-cooled-handheld-fiber-laser-welding-machine.jpg',
      '/images/fmw-e-sup21t-welding-gun-labeled-en.jpg',
      '/images/fmw-e-water-cooled-welder-nozzle-set.jpg',
      '/images/fmw-e-water-cooled-welder-dimension.jpg',
      '/images/fmw-e-water-cooled-welder-accessories-kit.jpg',
    ],
    highlights: [
      '1200 W, 1500 W, 2000 W, and 3000 W models',
      'Raycus C015H / C020H / C025H / C035H sources',
      'Water cooling with integrated chiller',
      'Thickness typically under 7 mm, depending on material',
      'Standard wire feeder; cobot-ready torch mounting',
    ],
    specs: [
      { label: 'Models', value: 'FMW-E15 / E20 / E25 / E35' },
      { label: 'Laser source', value: 'Raycus C015H / C020H / C025H / C035H' },
      { label: 'Output power', value: '1200 W / 1500 W / 2000 W / 3000 W' },
      { label: 'Wavelength', value: '1080 ±10 nm' },
      { label: 'Mode', value: 'Continuous / modulated' },
      { label: 'Fiber core', value: '25 μm (E15–E25); 50 μm (E35)' },
      { label: 'Fiber length', value: '10 m' },
      { label: 'Welding speed', value: '0–40 mm/s' },
      { label: 'Typical thickness', value: '<7 mm, material dependent' },
      { label: 'Wire feed', value: '38–600 mm/min; 0.8 / 1.0 / 1.2 / 1.6 mm' },
      { label: 'Cooling', value: 'Water, integrated chiller' },
      { label: 'Rated power', value: '6 / 7 / 9 / 13 kW' },
      { label: 'Supply', value: '220 V (E15/E20); 380 V (E25/E35)' },
      { label: 'Dimensions', value: '320×705×610 mm or 569×975×750 mm' },
      { label: 'Weight', value: 'About 70 kg or 120 kg' },
      { label: 'Torch', value: 'SUP21T' },
      { label: 'Environment', value: '10–40°C, humidity 10–85%, no condensation' },
    ],
    applications: [
      'Thicker stainless and carbon-steel fabrication',
      'Automotive repair and production parts',
      'Kitchenware, railings, and furniture at higher duty',
      'Shops that later automate the same torch on a cobot',
    ],
    faqs: [
      {
        q: 'Why choose water-cooled over air-cooled?',
        a: 'Water-cooled models go to 3000 W and are specified for longer duty. Air-cooled models stay lighter, run on 220 V, and stop at 1800 W.',
      },
      {
        q: 'Which laser source is named on the water-cooled sheet?',
        a: 'The water-cooled technical sheet names Raycus sources C015H, C020H, C025H, and C035H for the four models.',
      },
    ],
  },
]

export const productById = (id: string) => products.find((p) => p.id === id)

export const families = [
  {
    id: 'cobot',
    title: 'Collaborative welding robots',
    path: '/products/collaborative-welding-robot',
    summary:
      'Mobile cobot stations for high-mix welding. Drag teaching, 5 kg or 10 kg arms, and a 500 A package on the GCR10 cell.',
  },
  {
    id: 'industrial',
    title: 'Teaching-free industrial welding robots',
    path: '/products/teaching-free-welding-robot',
    summary:
      '3D vision cells for steel structures, machinery frames, and ship assemblies. Ground rail, inverted rail, or gantry.',
  },
  {
    id: 'laser',
    title: 'Handheld fiber laser welders',
    path: '/products/handheld-laser-welding-machine',
    summary:
      'Air-cooled 700–1800 W and water-cooled 1200–3000 W handheld fiber laser welding machines, with cobot mounting available.',
  },
] as const
