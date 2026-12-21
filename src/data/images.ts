import { applications } from './applications'
import { posts } from './blog'
import { cases, weldSamples } from './cases'
import { products } from './products'

export type SiteImageRecord = {
  src: string
  webp?: string
  width: number
  height: number
  alt: string
  caption: string
}

export const siteImages: Record<string, SiteImageRecord> = {
  "/images/aotai-nbc-400-500rp-plus-power-source.jpg": {
    src: "/images/aotai-nbc-400-500rp-plus-power-source.jpg",
    webp: "/images/aotai-nbc-400-500rp-plus-power-source.webp",
    width: 597,
    height: 1051,
    alt: "Aotai NBC-400/500RP Plus welding power source",
    caption: "Aotai NBC-400/500RP Plus inverter welding source listed for teaching-free cells.",
  },
  "/images/aotai-nbc-500rp-welding-power-source.jpg": {
    src: "/images/aotai-nbc-500rp-welding-power-source.jpg",
    webp: "/images/aotai-nbc-500rp-welding-power-source.webp",
    width: 1264,
    height: 1281,
    alt: "Aotai NBC-500RP welding power source with digital panel and lower cooler",
    caption: "Aotai NBC-500RP MIG/MAG power source named on the GCR10 station package.",
  },
  "/images/cobot-force-control-drag-teach-handle.jpg": {
    src: "/images/cobot-force-control-drag-teach-handle.jpg",
    webp: "/images/cobot-force-control-drag-teach-handle.webp",
    width: 1600,
    height: 1600,
    alt: "Black force-control drag-teach handle with six buttons for cobot welding",
    caption: "Force-control drag-teach handle used to lead the cobot through the weld path.",
  },
  "/images/cobot-front-frame-welding-line.jpg": {
    src: "/images/cobot-front-frame-welding-line.jpg",
    webp: "/images/cobot-front-frame-welding-line.webp",
    width: 994,
    height: 569,
    alt: "Front-frame cobot welding line with inverted collaborative robots and close-ups of frame welds",
    caption: "Documented front-frame line: inverted cobots, frame fixtures, and close-ups of straight, fillet, and spot welds.",
  },
  "/images/cobot-laser-welding-sheet-metal-workstation.jpg": {
    src: "/images/cobot-laser-welding-sheet-metal-workstation.jpg",
    webp: "/images/cobot-laser-welding-sheet-metal-workstation.webp",
    width: 685,
    height: 480,
    alt: "Collaborative robot laser-welding a steel plate on a perforated sheet-metal table",
    caption: "GCR10 sheet-metal laser station: cobot with laser head over a perforated table and steel plate.",
  },
  "/images/cobot-magnetic-base-mounting-plate.jpg": {
    src: "/images/cobot-magnetic-base-mounting-plate.jpg",
    webp: "/images/cobot-magnetic-base-mounting-plate.webp",
    width: 534,
    height: 511,
    alt: "Black cobot magnetic-base mounting plate with three red locking levers",
    caption: "Magnetic-base mounting plate with three locking levers for floor or fixture mounting.",
  },
  "/images/cobot-ship-fairlead-bollard-multi-pass.jpg": {
    src: "/images/cobot-ship-fairlead-bollard-multi-pass.jpg",
    webp: "/images/cobot-ship-fairlead-bollard-multi-pass.webp",
    width: 848,
    height: 521,
    alt: "Ship fairlead and bollard weldments with CAD drawings of multi-pass joints",
    caption: "Shipbuilding case parts: fairlead and bollard weldments, with CAD views of the multi-pass joints.",
  },
  "/images/cobot-steel-structure-fillet-weld.jpg": {
    src: "/images/cobot-steel-structure-fillet-weld.jpg",
    webp: "/images/cobot-steel-structure-fillet-weld.webp",
    width: 860,
    height: 507,
    alt: "Collaborative robot fillet-welding a steel corner, with close-ups of the finished seams",
    caption: "Steel-structure corner cell: cobot fillet weld in progress and close-ups of the finished corner seams.",
  },
  "/images/cobot-weld-fillet-sample.jpg": {
    src: "/images/cobot-weld-fillet-sample.jpg",
    webp: "/images/cobot-weld-fillet-sample.webp",
    width: 1440,
    height: 763,
    alt: "Steel T-joint with a continuous fillet weld along the corner seam",
    caption: "Fillet-weld sample on a steel T-joint, showing the finished corner seam.",
  },
  "/images/cobot-weld-flange-sample.jpg": {
    src: "/images/cobot-weld-flange-sample.jpg",
    webp: "/images/cobot-weld-flange-sample.webp",
    width: 1600,
    height: 776,
    alt: "Circular steel flange with a continuous cobot weld around the raised hub",
    caption: "Finished circular flange sample with a continuous weld around the raised hub.",
  },
  "/images/cobot-weld-multi-pass-sample.jpg": {
    src: "/images/cobot-weld-multi-pass-sample.jpg",
    webp: "/images/cobot-weld-multi-pass-sample.webp",
    width: 1600,
    height: 875,
    alt: "Multi-pass cobot weld built up in stacked layers around a steel pad",
    caption: "Multi-layer multi-pass weld sample with stacked beads around a raised steel pad.",
  },
  "/images/cobot-weld-pipe-flange-sample.jpg": {
    src: "/images/cobot-weld-pipe-flange-sample.jpg",
    webp: "/images/cobot-weld-pipe-flange-sample.webp",
    width: 719,
    height: 742,
    alt: "Steel pipe welded to a flange with a continuous circumferential seam",
    caption: "Pipe-to-flange sample with a continuous circumferential weld at the joint.",
  },
  "/images/cobot-welding-bench-fixture.jpg": {
    src: "/images/cobot-welding-bench-fixture.jpg",
    webp: "/images/cobot-welding-bench-fixture.webp",
    width: 988,
    height: 1600,
    alt: "Collaborative welding robot with torch over a sample plate on a welding bench",
    caption: "Cobot arm positioned over a sample plate on a welding bench, with torch, gas cylinder, and fixture plate.",
  },
  "/images/cobot-welding-bench-samples.jpg": {
    src: "/images/cobot-welding-bench-samples.jpg",
    webp: "/images/cobot-welding-bench-samples.webp",
    width: 494,
    height: 779,
    alt: "Welded sample plates on a cobot welding bench",
    caption: "Sample plates on a cobot welding bench after welding.",
  },
  "/images/cobot-welding-heavy-frame.jpg": {
    src: "/images/cobot-welding-heavy-frame.jpg",
    webp: "/images/cobot-welding-heavy-frame.webp",
    width: 555,
    height: 791,
    alt: "Collaborative welding robot welding a large steel frame on a fabrication table",
    caption: "Cobot welding a large steel frame in a fabrication shop, with the mobile station beside the table.",
  },
  "/images/cobot-welding-mobile-station-shop.jpg": {
    src: "/images/cobot-welding-mobile-station-shop.jpg",
    webp: "/images/cobot-welding-mobile-station-shop.webp",
    width: 1256,
    height: 1600,
    alt: "Mobile cobot welding station working on a large steel frame in a fabrication shop",
    caption: "Mobile cobot station welding a large steel frame, with the cart, arm, and torch on the shop table.",
  },
  "/images/cobot-welding-steel-plate-arc.jpg": {
    src: "/images/cobot-welding-steel-plate-arc.jpg",
    webp: "/images/cobot-welding-steel-plate-arc.webp",
    width: 690,
    height: 1008,
    alt: "Collaborative robot welding a steel plate with a visible arc",
    caption: "Cobot arc welding on a steel plate.",
  },
  "/images/cobot-welding-steel-structure-plate.jpg": {
    src: "/images/cobot-welding-steel-structure-plate.jpg",
    webp: "/images/cobot-welding-steel-structure-plate.webp",
    width: 475,
    height: 686,
    alt: "Collaborative robot welding a steel-structure plate",
    caption: "Cobot welding a steel-structure plate.",
  },
  "/images/collaborative-welding-robot-gcr10-1300-station.jpg": {
    src: "/images/collaborative-welding-robot-gcr10-1300-station.jpg",
    webp: "/images/collaborative-welding-robot-gcr10-1300-station.webp",
    width: 800,
    height: 800,
    alt: "EUCHIO GCR10-1300-W collaborative welding robot on a white mobile cart with torch, wire feeder, and gas cylinder",
    caption: "GCR10-1300-W cobot welding station: white cart, collaborative arm, welding torch, and shielding-gas cylinder.",
  },
  "/images/collaborative-welding-robot-gcr10-cart-station.jpg": {
    src: "/images/collaborative-welding-robot-gcr10-cart-station.jpg",
    webp: "/images/collaborative-welding-robot-gcr10-cart-station.webp",
    width: 824,
    height: 800,
    alt: "EUCHIO GCR10 collaborative welding robot on a mobile cart with gas cylinder and WS-01 cabinet",
    caption: "GCR10 cobot station on casters, with collaborative arm, torch, gas cylinder, and WS-01 control cabinet.",
  },
  "/images/collaborative-welding-robot-station-side.jpg": {
    src: "/images/collaborative-welding-robot-station-side.jpg",
    webp: "/images/collaborative-welding-robot-station-side.webp",
    width: 800,
    height: 800,
    alt: "Side view of an EUCHIO collaborative welding robot cart with cobot arm, torch, and WS-01 cabinet",
    caption: "Side view of the EUCHIO cobot welding cart, showing the collaborative arm, torch, wire spool, and WS-01 cabinet.",
  },
  "/images/fmw-e-air-cooled-handheld-fiber-laser-welding-machine.jpg": {
    src: "/images/fmw-e-air-cooled-handheld-fiber-laser-welding-machine.jpg",
    webp: "/images/fmw-e-air-cooled-handheld-fiber-laser-welding-machine.webp",
    width: 1500,
    height: 1500,
    alt: "EUCHIO FMW-E air-cooled handheld fiber laser welder with torch, coiled cable, and control panel",
    caption: "Air-cooled FMW-E handheld fiber laser welder: portable blue-and-white unit, torch, and coiled cable.",
  },
  "/images/fmw-e-air-cooled-laser-welded-samples.jpg": {
    src: "/images/fmw-e-air-cooled-laser-welded-samples.jpg",
    webp: "/images/fmw-e-air-cooled-laser-welded-samples.webp",
    width: 1353,
    height: 720,
    alt: "Handheld laser-welded samples labeled hardware, kitchenware, machinery, auto, aerospace, and stainless furniture",
    caption: "Air-cooled handheld laser weld samples: hardware, kitchenware, machinery parts, auto parts, aerospace components, and stainless furniture.",
  },
  "/images/fmw-e-air-cooled-laser-welder-front-dimension.jpg": {
    src: "/images/fmw-e-air-cooled-laser-welder-front-dimension.jpg",
    webp: "/images/fmw-e-air-cooled-laser-welder-front-dimension.webp",
    width: 1000,
    height: 1000,
    alt: "Front dimension drawing of the air-cooled handheld laser welder",
    caption: "Front dimension drawing of the air-cooled FMW-E laser welder.",
  },
  "/images/fmw-e-air-cooled-laser-welder-rear-dimension.jpg": {
    src: "/images/fmw-e-air-cooled-laser-welder-rear-dimension.jpg",
    webp: "/images/fmw-e-air-cooled-laser-welder-rear-dimension.webp",
    width: 1000,
    height: 1000,
    alt: "Rear dimension drawing of the air-cooled handheld laser welder",
    caption: "Rear dimension drawing of the air-cooled FMW-E laser welder.",
  },
  "/images/fmw-e-air-cooled-laser-welder-side-dimension.jpg": {
    src: "/images/fmw-e-air-cooled-laser-welder-side-dimension.jpg",
    webp: "/images/fmw-e-air-cooled-laser-welder-side-dimension.webp",
    width: 1000,
    height: 1000,
    alt: "Side dimension drawing of the air-cooled handheld laser welder",
    caption: "Side dimension drawing of the air-cooled FMW-E laser welder.",
  },
  "/images/fmw-e-handheld-laser-welder-accessories-kit.jpg": {
    src: "/images/fmw-e-handheld-laser-welder-accessories-kit.jpg",
    webp: "/images/fmw-e-handheld-laser-welder-accessories-kit.webp",
    width: 719,
    height: 428,
    alt: "Handheld laser welder accessory kit with glasses, gloves, and nozzles",
    caption: "Accessory kit for the handheld laser welder.",
  },
  "/images/fmw-e-handheld-laser-welder-workshop-welding.jpg": {
    src: "/images/fmw-e-handheld-laser-welder-workshop-welding.jpg",
    webp: "/images/fmw-e-handheld-laser-welder-workshop-welding.webp",
    width: 719,
    height: 428,
    alt: "Handheld laser torch welding a dark metal sheet, with a gloved hand holding the gun",
    caption: "Handheld laser welding in the shop: torch on a dark sheet with a visible weld spark.",
  },
  "/images/fmw-e-laser-welder-dimensions-front-side-rear.jpg": {
    src: "/images/fmw-e-laser-welder-dimensions-front-side-rear.jpg",
    webp: "/images/fmw-e-laser-welder-dimensions-front-side-rear.webp",
    width: 1600,
    height: 541,
    alt: "Air-cooled laser welder dimension drawings: front 300 mm, rear 540/570 mm, side 575 mm",
    caption: "Air-cooled FMW-E dimension drawings: front, rear, and side views with overall sizes.",
  },
  "/images/fmw-e-laser-welding-copper-nozzle-set.jpg": {
    src: "/images/fmw-e-laser-welding-copper-nozzle-set.jpg",
    webp: "/images/fmw-e-laser-welding-copper-nozzle-set.webp",
    width: 719,
    height: 428,
    alt: "Copper nozzle set for handheld laser welding",
    caption: "Copper nozzle set used with the handheld laser welder.",
  },
  "/images/fmw-e-sup21t-welding-gun-labeled-en.jpg": {
    src: "/images/fmw-e-sup21t-welding-gun-labeled-en.jpg",
    webp: "/images/fmw-e-sup21t-welding-gun-labeled-en.webp",
    width: 811,
    height: 530,
    alt: "SUP21T handheld laser welding gun with labeled nozzle, safety switch, gas connector, and cooling ports",
    caption: "SUP21T water-cooled laser welding gun with labeled nozzle, safety switch, gas connector, and cooling ports.",
  },
  "/images/fmw-e-sup31f-welding-gun-dimensions.jpg": {
    src: "/images/fmw-e-sup31f-welding-gun-dimensions.jpg",
    webp: "/images/fmw-e-sup31f-welding-gun-dimensions.webp",
    width: 400,
    height: 255,
    alt: "Dimension drawing of the SUP31F laser welding gun",
    caption: "SUP31F laser welding gun dimension drawing.",
  },
  "/images/fmw-e-sup31f-welding-gun-internal-structure.jpg": {
    src: "/images/fmw-e-sup31f-welding-gun-internal-structure.jpg",
    webp: "/images/fmw-e-sup31f-welding-gun-internal-structure.webp",
    width: 689,
    height: 501,
    alt: "Internal structure diagram of the SUP31F laser welding gun",
    caption: "SUP31F laser welding gun internal structure.",
  },
  "/images/fmw-e-sup31f-welding-gun-parts-labeled.jpg": {
    src: "/images/fmw-e-sup31f-welding-gun-parts-labeled.jpg",
    webp: "/images/fmw-e-sup31f-welding-gun-parts-labeled.webp",
    width: 989,
    height: 547,
    alt: "SUP31F handheld laser welding gun with labeled copper nozzle, wire feeder, and switches",
    caption: "SUP31F laser welding gun with labeled copper nozzle, scale tube, wire-feeder bracket, and trigger.",
  },
  "/images/fmw-e-water-cooled-welder-accessories-kit.jpg": {
    src: "/images/fmw-e-water-cooled-welder-accessories-kit.jpg",
    webp: "/images/fmw-e-water-cooled-welder-accessories-kit.webp",
    width: 719,
    height: 428,
    alt: "Water-cooled laser welder accessory kit with safety glasses, gloves, nozzles, and hex keys",
    caption: "Accessory kit for the water-cooled laser welder: safety glasses, gloves, spare nozzles, and hex keys.",
  },
  "/images/fmw-e-water-cooled-welder-dimension.jpg": {
    src: "/images/fmw-e-water-cooled-welder-dimension.jpg",
    webp: "/images/fmw-e-water-cooled-welder-dimension.webp",
    width: 1000,
    height: 496,
    alt: "Water-cooled laser welder dimension drawings: 320 mm wide, 610 mm high, 705 mm deep",
    caption: "Water-cooled FMW-E dimension drawings: front, rear, and side views with overall sizes.",
  },
  "/images/fmw-e-water-cooled-welder-nozzle-set.jpg": {
    src: "/images/fmw-e-water-cooled-welder-nozzle-set.jpg",
    webp: "/images/fmw-e-water-cooled-welder-nozzle-set.webp",
    width: 1141,
    height: 659,
    alt: "Copper laser-welding nozzles labeled A, B, C, AS-12, BS-16, CS-12, DS-12, ES-12, and FS-16",
    caption: "Water-cooled laser nozzle set with codes for no-wire and wire-feed tips.",
  },
  "/images/fmw-water-cooled-handheld-fiber-laser-welding-machine.jpg": {
    src: "/images/fmw-water-cooled-handheld-fiber-laser-welding-machine.jpg",
    webp: "/images/fmw-water-cooled-handheld-fiber-laser-welding-machine.webp",
    width: 1500,
    height: 1500,
    alt: "EUCHIO FMW-E water-cooled handheld fiber laser welder cabinet with casters and torch holder",
    caption: "Water-cooled FMW-E laser welder: blue-and-white cabinet, EUCHIO logo, casters, and side torch holder.",
  },
  "/images/teaching-free-industrial-welding-robot-rail-cell.jpg": {
    src: "/images/teaching-free-industrial-welding-robot-rail-cell.jpg",
    webp: "/images/teaching-free-industrial-welding-robot-rail-cell.webp",
    width: 800,
    height: 800,
    alt: "Red inverted industrial welding robot hanging from a white ground-rail gantry",
    caption: "Teaching-free rail cell: red inverted arm on a white ground-rail structure with control cabinet.",
  },
  "/images/teaching-free-welding-robot-beam-welding.jpg": {
    src: "/images/teaching-free-welding-robot-beam-welding.jpg",
    webp: "/images/teaching-free-welding-robot-beam-welding.webp",
    width: 1600,
    height: 1199,
    alt: "Industrial welding robot welding a long steel beam in a fabrication shop",
    caption: "Industrial robot welding a long steel beam, the type of structural member sent to a teaching-free cell.",
  },
  "/images/teaching-free-welding-robot-dual-station-frame.jpg": {
    src: "/images/teaching-free-welding-robot-dual-station-frame.jpg",
    webp: "/images/teaching-free-welding-robot-dual-station-frame.webp",
    width: 1380,
    height: 1600,
    alt: "Dual-station teaching-free welding cell on a steel frame",
    caption: "Dual-station teaching-free cell working on a steel frame.",
  },
  "/images/teaching-free-welding-robot-frame-scan.jpg": {
    src: "/images/teaching-free-welding-robot-frame-scan.jpg",
    webp: "/images/teaching-free-welding-robot-frame-scan.webp",
    width: 1200,
    height: 1600,
    alt: "Teaching-free welding robot scanning a steel frame before welding",
    caption: "Teaching-free robot scanning a steel frame before the weld path is generated.",
  },
  "/images/teaching-free-welding-robot-gantry-ship-frame.jpg": {
    src: "/images/teaching-free-welding-robot-gantry-ship-frame.jpg",
    webp: "/images/teaching-free-welding-robot-gantry-ship-frame.webp",
    width: 1029,
    height: 685,
    alt: "Dual inverted welding robots on a gantry welding a large ship or frame assembly",
    caption: "Gantry layout with dual inverted robots welding a large frame assembly under a fume hood.",
  },
  "/images/teaching-free-welding-robot-ground-rail-cell.jpg": {
    src: "/images/teaching-free-welding-robot-ground-rail-cell.jpg",
    webp: "/images/teaching-free-welding-robot-ground-rail-cell.webp",
    width: 1600,
    height: 1477,
    alt: "Workshop teaching-free welding cell with orange curtain, black safety screen, and long steel member",
    caption: "Ground-rail workshop cell with orange welding curtain, black safety screen, and a long steel member on the table.",
  },
  "/images/teaching-free-welding-robot-ground-rail-render.jpg": {
    src: "/images/teaching-free-welding-robot-ground-rail-render.jpg",
    webp: "/images/teaching-free-welding-robot-ground-rail-render.webp",
    width: 1189,
    height: 704,
    alt: "Red industrial welding robot on a ground rail with welding power source and gas cylinder",
    caption: "Ground-rail layout render: red welding robot, rail carriage, power source, and gas cylinder.",
  },
  "/images/teaching-free-welding-robot-ground-rail-workshop.jpg": {
    src: "/images/teaching-free-welding-robot-ground-rail-workshop.jpg",
    webp: "/images/teaching-free-welding-robot-ground-rail-workshop.webp",
    width: 1600,
    height: 1199,
    alt: "Ground-rail teaching-free welding robot in a fabrication workshop",
    caption: "Ground-rail teaching-free welding cell in a fabrication workshop.",
  },
  "/images/teaching-free-welding-robot-inverted-rail-frame.jpg": {
    src: "/images/teaching-free-welding-robot-inverted-rail-frame.jpg",
    webp: "/images/teaching-free-welding-robot-inverted-rail-frame.webp",
    width: 1198,
    height: 1600,
    alt: "Red inverted industrial robot scanning or welding a large steel frame in a workshop",
    caption: "Inverted-rail cell working over a large steel frame, with a second robot visible in the background.",
  },
  "/images/teaching-free-welding-robot-inverted-rail.jpg": {
    src: "/images/teaching-free-welding-robot-inverted-rail.jpg",
    webp: "/images/teaching-free-welding-robot-inverted-rail.webp",
    width: 1600,
    height: 887,
    alt: "Red inverted industrial welding robot mounted on a white rail",
    caption: "Inverted red welding robot mounted on a white rail with power source.",
  },
  "/images/teaching-free-welding-robot-inverted-torch.jpg": {
    src: "/images/teaching-free-welding-robot-inverted-torch.jpg",
    webp: "/images/teaching-free-welding-robot-inverted-torch.webp",
    width: 1281,
    height: 1185,
    alt: "Red inverted industrial robot arm with welding torch and vision sensor",
    caption: "Inverted red arm with welding torch and vision sensor, as used on rail and gantry cells.",
  },
  "/images/teaching-free-welding-robot-rail-cell-curtain.jpg": {
    src: "/images/teaching-free-welding-robot-rail-cell-curtain.jpg",
    webp: "/images/teaching-free-welding-robot-rail-cell-curtain.webp",
    width: 1278,
    height: 1327,
    alt: "Teaching-free rail welding cell with safety curtain",
    caption: "Teaching-free rail welding cell with safety curtain.",
  },
  "/images/teaching-free-welding-robot-vision-software.jpg": {
    src: "/images/teaching-free-welding-robot-vision-software.jpg",
    webp: "/images/teaching-free-welding-robot-vision-software.webp",
    width: 1276,
    height: 1549,
    alt: "Teaching-free welding software screen showing a scanned workpiece and planned weld path",
    caption: "Vision software view: scanned workpiece, planned weld path, and process controls before welding.",
  },
  "/images/welding-gun-labeled.jpg": {
    src: "/images/welding-gun-labeled.jpg",
    webp: "/images/welding-gun-labeled.webp",
    width: 742,
    height: 607,
    alt: "Labeled handheld laser welding gun diagram",
    caption: "Labeled diagram of a handheld laser welding gun.",
  },
}

