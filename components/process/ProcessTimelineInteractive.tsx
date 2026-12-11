"use client";

import { useState } from "react";
import Image from "next/image";
import { PROCESS_STAGES } from "@/data/process";

export function ProcessTimelineInteractive() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = PROCESS_STAGES[activeIndex];

  return (
    <div className="space-y-12">
      {/* Interactive Stage Stepper Bar */}
      <div
        role="tablist"
        aria-label="MONOLITH five-stage lifecycle"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border border-hairline divide-y sm:divide-y-0 sm:divide-x divide-hairline bg-ivory"
      >
        {PROCESS_STAGES.map((stage, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={stage.slug}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => setActiveIndex(idx)}
              className={`text-left p-5 transition-colors ${
                active
                  ? "bg-obsidian text-ivory"
                  : "bg-ivory text-charcoal hover:bg-limestone"
              }`}
            >
              <div className="flex items-center justify-between font-technical text-[10px] tracking-[0.16em] uppercase mb-2">
                <span className={active ? "text-terracotta" : "text-stone"}>
                  Stage {stage.number}
                </span>
                <span className={active ? "text-white/55" : "text-stone"}>
                  {stage.durationHint}
                </span>
              </div>
              <p className="font-editorial text-xl font-normal leading-snug">
                {stage.title}
              </p>
            </button>
          );
        })}
      </div>

      {/* Focused Stage Deep Dive */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start bg-limestone p-6 sm:p-10 border border-hairline">
        <div className="lg:col-span-5 space-y-5">
          <div className="relative aspect-[4/3] w-full overflow-hidden bg-ivory border border-hairline">
            <Image
              key={current.image}
              src={current.image}
              alt={current.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
          <div className="space-y-2">
            <p className="font-technical text-[11px] tracking-[0.16em] uppercase text-terracotta">
              Stage {current.number} · {current.durationHint}
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-light text-charcoal">
              {current.title}
            </h2>
            <p className="font-editorial italic text-xl text-charcoal/80">
              {current.tagline}
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
          <div className="space-y-2">
            <h3 className="font-technical text-[11px] tracking-[0.16em] uppercase text-charcoal">
              What Happens
            </h3>
            <p className="text-sm leading-relaxed text-muted">{current.whatHappens}</p>
          </div>

          <div className="space-y-2">
            <h3 className="font-technical text-[11px] tracking-[0.16em] uppercase text-charcoal">
              Why It Matters
            </h3>
            <p className="text-sm leading-relaxed text-muted">{current.whyItMatters}</p>
          </div>

          <div className="space-y-2.5 border-t border-strong pt-5">
            <h3 className="font-technical text-[11px] tracking-[0.16em] uppercase text-charcoal">
              What the Studio Does
            </h3>
            <ul className="space-y-1.5 text-sm text-charcoal/90">
              {current.studioActions.map((act) => (
                <li key={act} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-terracotta mt-2 shrink-0" aria-hidden="true" />
                  <span>{act}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5 border-t border-strong pt-5">
            <h3 className="font-technical text-[11px] tracking-[0.16em] uppercase text-charcoal">
              What the Client Contributes
            </h3>
            <ul className="space-y-1.5 text-sm text-charcoal/90">
              {current.clientContributions.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-charcoal/40 mt-2 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2.5 border-t border-strong pt-5">
            <h3 className="font-technical text-[11px] tracking-[0.16em] uppercase text-charcoal">
              Deliverables Produced
            </h3>
            <ul className="space-y-1.5 text-sm text-charcoal/90">
              {current.deliverables.map((del) => (
                <li key={del} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-terracotta mt-2 shrink-0" aria-hidden="true" />
                  <span>{del}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2 border-t border-strong pt-5">
            <h3 className="font-technical text-[11px] tracking-[0.16em] uppercase text-charcoal">
              What Happens Next
            </h3>
            <p className="text-sm leading-relaxed text-muted">{current.whatsNext}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
