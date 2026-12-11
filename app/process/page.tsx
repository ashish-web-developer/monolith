import type { Metadata } from "next";
import Image from "next/image";
import { PROCESS_STAGES } from "@/data/process";
import { GsapReveal } from "@/components/motion/GsapScrollStage";
import { ProcessTimelineInteractive } from "@/components/process/ProcessTimelineInteractive";
import { BuildingAnatomySection } from "@/components/interactive/BuildingAnatomySection";
import { ClosingCtaSection } from "@/components/home/ClosingCtaSection";

export const metadata: Metadata = {
  title: "Process",
  description:
    "Explore MONOLITH's five-stage project lifecycle from Discovery & Consultation through Inspection & Handover, plus the interactive 3D Building Anatomy explorer.",
};

export default function ProcessPage() {
  return (
    <>
      {/* Editorial Masthead */}
      <section className="bg-ivory pt-32 pb-16 md:pt-40 md:pb-20 border-b border-hairline architectural-grid-bg">
        <div className="editorial-container">
          <GsapReveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-5">
              <p className="eyebrow">01 / Integrated Delivery Lifecycle</p>
              <h1 className="font-editorial text-5xl sm:text-6xl lg:text-[4.75rem] font-light leading-[0.98] tracking-[-0.02em] text-charcoal">
                Every great structure begins with a process.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm sm:text-base leading-relaxed text-muted">
                Five disciplined stages connect early site discovery, schematic architecture, structural engineering, field execution, and final handover under one roof.
              </p>
            </div>
          </GsapReveal>
        </div>
      </section>

      {/* Interactive 5-Stage Explorer */}
      <section className="bg-ivory py-16 md:py-24 border-b border-hairline">
        <div className="editorial-container">
          <ProcessTimelineInteractive />
        </div>
      </section>

      {/* Signature Interaction 01 — Three.js Building Anatomy */}
      <BuildingAnatomySection />

      {/* Complete 5-Stage Editorial Reference Ledger */}
      <section className="bg-ivory py-20 md:py-28 border-b border-hairline">
        <div className="editorial-container space-y-16">
          <GsapReveal className="space-y-3 pb-10 border-b border-hairline">
            <p className="eyebrow">03 / Complete Stage Ledger</p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-light text-charcoal">
              Roles, contributions, and gate approvals.
            </h2>
          </GsapReveal>

          <div className="space-y-16">
            {PROCESS_STAGES.map((stage) => (
              <GsapReveal
                key={stage.slug}
                className="scroll-mt-28 pb-16 border-b border-hairline last:border-b-0 last:pb-0"
              >
                <article
                  id={stage.slug}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
                >
                  <div className="lg:col-span-4 space-y-4">
                    <div className="flex items-center justify-between font-technical text-[11px] tracking-[0.16em] uppercase">
                      <span className="text-terracotta">Stage {stage.number}</span>
                      <span className="text-stone">{stage.durationHint}</span>
                    </div>
                    <h3 className="font-editorial text-3xl sm:text-4xl font-light text-charcoal">
                      {stage.title}
                    </h3>
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-limestone border border-hairline">
                      <Image
                        src={stage.image}
                        alt={stage.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8 pt-2">
                    <div className="space-y-2">
                      <p className="font-technical text-[10px] tracking-[0.16em] uppercase text-stone">
                        What Happens
                      </p>
                      <p className="text-sm leading-relaxed text-muted">{stage.whatHappens}</p>
                    </div>
                    <div className="space-y-2">
                      <p className="font-technical text-[10px] tracking-[0.16em] uppercase text-stone">
                        Why It Matters
                      </p>
                      <p className="text-sm leading-relaxed text-muted">{stage.whyItMatters}</p>
                    </div>
                    <div className="space-y-2">
                      <p className="font-technical text-[10px] tracking-[0.16em] uppercase text-stone">
                        Studio Responsibilities
                      </p>
                      <ul className="space-y-1.5 text-sm text-charcoal">
                        {stage.studioActions.map((a) => (
                          <li key={a}>— {a}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="space-y-2">
                      <p className="font-technical text-[10px] tracking-[0.16em] uppercase text-stone">
                        Deliverables &amp; Next Gate
                      </p>
                      <ul className="space-y-1.5 text-sm text-charcoal mb-3">
                        {stage.deliverables.map((d) => (
                          <li key={d}>• {d}</li>
                        ))}
                      </ul>
                      <p className="text-xs leading-relaxed text-muted border-t border-hairline pt-2.5">
                        {stage.whatsNext}
                      </p>
                    </div>
                  </div>
                </article>
              </GsapReveal>
            ))}
          </div>
        </div>
      </section>

      <ClosingCtaSection
        eyebrow="04 / Start at Stage 01"
        headline="Ready to evaluate your site?"
        description="Book a Stage 01 Discovery & Consultation session to test spatial feasibility, timeline, and budget parameters."
      />
    </>
  );
}
