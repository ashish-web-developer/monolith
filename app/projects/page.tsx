import type { Metadata } from "next";
import { PROJECTS } from "@/data/projects";
import { PortfolioGrid } from "@/components/projects/PortfolioGrid";
import { GsapReveal } from "@/components/motion/GsapScrollStage";
import { ClosingCtaSection } from "@/components/home/ClosingCtaSection";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore MONOLITH's conceptual architectural portfolio across Residential, Commercial, Interior, and Renovation commissions.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="bg-ivory pt-32 pb-16 md:pt-40 md:pb-20 border-b border-hairline architectural-grid-bg">
        <div className="editorial-container">
          <GsapReveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-5">
              <p className="eyebrow">01 / Conceptual Architectural Portfolio</p>
              <h1 className="font-editorial text-5xl sm:text-6xl lg:text-[4.75rem] font-light leading-[0.98] tracking-[-0.02em] text-charcoal">
                Works shaped by terrain, light, and tectonic discipline.
              </h1>
            </div>
            <div className="lg:col-span-4 space-y-2">
              <p className="text-sm sm:text-base leading-relaxed text-muted">
                Filter across residential, commercial, interior, and adaptive renovation commissions.
              </p>
              <p className="font-technical text-[10px] tracking-[0.14em] uppercase text-stone">
                All case studies are fictional conceptual portfolio demonstrations.
              </p>
            </div>
          </GsapReveal>
        </div>
      </section>

      <section className="bg-ivory py-16 md:py-24 border-b border-hairline">
        <div className="editorial-container">
          <PortfolioGrid projects={PROJECTS} />
        </div>
      </section>

      <ClosingCtaSection
        eyebrow="02 / New Commission"
        headline="Have a site or building ready for its next chapter?"
        description="Share your project parameters with MONOLITH for a structured feasibility and design consultation."
      />
    </>
  );
}
