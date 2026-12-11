export interface TeamProfile {
  id: string;
  name: string;
  role: string;
  discipline: string;
  bio: string;
  focus: string;
}

export const STUDIO_DATA = {
  eyebrow: "Fictional Architectural Practice",
  headline: "Built on the continuity between drawing and making.",
  intro:
    "MONOLITH was conceived around a simple premise: buildings suffer when architectural intent is separated from engineering rigor and site execution. Operating as a unified studio, our architects, structural engineers, and site directors work around the same table from day one.",
  philosophy: {
    headline: "We don't just construct spaces. We shape experiences.",
    paragraphs: [
      "Every structure begins as a dialogue with terrain, climate, daylight, and material permanence. Rather than treating engineering as a corrective layer applied after aesthetics are settled, we let load paths, thermal mass, and structural proportion generate the architectural form.",
      "From cast-in-place board-formed concrete to hand-dressed limestone and precision timber joinery, our studio measures success in decades of quiet utility—spaces that weather gracefully and remain legible long after trends pass.",
    ],
  },
  principles: [
    {
      index: "01",
      title: "Tectonic Honesty",
      description:
        "Structure and surface are never at odds. When a beam carries weight or a wall retains earth, its geometry and finish express that work directly.",
    },
    {
      index: "02",
      title: "Single-Point Accountability",
      description:
        "Concept architects remain active through foundation pours, steel erection, and millwork commissioning so detail intent survives value engineering.",
    },
    {
      index: "03",
      title: "Material Restraint",
      description:
        "We limit each project to a disciplined palette of primary materials—concrete, natural stone, timber, steel, and glass—detailed to meet cleanly without trim.",
    },
    {
      index: "04",
      title: "Environmental Calibration",
      description:
        "Orientation, deep overhangs, thermal inertia, and natural stack ventilation reduce mechanical demand before active systems are sized.",
    },
  ],
  engineeringThinking: {
    headline: "Architecture informed by construction physics.",
    description:
      "Inside MONOLITH, early massing models are tested simultaneously for spatial rhythm, buildability, formwork sequencing, and enclosure continuity. Detail sections are drawn at 1:5 alongside structural coordination sheets, preventing the friction and costly redesigns common in fragmented delivery.",
    metrics: [
      { label: "Practice Model", value: "Integrated Design–Build" },
      { label: "Conceptual Archive", value: "6 Flagship Case Studies" },
      { label: "Core Disciplines", value: "6 In-House Studios" },
      { label: "Delivery Phases", value: "5 Controlled Gates" },
    ],
  },
  team: [
    {
      id: "elena-vance",
      name: "Elena Vance",
      role: "Founding Principal & Lead Architect (Fictional)",
      discipline: "Architecture & Spatial Direction",
      bio: "Leads conceptual massing, daylight calibration, and institutional design direction across residential and cultural commissions.",
      focus: "Monolithic form, site topography, and courtyard typologies.",
    },
    {
      id: "marcus-krell",
      name: "Marcus Krell",
      role: "Director of Structural Systems (Fictional)",
      discipline: "Structural Engineering",
      bio: "Oversees lateral stability strategies, long-span concrete and timber hybrids, and foundation coordination with geotechnical conditions.",
      focus: "Post-tensioned cantilevers, seismic detailing, and steel nodes.",
    },
    {
      id: "sora-takahashi",
      name: "Sora Takahashi",
      role: "Head of Interior Architecture (Fictional)",
      discipline: "Interiors & Material Craft",
      bio: "Directs spatial sequencing, bespoke cabinetry, acoustic treatments, and natural stone specification across interior environments.",
      focus: "Joinery tolerances, tactile finishes, and indirect lighting.",
    },
    {
      id: "david-alvarez",
      name: "David Alvarez",
      role: "Director of Construction Execution (Fictional)",
      discipline: "Construction & Site Operations",
      bio: "Translates construction documentation into phased site logistics, formwork quality control, MEP coordination, and final handover.",
      focus: "Architectural concrete pours, envelope testing, and scheduling.",
    },
  ] as TeamProfile[],
};
