export interface ExpertiseStage {
  phase: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface ExpertiseFAQ {
  question: string;
  answer: string;
}

export interface ExpertiseItem {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  heroImage: string;
  heroAlt: string;
  narrativeTone: string;
  introduction: string[];
  covers: {
    title: string;
    detail: string;
  }[];
  whyItMatters: {
    headline: string;
    points: string[];
  };
  methodology: {
    headline: string;
    description: string;
    pillars: string[];
  };
  stages: ExpertiseStage[];
  technicalConsiderations: {
    label: string;
    detail: string;
  }[];
  materialsAndTech: {
    name: string;
    role: string;
  }[];
  relatedProjectSlugs: string[];
  faqs: ExpertiseFAQ[];
}

export const EXPERTISE_LIST: ExpertiseItem[] = [
  {
    slug: "architecture",
    index: "01",
    title: "Architecture & Design",
    shortTitle: "Architecture",
    tagline: "Spatial intelligence rooted in site, light, and tectonic clarity.",
    summary:
      "From initial site analysis and conceptual massing to full permit drawings, 3D visualization, and construction detailing.",
    heroImage: "/images/expertise-architecture.jpg",
    heroAlt: "Architectural scale model, drafting sections, and brass ruler on an oak worktable",
    narrativeTone: "Editorial precision and spatial sequence",
    introduction: [
      "Architecture at MONOLITH starts by reading the site as a physical and climatic instrument: solar azimuths, prevailing winds, soil profiles, neighboring massing, and acoustic exposure. Before a single elevation is styled, we map how people move through thresholds, pause in daylight, and experience proportion.",
      "Because our architects work side by side with structural engineers and builders, concepts evolve cleanly from loose charcoal studies and basswood scale models into coordinated technical documentation ready for permit review and site execution.",
    ],
    covers: [
      {
        title: "Consultation & Program Definition",
        detail: "Structured discovery workshops translating functional needs, spatial adjacencies, and long-term adaptability into a clear architectural brief.",
      },
      {
        title: "Site & Context Analysis",
        detail: "Topographic study, solar path modeling, setback verification, view-corridor mapping, and microclimate evaluation.",
      },
      {
        title: "Concept Development & Massing",
        detail: "Iterative physical models and volumetric studies exploring proportion, circulation logic, and indoor-outdoor relationships.",
      },
      {
        title: "Spatial Planning & Sections",
        detail: "Coordinated floor plans, cross-sections, and longitudinal studies resolving ceiling heights, stair geometry, and daylight penetration.",
      },
      {
        title: "Elevations & Material Composition",
        detail: "Facade proportioning, window-to-wall calibration, shading depth, and exterior material transitions.",
      },
      {
        title: "3D Visualization & Technical Documentation",
        detail: "Photometric daylight studies, digital twins, full construction drawing sets, and 1:5 detail assemblies.",
      },
    ],
    whyItMatters: {
      headline: "Why disciplined architectural planning protects the entire build.",
      points: [
        "Resolves spatial, daylight, and zoning constraints before costly excavation or structural work begins.",
        "Aligns structural grids with interior proportions, avoiding awkward bulkheads, dead corners, or ad-hoc soffits.",
        "Establishes unambiguous drawing packages that reduce contractor guesswork and mid-construction change orders.",
      ],
    },
    methodology: {
      headline: "Sketch to coordinated BIM documentation.",
      description:
        "We pair tactile physical study models with parametric 3D coordination so every spatial gesture is verified against structural depth, envelope thickness, and code clearance.",
      pillars: [
        "Physical basswood & cast plaster massing models",
        "Solar & daylight autonomy simulations",
        "BIM multi-discipline clash detection",
        "1:5 / 1:10 architectural junction detailing",
      ],
    },
    stages: [
      {
        phase: "01",
        title: "Site Analysis & Feasibility",
        description: "Evaluate topography, zoning envelopes, utility access, and solar orientation.",
        deliverables: ["Site Constraints Dossier", "Massing Envelope Study", "Spatial Program Matrix"],
      },
      {
        phase: "02",
        title: "Concept & Schematic Design",
        description: "Establish architectural direction, primary circulation, and initial material palette.",
        deliverables: ["Concept Massing Models", "Schematic Plans & Sections", "Daylight Visualization"],
      },
      {
        phase: "03",
        title: "Design Development",
        description: "Integrate structural systems, envelope assemblies, and vertical shaft locations.",
        deliverables: ["Coordinated Elevations", "Wall Assembly Sections", "Preliminary Specification Schedule"],
      },
      {
        phase: "04",
        title: "Technical & Permit Documentation",
        description: "Produce comprehensive construction sets for regulatory review and contractor pricing.",
        deliverables: ["Full Architectural CD Set", "Door, Window & Finish Schedules", "1:5 Critical Detail Book"],
      },
    ],
    technicalConsiderations: [
      { label: "Thermal Envelope Continuity", detail: "Eliminating thermal bridges at cantilevered slabs and roof parapets." },
      { label: "Daylight vs. Solar Gain", detail: "Balancing clerestory illumination with deep brise-soleil shading." },
      { label: "Acoustic Separation", detail: "Zoning private rooms away from mechanical cores and street edges." },
      { label: "Circulation Efficiency", detail: "Minimizing corridor waste while maintaining gracious entry thresholds." },
    ],
    materialsAndTech: [
      { name: "Physical Scale Modeling", role: "Proportion & shadow testing" },
      { name: "Coordinated BIM", role: "Drawing & clash precision" },
      { name: "Board-Formed Concrete", role: "Primary expressive mass" },
      { name: "Natural Limestone & Timber", role: "Warmth & tactile weathering" },
    ],
    relatedProjectSlugs: ["kestrel-cliff-residence", "vespera-cultural-annex", "solstice-desert-pavilion"],
    faqs: [
      {
        question: "Do you handle both schematic design and full construction drawings?",
        answer:
          "Yes. We see architectural continuity as essential, carrying concepts through permit sets, detail books, and active construction administration.",
      },
      {
        question: "Can MONOLITH collaborate if we already have a site survey?",
        answer:
          "Yes. Existing topographic and geotechnical surveys accelerate our initial feasibility study, and we coordinate any supplemental testing required.",
      },
    ],
  },
  {
    slug: "construction",
    index: "02",
    title: "Construction",
    shortTitle: "Construction",
    tagline: "Site execution engineered for architectural tolerances.",
    summary:
      "Full-cycle site operations covering excavation, foundations, structural framing, building envelope, MEP coordination, waterproofing, and handover.",
    heroImage: "/images/expertise-construction.jpg",
    heroAlt: "Architectural concrete formwork, steel reinforcement, and site crane at morning",
    narrativeTone: "Disciplined field craft and structural sequence",
    introduction: [
      "Even the finest architectural drawing fails if field execution treats tolerances casually. At MONOLITH, construction is treated as a high-precision craft discipline where formwork alignment, tie-hole geometry, waterproofing continuity, and mechanical routing are planned to millimeter standards.",
      "Our site directors orchestrate every sequence from initial earthworks and shoring through architectural concrete pours, envelope commissioning, and white-glove handover.",
    ],
    covers: [
      {
        title: "Site Evaluation & Preparation",
        detail: "Pre-construction logistics, geotechnical verification, temporary shoring, perimeter controls, and benchmark surveying.",
      },
      {
        title: "Excavation & Foundation Work",
        detail: "Bulk excavation, dewatering, sub-slab drainage, compacted engineered fill, formwork, rebar mats, and monolithic footing pours.",
      },
      {
        title: "Structural Framework",
        detail: "Cast-in-place architectural concrete walls, post-tensioned slabs, structural steel erection, and mass timber assembly.",
      },
      {
        title: "Masonry & Building Envelope",
        detail: "Precision unit masonry, stone cladding anchors, continuous exterior insulation, air barriers, and recessed glazing installation.",
      },
      {
        title: "MEP Coordination",
        detail: "Pre-slab sleeve placement, concealed hydronic manifolds, acoustic duct routing, and low-voltage lighting rough-in.",
      },
      {
        title: "Waterproofing, Finishes & Handover",
        detail: "Below-grade membrane integrity, roof flood testing, architectural plaster and stone installation, multi-point QA, and commissioning.",
      },
    ],
    whyItMatters: {
      headline: "Why integrated construction execution eliminates design dilution.",
      points: [
        "Mockup panels for board-formed concrete and stone joints are approved on-site before full-scale installation.",
        "MEP pathways are coordinated before concrete pours so exposed ceilings remain uncluttered.",
        "Rigorous waterproofing and envelope inspections protect structural longevity for generations.",
      ],
    },
    methodology: {
      headline: "Zero-compromise field sequencing.",
      description:
        "Every trade follows a unified critical-path schedule governed by weekly laser-level verification, mockup sign-offs, and documented hold-point inspections.",
      pillars: [
        "Full-scale concrete & stone mockup panels",
        "Total-station structural layout verification",
        "Sub-trade MEP pre-pour coordination",
        "Documented hold-point QA checklists",
      ],
    },
    stages: [
      {
        phase: "01",
        title: "Site Prep & Excavation",
        description: "Mobilization, earth retention, utility relocation, and foundation excavation.",
        deliverables: ["Site Logistics Plan", "Excavation & Shoring Sign-off", "Subgrade Compaction Report"],
      },
      {
        phase: "02",
        title: "Substructure & Frame",
        description: "Foundation pours, waterproofing membranes, structural columns, slabs, and roof framing.",
        deliverables: ["Rebar & Formwork Inspection Logs", "Concrete Cylinder Break Records", "Structural Top-Out Sign-off"],
      },
      {
        phase: "03",
        title: "Envelope & MEP Rough-In",
        description: "Glazing installation, air/vapor barriers, mechanical, electrical, and plumbing distribution.",
        deliverables: ["Waterproofing Flood Test Log", "Glazing & Envelope Audit", "Pressure & Continuity Tests"],
      },
      {
        phase: "04",
        title: "Finishes, QA & Handover",
        description: "Interior stone, timber, bespoke millwork, commissioning, punch-list clearance, and handover.",
        deliverables: ["System Commissioning Manual", "As-Built Drawing Archive", "Final Handover Protocol"],
      },
    ],
    technicalConsiderations: [
      { label: "Architectural Formwork", detail: "Sealed birch or tongue-and-groove timber liners to control concrete bleed and grain transfer." },
      { label: "Below-Grade Waterproofing", detail: "Blind-side crystalline and sheet membranes protecting subterranean rooms." },
      { label: "Moisture & Curing Control", detail: "Controlled concrete curing schedules and timber acclimatization prior to installation." },
      { label: "Acoustic Isolation", detail: "Resilient slab breaks and isolated pipe hangers across multi-story builds." },
    ],
    materialsAndTech: [
      { name: "Laser Surveying", role: "Sub-millimeter slab & anchor layout" },
      { name: "Architectural Concrete", role: "Exposed structural finish" },
      { name: "Crystalline Waterproofing", role: "Substructure moisture defense" },
      { name: "Thermal-Break Glazing", role: "Flush threshold weather tightness" },
    ],
    relatedProjectSlugs: ["kestrel-cliff-residence", "aurelia-timber-hq", "vespera-cultural-annex"],
    faqs: [
      {
        question: "How do you maintain quality on exposed architectural concrete?",
        answer:
          "We build test mockups on site, verify mix consistency and aggregate grading, inspect tie placement prior to every pour, and enforce strict vibration and curing windows.",
      },
      {
        question: "Does MONOLITH manage subcontractors directly?",
        answer:
          "Yes. Our construction directors vet, schedule, and inspect every specialty trade under one cohesive quality protocol.",
      },
    ],
  },
  {
    slug: "interior-design",
    index: "03",
    title: "Interior Design",
    shortTitle: "Interior Design",
    tagline: "Calm, tactile interiors shaped by shadow, proportion, and craft.",
    summary:
      "Spatial interiors, custom millwork, stone masonry, lighting choreography, and acoustic tuning conceived as a seamless continuation of architecture.",
    heroImage: "/images/expertise-interior.jpg",
    heroAlt: "Minimalist architectural interior with smoked oak joinery and honed limestone floor",
    narrativeTone: "Quiet materiality and human-scale precision",
    introduction: [
      "Interior architecture at MONOLITH is never surface decoration applied to a finished box. We shape interior rooms simultaneously with the building shell—aligning floor slab recesses for flush stone thresholds, concealing curtain pockets inside ceiling coffers, and integrating linear illumination into structural reveals.",
      "Every material that meets the hand—brushed bronze hardware, oiled European oak, honed limestone counters, limewash plaster—is chosen for patina and quiet longevity.",
    ],
    covers: [
      {
        title: "Interior Spatial Architecture",
        detail: "Room-by-room proportioning, sightline alignment, threshold transitions, and integrated storage walls.",
      },
      {
        title: "Bespoke Millwork & Cabinetry",
        detail: "Custom kitchens, wardrobes, libraries, and architectural paneling engineered to tight reveal tolerances.",
      },
      {
        title: "Stone & Surface Specification",
        detail: "Bookmatched stone islands, monolithic washbasins, mineral plasters, and continuous terrazzo or plank flooring.",
      },
      {
        title: "Architectural Lighting Design",
        detail: "Layered ambient, grazing, and task lighting concealed within architectural coves and precision apertures.",
      },
      {
        title: "Acoustic & Thermal Comfort",
        detail: "Slatted timber baffles, micro-perforated plaster, natural wool textiles, and radiant surface integration.",
      },
      {
        title: "FF&E Curation & Commissioning",
        detail: "Select architectural furniture pieces, custom rugs, and site-wide installation supervision.",
      },
    ],
    whyItMatters: {
      headline: "Why interior architecture belongs inside the primary design team.",
      points: [
        "Flush baseboards, pocket doors, and shadow-gap ceilings require framing and slab coordination before drywall begins.",
        "Integrated lighting eliminates visual ceiling clutter from oversized fixtures.",
        "Cohesive tactile palettes prevent jarring transitions between exterior structure and living spaces.",
      ],
    },
    methodology: {
      headline: "Full-scale material boards and joinery shop drawings.",
      description:
        "Clients handle physical stone slabs, oiled timber samples, and patinated metal swatches under natural light before shop drawings are released for fabrication.",
      pillars: [
        "Curated physical material sample trays",
        "1:1 joinery & shadow-gap mockups",
        "Kelvin-calibrated lighting plans",
        "Artisan workshop quality inspections",
      ],
    },
    stages: [
      {
        phase: "01",
        title: "Spatial & Material Direction",
        description: "Define interior atmosphere, circulation rhythms, and tactile palette.",
        deliverables: ["Interior Concept Narrative", "Physical Material Tray", "Lighting Mood Studies"],
      },
      {
        phase: "02",
        title: "Interior Architecture Drawings",
        description: "Produce detailed room elevations, ceiling plans, and stone slab layouts.",
        deliverables: ["Reflected Ceiling Plans", "Interior Elevation Book", "Tile & Stone Setting Plans"],
      },
      {
        phase: "03",
        title: "Custom Millwork Engineering",
        description: "Detail kitchens, built-ins, metalwork, and hardware schedules.",
        deliverables: ["1:5 Millwork Shop Drawings", "Hardware & Fixture Schedules", "Sample Finish Approvals"],
      },
      {
        phase: "04",
        title: "Fabrication & Styling Handover",
        description: "Supervise site installation, lighting aiming, and furniture placement.",
        deliverables: ["Millwork Fit-Out Sign-off", "Lighting Scene Programming", "Care & Patina Guide"],
      },
    ],
    technicalConsiderations: [
      { label: "Shadow-Gap Detailing", detail: "10mm recessed perimeter reveals replacing conventional applied trim." },
      { label: "Stone Sealing & Slip Resistance", detail: "Matching honed or bush-hammered finishes to wet and dry zones." },
      { label: "Concealed Hardware", detail: "Precision pivot hinges, flush pulls, and hidden air return slots." },
      { label: "Color Rendering Index", detail: "High-CRI warm-dimming luminaires that honor natural stone and wood tones." },
    ],
    materialsAndTech: [
      { name: "Smoked European Oak", role: "Architectural joinery & wall lining" },
      { name: "Honed Jura Limestone", role: "Continuous flooring & plinths" },
      { name: "Mineral Lime Plaster", role: "Breathable matte wall texture" },
      { name: "Unlacquered Bronze", role: "Living hardware patina" },
    ],
    relatedProjectSlugs: ["soraia-courtyard-house", "foundry-no-4", "kestrel-cliff-residence"],
    faqs: [
      {
        question: "Do you design custom kitchens and built-in furniture?",
        answer:
          "Yes. Bespoke millwork is central to our interior discipline, designed from scratch and coordinated directly with appliance and plumbing rough-ins.",
      },
      {
        question: "Can MONOLITH execute interior-only commissions?",
        answer:
          "Yes, particularly for penthouses, galleries, and architectural residences where structural and spatial reconfiguration is required.",
      },
    ],
  },
  {
    slug: "structural-engineering",
    index: "04",
    title: "Structural Engineering",
    shortTitle: "Structural Engineering",
    tagline: "Quiet strength enabling generous spans, cantilevers, and permanence.",
    summary:
      "Integrated load analysis, foundation coordination, concrete and timber-steel structural systems, and reinforcement detailing.",
    heroImage: "/images/expertise-structural.jpg",
    heroAlt: "Exposed architectural concrete waffle ceiling and slender steel columns in chiaroscuro light",
    narrativeTone: "Clarity of load path and slender proportion",
    introduction: [
      "Structural engineering at MONOLITH is treated as an expressive architectural partner rather than hidden scaffolding. Whether framing a sweeping coastal cantilever or threading steel transfer beams inside a century-old brick shell, our engineers pursue elegance through direct, legible load paths.",
      "Every structural calculation is balanced against constructability, thermal break requirements, and long-term serviceability—minimizing deflection, vibration, and cracking across decades of use.",
    ],
    covers: [
      {
        title: "Load Considerations & Analysis",
        detail: "Gravity, wind uplift, lateral seismic forces, soil-bearing pressure, and long-term deflection evaluation.",
      },
      {
        title: "Structural Systems Selection",
        detail: "Comparative framing studies across cast-in-place concrete, structural steel, mass timber, and hybrid frames.",
      },
      {
        title: "Foundation Coordination",
        detail: "Aligning strip footings, mat slabs, micropiles, and retaining walls with geotechnical site recommendations.",
      },
      {
        title: "Reinforcement Drawings",
        detail: "Clear rebar schedules, bar-bending details, post-tensioning tendon profiles, and slab edge thickening details.",
      },
      {
        title: "Steel & Timber Connection Design",
        detail: "Concealed knife-plate joinery, moment-frame nodes, and thermally broken structural outriggers.",
      },
      {
        title: "Engineering Coordination & Field Observation",
        detail: "Integrating mechanical penetrations cleanly through structural webs and verifying rebar placement prior to pours.",
      },
    ],
    whyItMatters: {
      headline: "Why early structural integration shapes better architecture.",
      points: [
        "Allows long column-free rooms and slender roof edges without bulky drop beams.",
        "Coordinates structural thermal breaks at balconies and overhangs before concrete is poured.",
        "Prevents costly late-stage redesigns when MEP ducts or stair openings meet primary framing.",
      ],
    },
    methodology: {
      headline: "Analytical rigor paired with constructible detailing.",
      description:
        "We run finite-element modeling alongside hand-checked load paths, keeping formwork geometry simple enough for crews to build cleanly in the field.",
      pillars: [
        "3D finite-element lateral & gravity models",
        "Geotechnical-to-foundation alignment",
        "Pre-pour rebar & embed verification",
        "Exposed structural connection prototyping",
      ],
    },
    stages: [
      {
        phase: "01",
        title: "Structural Concept & Framing",
        description: "Establish grid spacing, primary structural material, and lateral stability strategy.",
        deliverables: ["Structural System Study", "Preliminary Column & Wall Grid", "Geotech Coordination Brief"],
      },
      {
        phase: "02",
        title: "Analysis & Sizing",
        description: "Model gravity, lateral, and thermal loads to optimize member depths and slab profiles.",
        deliverables: ["Structural Calculation Package", "Member Sizing Schedule", "Thermal Break Strategy"],
      },
      {
        phase: "03",
        title: "Reinforcement & Connection Drawings",
        description: "Produce coordinated structural construction sheets, rebar details, and steel connection notes.",
        deliverables: ["Foundation & Framing Plans", "Reinforcement & Tendon Details", "Structural Steel Node Sheets"],
      },
      {
        phase: "04",
        title: "Site Structural Observation",
        description: "Inspect rebar cages, bolt torque, weld quality, and concrete test results during construction.",
        deliverables: ["Pre-Pour Field Reports", "Steel Erection Inspection Log", "Final Structural Sign-off"],
      },
    ],
    technicalConsiderations: [
      { label: "Cantilever Deflection Control", detail: "Pre-cambering formwork and balancing reinforcement ratios for crisp horizontal fascia lines." },
      { label: "Seismic & Wind Bracing", detail: "Integrating shear cores gracefully around stairwells and service shafts." },
      { label: "Penetration Coordination", detail: "Locating slab sleeves and beam web openings away from high-shear zones." },
      { label: "Creep & Shrinkage", detail: "Expansion joint placement and curing control to prevent unsightly hairline cracking." },
    ],
    materialsAndTech: [
      { name: "Finite Element Modeling", role: "Deflection & lateral load study" },
      { name: "Post-Tensioned Slabs", role: "Long-span slender floors" },
      { name: "Cross-Laminated Timber", role: "Low-carbon structural plates" },
      { name: "High-Strength Steel", role: "Precision transfer trusses" },
    ],
    relatedProjectSlugs: ["vespera-cultural-annex", "aurelia-timber-hq", "kestrel-cliff-residence"],
    faqs: [
      {
        question: "Do you engineer hybrid concrete, steel, and timber buildings?",
        answer:
          "Yes. Many MONOLITH projects pair concrete substructures with exposed steel frames or mass-timber upper volumes to balance mass, speed, and warmth.",
      },
      {
        question: "How do structural engineers work with architectural concrete finishes?",
        answer:
          "We specify cover depths, tie-rod tolerances, and pour-joint locations collaboratively with the architects so structural requirements elevate the final surface.",
      },
    ],
  },
  {
    slug: "renovation",
    index: "05",
    title: "Renovation",
    shortTitle: "Renovation",
    tagline: "Respectful surgical intervention in existing architectural fabric.",
    summary:
      "Adaptive reuse, structural restoration, seismic upgrading, and contemporary spatial insertions within historic and existing structures.",
    heroImage: "/images/expertise-renovation.jpg",
    heroAlt: "Adaptive reuse masonry warehouse with raw concrete wall and blackened steel stair",
    narrativeTone: "Dialogue between historic mass and contemporary precision",
    introduction: [
      "Existing buildings carry embodied energy, irreplaceable craft, and neighborhood memory. MONOLITH approaches renovation not by erasing the past or mimicking it with faux detailing, but through clear architectural dialogue: stabilizing the original envelope while introducing crisp, honest contemporary insertions.",
      "Every adaptive reuse begins with forensic investigation—laser scanning, structural probing, and moisture diagnostics—so concealed conditions are understood before demolition starts.",
    ],
    covers: [
      {
        title: "Forensic Building Assessment",
        detail: "3D laser scanning, masonry mortar analysis, concealed beam probing, and moisture intrusion mapping.",
      },
      {
        title: "Structural Shoring & Transfer",
        detail: "Temporary steel shoring, selective slab cutting, underpinning foundations, and introducing new lateral frames.",
      },
      {
        title: "Envelope & Thermal Upgrading",
        detail: "Breathable interior insulation, acoustic secondary glazing, roof restoration, and damp-proofing treatments.",
      },
      {
        title: "Contemporary Spatial Insertion",
        detail: "Sculptural steel stairs, mezzanine decks, acoustic pods, and daylight skylights cut cleanly into existing roofs.",
      },
      {
        title: "Systems Modernization",
        detail: "Thread-in radiant heating, heat-pump climate systems, and concealed lighting routed without scarring historic surfaces.",
      },
      {
        title: "Craft Restoration",
        detail: "Matching lime mortars, brick repointing, timber truss repair, and patinated steel preservation.",
      },
    ],
    whyItMatters: {
      headline: "Why renovation demands deeper engineering than ground-up builds.",
      points: [
        "Existing structures rarely match original drawings; laser surveys prevent surprise field conflicts.",
        "Improper modern sealants can trap moisture inside historic brick or stone walls—breathable assemblies are critical.",
        "Clear separation between old fabric and new insertions keeps both eras legible and timeless.",
      ],
    },
    methodology: {
      headline: "Forensic clarity before selective demolition.",
      description:
        "We create a millimeter-accurate point cloud of the existing building, probe structural bearing conditions early, and phase temporary bracing alongside permanent insertions.",
      pillars: [
        "LiDAR point-cloud existing conditions capture",
        "Selective structural probe testing",
        "Vapor-permeable envelope detailing",
        "Phased shoring & safe load transfer",
      ],
    },
    stages: [
      {
        phase: "01",
        title: "Forensic Survey & Diagnostics",
        description: "Scan geometry, evaluate structural capacity, and diagnose moisture or envelope failures.",
        deliverables: ["As-Found Point Cloud Model", "Structural & Moisture Assessment", "Feasibility Roadmap"],
      },
      {
        phase: "02",
        title: "Intervention Strategy",
        description: "Define what is preserved, repaired, selectively removed, or newly inserted.",
        deliverables: ["Demolition & Retention Plans", "Spatial Reconfiguration Concept", "Restoration Specs"],
      },
      {
        phase: "03",
        title: "Shoring & Technical Detailing",
        description: "Engineer temporary bracing, foundation underpinning, and new-to-old material junctions.",
        deliverables: ["Shoring & Transfer Drawings", "Envelope Upgrade Details", "MEP Routing Integration"],
      },
      {
        phase: "04",
        title: "Surgical Execution & Finish",
        description: "Execute structural insertions, restore masonry/timber, and commission modernized systems.",
        deliverables: ["Structural Transfer Sign-off", "Restoration Quality Log", "Updated As-Built Archive"],
      },
    ],
    technicalConsiderations: [
      { label: "Hygrothermal Compatibility", detail: "Ensuring historic masonry can dry inward or outward without freeze-thaw spalling." },
      { label: "Differential Settlement", detail: "Isolating heavy new concrete cores from older shallow masonry footings." },
      { label: "Code & Accessibility Upgrades", detail: "Integrating discreet egress stairs, acoustic floors, and thermal glazing cleanly." },
      { label: "Material Junctions", detail: "Using crisp blackened steel shadow reveals where new walls meet uneven historic stone." },
    ],
    materialsAndTech: [
      { name: "3D LiDAR Scanning", role: "Accurate existing geometry capture" },
      { name: "Blackened Structural Steel", role: "Slender internal insertions" },
      { name: "Hydraulic Lime Mortar", role: "Breathable masonry repair" },
      { name: "Acoustic Timber Slats", role: "Controlling echo in lofty shells" },
    ],
    relatedProjectSlugs: ["foundry-no-4", "soraia-courtyard-house"],
    faqs: [
      {
        question: "How do you manage hidden surprises behind old walls?",
        answer:
          "We conduct targeted exploratory openings during design and maintain an itemized contingency protocol so discoveries are engineered promptly without halting momentum.",
      },
      {
        question: "Can historic masonry buildings achieve modern thermal comfort?",
        answer:
          "Yes—by combining high-performance acoustic glazing, airtightness detailing at joists, and breathable capillary-active interior insulation where exterior facades must remain untouched.",
      },
    ],
  },
  {
    slug: "project-management",
    index: "06",
    title: "Project Management",
    shortTitle: "Project Management",
    tagline: "Transparent governance of schedule, budget, risk, and quality.",
    summary:
      "End-to-end stewardship uniting feasibility, procurement, cost control, permitting navigation, site coordination, and commissioning.",
    heroImage: "/images/expertise-management.jpg",
    heroAlt: "Site architect and engineer reviewing blueprints on a concrete terrace",
    narrativeTone: "Methodical oversight and calm accountability",
    introduction: [
      "Complex architecture collapses without disciplined project stewardship. Long-lead stone quarries, custom steel fabrication, municipal permit cycles, and overlapping site trades require constant forward orchestration.",
      "MONOLITH's project management discipline keeps cost, timeline, and quality visibly aligned—giving clients clear decision milestones rather than reactive surprises.",
    ],
    covers: [
      {
        title: "Feasibility & Master Scheduling",
        detail: "Realistic multi-phase timelines connecting design milestones, permitting windows, fabrication lead times, and site sequence.",
      },
      {
        title: "Cost Planning & Value Alignment",
        detail: "Elemental cost modeling at every stage so architectural ambition stays anchored to approved capital parameters.",
      },
      {
        title: "Procurement & Long-Lead Strategy",
        detail: "Early ordering and shop-drawing sign-off for architectural glazing, stone blocks, elevators, and mechanical equipment.",
      },
      {
        title: "Permitting & Regulatory Coordination",
        detail: "Managing municipal plan checks, structural peer reviews, environmental submissions, and utility approvals.",
      },
      {
        title: "Risk Mitigation & Site Reporting",
        detail: "Proactive risk registers, weekly photographic progress dossiers, RFI tracking, and transparent change governance.",
      },
      {
        title: "Commissioning & Closeout",
        detail: "System performance testing, warranty archiving, maintenance scheduling, and post-occupancy check-ins.",
      },
    ],
    whyItMatters: {
      headline: "Why disciplined management protects both design integrity and capital.",
      points: [
        "Identifies long-lead glazing or structural steel bottlenecks months before they could stall the site.",
        "Replaces vague allowances with transparent trade bids and itemized cost tracking.",
        "Maintains single-channel communication between client, engineers, inspectors, and craftspeople.",
      ],
    },
    methodology: {
      headline: "Structured gates, weekly transparency.",
      description:
        "We organize every commission around five gated milestones with visual dashboards, live risk logs, and documented sign-offs before major commitments.",
      pillars: [
        "Elemental cost benchmarking per phase",
        "Critical-path procurement tracking",
        "Weekly photo & drone progress dossiers",
        "Structured commissioning & closeout audit",
      ],
    },
    stages: [
      {
        phase: "01",
        title: "Baseline Charter & Budget",
        description: "Lock program scope, target milestone dates, and preliminary elemental cost model.",
        deliverables: ["Project Governance Charter", "Master Milestone Schedule", "Initial Cost Baseline"],
      },
      {
        phase: "02",
        title: "Design & Permit Orchestration",
        description: "Coordinate consultant deliverables, municipal reviews, and early cost checks.",
        deliverables: ["Consultant Coordination Matrix", "Permit Tracking Log", "50% / 90% Cost Reconciliations"],
      },
      {
        phase: "03",
        title: "Procurement & Construction Control",
        description: "Manage trade tenders, submittals, RFIs, site safety, and schedule adherence.",
        deliverables: ["Long-Lead Procurement Tracker", "Weekly Site Progress Dossier", "Change & Contingency Ledger"],
      },
      {
        phase: "04",
        title: "Commissioning & Handover",
        description: "Verify building systems, compile O&M manuals, and conduct final client walkthrough.",
        deliverables: ["Deficiency & Punch Resolution", "O&M Digital Archive", "Post-Occupancy Review Plan"],
      },
    ],
    technicalConsiderations: [
      { label: "Early Trade Engagement", detail: "Bringing concrete and curtain-wall fabricators into schematic reviews for buildability." },
      { label: "Weather & Seasonal Windows", detail: "Sequencing excavation and roof dry-in around regional rainfall and temperature limits." },
      { label: "Submittal Precision", detail: "Cross-checking every shop drawing against architectural and structural intent." },
      { label: "Commissioning Verification", detail: "Testing HVAC balancing, waterproofing, and lighting controls under real load." },
    ],
    materialsAndTech: [
      { name: "Critical-Path Scheduling", role: "Trade & lead-time synchronization" },
      { name: "Elemental Cost Modeling", role: "Phase-gate financial clarity" },
      { name: "Submittal & RFI Ledgers", role: "Traceable decision history" },
      { name: "Digital Handover Twins", role: "Long-term building stewardship" },
    ],
    relatedProjectSlugs: ["aurelia-timber-hq", "vespera-cultural-annex", "foundry-no-4"],
    faqs: [
      {
        question: "How often do clients receive schedule and budget updates?",
        answer:
          "Clients receive structured bi-weekly executive reports during design and weekly photographic site, cost, and milestone updates throughout active construction.",
      },
      {
        question: "Can MONOLITH manage an external contractor team?",
        answer:
          "While our integrated design–build delivery offers the tightest control, our project management team also provides owner's representation and construction administration for select external builds.",
      },
    ],
  },
];

export function getExpertiseBySlug(slug: string): ExpertiseItem | undefined {
  return EXPERTISE_LIST.find((item) => item.slug === slug);
}
