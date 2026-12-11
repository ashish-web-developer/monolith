export type ProjectCategory = "Residential" | "Commercial" | "Interior" | "Renovation";

export interface ConstructionStageItem {
  stageNumber: string;
  title: string;
  timeframe: string;
  summary: string;
  technicalDetail: string;
  image: string;
  imageAlt: string;
}

export interface ProjectCaseStudy {
  slug: string;
  index: string;
  title: string;
  category: ProjectCategory;
  location: string;
  year: string;
  scope: string;
  status: string;
  areaSqm: string;
  featured: boolean;
  proportion: "wide" | "tall" | "square";
  heroImage: string;
  heroAlt: string;
  heroVideo?: string;
  summary: string;
  brief: string[];
  concept: string[];
  challenges: {
    title: string;
    detail: string;
  }[];
  technicalApproach: {
    structuralSystem: string;
    primaryMaterials: string[];
    envelopeStrategy: string;
    keyDetails: string[];
  };
  constructionJourney: ConstructionStageItem[];
  outcome: {
    narrative: string;
    gallery: {
      src: string;
      alt: string;
      caption: string;
    }[];
    beforeAfter?: {
      beforeSrc: string;
      beforeAlt: string;
      beforeLabel: string;
      afterSrc: string;
      afterAlt: string;
      afterLabel: string;
    };
    drawingImage: string;
    drawingAlt: string;
    drawingCaption: string;
  };
  relatedSlugs: string[];
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "kestrel-cliff-residence",
    index: "01",
    title: "Kestrel Cliff Residence",
    category: "Residential",
    location: "Big Sur Coast (Conceptual)",
    year: "2025",
    scope: "Architecture, Structural Engineering, Construction & Interiors",
    status: "Conceptual Demonstration Case Study",
    areaSqm: "540 m²",
    featured: true,
    proportion: "wide",
    heroImage: "/images/project-kestrel-main.jpg",
    heroAlt: "Cantilevered board-formed concrete and charred cedar residence overlooking coastal mist",
    heroVideo: "/videos/project-kestrel.mp4",
    summary:
      "A two-level board-formed concrete and charred cedar house anchored into fractured coastal granite above Pacific fog.",
    brief: [
      "Conceived for a fictional coastal ridge site exposed to salt spray and sustained marine winds, the brief called for a quiet three-bedroom residence with a sheltered courtyard, studio library, and seamless horizon framing.",
      "The program required zero perimeter clutter—utilities, rainwater harvesting, and mechanical ventilation had to sit invisibly inside thickened concrete cores.",
    ],
    concept: [
      "Rather than fighting the steep 34-degree slope with extensive retaining terraces, the upper living volume cantilevers 5.4 meters over a recessed concrete anchor wall, preserving natural coastal drainage beneath the structure.",
      "A wind-protected central courtyard cuts through the middle of the plan, pulling high afternoon light down to the guest quarters while shielding outdoor dining from coastal gusts.",
    ],
    challenges: [
      {
        title: "Marine Wind & Salt Exposure",
        detail: "Sustained salt-laden gusts required recessed bronze-anodized glazing pockets, marine-grade stainless anchors, and dense low-permeability concrete mix proportions.",
      },
      {
        title: "Steep Ridge Access",
        detail: "Narrow switchback access restricted crane reach, requiring sequenced modular timber formwork and compact pump-line concrete placement.",
      },
      {
        title: "Thermal Bridging at Cantilevers",
        detail: "Structural thermal break connectors were detailed at the main terrace slab line to preserve interior warmth without interrupting the raw soffit profile.",
      },
    ],
    technicalApproach: {
      structuralSystem: "Post-tensioned cast-in-place architectural concrete shear walls anchored with drilled rock micropiles.",
      primaryMaterials: ["Board-Formed Concrete", "Charred Western Red Cedar", "Honed Basalt", "Marine Bronze"],
      envelopeStrategy: "Cavity concrete walls with rigid mineral wool core insulation and continuous vapor-permeable air barriers behind slatted cedar rainscreens.",
      keyDetails: [
        "120mm vertical Douglas fir board formwork creating crisp shadow lines",
        "Flush recessed window tracks cast directly into structural slab pockets",
        "32,000-liter subterranean rainwater cistern beneath the arrival court",
      ],
    },
    constructionJourney: [
      {
        stageNumber: "01",
        title: "Geotechnical Anchoring & Excavation",
        timeframe: "Months 01 – 03",
        summary: "Temporary rock stabilization and precision drilling into coastal granite strata.",
        technicalDetail: "Twelve tensioned micropiles pinned to bedrock prior to shear-wall footing pour.",
        image: "/images/journey-01-site.jpg",
        imageAlt: "Coastal rocky site surveying and excavation layout at dawn",
      },
      {
        stageNumber: "02",
        title: "Substructure & Retaining Core",
        timeframe: "Months 04 – 07",
        summary: "Reinforcement placement, crystalline waterproofing, and lower plinth pour.",
        technicalDetail: "Continuous dual-layer mat rebar with pre-placed hydronic and electrical sleeves.",
        image: "/images/journey-02-foundation.jpg",
        imageAlt: "Reinforced concrete foundation mat and formwork preparation",
      },
      {
        stageNumber: "03",
        title: "Cantilever Formwork & Pour",
        timeframe: "Months 08 – 12",
        summary: "Shored soffit formwork and post-tensioned upper floor slab erection.",
        technicalDetail: "15mm pre-camber built into soffit shoring prior to tendon stressing.",
        image: "/images/journey-03-structure.jpg",
        imageAlt: "Cast-in-place concrete structural frame rising on site",
      },
      {
        stageNumber: "04",
        title: "Envelope & Joinery Commissioning",
        timeframe: "Months 13 – 18",
        summary: "Glazing installation, stone flooring, smoked oak millwork, and final testing.",
        technicalDetail: "Blower-door and water-penetration envelope audit prior to handover.",
        image: "/images/journey-05-handover.jpg",
        imageAlt: "Completed serene concrete and limestone interior threshold",
      },
    ],
    outcome: {
      narrative:
        "The finished residence acts as a calm optical instrument—drawing fog, shifting surf light, and coastal quiet inside thick mineral walls that demand minimal maintenance across decades.",
      gallery: [
        {
          src: "/images/project-kestrel-main.jpg",
          alt: "Kestrel Cliff Residence cantilevered exterior elevation",
          caption: "South-west cantilever hovering above coastal scrub and granite ridge.",
        },
        {
          src: "/images/project-kestrel-detail.jpg",
          alt: "Kestrel Cliff Residence courtyard reflecting pool and concrete soffit",
          caption: "Sheltered courtyard reflecting pool framing Pacific horizon light.",
        },
      ],
      drawingImage: "/images/blueprint-elevation.svg",
      drawingAlt: "Architectural elevation and structural section drawing",
      drawingCaption: "Longitudinal section AA — showing rock anchor depth, shear core, and 5.4m cantilever.",
    },
    relatedSlugs: ["solstice-desert-pavilion", "vespera-cultural-annex"],
  },
  {
    slug: "vespera-cultural-annex",
    index: "02",
    title: "Vespera Cultural Annex",
    category: "Commercial",
    location: "Basel District (Conceptual)",
    year: "2024",
    scope: "Architecture, Structural Engineering & Project Management",
    status: "Conceptual Demonstration Case Study",
    areaSqm: "1,850 m²",
    featured: true,
    proportion: "tall",
    heroImage: "/images/project-vespera-main.jpg",
    heroAlt: "Monolithic limestone and cast-concrete cultural pavilion with recessed colonnade at dusk",
    heroVideo: "/videos/project-vespera.mp4",
    summary:
      "A contemporary civic exhibition annex combining load-bearing Jura limestone piers with long-span acoustic concrete galleries.",
    brief: [
      "Designed as an illustrative civic gallery extension adjacent to an urban sculpture plaza, the project required column-free exhibition rooms, strict daylight diffusion, and heavy-floor load capacity for large-scale installations.",
      "Acoustic isolation from adjacent tram lines was an early structural driver.",
    ],
    concept: [
      "A deep perimeter colonnade modulates harsh afternoon sun while establishing an inviting public threshold along the plaza.",
      "Inside, north-facing sawtooth skylights bounce soft ambient daylight off cast-concrete coffered beams, eliminating direct UV glare on delicate works.",
    ],
    challenges: [
      {
        title: "Column-Free 16-Meter Gallery Span",
        detail: "Required post-tensioned concrete Vierendeel roof beams calibrated to carry suspended sculpture rigging points without intermediate columns.",
      },
      {
        title: "Urban Ground Vibration Isolation",
        detail: "Elastomeric bearing pads decouple the lower exhibition slab from adjacent municipal transit vibrations.",
      },
    ],
    technicalApproach: {
      structuralSystem: "Cast-in-place architectural concrete core paired with post-tensioned coffered roof beams and dressed limestone piers.",
      primaryMaterials: ["Jura Limestone", "Pigmented White Concrete", "Acoustic Ash Baffles", "Low-Iron Glass"],
      envelopeStrategy: "Triple-glazed gallery curtain wall recessed behind 900mm stone fins with continuous thermal-break foundation curbs.",
      keyDetails: [
        "12 kN/m² live floor rating across primary sculpture hall",
        "Zero-glare north clerestory louver geometry",
        "Sub-floor displacement ventilation plenums hidden beneath travertine pavers",
      ],
    },
    constructionJourney: [
      {
        stageNumber: "01",
        title: "Acoustic Isolation Subbase",
        timeframe: "Months 01 – 04",
        summary: "Deep foundation box with elastomeric vibration bearings along street perimeter.",
        technicalDetail: "Continuous perimeter acoustic trench isolating gallery footings.",
        image: "/images/journey-02-foundation.jpg",
        imageAlt: "Deep reinforced foundation layout with perimeter formwork",
      },
      {
        stageNumber: "02",
        title: "Coffered Gallery Roof Span",
        timeframe: "Months 05 – 11",
        summary: "Custom steel-lined formwork for deep architectural ceiling coffers.",
        technicalDetail: "High-flow self-consolidating concrete mix eliminating honeycomb voids.",
        image: "/images/journey-03-structure.jpg",
        imageAlt: "Concrete structural columns and deep span beams under construction",
      },
      {
        stageNumber: "03",
        title: "Stone Pier Cladding & Envelope",
        timeframe: "Months 12 – 16",
        summary: "Dry-jointed limestone assembly and triple-glazed skylight commissioning.",
        technicalDetail: "Stainless undercut anchors allowing thermal stone movement.",
        image: "/images/journey-04-envelope.jpg",
        imageAlt: "Building envelope stone cladding and insulation installation",
      },
    ],
    outcome: {
      narrative:
        "Vespera Cultural Annex demonstrates how civic commercial architecture can unite museum-grade environmental stability with generous, welcoming urban stone thresholds.",
      gallery: [
        {
          src: "/images/project-vespera-main.jpg",
          alt: "Vespera Cultural Annex exterior colonnade at dusk",
          caption: "Recessed limestone colonnade welcoming visitors from the sculpture plaza.",
        },
        {
          src: "/images/project-vespera-detail.jpg",
          alt: "Vespera Cultural Annex skylight gallery interior",
          caption: "North-lit coffered gallery hall with acoustic timber baffles.",
        },
      ],
      drawingImage: "/images/blueprint-elevation.svg",
      drawingAlt: "Structural section drawing of Vespera Cultural Annex",
      drawingCaption: "Cross-section highlighting north skylight geometry and sub-floor air plenum.",
    },
    relatedSlugs: ["aurelia-timber-hq", "kestrel-cliff-residence"],
  },
  {
    slug: "soraia-courtyard-house",
    index: "03",
    title: "Soraia Courtyard House",
    category: "Interior",
    location: "Kyoto Prefecture (Conceptual)",
    year: "2024",
    scope: "Interior Architecture, Custom Millwork & Lighting",
    status: "Conceptual Demonstration Case Study",
    areaSqm: "310 m²",
    featured: true,
    proportion: "square",
    heroImage: "/images/project-soraia-main.jpg",
    heroAlt: "Serene architectural interior with rammed earth wall, pale fir joinery, and moss courtyard",
    summary:
      "A calm interior architecture commission built around compacted earth partitions, quarter-sawn fir joinery, and a central moss lightwell.",
    brief: [
      "Replacing a compartmentalized interior layout within an existing low-rise urban envelope, the client sought meditative quiet, concealed storage, and seamless circulation around an internal garden.",
    ],
    concept: [
      "Every room opens tangentially onto a planted central courtyard rather than terminating in solid corridors.",
      "Hand-tamped earthen walls provide passive humidity buffering, while flush Douglas fir sliding panels transform open gallery rooms into intimate private studies.",
    ],
    challenges: [
      {
        title: "Tight Urban Footprint & Daylight Depth",
        detail: "Deep plan required carving an open-sky courtyard lightwell and reflective lime-plaster reveals to pull natural light into rear rooms.",
      },
      {
        title: "Zero-Trim Millwork Precision",
        detail: "Full-height pocket doors demanded laser-leveled floor tracks and concealed shadow-gap aluminum casing embedded prior to plastering.",
      },
    ],
    technicalApproach: {
      structuralSystem: "Existing timber-concrete hybrid shell augmented with steel courtyard portal frames.",
      primaryMaterials: ["Rammed Earth", "Quarter-Sawn Douglas Fir", "Honed Limestone", "Brushed Bronze"],
      envelopeStrategy: "Insulated interior thermal lining with high-efficiency low-iron sliding garden doors.",
      keyDetails: [
        "10mm continuous shadow-gap perimeter reveals",
        "Custom carved limestone kitchen monolith with concealed induction",
        "2700K indirect cove grazing calibrated along earthen textures",
      ],
    },
    constructionJourney: [
      {
        stageNumber: "01",
        title: "Interior Shell Strip-Out",
        timeframe: "Months 01 – 02",
        summary: "Careful removal of non-structural partitions and laser verification of existing slab levels.",
        technicalDetail: "Sub-floor acoustic mat and hydronic radiant tubing installed prior to screed.",
        image: "/images/journey-04-envelope.jpg",
        imageAlt: "Interior framing and envelope thermal preparation",
      },
      {
        stageNumber: "02",
        title: "Joinery & Stone Installation",
        timeframe: "Months 03 – 06",
        summary: "Installation of custom fir cabinetry, monolithic limestone island, and indirect lighting.",
        technicalDetail: "Site-calibrated moisture balance to prevent seasonal timber movement.",
        image: "/images/journey-05-handover.jpg",
        imageAlt: "Completed calm architectural interior threshold",
      },
    ],
    outcome: {
      narrative:
        "Soraia proves that interior restraint—removing visual clutter in favor of honest joinery, earth, and daylight—creates rooms that feel twice as spacious and endlessly restorative.",
      gallery: [
        {
          src: "/images/project-soraia-main.jpg",
          alt: "Soraia Courtyard House interior looking toward moss courtyard",
          caption: "Rammed earth wall and fir joinery framing the quiet courtyard lightwell.",
        },
        {
          src: "/images/project-soraia-detail.jpg",
          alt: "Soraia Courtyard House monolithic limestone kitchen island",
          caption: "Honed limestone island monolith under recessed bronze illumination.",
        },
      ],
      drawingImage: "/images/blueprint-elevation.svg",
      drawingAlt: "Interior section and millwork elevation drawing",
      drawingCaption: "Interior spatial section illustrating daylight bounce across the central court.",
    },
    relatedSlugs: ["foundry-no-4", "kestrel-cliff-residence"],
  },
  {
    slug: "foundry-no-4",
    index: "04",
    title: "Foundry No. 4 Adaptive Loft",
    category: "Renovation",
    location: "Antwerp Harbor (Conceptual)",
    year: "2023",
    scope: "Renovation, Structural Transfer & Interior Architecture",
    status: "Conceptual Demonstration Case Study",
    areaSqm: "680 m²",
    featured: true,
    proportion: "wide",
    heroImage: "/images/project-foundry-main.jpg",
    heroAlt: "Renovated 1920s brick industrial foundry with blackened steel mezzanine and glazing",
    summary:
      "Surgical adaptive reuse transforming an abandoned 1920s brick metalworks into a daylight-filled architectural studio and residence.",
    brief: [
      "Preserve the weathered Flemish-bond masonry envelope and riveted steel roof trusses while introducing thermal comfort, acoustic separation, and a freestanding two-story living volume.",
    ],
    concept: [
      "Rather than lining or concealing the historic brick walls, all new construction stands cleanly back inside a freestanding blackened-steel and smoked-oak insertion.",
      "A 150mm shadow gap separates old from new, honoring a century of industrial patina while delivering contemporary thermal performance.",
    ],
    challenges: [
      {
        title: "Moisture-Sensitive Historic Masonry",
        detail: "Non-breathable foam was rejected in favor of capillary-active mineral boards and lime repointing so brick could breathe safely.",
      },
      {
        title: "Mezzanine Insertion Without Overloading Old Footings",
        detail: "Independent micropile pad footings carry the new steel mezzanine independently from the 1920s perimeter masonry walls.",
      },
    ],
    technicalApproach: {
      structuralSystem: "Existing load-bearing brick and riveted steel trusses paired with an independent blackened structural steel mezzanine.",
      primaryMaterials: ["Salvaged Clay Brick", "Blackened Structural Steel", "Smoked Oak", "Architectural Concrete"],
      envelopeStrategy: "Secondary acoustic steel-framed glazing inside original openings plus vapor-permeable mineral roof insulation.",
      keyDetails: [
        "3D LiDAR point cloud captured prior to steel fabrication",
        "Cantilevered folded-plate steel stair welded and ground seamless on site",
        "Acoustic timber ceiling coffers taming 6.8-meter hall reverberation",
      ],
    },
    constructionJourney: [
      {
        stageNumber: "01",
        title: "Forensic Scan & Structural Probing",
        timeframe: "Months 01 – 02",
        summary: "LiDAR mapping of uneven brick walls and core testing of slab thickness.",
        technicalDetail: "Identified hidden underground foundry flues requiring engineered infill.",
        image: "/images/project-foundry-before.jpg",
        imageAlt: "Original raw brick foundry interior prior to renovation",
      },
      {
        stageNumber: "02",
        title: "Independent Mezzanine Frame",
        timeframe: "Months 03 – 07",
        summary: "Precision assembly of blackened steel frame threaded beneath historic trusses.",
        technicalDetail: "12mm clearance tolerance verified against point-cloud geometry.",
        image: "/images/journey-03-structure.jpg",
        imageAlt: "Structural steel and concrete insertion inside building shell",
      },
      {
        stageNumber: "03",
        title: "Envelope Restoration & Fit-Out",
        timeframe: "Months 08 – 12",
        summary: "Lime mortar repointing, secondary glazing, radiant screed, and oak joinery.",
        technicalDetail: "Preserved historic crane rail as a sculptural datum line.",
        image: "/images/project-foundry-main.jpg",
        imageAlt: "Completed Foundry No. 4 adaptive reuse studio interior",
      },
    ],
    outcome: {
      narrative:
        "Foundry No. 4 retains the atmospheric weight of industrial Antwerp while functioning as a serene, energy-disciplined home and creative workshop.",
      gallery: [
        {
          src: "/images/project-foundry-main.jpg",
          alt: "Foundry No. 4 renovated double-height living studio",
          caption: "Freestanding blackened-steel mezzanine inserted beneath restored trusses.",
        },
        {
          src: "/images/project-foundry-before.jpg",
          alt: "Foundry No. 4 original unrenovated shell",
          caption: "Pre-renovation structural shell documented during initial forensic survey.",
        },
      ],
      beforeAfter: {
        beforeSrc: "/images/project-foundry-before.jpg",
        beforeAlt: "Unrenovated brick warehouse interior before intervention",
        beforeLabel: "Before — 1920s Raw Foundry Shell",
        afterSrc: "/images/project-foundry-main.jpg",
        afterAlt: "Renovated Foundry No. 4 adaptive loft with steel mezzanine",
        afterLabel: "After — Adaptive Insertion",
      },
      drawingImage: "/images/blueprint-elevation.svg",
      drawingAlt: "Adaptive reuse section drawing showing mezzanine clearance",
      drawingCaption: "Longitudinal section detailing independent pad footings and truss clearances.",
    },
    relatedSlugs: ["soraia-courtyard-house", "vespera-cultural-annex"],
  },
  {
    slug: "solstice-desert-pavilion",
    index: "05",
    title: "Solstice Desert Pavilion",
    category: "Residential",
    location: "Marfa Plateau (Conceptual)",
    year: "2025",
    scope: "Architecture, Construction & Passive Thermal Design",
    status: "Conceptual Demonstration Case Study",
    areaSqm: "410 m²",
    featured: false,
    proportion: "wide",
    heroImage: "/images/project-solstice-main.jpg",
    heroAlt: "Low-slung terracotta-pigmented concrete desert residence anchored in arid terrain",
    summary:
      "A pigmented earth-toned concrete desert house harnessing high-mass thermal walls and deep solar overhangs against extreme diurnal swings.",
    brief: [
      "Situated on an exposed high-desert plateau experiencing 22°C daily temperature swings, the brief prioritized passive thermal stability, shaded outdoor living, and visual integration with iron-rich desert soil.",
    ],
    concept: [
      "Low horizontal roof planes hover over thick insulated concrete walls pigmented with local iron-oxide mineral aggregate.",
      "Deep recessed loggias cast protective shade across floor-to-ceiling low-E glazing throughout summer noon hours while admitting low winter sunlight.",
    ],
    challenges: [
      {
        title: "Extreme Solar Radiation & Diurnal Swings",
        detail: "Calibrated 4.2-meter roof overhangs and interior exposed concrete thermal mass to buffer daytime peaks and radiate warmth at night.",
      },
      {
        title: "Remote Logistics & Concrete Curing",
        detail: "Hot arid winds required evaporative retarders, early-morning pours, and misted burlap curing blankets.",
      },
    ],
    technicalApproach: {
      structuralSystem: "Insulated architectural concrete sandwich shear walls supporting lightweight steel roof canopies.",
      primaryMaterials: ["Terracotta-Pigmented Concrete", "Weathering Steel", "Local Caliche Stone", "Oiled White Oak"],
      envelopeStrategy: "Double-wythe insulated concrete walls with 150mm continuous rigid foam core and high-albedo roof membrane.",
      keyDetails: [
        "Custom aggregate mix matched to plateau mineral hues",
        "Operable cross-ventilation clerestories driven by evening desert breezes",
        "Shaded west entry courtyard eliminating harsh afternoon glare",
      ],
    },
    constructionJourney: [
      {
        stageNumber: "01",
        title: "Plateau Grading & Footings",
        timeframe: "Months 01 – 03",
        summary: "Minimal-disturbance trenching preserving surrounding desert flora.",
        technicalDetail: "Caliche bedrock footings poured prior to sunrise.",
        image: "/images/journey-01-site.jpg",
        imageAlt: "Desert site surveying and excavation preparation",
      },
      {
        stageNumber: "02",
        title: "Pigmented Concrete Walls",
        timeframe: "Months 04 – 09",
        summary: "Three full-scale color mockups tested under desert noon light before main pours.",
        technicalDetail: "Insulated sandwich-wall wythes tied with low-conductivity basalt connectors.",
        image: "/images/journey-03-structure.jpg",
        imageAlt: "Architectural concrete structural frame under clear sky",
      },
    ],
    outcome: {
      narrative:
        "Solstice Desert Pavilion settles naturally into the horizon—an exercise in thermal intelligence, crisp shadow lines, and mineral permanence.",
      gallery: [
        {
          src: "/images/project-solstice-main.jpg",
          alt: "Solstice Desert Pavilion wide desert elevation",
          caption: "Terracotta-pigmented concrete walls and cantilevered steel shade canopy.",
        },
        {
          src: "/images/expertise-interior.jpg",
          alt: "Warm limestone and oak desert pavilion interior",
          caption: "Cool shaded interior gallery buffered by thick thermal mass.",
        },
      ],
      drawingImage: "/images/blueprint-elevation.svg",
      drawingAlt: "Solar overhang section drawing",
      drawingCaption: "Sectional solar diagram illustrating summer shading vs. winter passive gain.",
    },
    relatedSlugs: ["kestrel-cliff-residence", "aurelia-timber-hq"],
  },
  {
    slug: "aurelia-timber-hq",
    index: "06",
    title: "Aurelia Timber Headquarters",
    category: "Commercial",
    location: "Zurich North (Conceptual)",
    year: "2023",
    scope: "Architecture, Structural Engineering & Project Management",
    status: "Conceptual Demonstration Case Study",
    areaSqm: "3,400 m²",
    featured: false,
    proportion: "tall",
    heroImage: "/images/project-aurelia-main.jpg",
    heroAlt: "Five-story cross-laminated timber and glass architectural studio headquarters",
    summary:
      "A five-story mass-timber studio and engineering headquarters uniting exposed spruce glulam frames with precision solar brise-soleil.",
    brief: [
      "Create an adaptable multi-tenant creative studio building prioritizing prefabricated structural speed, biophilic timber warmth, and low operational energy.",
    ],
    concept: [
      "A disciplined 7.2-meter structural grid of beech LVL columns and cross-laminated timber floor plates sits atop a single cast-concrete podium.",
      "Deep exterior anodized aluminum and larch louvers modulate daylight across every floor without obscuring courtyard views.",
    ],
    challenges: [
      {
        title: "Acoustic Flanking Across Exposed Timber Floors",
        detail: "Resolved via floating screed toppings on acoustic elastomer mats, keeping timber ceilings visibly exposed below.",
      },
      {
        title: "Rapid Urban Site Assembly",
        detail: "Just-in-time flatbed delivery allowed all four timber stories to be craned into place in six weeks.",
      },
    ],
    technicalApproach: {
      structuralSystem: "Cast-concrete basement and ground podium supporting a prefabricated glulam-CLT structural frame.",
      primaryMaterials: ["Cross-Laminated Timber", "Beech LVL Columns", "Low-Iron Triple Glazing", "Brushed Aluminum"],
      envelopeStrategy: "Unitized timber-curtain wall modules installed directly behind crane erection for rapid dry-in.",
      keyDetails: [
        "CNC-milled concealed steel knife-plate connectors",
        "Acoustic screed build-up preserving exposed timber soffits",
        "Central atrium stair encouraging cross-floor studio collaboration",
      ],
    },
    constructionJourney: [
      {
        stageNumber: "01",
        title: "Concrete Podium Core",
        timeframe: "Months 01 – 05",
        summary: "Substructure parking, utility core, and ground transfer slab.",
        technicalDetail: "Anchor embed plates surveyed to ±2mm for prefabricated timber columns.",
        image: "/images/journey-02-foundation.jpg",
        imageAlt: "Concrete podium and embed plate foundation work",
      },
      {
        stageNumber: "02",
        title: "Prefabricated Mass Timber Erection",
        timeframe: "Months 06 – 08",
        summary: "Rapid crane assembly of CNC-milled beams and CLT decks.",
        technicalDetail: "Moisture protection wraps applied sequentially at every floor level.",
        image: "/images/journey-04-envelope.jpg",
        imageAlt: "Timber and curtain wall envelope assembly",
      },
    ],
    outcome: {
      narrative:
        "Aurelia Timber Headquarters proves that contemporary commercial buildings can achieve industrial precision alongside warm, quiet human-scaled workspaces.",
      gallery: [
        {
          src: "/images/project-aurelia-main.jpg",
          alt: "Aurelia Timber Headquarters exterior facade",
          caption: "Five-story timber and glass elevation with rhythmic solar fins.",
        },
        {
          src: "/images/expertise-structural.jpg",
          alt: "Double-height structural atrium space",
          caption: "Daylit structural bay celebrating rhythm and clear span engineering.",
        },
      ],
      drawingImage: "/images/blueprint-elevation.svg",
      drawingAlt: "Timber structural grid elevation",
      drawingCaption: "Structural bay elevation showing 7.2m glulam grid and concrete podium.",
    },
    relatedSlugs: ["vespera-cultural-annex", "foundry-no-4"],
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): ProjectCaseStudy[] {
  return PROJECTS.filter((p) => p.featured);
}
