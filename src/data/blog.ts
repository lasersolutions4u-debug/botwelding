export type BlogBlock =
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'table'; headers: string[]; rows: string[][] }

export type BlogPost = {
  slug: string
  title: string
  description: string
  h1: string
  eyebrow: string
  date: string
  image: string
  excerpt: string
  sections: {
    heading: string
    body: string[]
    table?: { headers: string[]; rows: string[][] }
    blocks?: BlogBlock[]
  }[]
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
  {
    slug: 'which-parts-suit-a-cobot-welding-cell',
    title: 'Which Parts Suit a Cobot Welding Cell',
    description:
      'A cobot welding cell is not the answer for every weld in a shop. It fits some parts and batch patterns very well, and others less so. This article looks at the parts and production patterns where a cobot welding robot is usually the first station to consider.',
    h1: 'Which Parts Suit a Cobot Welding Cell',
    eyebrow: 'Cobot',
    date: '2026-12-31',
    image: '/images/cobot-welding-heavy-frame.jpg',
    excerpt:
      'A cobot welding cell is not the answer for every weld in a shop. It fits some parts and batch patterns very well, and others less so. This article looks at the parts and production patterns where a cobot welding robot is usually the first station to consider.',
    sections: [
      {
        heading: 'The batch pattern matters more than the part name',
        body: [],
        blocks: [
          {
            type: 'p',
            text: 'The cobot manual places collaborative stations on small-batch, non-standard and mixed-fixture work, and on repair stations. They use drag teaching, take less floor space, and can work beside people without a full industrial fence.',
          },
          { type: 'p', text: 'That points to a common pattern:' },
          {
            type: 'ul',
            items: [
              'Several different parts during the day',
              'Short runs rather than continuous production',
              'Fixtures that change between jobs',
              'One operator who moves the station between jobs',
            ],
          },
        ],
      },
      {
        heading: 'Parts that fit a cobot cell',
        body: [],
        blocks: [
          {
            type: 'p',
            text: '**Mixed frames and brackets.** Frames and brackets for construction and engineering machinery vary by order. A 10 kg cobot handles mixed frames that move between fixtures during the shift.',
          },
          {
            type: 'p',
            text: '**Shorter steel-structure corner fillets.** The cobot manual shows a two-station steel-structure cell for corner fillet welds, with the arm floor-mounted on a magnetic base.',
          },
          {
            type: 'p',
            text: '**Front frames and door panels.** A documented GCR5-910 line covers front-frame straight and fillet welds, top-frame spot welds, and door-panel spot welds, using inverted mounting and touch sensing plus MAG welding.',
          },
          {
            type: 'p',
            text: '**Repeating sheet-metal assemblies.** Shops that already laser-cut sheet often add a cobot for repeating assemblies. The cobot manual also documents a GCR10-1300 sheet-metal laser-welding station on a worktable.',
          },
          {
            type: 'p',
            text: '**Sample benches and short batches.** Sample benches and short batches need fast changeover. Drag teaching on a 5 kg cobot keeps setup short when the same fixture returns the next day.',
          },
        ],
      },
      {
        heading: 'Parts that point elsewhere',
        body: [],
        blocks: [
          {
            type: 'ul',
            items: [
              '**Long structural members** such as H-beams, crane girders, roof beams and bridge diaphragms move to a teaching-free ground-rail or inverted-rail cell.',
              '**Large ship assemblies** use the teaching-free gantry layout.',
              '**Heavy, thick-plate continuous production** still belongs on an industrial robot, according to the cobot manual.',
              '**Thin cosmetic sheet and repair work** can start on a handheld fiber laser welder.',
            ],
          },
          {
            type: 'p',
            text: 'The GCR10 station sheet lists carbon steel and stainless steel from 3 mm to 30 mm, with a bevel required above 12 mm. One documented shipbuilding case, fairleads and bollards in 36 mm AH36, sits above that range and is documented separately with teaching and multi-pass welds.',
          },
        ],
      },
      {
        heading: 'GCR5 or GCR10',
        body: [],
        blocks: [
          {
            type: 'ul',
            items: [
              '**GCR5-910-W**: 5 kg payload, 917 mm reach, for compact stations, fixtures and mixed-part MIG/MAG work.',
              '**GCR10-1300-W**: mobile 10 kg / 1300 mm station with a 500 A water-cooled torch, magnetic base and drag teaching. A single weld on the documented station can cover 2000 mm length and 900 mm width.',
            ],
          },
          {
            type: 'p',
            text: 'To see how collaborative, industrial and laser welding routes are matched to the workpiece, see the [welding machine range for robotic cells and laser welding](https://www.euchio.com/product-category/welding-machine/).',
          },
        ],
      },
      {
        heading: 'What to send',
        body: [],
        blocks: [
          {
            type: 'p',
            text: 'Material, thickness, joint type, part envelope, batch size, photos or drawings, and whether the station must move between fixtures.',
          },
        ],
      },
    ],
    related: [
      { to: '/products/collaborative-welding-robot', label: 'Cobot stations' },
      { to: '/applications', label: 'Applications' },
    ],
  },
  {
    slug: 'cobot-welding-system-price-factors',
    title: 'What Goes Into the Price of a Cobot Welding System',
    description:
      'When shops ask about cobot welding price, they often compare the arm alone. A working cobot welding system is more than the arm. This article lists what usually makes up a cobot welding quote, so you can compare systems on the same basis. It does not list prices.',
    h1: 'What Goes Into the Price of a Cobot Welding System',
    eyebrow: 'Cobot',
    date: '2026-12-31',
    image: '/images/collaborative-welding-robot-gcr10-1300-station.jpg',
    excerpt:
      'When shops ask about cobot welding price, they often compare the arm alone. A working cobot welding system is more than the arm. This article lists what usually makes up a cobot welding quote, so you can compare systems on the same basis. It does not list prices.',
    sections: [
      {
        heading: '1. The arm',
        body: [],
        blocks: [
          { type: 'p', text: 'The arm sets payload and reach:' },
          {
            type: 'ul',
            items: [
              '**GCR5-910-W**: 5 kg payload, 917 mm reach, for compact stations and fixtures.',
              '**GCR10-1300-W**: 10 kg payload, 1300 mm reach, for the documented mobile 500 A station.',
            ],
          },
          {
            type: 'p',
            text: 'Choose the arm from the weld envelope and the torch package, not from price alone.',
          },
        ],
      },
      {
        heading: '2. The welding package',
        body: [],
        blocks: [
          { type: 'p', text: 'The documented GCR10 station includes:' },
          {
            type: 'ul',
            items: [
              'GCR10-1300-W cobot with 5 m cable, control cabinet, teach pendant, and force-control drag-teach module',
              'Aotai NBC-500RP welding source with water tank, wire feeder, and 5 m combination cables',
              'TRM 500 A water-cooled torch TRM605WHD',
              'Mobile cart and magnetic base',
              'Switches, buttons, 10 m power cable, and 10 m gas hose',
            ],
          },
          {
            type: 'p',
            text: 'A production-line configuration can be different. The documented GCR5-910 front-frame line, for example, uses inverted mounting and names a Megmeet power source, a Chuangxiang sensor, a Shibo torch and torch cleaner, and Profinet communication.',
          },
          {
            type: 'p',
            text: 'Ask for the quotation to name the arm, power source and torch, so you know exactly what is included.',
          },
        ],
      },
      {
        heading: '3. Mobility and mounting',
        body: [],
        blocks: [
          {
            type: 'p',
            text: 'The GCR10 station is a mobile cart with a magnetic base for steel platforms. The cart lets one machine switch between weld stations, move to large workpieces so the part does not have to be lifted, and work without a fence using chassis laser anti-collision plus cobot collision detection. Other installations, such as inverted mounting on a line, need a different mounting arrangement.',
          },
        ],
      },
      {
        heading: '4. Fixtures and workholding',
        body: [],
        blocks: [
          {
            type: 'p',
            text: 'The fixture decides how the part is presented to the torch. Mixed parts and changing fixtures are exactly where cobots are used, so fixture needs can differ from job to job.',
          },
        ],
      },
      {
        heading: '5. Safety, fume and site conditions',
        body: [],
        blocks: [
          {
            type: 'p',
            text: 'The cobot sheets list 16 TÜV-certified safety functions, including collision detection and force monitoring. A welding arc still needs the usual PPE, fume control, and a site risk assessment.',
          },
          {
            type: 'p',
            text: 'The station also needs suitable site conditions. The GCR10 sheet lists supply at 380 V ±10%, 50/60 Hz, and compressed air at 0.5–0.8 MPa. Shielding gas is 100% CO2 or 80% Ar + 20% CO2.',
          },
        ],
      },
      {
        heading: '6. Wear parts',
        body: [],
        blocks: [
          {
            type: 'p',
            text: 'Torch consumables and wire-feed parts are replaced on a schedule. The GCR10 manual lists replacement intervals for the nozzle, contact tip, gas diffuser, wire liner and feed rolls. These are running costs, not part of the purchase price, but they belong in the total cost of ownership.',
          },
        ],
      },
      {
        heading: 'How to compare quotes',
        body: [],
        blocks: [
          {
            type: 'ol',
            items: [
              'Which arm, and what payload and reach',
              'Which power source and torch, named on the quote',
              'Cart, magnetic base, or fixed or inverted mounting',
              'Cables, gas hose and accessories included',
              'Fixture scope',
              'Fume extraction and guarding, if quoted',
              'Training and after-sales support',
            ],
          },
          {
            type: 'p',
            text: 'For collaborative welding systems alongside industrial robot cells and laser welding options, see the [welding machine range](https://www.euchio.com/product-category/welding-machine/).',
          },
        ],
      },
    ],
    related: [
      { to: '/products/collaborative-welding-robot', label: 'Cobot stations' },
      { to: '/products/gcr10-1300-w', label: 'GCR10-1300-W specs' },
    ],
  },
  {
    slug: 'planning-a-cobot-welding-station',
    title: 'Planning a Cobot Welding Station: Fixtures, Fume Extraction and Power',
    description:
      'Buying a cobot welding station is only part of the job. Before it arrives, the shop has to prepare the fixtures, the power supply, the shielding gas, the compressed air and the fume control. This article is a planning checklist for a cobot welding cell, based on the conditions listed for the documented GCR10 station.',
    h1: 'Planning a Cobot Welding Station: Fixtures, Fume Extraction and Power',
    eyebrow: 'Station notes',
    date: '2026-12-31',
    image: '/images/cobot-magnetic-base-mounting-plate.jpg',
    excerpt:
      'Buying a cobot welding station is only part of the job. Before it arrives, the shop has to prepare the fixtures, the power supply, the shielding gas, the compressed air and the fume control. This article is a planning checklist for a cobot welding cell, based on the conditions listed for the documented GCR10 station.',
    sections: [
      {
        heading: '1. Fixtures and workholding',
        body: [],
        blocks: [
          {
            type: 'p',
            text: 'Cobot stations are used for mixed parts and fixtures that change. Plan how each part will be located and clamped, and how the operator will load and unload while the station is working.',
          },
          {
            type: 'p',
            text: 'On the mobile GCR10 station, the magnetic base clamps on a steel table or workpiece when required. The manual says to clean the workpiece and the base face before moving the base, and that the plate must be flat and at least 10 mm thick. The magnetic base is carbon steel, about φ408 mm by 123 mm high, and about 14 kg.',
          },
        ],
      },
      {
        heading: '2. Space and mobility',
        body: [],
        blocks: [
          {
            type: 'p',
            text: 'The documented GCR10 station is a cart that can be moved between fixtures. A single weld on that station can cover 2000 mm length and 900 mm width. Packed size is 2000 × 1020 × 1900 mm, and packed weight is 300 kg.',
          },
          {
            type: 'p',
            text: 'If one station will serve several fixtures, plan the path between them and where the cart will be locked during welding.',
          },
        ],
      },
      {
        heading: '3. Power',
        body: [],
        blocks: [
          {
            type: 'p',
            text: 'The GCR10 station supply is 380 V ±10%, 50/60 Hz. Confirm the supply at the planned location before installation.',
          },
        ],
      },
      {
        heading: '4. Shielding gas and compressed air',
        body: [],
        blocks: [
          {
            type: 'ul',
            items: [
              'Shielding gas: 100% CO2 or 80% Ar + 20% CO2',
              'Compressed air: 0.5–0.8 MPa, oil content ≤0.01 mg/m³',
              'The station package lists a 10 m gas hose',
            ],
          },
        ],
      },
      {
        heading: '5. Environment',
        body: [],
        blocks: [
          {
            type: 'p',
            text: 'The station sheet lists ambient temperature 0°C to 40°C and relative humidity 20% to 75% RH with no condensation.',
          },
        ],
      },
      {
        heading: '6. Fume extraction and safety',
        body: [],
        blocks: [
          {
            type: 'p',
            text: 'The cobot sheets list 16 TÜV-certified safety functions, including collision detection and force monitoring. A welding arc still needs the usual PPE, fume control, and a site risk assessment. Plan where fume extraction will sit relative to the fixtures, especially if the cart moves between stations.',
          },
        ],
      },
      {
        heading: '7. Materials and wire',
        body: [],
        blocks: [
          {
            type: 'p',
            text: 'Materials are carbon steel and stainless steel. Wire diameters are 1.0, 1.2 and 1.6 mm. Plate thickness is 3–30 mm, with a bevel required above 12 mm.',
          },
        ],
      },
      {
        heading: '8. Wear parts',
        body: [],
        blocks: [
          {
            type: 'p',
            text: 'Plan a stock of torch consumables and wire-feed parts. The manual lists replacement intervals, for example the contact tip every 8 working hours and several torch parts every 90 days.',
          },
        ],
      },
      {
        heading: 'Start-up sequence',
        body: [],
        blocks: [
          {
            type: 'p',
            text: 'The manual lists the operating sequence: connect power, gas and wire to the stated parameters; move the robot to the weld area and lock the cart; place the robot unit on the workpiece or table and switch on the magnet; power the control cabinet; log in to the welding software and choose a process template; drag-teach the points; dry-run the path; then start the welder and weld.',
          },
          {
            type: 'p',
            text: 'For how a collaborative robotic welding station sits alongside other robot cells and laser welding options, see the [welding machine range for cobot welding cells](https://www.euchio.com/product-category/welding-machine/).',
          },
        ],
      },
    ],
    related: [
      { to: '/products/gcr10-1300-w', label: 'GCR10-1300-W station' },
      { to: '/blog/gcr10-station-environment-and-wear-parts', label: 'GCR10 station notes' },
    ],
  },
  {
    slug: 'handheld-laser-welding-vs-tig-thin-sheet',
    title: 'Handheld Laser Welding vs TIG for Thin Sheet Metal',
    description:
      'TIG (argon arc) welding is a familiar choice for thin sheet metal. Handheld laser welding is increasingly considered for the same work. This article compares the two at a practical level, so a shop can decide which process fits its thin-sheet jobs. Joint design, gap and material still decide the process, so a sample weld is the best check for critical joints.',
    h1: 'Handheld Laser Welding vs TIG for Thin Sheet Metal',
    eyebrow: 'Laser',
    date: '2026-12-31',
    image: '/images/fmw-e-handheld-laser-welder-workshop-welding.jpg',
    excerpt:
      'TIG (argon arc) welding is a familiar choice for thin sheet metal. Handheld laser welding is increasingly considered for the same work. This article compares the two at a practical level, so a shop can decide which process fits its thin-sheet jobs. Joint design, gap and material still decide the process, so a sample weld is the best check for critical joints.',
    sections: [
      {
        heading: 'Where handheld laser welding is used',
        body: [],
        blocks: [
          {
            type: 'p',
            text: 'Handheld laser welding machines use a fiber laser and a handheld torch to join metal with a narrow seam and limited post-grind work. The product sheets list hardware, sheet metal, kitchenware, auto parts, stainless furniture, railings, cabinets and repair work.',
          },
          {
            type: 'p',
            text: 'The FMW-E air-cooled handheld laser welder is described as replacing conventional TIG welding on stainless sheet, steel plate and aluminum parts. Because the unit is compact and easy to move between workstations, the same portable laser welding machine can follow the work instead of staying on one fixed bench.',
          },
        ],
      },
      {
        heading: 'What changes compared with TIG',
        body: [],
        blocks: [
          {
            type: 'p',
            text: '**Post-weld finishing.** On the air-cooled FMW-E, welds run with a clean face and little discoloration, and many parts skip the secondary grinding step. On many thin stainless and carbon-steel seams, shops use handheld laser welding to raise travel speed and reduce grinding.',
          },
          {
            type: 'p',
            text: '**Gap fit-up.** Both FMW-E series include a wire feeder. Wire diameters are 0.8, 1.0, 1.2 and 1.6 mm. The built-in wire feeder bridges small gaps and minor misalignment on thin sheet. The wobble beam widens the effective weld width, which gives more room for part tolerance and seam variation.',
          },
          {
            type: 'p',
            text: '**Portability.** The handheld design replaces the traditional fixed light path. Air-cooled FMW-E machines weigh 40–54 kg and run on 220 V, without a separate chiller.',
          },
          {
            type: 'p',
            text: '**Learning curve.** The SUP31F welding gun sits in a pistol grip, with the trigger and process-mode switch placed for one-hand operation. That layout is what makes the handheld torch straightforward to pick up, but joint fit-up and a sample weld still matter on critical seams.',
          },
        ],
      },
      {
        heading: 'Thickness to check',
        body: [],
        blocks: [
          {
            type: 'ul',
            items: [
              'Air-cooled FMW-E: typical thickness under 6 mm, depending on material',
              'Water-cooled FMW-E: typical thickness under 7 mm, depending on material',
            ],
          },
        ],
      },
      {
        heading: 'Materials',
        body: [],
        blocks: [
          {
            type: 'p',
            text: 'The air-cooled FMW-E page lists stainless steel, aluminum and carbon steel. Shielding gas depends on the material: stainless and aluminum welding usually rely on argon or nitrogen shielding to keep the weld face clean; carbon steel can use argon or argon blends.',
          },
        ],
      },
      {
        heading: 'When a cobot takes over',
        body: [],
        blocks: [
          {
            type: 'p',
            text: 'Repeating seams on fixtures usually move to a collaborative welding robot. The handheld torch can be mounted on a collaborative robot to reduce operator load and keep travel speed consistent.',
          },
          {
            type: 'p',
            text: 'For applications, features and model options of the air-cooled series, see the [FMW-E air-cooled handheld laser welder](https://www.euchio.com/product/fmw-e-air-cooled-handheld-laser-welder/).',
          },
        ],
      },
      {
        heading: 'What to send',
        body: [],
        blocks: [
          {
            type: 'p',
            text: 'Material, plate thickness, joint drawings, and whether the seam is cosmetic.',
          },
        ],
      },
    ],
    related: [
      { to: '/products/air-cooled-laser-welder', label: 'Air-cooled laser welder' },
      { to: '/guides/handheld-laser-welding-machine', label: 'Handheld laser welding guide' },
    ],
  },
  {
    slug: 'handheld-laser-welding-materials-thickness',
    title: 'Handheld Laser Welding Machine: Materials and Thickness to Check Before Buying',
    description:
      'Before buying a handheld laser welding machine, check three things against your own work: the materials you weld, the thickness range, and how long the machine has to run each day. This article is a pre-purchase checklist. The published model tables stay in the guides, so this page is for matching those figures to your own parts.',
    h1: 'Handheld Laser Welding Machine: Materials and Thickness to Check Before Buying',
    eyebrow: 'Laser',
    date: '2026-12-31',
    image: '/images/fmw-e-air-cooled-handheld-fiber-laser-welding-machine.jpg',
    excerpt:
      'Before buying a handheld laser welding machine, check three things against your own work: the materials you weld, the thickness range, and how long the machine has to run each day. This article is a pre-purchase checklist. The published model tables stay in the guides, so this page is for matching those figures to your own parts.',
    sections: [
      {
        heading: 'Start with the published guides',
        body: [],
        blocks: [
          {
            type: 'p',
            text: 'Use the [handheld laser welding machine guide](/guides/handheld-laser-welding-machine/) for the model overview, and the [air-cooled vs water-cooled laser welder guide](/guides/air-cooled-vs-water-cooled-laser-welder/) for the cooling split. Do not treat this checklist as a second copy of those tables.',
          },
        ],
      },
      {
        heading: 'Questions to check against your parts',
        body: [],
        blocks: [
          {
            type: 'ol',
            items: [
              '**Materials.** Which materials will you weld most often: stainless steel, aluminum or carbon steel? The air-cooled FMW-E is listed for those three. If your mix includes another material, say so before choosing a model.',
              '**Thickness.** What is the usual thickness, and what is the thickest joint you expect? The guides list typical thickness under 6 mm for air-cooled models and under 7 mm for water-cooled models, both depending on material. A part near the top of that range needs a sample weld, not only a table lookup.',
              '**Cooling and daily hours.** Will the machine run in short jobs at different stations, or for long continuous shifts? An air cooled laser welding machine is the lighter choice for thin-to-medium sheet and flexible workstation use. Water cooling is the direction to check when the work is heavier and the shifts are longer.',
              '**Power at the station.** The air-cooled FMW-E runs on 220 V mains. Confirm the circuit at the planned location before installation.',
              '**Gap and wire.** Do the joints have small gaps or minor misalignment? Both series include a wire feeder. Bring joint samples that show the gap you actually get.',
              '**Later automation.** If repeating seams may later move to a robot, note that the torch can be mounted on a collaborative robot.',
            ],
          },
        ],
      },
      {
        heading: 'What to send with the samples',
        body: [],
        blocks: [
          {
            type: 'ul',
            items: [
              'Material and grade',
              'Plate thickness, including the thickest joint',
              'Joint type and a photo of the gap',
              'Daily welding hours',
              'Available power supply',
              'Whether the seam is cosmetic',
            ],
          },
          {
            type: 'p',
            text: 'Send sample parts if the joint is critical. The checklist above is for preparing that comparison, not for replacing a trial weld.',
          },
          {
            type: 'p',
            text: 'For model details of the air-cooled series, see the [FMW-E air-cooled handheld fiber laser welder](https://www.euchio.com/product/fmw-e-air-cooled-handheld-laser-welder/).',
          },
        ],
      },
    ],
    related: [
      { to: '/guides/handheld-laser-welding-machine', label: 'Handheld laser welding guide' },
      { to: '/products/air-cooled-laser-welder', label: 'Air-cooled laser welder' },
    ],
  },
  {
    slug: 'teaching-free-welding-robots-steel-structures-ship-parts',
    title: 'Teaching-Free Welding Robots for Steel Structures and Ship Parts',
    description:
      'Steel structures and ship parts are often large, heavy and different from one order to the next. Teaching every seam by hand takes time, especially when the next member is not the same as the last. A teaching-free welding robot uses 3D vision to locate the workpiece and generate weld paths, which suits this kind of work. The useful question for a welding robot cell here is not how the vision works, but which members and ship parts fit which layout.',
    h1: 'Teaching-Free Welding Robots for Steel Structures and Ship Parts',
    eyebrow: 'Industrial cells',
    date: '2026-12-31',
    image: '/images/teaching-free-welding-robot-gantry-ship-frame.jpg',
    excerpt:
      'Steel structures and ship parts are often large, heavy and different from one order to the next. Teaching every seam by hand takes time, especially when the next member is not the same as the last. A teaching-free welding robot uses 3D vision to locate the workpiece and generate weld paths, which suits this kind of work. The useful question for a welding robot cell here is not how the vision works, but which members and ship parts fit which layout.',
    sections: [
      {
        heading: 'Steel structures: where the member size decides the layout',
        body: [],
        blocks: [
          {
            type: 'p',
            text: 'The teaching-free brochure shows rail cells welding steel frames. Typical applications named on the product page include:',
          },
          {
            type: 'ul',
            items: [
              'H-beams, crane girders and roof beams',
              'Bridge diaphragms and long structural members',
              'Construction machinery frames',
            ],
          },
          { type: 'p', text: 'Layout follows part size:' },
          {
            type: 'table',
            headers: ['Layout', 'Part limit', 'Typical work'],
            rows: [
              ['Ground rail', 'Width ≤1.4 m, height ≤500 mm', 'H-beams, crane girders, roof beams, floor beams'],
              ['Inverted rail', 'Width ≤3 m, height ≤500 mm', 'Bridge diaphragms'],
              ['Gantry', 'By design', 'Ship assemblies'],
            ],
          },
          {
            type: 'p',
            text: 'Shorter steel-structure corner fillets can still fit a cobot. The cobot manual shows a two-station steel-structure cell for corner fillet welds on a magnetic base. Longer members move to a teaching-free rail cell.',
          },
          {
            type: 'p',
            text: 'A member that is wider than the ground-rail limit, or taller than the listed height, is not a ground-rail job. Bridge diaphragms are the inverted-rail case in the brochure. Send member width and height with the drawings, because those two numbers decide the layout before the seam list does.',
          },
        ],
      },
      {
        heading: 'Ship parts: assemblies and smaller fittings',
        body: [],
        blocks: [
          {
            type: 'p',
            text: 'Gantry hanging layouts are specified for ship assemblies. The brochure lists one, two or four robots. Large assemblies that need that hanging layout are a different job from small fittings.',
          },
          {
            type: 'p',
            text: 'Smaller ship fittings can be welded on a cobot. A documented shipbuilding case covers fairleads and bollards in AH36, thickness 36 mm, with deep-penetration bevel, flat and fillet welds run as multi-layer multi-pass on a GCR5-910 cobot with teaching.',
          },
          {
            type: 'p',
            text: 'So a shipyard inquiry should separate the two: large assemblies for the gantry layout, and smaller fittings that may still be a cobot job.',
          },
        ],
      },
      {
        heading: 'What the cell includes, in brief',
        body: [],
        blocks: [
          {
            type: 'p',
            text: 'The teaching-free cell is built around a 12 kg, 2010 mm industrial arm, with near-field and far-field laser vision. Vision accuracy is ≤0.5 mm. Welding source options are NBC-400RP Plus or NBC-500RP Plus inverter MIG/MAG sources, which list carbon steel and stainless steel.',
          },
          {
            type: 'p',
            text: 'The brochure lists automobiles, ships, steel structures, construction machinery, aerospace and pipelines as applicable industries, and describes the cell as suitable for small-batch, multi-variety production.',
          },
          {
            type: 'p',
            text: 'How the vision system builds a path, with or without a drawing, is covered in the [teaching-free welding robot guide](/guides/teaching-free-welding-robot/).',
          },
          {
            type: 'p',
            text: 'For how industrial robot cells are matched to heavy parts and long seams, see the [welding machine range](https://www.euchio.com/product-category/welding-machine/).',
          },
        ],
      },
      {
        heading: 'What to send',
        body: [],
        blocks: [
          {
            type: 'p',
            text: 'Part drawings or photos, member width and height, material and thickness, joint types, and batch size.',
          },
        ],
      },
    ],
    related: [
      { to: '/products/teaching-free-welding-robot', label: 'Teaching-free cell specs' },
      { to: '/guides/teaching-free-welding-robot', label: 'Teaching-free guide' },
    ],
  },
]

export const postBySlug = (slug: string) => posts.find((post) => post.slug === slug)
