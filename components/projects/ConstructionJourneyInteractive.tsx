"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ConstructionStageItem } from "@/data/projects";

export function ConstructionJourneyInteractive({
  stages,
  title = "Construction Journey",
}: {
  stages: ConstructionStageItem[];
  title?: string;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = stages[activeIdx];
  const progressPercent = Math.round(((activeIdx + 1) / stages.length) * 100);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/15 pb-6">
        <div className="space-y-2">
          <p className="font-technical text-[11px] tracking-[0.18em] uppercase text-terracotta">
            Interactive Sequence
          </p>
          <h2 className="font-editorial text-4xl sm:text-5xl font-light text-ivory">
            {title}
          </h2>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="font-technical text-[10px] tracking-[0.16em] uppercase text-white/50">
              Phase Progress
            </p>
            <p className="font-technical text-sm text-ivory">
              Stage {current.stageNumber} / {String(stages.length).padStart(2, "0")} ({progressPercent}%)
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveIdx((prev) => Math.max(0, prev - 1))}
              disabled={activeIdx === 0}
              aria-label="Previous construction stage"
              className="inline-flex items-center justify-center w-10 h-10 border border-white/25 text-ivory hover:bg-white/10 disabled:opacity-35 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setActiveIdx((prev) => Math.min(stages.length - 1, prev + 1))}
              disabled={activeIdx === stages.length - 1}
              aria-label="Next construction stage"
              className="inline-flex items-center justify-center w-10 h-10 border border-white/25 text-ivory hover:bg-white/10 disabled:opacity-35 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Progress rail */}
      <div className="w-full h-[2px] bg-white/15 overflow-hidden">
        <div
          className="h-full bg-terracotta transition-all duration-500"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Stage selector pills */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {stages.map((stage, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={stage.stageNumber}
              type="button"
              onClick={() => setActiveIdx(idx)}
              aria-pressed={active}
              className={`text-left p-4 border transition-colors ${
                active
                  ? "border-terracotta bg-white/8 text-ivory"
                  : "border-white/15 text-white/65 hover:border-white/35 hover:text-ivory"
              }`}
            >
              <p className="font-technical text-[10px] tracking-[0.16em] uppercase text-terracotta">
                Stage {stage.stageNumber} · {stage.timeframe}
              </p>
              <p className="mt-1.5 font-editorial text-xl font-light">{stage.title}</p>
            </button>
          );
        })}
      </div>

      {/* Active Stage Viewer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-2">
        <div className="lg:col-span-7 relative aspect-[16/10] w-full overflow-hidden bg-charcoal border border-white/15">
          <Image
            key={current.image}
            src={current.image}
            alt={current.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 58vw"
            className="object-cover"
          />
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <span className="font-technical text-[11px] tracking-[0.18em] uppercase text-terracotta">
              {current.timeframe}
            </span>
            <h3 className="font-editorial text-3xl sm:text-4xl font-light text-ivory">
              {current.title}
            </h3>
          </div>

          <p className="text-base leading-relaxed text-white/80">{current.summary}</p>

          <div className="border-t border-white/15 pt-5 space-y-2">
            <p className="font-technical text-[10px] tracking-[0.16em] uppercase text-white/45">
              Technical Field Note
            </p>
            <p className="font-technical text-xs leading-relaxed text-ivory/90">
              {current.technicalDetail}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
