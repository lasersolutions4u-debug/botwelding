export type SpecRow = { label: string; value: string }

export type ProductSection = {
  heading: string
  body: string[]
  table?: { headers: string[]; rows: string[][] }
  image?: string
}

export type WearPart = {
  name: string
  brand: string
  spec: string
  interval: string
}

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
  packageItems?: string[]
  sections?: ProductSection[]
  wearParts?: WearPart[]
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
      '/images/cobot-welding-bench-fixture.jpg',
      '/images/cobot-front-frame-welding-line.jpg',
      '/images/cobot-ship-fairlead-bollard-multi-pass.jpg',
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
      'Front-frame and door-panel stations with inverted mounting',
      'Ship fairleads and bollards with teaching and multi-pass welds',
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
      {
        q: 'Which documented cases use GCR5-910?',
        a: 'The cobot manual shows a GCR5-910 inverted line for front-frame and door-panel welds, and a GCR5-910 teaching cell for ship fairleads and bollards in AH36, 36 mm.',
      },
    ],
    sections: [
      {
        heading: 'Where the manual places GCR5-910',
        body: [
          'GCR5-910-W is the compact catalogue arm: 5 kg payload and 917 mm reach. The cobot manual documents two GCR5-910 cases. One is an inverted front-frame line with touch sensing and MAG welding. The other is a shipbuilding cell for fairleads and bollards, with teaching and multi-layer multi-pass welds.',
          'Use this arm when the fixture is compact. Move to GCR10-1300-W when the station needs 10 kg payload, 1300 mm reach, or the documented 500 A mobile cart package.',
        ],
      },
      {
        heading: 'Front-frame case notes',
        body: [
          'The front-frame case lists inverted mounting, touch sensing plus MAG, a Megmeet power source, a Chuangxiang sensor, a Shibo torch and torch cleaner, and Profinet. Stations named on that page are front-frame straight and fillet welds, top-frame spot welds, and door-panel spot welds.',
        ],
        image: '/images/cobot-front-frame-welding-line.jpg',
      },
      {
        heading: 'Ship fitting case notes',
        body: [
          'The ship case lists fairleads and bollards, AH36, thickness 36 mm, GB712-2000, envelope 1750 × 940 × 1445 mm, and joints that include deep-penetration bevel, flat, and fillet welds run as multi-layer multi-pass. That thickness is outside the 3–30 mm range on the GCR10 MAG cart sheet, which is why the case is documented with teaching rather than as a standard cart job.',
        ],
        image: '/images/cobot-ship-fairlead-bollard-multi-pass.jpg',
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
      '/images/collaborative-welding-robot-gcr10-cart-station.jpg',
      '/images/cobot-force-control-drag-teach-handle.jpg',
      '/images/aotai-nbc-500rp-welding-power-source.jpg',
      '/images/cobot-welding-mobile-station-shop.jpg',
      '/images/cobot-laser-welding-sheet-metal-workstation.jpg',
      '/images/cobot-weld-fillet-sample.jpg',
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
      { label: 'Arm package size', value: '958 × 508 × 516 mm' },
      { label: 'Arm ambient temperature', value: '-10°C to 50°C' },
      { label: 'Station ambient temperature', value: '0°C to 40°C' },
      { label: 'Relative humidity', value: '20%–75% RH, no condensation' },
      { label: 'Compressed air', value: '0.5–0.8 MPa, oil ≤0.01 mg/m³' },
      { label: 'Power source model', value: 'NBC-500RP Plus' },
      { label: 'Power source output', value: '30 A / 15.5 V to 500 A / 39 V' },
      { label: 'Power source duty / capacity', value: '100% duty, 24 kVA, 55 kg' },
      { label: 'Torch neck', value: '400 mm' },
      { label: 'Magnetic base', value: 'Carbon steel, φ408 × 123 mm, about 14 kg' },
    ],
    applications: [
      'Steel structure plates and frames',
      'Sheet-metal laser welding on a documented GCR10-1300 table',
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
      {
        q: 'What plate thickness does the GCR10 MAG station cover?',
        a: 'The station sheet lists 3–30 mm carbon steel or stainless steel, with a bevel required above 12 mm. Wire diameters are 1.0, 1.2, and 1.6 mm.',
      },
    ],
    packageItems: [
      'GCR10-1300-W cobot with 5 m cable, control cabinet, teach pendant, and force-control drag-teach module',
      'Aotai NBC-500RP welding source with water tank, wire feeder, and 5 m combination cables',
      'TRM 500 A water-cooled torch TRM605WHD',
      'Mobile cart and magnetic base',
      'Switches, buttons, 10 m power cable, and 10 m gas hose',
    ],
    sections: [
      {
        heading: 'Documented station envelope',
        body: [
          'The product-scheme page lists the collaborative welding robot as GCR10-1300W with a 500 A source. A single weld can cover 2000 mm length and 900 mm width. Packed size is 2000 × 1020 × 1900 mm, and packed weight is 300 kg.',
        ],
        image: '/images/collaborative-welding-robot-gcr10-cart-station.jpg',
      },
      {
        heading: 'Drag teaching and the weld handle',
        body: [
          'The six-axis force sensor lets the operator hold the torch end and move the arm. The sensor records the path, so the operator does not write point programs by hand. The sensor is listed at IP65 for arc-welding conditions.',
          'Handle controls include high/low drag speed, drag enable, seam record, point record, path confirm, wire feed, and shielding-gas check. After teaching, the manual requires a dry run before the arc is started.',
        ],
        image: '/images/cobot-force-control-drag-teach-handle.jpg',
      },
      {
        heading: 'Power source and torch',
        body: [
          'NBC-500RP Plus offers single pulse, fast pulse, constant voltage, and deep-penetration modes for carbon steel and stainless steel. It stores 100 welding programs, supports contact sensing and high-voltage seam finding, and can send welding data to the robot for arc tracking.',
          'TRM 605WHD is a water-cooled robot torch used with the Anycool-66 cooler. The table lists 100% duty, 500 A with mixed gas and 550 A with CO2, wire 1.0–1.6 mm, and a 400 mm neck. Spray or pulse welding reduces the rated duty by more than 20%.',
        ],
        image: '/images/aotai-nbc-500rp-welding-power-source.jpg',
        table: {
          headers: ['Item', 'NBC-500RP Plus', 'TRM 605WHD'],
          rows: [
            ['Duty', '100%', '100% at 10 min'],
            ['Current', '30–500 A', '500 A mix / 550 A CO2'],
            ['Wire', '0.8–1.6 mm', '1.0–1.6 mm'],
            ['Gas flow', '15–20 L/min', 'Paired with the 500 A package'],
            ['Weight', '55 kg', '400 mm neck'],
          ],
        },
      },
      {
        heading: 'Magnetic base and mobile cart',
        body: [
          'The magnetic base clamps to a carbon-steel platform for fast install and removal. Size is φ408 mm by 123 mm, weight about 14 kg. The plate must be flat, clean, and at least 10 mm thick.',
          'The cart lets one station cover several fixtures, move to large workpieces without lifting the part, and work without a fence by combining chassis laser anti-collision with cobot collision detection.',
        ],
        image: '/images/cobot-magnetic-base-mounting-plate.jpg',
      },
      {
        heading: 'When the cobot is the right cell',
        body: [
          'The manual compares industrial and collaborative welding robots. Industrial robots fit standardized, high-volume thick plate such as frames, construction machinery, and containers, but they need a fence, fixed installation, and more changeover work. Collaborative robots fit small batches, non-standard parts, and repair stations. They are limited by payload and continuous welding capacity, so they are not the cell for heavy thick-plate continuous production.',
        ],
      },
    ],
    wearParts: [
      { name: 'Nozzle', brand: 'TRM', spec: 'TRM015-62-16C', interval: 'Every 90 days' },
      { name: 'Insulator', brand: 'TRM', spec: '550WTE51-15', interval: 'Every 90 days' },
      { name: 'Contact tip 1.2 mm', brand: 'TRM', spec: 'TRM035-02-12', interval: 'Every 8 working hours' },
      { name: 'Gas diffuser', brand: 'TRM', spec: '3.1.4.0845', interval: 'Every 90 days' },
      { name: 'Contact-tip holder', brand: 'TRM', spec: 'TRM046-04', interval: 'Every 90 days' },
      { name: 'Wire liner', brand: 'TRM', spec: 'TRM152B-12-23', interval: 'Every 90 days' },
      { name: 'Pressure rolls ×2', brand: 'Aotai', spec: 'Listed as wire-feeder wear parts', interval: 'Yearly' },
      { name: 'Feed rolls ×2', brand: 'Aotai', spec: 'Listed as wire-feeder wear parts', interval: 'Yearly' },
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
      '/images/teaching-free-welding-robot-ground-rail-render.jpg',
      '/images/teaching-free-welding-robot-inverted-rail-frame.jpg',
      '/images/teaching-free-welding-robot-ground-rail-cell.jpg',
      '/images/teaching-free-welding-robot-gantry-ship-frame.jpg',
      '/images/teaching-free-welding-robot-vision-software.jpg',
      '/images/teaching-free-welding-robot-inverted-torch.jpg',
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
      { label: 'Robot power', value: '3 kVA' },
      { label: 'Hollow wrist / end hole', value: '45 mm wrist, 50 mm end hole' },
      { label: 'J1 range / speed', value: '±180°, 200°/s' },
      { label: 'J6 range / speed', value: '±360°, 720°/s' },
      { label: 'Ground-rail axes', value: '7 axes' },
      { label: 'Inverted-rail axes', value: '7, 8, or 9 axes' },
      { label: 'Gantry robots / power', value: '1 / 2 / 4 robots; 34 / 37 / 68 / 136 kW' },
    ],
    applications: [
      'H-beams, crane girders, and roof beams',
      'Bridge diaphragms and long structural members',
      'Ship assemblies on gantry layouts',
      'Construction machinery frames',
      'Automotive, pipeline, and related fabrication named on the brochure',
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
      {
        q: 'Can the cell weld without a 3D drawing?',
        a: 'Yes. With a drawing, the cell imports STEP or the machining file, locates the part, remaps, and welds. Without a drawing, it reverse-models the scan, builds the welding file, and then welds.',
      },
    ],
    sections: [
      {
        heading: 'What the brochure says the cell is for',
        body: [
          'The teaching-free system is written for complex weld scenes. Vision locates the seam, plans the path, and generates motion without a pre-teach of every point. Named functions include multi-layer multi-pass, continuous welding, automatic seam finding, and weld tracking.',
          'Industries listed on the brochure are automobiles, ships, steel structures, construction machinery, aerospace, and pipelines. The cell is also described as suitable for small-batch, multi-variety production.',
        ],
        image: '/images/teaching-free-welding-robot-ground-rail-render.jpg',
      },
      {
        heading: 'Process with or without a drawing',
        body: [
          'With a 3D model: prepare the cell, import the STEP or machining file, roughly locate the workpiece, remap, then weld. Without a drawing: scan the part, reverse-model it, generate the welding file, then weld.',
          'The software view on the brochure shows the scanned workpiece, the planned path, and the process controls used before the arc starts.',
        ],
        image: '/images/teaching-free-welding-robot-vision-software.jpg',
      },
      {
        heading: 'Ground rail, inverted rail, and gantry',
        body: [
          'Ground rail covers parts up to 1.4 m wide and 500 mm high, including H-beams, crane girders, roof beams, and floor beams. The ground-rail cell is 7 axes. Single-robot power is 35 kW; dual-robot power is 75 kW.',
          'Inverted rail covers parts up to 3 m wide and 500 mm high, such as bridge diaphragms. Optional Y/Z 9-axis gantry motion is listed. Inverted-rail power is 34 kW, 37 kW, or 55 kW depending on the axis count.',
          'Gantry hanging layouts are specified for ship assemblies. The brochure lists one, two, or four robots, with power 34 kW, 37 kW, 68 kW, or 136 kW.',
        ],
        image: '/images/teaching-free-welding-robot-gantry-ship-frame.jpg',
        table: {
          headers: ['Layout', 'Part limit', 'Power listed'],
          rows: [
            ['Ground rail', 'Width ≤1.4 m, height ≤500 mm', '35 kW single / 75 kW dual'],
            ['Inverted rail', 'Width ≤3 m, height ≤500 mm', '34 / 37 / 55 kW'],
            ['Gantry', 'By design, ship assemblies', '34 / 37 / 68 / 136 kW'],
          ],
        },
      },
      {
        heading: 'Welding source options',
        body: [
          'The brochure pairs the cell with NBC-400RP Plus or NBC-500RP Plus inverter MIG/MAG sources. Both list fast pulse, carbon steel, and stainless steel, 100 stored programs, contact sensing, and arc-tracking data for the robot.',
        ],
        table: {
          headers: ['Item', 'NBC-400RP Plus', 'NBC-500RP Plus'],
          rows: [
            ['Input capacity', '18 kVA', '24 kVA'],
            ['Rated input current', '27.5 A', '38 A'],
            ['Output', '30 A / 15.5 V to 400 A / 34 V', '30 A / 15.5 V to 500 A / 39 V'],
            ['Duty', '100%', '100%'],
            ['Weight', '48 kg', '55 kg'],
          ],
        },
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
