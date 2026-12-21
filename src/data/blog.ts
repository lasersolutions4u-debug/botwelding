export type BlogPost = {
  slug: string
  title: string
  description: string
  h1: string
  eyebrow: string
  date: string
  image: string
  excerpt: string
  sections: { heading: string; body: string[]; table?: { headers: string[]; rows: string[][] } }[]
  related: { to: string; label: string }[]
}

export const posts: BlogPost[] = [
  {
    slug: 'documented-cobot-welding-cases',
    title: 'Documented Cobot Welding Cases',
    description:
      'Application cases from the EUCHIO collaborative welding robot manual: sheet-metal laser welding, front frames, steel corners, and ship multi-pass welds.',
    h1: 'Documented cobot welding cases',
    eyebrow: 'Cases',
    date: '2026-12-20',
    image: '/images/cobot-front-frame-welding-line.jpg',
    excerpt:
      'The collaborative welding robot manual lists four application cases. Each one names the arm, mounting, and process. Use them as a starting point, then send the actual part.',
    sections: [
      {
        heading: 'Sheet-metal laser welding',
        body: [
          'One case uses a GCR10-1300 arm for sheet-metal laser welding. The laser sources named on that page are Raycus, BWT, and Maxphotonics. Mounting is mainly floor mount. The station is described as a laser welding workstation or worktable.',
          'This is a cobot-mounted laser process, separate from the handheld FMW-E machines. If the seam is a repeating fixture weld, the cobot keeps travel speed consistent. Thin repair work can still start on a handheld laser welder.',
        ],
      },
      {
        heading: 'Front-frame and door-panel stations',
        body: [
          'A GCR5-910 line is documented with inverted mounting. Stations include front-frame straight and fillet welds, top-frame spot welds, and door-panel spot welds. The process is touch sensing plus MAG welding.',
          'Named components on that page are a Megmeet power source, a Chuangxiang sensor, a Shibo torch and torch cleaner, and Profinet communication. That is a production-line configuration, not the mobile GCR10 cart package.',
        ],
      },
      {
        heading: 'Steel-structure corner fillets',
        body: [
          'The steel-structure case is a two-station corner fillet weld. The documented arm is GCR3-620, floor-mounted on a magnetic base, with a Megmeet source and a TRM torch.',
          'GCR3-620 is shown as a case arm. The catalogue stations on this site remain GCR5-910-W and GCR10-1300-W. Send the corner geometry if you want the same fillet layout quoted on a listed arm.',
        ],
      },
      {
        heading: 'Ship fairleads and bollards',
        body: [
          'The shipbuilding case covers fairleads and bollards. Material is AH36, thickness 36 mm, to GB712-2000. Joints are deep-penetration bevel, flat, and fillet welds, run as multi-layer multi-pass. The listed envelope is 1750 × 940 × 1445 mm. The system is a GCR5-910 cobot with teaching.',
          'Thickness 36 mm sits above the 3–30 mm range on the GCR10 MAG station sheet. That is why this case is documented separately, with teaching and multi-pass, rather than as a standard 500 A cart job.',
        ],
      },
    ],
    related: [
      { to: '/applications', label: 'Applications' },
      { to: '/products/collaborative-welding-robot', label: 'Cobot stations' },
    ],
  },
  {
    slug: 'drag-teaching-on-gcr10-station',
    title: 'Drag Teaching on the GCR10 Cobot Station',
    description:
      'How the GCR10-1300-W collaborative welding station is started, drag-taught, dry-run, and welded, from the product manual.',
    h1: 'Drag teaching on the GCR10 cobot station',
    eyebrow: 'Process',
    date: '2026-12-20',
    image: '/images/cobot-force-control-drag-teach-handle.jpg',
    excerpt:
      'The GCR10 manual describes force-control drag teaching: the operator holds the torch end, the sensor records the path, and the station is dry-run before the arc starts.',
    sections: [
      {
        heading: 'What the force sensor does',
        body: [
          'The six-axis force sensor is the force-sensing core at the cobot end. It enables force-control drag teaching and compliant motion. The manual calls it the key to teaching-free programming on this station: the operator holds the end effector and moves it, the sensor reads the applied force, and the robot records the path without writing point programs by hand.',
          'The sensor is listed at IP65, so it can work in arc-welding conditions without extra protection. It is a low-power device powered from the robot end, and it does not add a separate load on the control cabinet.',
        ],
      },
      {
        heading: 'Handle buttons on the teach module',
        body: [
          'The handle carries the welding teach buttons. A short press switches drag speed between high and low. Holding the drag button lets the operator pull the arm; releasing it stops the drag.',
          'A 1-second press records a weld seam; pressing again switches seam type. Point recording uses a 1-second press and release, in order. After the points are recorded, a 1-second press confirms the path. Wire feed and gas check are also on the handle: hold to feed wire or check shielding gas, release to stop.',
        ],
      },
      {
        heading: 'Station start sequence',
        body: [
          'The manual lists the operating sequence: connect power, gas, and wire to the stated parameters; move the robot to the weld area and lock the cart; place the robot unit on the workpiece or table and switch on the magnet; power the control cabinet and wait until the end indicator stays on; log in to the welding software and choose a process template or set parameters; drag-teach the points with the smart handle; dry-run the path; if the path is correct, start the welder and weld; after the part is finished, change the workpiece and repeat.',
          'Programming on the pendant is: select the arc package, start the welding station, create a new weld program, select the program, record the start point, then drag-teach.',
        ],
      },
    ],
    related: [
      { to: '/products/gcr10-1300-w', label: 'GCR10-1300-W specs' },
      { to: '/guides/what-is-collaborative-welding-robot', label: 'What is a cobot welder' },
    ],
  },
  {
    slug: 'teaching-free-cell-layouts',
    title: 'Teaching-Free Welding Cell Layouts',
    description:
      'Ground-rail, inverted-rail, and gantry layouts for the EUCHIO teaching-free industrial welding robot, with envelope limits from the brochure.',
    h1: 'Teaching-free welding cell layouts',
    eyebrow: 'Industrial cells',
    date: '2026-12-20',
    image: '/images/teaching-free-welding-robot-ground-rail-cell.jpg',
    excerpt:
      'The teaching-free brochure splits the cell into three mechanical layouts. Part width and height decide whether the robot sits on a ground rail, an inverted rail, or a gantry.',
    sections: [
      {
        heading: 'What teaching-free means on this cell',
        body: [
          'The brochure is written for complex weld scenes. The welder vision locates the seam, plans the path, and generates motion without a pre-teach of every point. Functions named on the brochure include multi-layer multi-pass, continuous welding, automatic seam finding, and weld tracking, so the cell can follow deformation and more complex joints.',
          'The system can import 3D files such as STEP. With a drawing, the flow is: prepare, import the machining file, roughly locate the workpiece, remap, then weld. Without a drawing, the cell reverse-models the scanned part, builds the welding file, then welds.',
        ],
      },
      {
        heading: 'Layout limits from the brochure',
        body: ['Use these envelope limits when you compare layouts.'],
        table: {
          headers: ['Layout', 'Part limit', 'Typical work named on the brochure'],
          rows: [
            ['Ground rail', 'Width ≤1.4 m, height ≤500 mm', 'H-beams, crane girders, roof beams, floor beams'],
            ['Inverted rail', 'Width ≤3 m, height ≤500 mm', 'Bridge diaphragms; optional Y/Z 9-axis gantry'],
            ['Gantry hanging', 'By design', 'Ship assemblies; one, two, or four robots'],
          ],
        },
      },
      {
        heading: 'Vision named on the brochure',
        body: [
          'Near-field vision is listed as 461 × 255 mm at 300 mm. Far-field vision is 1150 × 660 mm at 800 mm. Vision accuracy is ≤0.5 mm. The system is listed as resistant to 180,000 Lux ambient light. Full-frame capture is 0.2–0.8 s, maximum 6 FPS.',
          'The brochure also names a line-laser seam finder with coarse and fine fields of view, and a line-laser stereo camera for point-cloud rebuild, line-scan location, and a second edit of point-cloud noise.',
        ],
      },
    ],
    related: [
      { to: '/products/teaching-free-welding-robot', label: 'Teaching-free cell specs' },
      { to: '/guides/teaching-free-welding-robot', label: 'Teaching-free guide' },
    ],
  },
  {
    slug: 'gcr10-station-environment-and-wear-parts',
    title: 'GCR10 Station Environment and Wear Parts',
    description:
      'Power, gas, thickness, magnetic-base rules, and wear-part intervals for the EUCHIO GCR10-1300-W collaborative welding station.',
    h1: 'GCR10 station environment and wear parts',
    eyebrow: 'Station notes',
    date: '2026-12-20',
    image: '/images/collaborative-welding-robot-gcr10-cart-station.jpg',
    excerpt:
      'The GCR10 manual lists the shop conditions the station needs, the magnetic-base rules, and the torch and wire-feed parts that should be replaced on a schedule.',
    sections: [
      {
        heading: 'Shop conditions on the manual',
        body: [
          'The station sheet lists ambient temperature 0°C to 40°C, relative humidity 20% to 75% RH with no condensation, and compressed air 0.5–0.8 MPa with oil content ≤0.01 mg/m³. Supply is 380 V ±10%, 50/60 Hz. Shielding gas is 100% CO2 or 80% Ar + 20% CO2.',
          'Materials are carbon steel and stainless steel. Wire diameters are 1.0, 1.2, and 1.6 mm. Plate thickness is 3–30 mm, with a bevel required above 12 mm. Cooling is water-cooled.',
        ],
      },
      {
        heading: 'Magnetic base and cart',
        body: [
          'The magnetic base is carbon steel, about φ408 mm by 123 mm high, and about 14 kg. Before moving the base, clean the workpiece and the base face. The plate must be flat and at least 10 mm thick.',
          'The mobile cart is specified for three jobs: switching weld stations so one machine covers several processes; moving to large workpieces so the part does not have to be lifted; and working without a fence, using chassis laser anti-collision plus cobot collision detection.',
        ],
      },
      {
        heading: 'Wear parts and replacement intervals',
        body: [
          'The manual lists TRM torch consumables and Aotai wire-feed parts. Regular replacement is specified to keep the weld stable and to avoid porosity, wire jam, and arc wander.',
        ],
        table: {
          headers: ['Part', 'Brand / spec', 'Interval'],
          rows: [
            ['Nozzle', 'TRM015-62-16C', 'Every 90 days'],
            ['Insulator', '550WTE51-15', 'Every 90 days'],
            ['Contact tip 1.2 mm', 'TRM035-02-12', 'Every 8 working hours'],
            ['Gas diffuser', '3.1.4.0845', 'Every 90 days'],
            ['Contact-tip holder', 'TRM046-04', 'Every 90 days'],
            ['Wire liner', 'TRM152B-12-23', 'Every 90 days'],
            ['Pressure rolls ×2', 'Aotai', 'Yearly'],
            ['Feed rolls ×2', 'Aotai', 'Yearly'],
          ],
        },
      },
    ],
    related: [
      { to: '/products/gcr10-1300-w', label: 'GCR10-1300-W station' },
      { to: '/contact', label: 'Request a quote' },
    ],
  },
]

export const postBySlug = (slug: string) => posts.find((post) => post.slug === slug)
