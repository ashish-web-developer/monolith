"use client";

import { useState } from "react";
import Image from "next/image";
import { Sun, Cloud, ZoomIn, ZoomOut } from "lucide-react";
import type { MaterialProfile } from "@/data/materials";

export function MaterialExplorerInteractive({
  materials,
}: {
  materials: MaterialProfile[];
}) {
  const [selectedId, setSelectedId] = useState(materials[0].id);
  const [lighting, setLighting] = useState<"daylight" | "overcast">("daylight");
  const [macroZoom, setMacroZoom] = useState(false);

  const selected = materials.find((m) => m.id === selectedId) ?? materials[0];

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-hairline pb-6">
        <div className="space-y-2">
          <p className="eyebrow">Signature Experience 03 — Material Explorer</p>
          <h2 className="font-editorial text-4xl sm:text-5xl font-light text-charcoal">
            Tactile surface &amp; tectonic study.
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() =>
              setLighting((prev) => (prev === "daylight" ? "overcast" : "daylight"))
            }
            aria-pressed={lighting === "overcast"}
            className="inline-flex items-center gap-2 px-3.5 py-2 border border-hairline bg-ivory hover:border-charcoal font-technical text-[10px] tracking-[0.15em] uppercase text-charcoal transition-colors"
          >
            {lighting === "daylight" ? (
              <>
                <Sun className="w-3.5 h-3.5 text-terracotta" aria-hidden="true" />
                <span>Raking Sun</span>
              </>
            ) : (
              <>
                <Cloud className="w-3.5 h-3.5 text-stone" aria-hidden="true" />
                <span>Soft Overcast</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMacroZoom((prev) => !prev)}
            aria-pressed={macroZoom}
            className="inline-flex items-center gap-2 px-3.5 py-2 border border-hairline bg-ivory hover:border-charcoal font-technical text-[10px] tracking-[0.15em] uppercase text-charcoal transition-colors"
          >
            {macroZoom ? (
              <>
                <ZoomOut className="w-3.5 h-3.5 text-terracotta" aria-hidden="true" />
                <span>Standard Framing</span>
              </>
            ) : (
              <>
                <ZoomIn className="w-3.5 h-3.5 text-charcoal" aria-hidden="true" />
                <span>Inspect Grain</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Material Swatch Selector */}
      <div
        role="tablist"
        aria-label="Select architectural material"
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3"
      >
        {materials.map((mat) => {
          const active = mat.id === selected.id;
          return (
            <button
              key={mat.id}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => setSelectedId(mat.id)}
              className={`text-left p-4 border transition-colors ${
                active
                  ? "bg-obsidian text-ivory border-obsidian"
                  : "bg-ivory text-charcoal border-hairline hover:border-charcoal"
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span
                  className={`font-technical text-[10px] tracking-[0.16em] ${
                    active ? "text-terracotta" : "text-stone"
                  }`}
                >
                  {mat.index}
                </span>
                <span
                  aria-hidden="true"
                  className="w-4 h-4 border border-white/25"
                  style={{ backgroundColor: mat.swatchHex }}
                />
              </div>
              <p className="font-editorial text-xl font-normal">{mat.name}</p>
            </button>
          );
        })}
      </div>

      {/* Selected Material Inspection Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start bg-limestone p-6 sm:p-10 border border-hairline">
        <div className="lg:col-span-6 space-y-3">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-ivory border border-hairline">
            <Image
              key={selected.image}
              src={selected.image}
              alt={selected.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className={`object-cover transition-all duration-700 ${
                macroZoom ? "scale-125" : "scale-100"
              } ${
                lighting === "overcast"
                  ? "saturate-75 contrast-90 brightness-105"
                  : "contrast-105"
              }`}
            />
          </div>
          <div className="flex items-center justify-between font-technical text-[10px] tracking-[0.15em] uppercase text-stone">
            <span>{selected.originCategory}</span>
            <span>
              {lighting === "daylight" ? "Warm Raking Light" : "Cool Diffused Daylight"}
            </span>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <p className="font-technical text-[11px] tracking-[0.16em] uppercase text-terracotta">
              Material {selected.index} — {selected.subtitle}
            </p>
            <h3 className="font-editorial text-4xl font-light text-charcoal">
              {selected.name}
            </h3>
            <p className="text-sm sm:text-base leading-relaxed text-muted pt-1">
              {selected.description}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-strong pt-5">
            {selected.properties.map((prop) => (
              <div key={prop.label} className="space-y-1">
                <p className="font-technical text-[10px] tracking-[0.14em] uppercase text-stone">
                  {prop.label}
                </p>
                <p className="text-xs sm:text-sm text-charcoal leading-relaxed">
                  {prop.value}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t border-strong pt-5 space-y-2">
            <p className="font-technical text-[10px] tracking-[0.14em] uppercase text-stone">
              Primary Architectural Applications
            </p>
            <ul className="space-y-1.5 text-sm text-charcoal/90">
              {selected.applications.map((app) => (
                <li key={app} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-terracotta mt-2 shrink-0" aria-hidden="true" />
                  <span>{app}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
