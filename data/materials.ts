export interface MaterialProfile {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  originCategory: string;
  image: string;
  imageAlt: string;
  swatchHex: string;
  description: string;
  applications: string[];
  properties: {
    label: string;
    value: string;
  }[];
  designConsiderations: string[];
}

export const MATERIALS_DATA: MaterialProfile[] = [
  {
    id: "concrete",
    index: "01",
    name: "Architectural Concrete",
    subtitle: "Board-formed and cast-in-place mineral mass",
    originCategory: "Structural & Expressive Shell",
    image: "/images/material-concrete.jpg",
    imageAlt: "Macro photograph of board-formed architectural concrete texture",
    swatchHex: "#9A958B",
    description:
      "When formulated with consistent aggregate and poured against precision-milled timber or steel formwork, concrete becomes a quiet sculptural record of the liquid stone that shaped it—carrying thermal inertia, acoustic density, and decades of structural reliability.",
    applications: [
      "Cantilevered structural slabs and shear cores",
      "Board-formed exterior retaining and gallery walls",
      "Monolithic hearth benches and exterior thresholds",
    ],
    properties: [
      { label: "Structural Role", value: "High compressive capacity & monolithic continuity" },
      { label: "Thermal Behavior", value: "High thermal mass buffering diurnal temperature swings" },
      { label: "Surface Expression", value: "Smooth steel-troweled, sandblasted, or Douglas fir grain" },
      { label: "Weathering", value: "Develops muted mineral depth when detailed with crisp drip edges" },
    ],
    designConsiderations: [
      "Control tie-rod grid geometry and formwork lift lines as intentional architectural composition.",
      "Isolate exterior overhangs with structural thermal breaks to prevent interior condensation.",
      "Specify drip grooves beneath every horizontal soffit edge to prevent rainwater streaking.",
    ],
  },
  {
    id: "natural-stone",
    index: "02",
    name: "Natural Limestone & Basalt",
    subtitle: "Sedimentary warmth and volcanic permanence",
    originCategory: "Cladding, Flooring & Plinths",
    image: "/images/material-stone.jpg",
    imageAlt: "Macro photograph of honed and split-face Jura limestone strata",
    swatchHex: "#C8BFB0",
    description:
      "Quarried stone carries geological time directly into architecture. We pair warm fossil-rich limestones for sun-washed interior continuity with dense volcanic basalt where water, frost, and heavy foot traffic demand resilience.",
    applications: [
      "Ventilated rainscreen facade panels and colonnade piers",
      "Continuous honed interior flooring over radiant slabs",
      "Carved monolithic basins, stairs, and kitchen islands",
    ],
    properties: [
      { label: "Finish Range", value: "Honed, flamed, bush-hammered, or split-face" },
      { label: "Tactility", value: "Matte mineral warmth absorbing harsh specular glare" },
      { label: "Acoustic Role", value: "Dense surface best paired with timber or plaster absorption" },
      { label: "Longevity", value: "Re-honeable surface lifespan spanning generations" },
    ],
    designConsiderations: [
      "Always inspect full quarry blocks together so veining and fossil density remain consistent across a room.",
      "Use concealed undercut anchors and ventilated cavities on exterior facades to avoid efflorescence staining.",
      "Match slip resistance (flamed or bush-hammered) on exterior terraces against honed finishes indoors.",
    ],
  },
  {
    id: "timber",
    index: "03",
    name: "Architectural Timber",
    subtitle: "Quarter-sawn oak, Douglas fir, and mass-timber glulam",
    originCategory: "Structural Frames & Joinery",
    image: "/images/material-timber.jpg",
    imageAlt: "Macro photograph of quarter-sawn European oak architectural joinery",
    swatchHex: "#8C6B4B",
    description:
      "Timber brings acoustic warmth, tactile softness, and structural lightness to mineral compositions. From CNC-milled cross-laminated timber spans to finely fitted smoked oak cabinetry, wood registers human scale immediately.",
    applications: [
      "Long-span glulam roof beams and CLT floor decks",
      "Full-height flush wall paneling and acoustic slatted ceilings",
      "Custom cabinetry, pivot doors, and stair treads",
    ],
    properties: [
      { label: "Structural Ratio", value: "High strength-to-weight enabling rapid crane assembly" },
      { label: "Acoustic Benefit", value: "Naturally dampens mid-to-high frequency room echo" },
      { label: "Finish Care", value: "Breathable hardwax oils preserving open grain texture" },
      { label: "Thermal Feel", value: "Low thermal conductivity—warm to bare hands and feet" },
    ],
    designConsiderations: [
      "Acclimatize interior joinery to conditioned building humidity before installation to avoid seasonal gaps.",
      "Detail exterior charred cedar or larch rainscreens with generous ventilation gaps and sacrificial drip edges.",
      "Isolate structural timber column bases above concrete slabs with recessed stainless steel shoes.",
    ],
  },
  {
    id: "glass",
    index: "04",
    name: "Low-Iron Architectural Glass",
    subtitle: "Optical clarity dissolving interior-exterior thresholds",
    originCategory: "Aperture & Curtain Wall",
    image: "/images/material-glass.jpg",
    imageAlt: "Architectural low-iron structural glass curtain wall meeting steel mullion",
    swatchHex: "#B7C2C4",
    description:
      "Ordinary float glass carries a green iron tint that dulls stone and timber colors. Low-iron structural glazing preserves true daylight fidelity while multi-chamber argon units and warm-edge spacers maintain quiet interior comfort.",
    applications: [
      "Floor-to-ceiling sliding terrace walls with recessed sill tracks",
      "North-lit gallery clerestories and sawtooth skylights",
      "Frameless structural glass balustrades and wind screens",
    ],
    properties: [
      { label: "Optical Quality", value: "Low-iron clarity with minimal green edge distortion" },
      { label: "Thermal Assembly", value: "Double or triple insulated units with warm-edge spacers" },
      { label: "Acoustic Damping", value: "Laminated asymmetric panes reducing urban traffic noise" },
      { label: "Solar Control", value: "Tuned low-E coatings balanced with exterior architectural overhangs" },
    ],
    designConsiderations: [
      "Recess head, jamb, and sill tracks into surrounding concrete or stone so only the glass plane remains visible.",
      "Pair large west or south expanses with deep overhangs or external louvers rather than relying solely on dark reflective tints.",
      "Verify crane access and unit weight early for oversized monolithic glass panes.",
    ],
  },
  {
    id: "steel",
    index: "05",
    name: "Structural & Patinated Steel",
    subtitle: "Slender tension lines, transfer trusses, and blackened craft",
    originCategory: "Long-Span Structure & Thresholds",
    image: "/images/material-steel.jpg",
    imageAlt: "Macro photograph of blackened and weathering structural steel bolted node",
    swatchHex: "#3C3A37",
    description:
      "Steel enables slender roof edges, crisp folded staircases, and surgical transfer frames inside historic buildings. Whether left to form a protective weathering oxide patina outdoors or hand-waxed blackened steel indoors, it anchors visual precision.",
    applications: [
      "Cantilevered roof edge fascia profiles and slender columns",
      "Freestanding mezzanine frames in adaptive reuse projects",
      "Folded-plate staircases, door portals, and knife-plate joinery",
    ],
    properties: [
      { label: "Structural Efficiency", value: "Exceptional tensile and flexural strength in compact profiles" },
      { label: "Fabrication", value: "Shop-welded precision minimizing wet site tolerances" },
      { label: "Surface Finishes", value: "Waxed mill-scale, hot-dip galvanized, or weathering oxide" },
      { label: "Integration", value: "Ideal transition reveal between masonry, timber, and glass" },
    ],
    designConsiderations: [
      "Never penetrate the thermal envelope with continuous uninsulated steel outriggers; insert structural thermal break pads.",
      "Specify hot-dip galvanizing or weathering detailing with proper runoff drainage away from pale limestone.",
      "Prototype exposed welded stair stringers to achieve flush, uninterrupted shadow-line joints.",
    ],
  },
];

export const ENGINEERING_SYSTEMS = [
  {
    title: "Structural Systems",
    summary:
      "We pair cast-in-place concrete shear cores with post-tensioned slabs, prefabricated cross-laminated timber decks, or slender steel transfer frames depending on span, soil bearing, and tectonic expression.",
  },
  {
    title: "Building Envelope Continuity",
    summary:
      "Every wall and roof section is traced continuously with a red pencil test: uninterrupted insulation, airtight vapor control, ventilated rainscreen drainage, and thermally broken glazing frames.",
  },
  {
    title: "Responsible Material Stewardship",
    summary:
      "Rather than chasing decorative green badges, we prioritize durability, regional stone and timber sourcing, adaptive reuse of existing masonry structures, and passive thermal mass that lowers lifetime mechanical energy demand.",
  },
];