export function imageRecord(src: string): SiteImageRecord {
  return (
    siteImages[src] ?? {
      src,
      width: 1200,
      height: 800,
      alt: 'EUCHIO welding equipment',
      caption: 'EUCHIO welding equipment',
    }
  )
}

export function webpFor(src: string) {
  return imageRecord(src).webp ?? src.replace(/\.jpe?g$/i, '.webp')
}

function unique(paths: string[]) {
  return [...new Set(paths.filter(Boolean))]
}

export function imagesForRoute(route: string): string[] {
  if (route === '/') {
    return unique([
      '/images/collaborative-welding-robot-gcr10-1300-station.jpg',
      ...products.filter((product) => product.family === 'cobot').map((product) => product.image),
      ...cases.slice(0, 3).map((item) => item.image),
      '/images/teaching-free-welding-robot-ground-rail-cell.jpg',
      '/images/fmw-e-air-cooled-handheld-fiber-laser-welding-machine.jpg',
      ...applications.slice(0, 6).map((item) => item.image),
      ...weldSamples.map((item) => item.src),
      ...posts.slice(0, 3).map((post) => post.image),
    ])
  }

  if (route === '/products') {
    return unique(products.map((product) => product.image))
  }

  if (route === '/products/collaborative-welding-robot') {
    return unique([
      ...products.filter((product) => product.family === 'cobot').map((product) => product.image),
      '/images/collaborative-welding-robot-gcr10-cart-station.jpg',
      ...cases.filter((item) => item.productPath.includes('gcr') || item.id !== 'teaching-free-frames').slice(0, 3).map((item) => item.image),
    ])
  }

  if (route === '/products/handheld-laser-welding-machine') {
    return unique(products.filter((product) => product.family === 'laser').map((product) => product.image))
  }

  if (route.startsWith('/products/')) {
    const product = products.find((item) => `/products/${item.id}` === route)
    if (!product) return []
    return unique([
      product.image,
      ...product.gallery,
      ...(product.sections ?? []).map((section) => section.image ?? ''),
    ])
  }

  if (route === '/applications') {
    return unique([
      ...applications.map((item) => item.image),
      ...cases.map((item) => item.image),
      ...weldSamples.map((item) => item.src),
    ])
  }

  if (route === '/blog') {
    return unique(posts.map((post) => post.image))
  }

  if (route.startsWith('/blog/')) {
    const post = posts.find((item) => `/blog/${item.slug}` === route)
    return post ? [post.image] : []
  }

  if (route === '/contact') {
    return ['/images/collaborative-welding-robot-gcr10-1300-station.jpg']
  }

  return []
}

