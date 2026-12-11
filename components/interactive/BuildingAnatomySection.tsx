"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { Layers, Box } from "lucide-react";
import type { AnatomyLayerId } from "./BuildingAnatomyCanvas";

const BuildingAnatomyCanvas = dynamic(() => import("./BuildingAnatomyCanvas"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[380px] sm:h-[460px] lg:h-[520px] bg-obsidian flex items-center justify-center border border-white/15">
      <p className="font-technical text-xs tracking-[0.16em] uppercase text-white/60">
        Initializing Structural Model…
      </p>
    </div>
  ),
});

interface AnatomyLayerSpec {
  id: AnatomyLayerId;
  index: string;
  name: string;
  role: string;
  description: string;
  specNote: string;
}

const ANATOMY_LAYERS: AnatomyLayerSpec[] = [
  {
    id: "foundation",
    index: "01",
    name: "Foundation",
    role: "Substructure & Earth Bearing",
    description:
      "Drilled micropiles, reinforced concrete perimeter strip footings, sub-slab vapor retarders, and crystalline waterproofing transfer gravity and uplift safely to bedrock.",
    specNote: "Geotechnical bearing verification · Blind-side waterproofing membrane",
  },
  {
    id: "structure",
    index: "02",
    name: "Structural Framework",
    role: "Primary Load & Cantilever Core",
    description:
      "Cast-in-place architectural concrete shear walls, slender structural steel columns, and post-tensioned floor/roof slabs establish clear spans and seismic resilience.",
    specNote: "Pre-cambered soffit geometry · Structural thermal break outriggers",
  },
  {
    id: "envelope",
    index: "03",
    name: "Walls & Envelope",
    role: "Weather & Thermal Boundary",
    description:
      "Ventilated Jura limestone rainscreen walls, continuous mineral-wool thermal insulation, airtight membranes, and recessed low-iron structural glazing seal the interior climate.",
    specNote: "Uninterrupted insulation loop · Flush thermally broken window tracks",
  },
  {
    id: "services",
    index: "04",
    name: "Building Services",
    role: "Concealed MEP & Comfort Systems",
    description:
      "Pre-slab hydronic radiant loops, vertical utility risers inside thickened cores, acoustic displacement ventilation trunks, and low-voltage lighting drivers.",
    specNote: "BIM pre-pour sleeve coordination · Isolated low-noise air handling",
  },
  {
    id: "interiors",
    index: "05",
    name: "Interior Finishes",
    role: "Joinery, Stone & Acoustic Craft",
    description:
      "Smoked European oak architectural partitions, honed stone kitchen plinths, folded steel stairs, and 10mm shadow-gap plaster reveals define human touch and proportion.",
    specNote: "10mm perimeter shadow gaps · Shop-fitted millwork tolerances",
  },
  {
    id: "complete",
    index: "06",
    name: "Final Architecture",
    role: "Integrated Spatial Whole",
    description:
      "All five preceding layers lock into one calm tectonic organism—tested via envelope commissioning, lighting scene calibration, and final architectural walkthrough.",
    specNote: "Full commissioning audit · As-built digital building dossier",
  },
];

export function BuildingAnatomySection() {
  const [activeLayer, setActiveLayer] = useState<AnatomyLayerId>("complete");
  const [exploded, setExploded] = useState(true);

  const selectedSpec =
    ANATOMY_LAYERS.find((layer) => layer.id === activeLayer) ?? ANATOMY_LAYERS[5];

  return (
    <section
      aria-labelledby="building-anatomy-heading"
      className="bg-obsidian text-ivory py-20 md:py-28 border-b border-white/10"
    >
      <div className="editorial-container space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/15 pb-8">
          <div className="space-y-3">
            <p className="font-technical text-[11px] tracking-[0.18em] uppercase text-terracotta">
              Signature Experience 01 — Building Anatomy
            </p>
            <h2
              id="building-anatomy-heading"
              className="font-editorial text-4xl sm:text-5xl font-light text-ivory"
            >
              Inspect every architectural layer.
            </h2>
            <p className="text-sm sm:text-base text-white/70 max-w-2xl">
              Select a structural layer below or drag the 3D pavilion to inspect how foundation, frame, envelope, services, and interior finishes interlock.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setExploded((prev) => !prev)}
              aria-pressed={exploded}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-white/25 hover:border-terracotta font-technical text-[11px] tracking-[0.16em] uppercase text-ivory transition-colors"
            >
              {exploded ? (
                <>
                  <Box className="w-3.5 h-3.5 text-terracotta" aria-hidden="true" />
                  <span>Collapse to Assembled Form</span>
                </>
              ) : (
                <>
                  <Layers className="w-3.5 h-3.5 text-terracotta" aria-hidden="true" />
                  <span>Explode Architectural Layers</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Three.js Canvas */}
          <div className="lg:col-span-7 border border-white/15 bg-obsidian relative">
            <BuildingAnatomyCanvas activeLayer={activeLayer} exploded={exploded} />
            <div className="px-4 py-3 border-t border-white/15 flex flex-wrap items-center justify-between gap-2 text-[10px] font-technical tracking-[0.15em] uppercase text-white/55">
              <span>Drag horizontally to orbit pavilion</span>
              <span>
                Active Layer: {selectedSpec.index} · {selectedSpec.name}
              </span>
            </div>
          </div>

          {/* Layer Selector & Technical Specification */}
          <div className="lg:col-span-5 space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2.5">
              {ANATOMY_LAYERS.map((layer) => {
                const isSelected = layer.id === activeLayer;
                return (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => setActiveLayer(layer.id)}
                    aria-pressed={isSelected}
                    className={`text-left p-3.5 border transition-colors ${
                      isSelected
                        ? "border-terracotta bg-white/10 text-ivory"
                        : "border-white/15 text-white/70 hover:border-white/35 hover:text-ivory"
                    }`}
                  >
                    <p className="font-technical text-[10px] tracking-[0.16em] text-terracotta">
                      {layer.index}
                    </p>
                    <p className="mt-1 font-editorial text-lg font-light">{layer.name}</p>
                  </button>
                );
              })}
            </div>

            <div className="border border-white/15 p-6 space-y-4 bg-white/[0.03]">
              <div className="flex items-center justify-between font-technical text-[10px] tracking-[0.16em] uppercase text-terracotta">
                <span>Layer {selectedSpec.index}</span>
                <span className="text-white/55">{selectedSpec.role}</span>
              </div>
              <h3 className="font-editorial text-3xl font-light text-ivory">
                {selectedSpec.name}
              </h3>
              <p className="text-sm leading-relaxed text-white/80">
                {selectedSpec.description}
              </p>
              <p className="pt-3 border-t border-white/15 font-technical text-[11px] text-white/65">
                {selectedSpec.specNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
