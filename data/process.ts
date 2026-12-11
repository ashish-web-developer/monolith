export interface ProcessStage {
  number: string;
  slug: string;
  title: string;
  durationHint: string;
  tagline: string;
  image: string;
  imageAlt: string;
  whatHappens: string;
  whyItMatters: string;
  studioActions: string[];
  clientContributions: string[];
  deliverables: string[];
  whatsNext: string;
}

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: "01",
    slug: "discovery-consultation",
    title: "Discovery & Consultation",
    durationHint: "Weeks 01 – 04",
    tagline: "Listening deeply to site, ambition, and feasibility before drawing a line.",
    image: "/images/journey-01-site.jpg",
    imageAlt: "Site survey stakes and rocky terrain at dawn",
    whatHappens:
      "We visit the site, commission or review topographic and geotechnical surveys, analyze municipal zoning constraints, and conduct structured workshops to define functional spaces, target timeline, and realistic capital parameters.",
    whyItMatters:
      "Uncovering soil conditions, utility setbacks, view corridors, and cost realities in week one prevents devastating redesigns after months of conceptual work.",
    studioActions: [
      "On-site microclimate, solar, and access reconnaissance",
      "Zoning envelope, height-limit, and setback audit",
      "Preliminary spatial program and elemental cost framing",
      "Geotechnical and environmental testing coordination",
    ],
    clientContributions: [
      "Share functional aspirations, daily rhythms, and long-term goals",
      "Confirm approximate capital allocation and target move-in horizon",
      "Provide existing site deeds, surveys, or covenant documents",
    ],
    deliverables: [
      "Site Feasibility & Constraints Dossier",
      "Programmatic Space Matrix",
      "Preliminary Elemental Cost Range & Master Schedule",
    ],
    whatsNext:
      "Once the feasibility brief and baseline parameters are signed off, the studio transitions into volumetric exploration and architectural Concept & Design.",
  },
  {
    number: "02",
    slug: "concept-design",
    title: "Concept & Design",
    durationHint: "Weeks 05 – 14",
    tagline: "Shaping mass, daylight, circulation, and primary material character.",
    image: "/images/expertise-architecture.jpg",
    imageAlt: "Physical architectural scale model and section drawings on studio desk",
    whatHappens:
      "Our architects and interior directors craft physical study models, spatial diagrams, floor plans, key sections, and early daylight visualizations. Primary structural systems and tactile material directions are tested together rather than sequentially.",
    whyItMatters:
      "Great spaces come from proportion, sequence, and natural light—not surface styling. Resolving structure and interior experience together creates effortless rooms.",
    studioActions: [
      "Massing studies and physical basswood/plaster models",
      "Schematic plans, primary cross-sections, and sightline checks",
      "Initial material palette tray (stone, concrete, timber, metal)",
      "Early structural framing and passive thermal strategy",
    ],
    clientContributions: [
      "Review spatial models and walk through 3D massing studies",
      "Provide candid feedback on room adjacencies and atmosphere",
      "Approve the preferred architectural concept direction",
    ],
    deliverables: [
      "Approved Schematic Architectural Plans & Sections",
      "Physical Material Direction Board",
      "Updated Design-Stage Cost Reconciliation",
    ],
    whatsNext:
      "With spatial character locked, engineering teams take the lead alongside architects to produce full technical documentation in Planning & Engineering.",
  },
  {
    number: "03",
    slug: "planning-engineering",
    title: "Planning & Engineering",
    durationHint: "Weeks 15 – 28",
    tagline: "Translating architectural intent into permit sets, structural calculations, and 1:5 details.",
    image: "/images/expertise-structural.jpg",
    imageAlt: "Structural concrete ceiling geometry and engineering clarity",
    whatHappens:
      "Architects, structural engineers, and MEP specialists coordinate every beam depth, rebar cage, waterproofing junction, window thermal break, and lighting cove inside a unified BIM environment. Permit packages and tender-ready drawings are finalized.",
    whyItMatters:
      "Ambiguity on paper becomes delay and cost escalation on site. Resolving structural and mechanical intersections digitally before mobilization guarantees smooth execution.",
    studioActions: [
      "Full structural analysis, foundation, and reinforcement drawings",
      "1:5 and 1:10 architectural wall-section and millwork details",
      "MEP routing, acoustic isolation, and lighting specification",
      "Municipal building permit submission and trade tender buyout",
    ],
    clientContributions: [
      "Sign off on detailed room elevations, kitchen/bath layouts, and fixtures",
      "Review final fixed-price or GMP construction baseline",
      "Authorize long-lead material deposits (glazing, stone, steel)",
    ],
    deliverables: [
      "Stamped Permit & Construction Drawing Package",
      "Structural & MEP Coordinated BIM Model",
      "Itemized Construction Schedule & Procurement Matrix",
    ],
    whatsNext:
      "With permits issued and long-lead materials ordered, field operations mobilize on site for Construction & Execution.",
  },
  {
    number: "04",
    slug: "construction-execution",
    title: "Construction & Execution",
    durationHint: "Months 07 – 18+",
    tagline: "Disciplined field sequencing from excavation and formwork to architectural finishes.",
    image: "/images/expertise-construction.jpg",
    imageAlt: "Architectural formwork, rebar reinforcement, and construction crane",
    whatHappens:
      "Site directors manage earthworks, shoring, foundation waterproofing, structural pours or timber erection, building envelope closure, MEP rough-in, and interior craftsmanship. Full-scale mockups are verified on site before full installation.",
    whyItMatters:
      "Because the designing studio directs field execution, formwork joints, stone seams, and shadow reveals remain faithful to the original drawings.",
    studioActions: [
      "Site preparation, excavation, and geotechnical verification",
      "Architectural formwork and structural pour supervision",
      "Envelope waterproofing, flood testing, and glazing alignment",
      "Weekly photo dossiers, QA hold-point checks, and cost tracking",
    ],
    clientContributions: [
      "Participate in key milestone site walkthroughs and mockup reviews",
      "Timely approvals on shop-drawing samples and finish selections",
      "Review transparent monthly progress draw certifications",
    ],
    deliverables: [
      "On-Site Concrete, Stone & Joinery Mockups",
      "Weekly Field Quality & Progress Reports",
      "Structural, Waterproofing & MEP Inspection Logs",
    ],
    whatsNext:
      "Once interior finishes and systems installation wrap up, the building enters rigorous testing and closeout in Inspection & Handover.",
  },
  {
    number: "05",
    slug: "inspection-handover",
    title: "Inspection & Handover",
    durationHint: "Final 4 – 6 Weeks",
    tagline: "Systematic commissioning, zero-defect punch resolution, and enduring stewardship.",
    image: "/images/journey-05-handover.jpg",
    imageAlt: "Completed serene limestone and concrete architectural interior at golden hour",
    whatHappens:
      "Every mechanical, hydronic, lighting, and envelope system is tested under real load. Our directors walk every room at millimeter range to clear punch-list items, compile as-built archives, and guide the client through care of natural materials.",
    whyItMatters:
      "A building's first year defines its longevity. Thorough commissioning and clear maintenance documentation ensure mechanical quietness and graceful material patina.",
    studioActions: [
      "HVAC balancing, lighting scene tuning, and waterproofing audits",
      "Multi-pass architectural punch-list inspection and correction",
      "As-built drawing and digital maintenance archive compilation",
      "Structured 6-month and 12-month post-occupancy check-ins",
    ],
    clientContributions: [
      "Join final room-by-room orientation and systems walkthrough",
      "Confirm operational comfort and lighting scene preferences",
      "Receive keys, digital building twin, and material care manual",
    ],
    deliverables: [
      "Complete As-Built Drawing & Warranty Archive",
      "Systems Commissioning & Balancing Report",
      "Natural Material Care & Patina Manual",
    ],
    whatsNext:
      "The structure enters daily life—and MONOLITH remains available for seasonal inspections and future spatial evolution.",
  },
];
