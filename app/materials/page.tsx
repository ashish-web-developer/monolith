import type { Metadata } from "next";
import Image from "next/image";
import { MATERIALS_DATA, ENGINEERING_SYSTEMS } from "@/data/materials";
import { GsapParallaxFrame, GsapReveal } from "@/components/motion/GsapScrollStage";
import { MaterialExplorerInteractive } from "@/components/materials/MaterialExplorerInteractive";
import { ClosingCtaSection } from "@/components/home/ClosingCtaSection";

export const metadata: Metadata = {
  title: "Materials & Engineering",
  description:
    "Explore concrete, natural stone, timber, low-iron glass, and structural steel alongside MONOLITH's structural systems and building envelope philosophy.",
};

export default function MaterialsPage() {
  return (
    <>
      {/* Material Philosophy Masthead */}
      <section className="bg-ivory pt-32 pb-16 md:pt-40 md:pb-24 border-b border-hairline architectural-grid-bg">
        <div className="editorial-container">
          <GsapReveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-5">
              <p className="eyebrow">01 / Material Philosophy</p>
              <h1 className="font-editorial text-5xl sm:text-6xl lg:text-[4.75rem] font-light leading-[0.98] tracking-[-0.02em] text-charcoal">
                The science behind the form.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm sm:text-base leading-relaxed text-muted">
                We work with a restrained palette of honest mineral, timber, and metallic assemblies chosen for structural clarity, hygrothermal performance, and dignified aging.
              </p>
            </div>
          </GsapReveal>
        </div>
      </section>

      {/* Interactive Material Explorer */}
      <section className="bg-ivory py-16 md:py-24 border-b border-hairline">
        <div className="editorial-container">
          <MaterialExplorerInteractive materials={MATERIALS_DATA} />
        </div>
      </section>

      {/* Individual Material Essays */}
      <section className="bg-ivory py-20 md:py-28 border-b border-hairline">
        <div className="editorial-container space-y-24">
          {MATERIALS_DATA.map((material, idx) => {
            const reverse = idx % 2 === 1;
            return (
              <GsapReveal key={material.id}>
                <article
                  id={material.id}
                  className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start pb-20 border-b border-hairline last:border-b-0 last:pb-0"
                >
                  <div className={`lg:col-span-6 ${reverse ? "lg:order-2" : "lg:order-1"}`}>
                    <GsapParallaxFrame className="relative aspect-[4/3] w-full bg-limestone border border-hairline">
                      <Image
                        src={material.image}
                        alt={material.imageAlt}
                        fill
                        data-parallax-media
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </GsapParallaxFrame>
                  </div>

                  <div
                    className={`lg:col-span-6 space-y-6 ${
                      reverse ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <div className="flex items-center justify-between border-b border-hairline pb-3 font-technical text-[11px] tracking-[0.16em] uppercase text-stone">
                      <span className="text-terracotta">Material {material.index}</span>
                      <span>{material.originCategory}</span>
                    </div>

                    <div className="space-y-2">
                      <h2 className="font-editorial text-4xl sm:text-5xl font-light text-charcoal">
                        {material.name}
                      </h2>
                      <p className="font-editorial italic text-xl text-muted">
                        {material.subtitle}
                      </p>
                    </div>

                    <p className="text-base leading-relaxed text-muted">
                      {material.description}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                      <div className="space-y-2">
                        <h3 className="font-technical text-[10px] tracking-[0.16em] uppercase text-charcoal">
                          Architectural Applications
                        </h3>
                        <ul className="space-y-1.5 text-sm text-charcoal/90">
                          {material.applications.map((app) => (
                            <li key={app}>— {app}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-2">
                        <h3 className="font-technical text-[10px] tracking-[0.16em] uppercase text-charcoal">
                          Design Considerations
                        </h3>
                        <ul className="space-y-1.5 text-sm text-muted">
                          {material.designConsiderations.map((note) => (
                            <li key={note}>• {note}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </article>
              </GsapReveal>
            );
          })}
        </div>
      </section>

      {/* Structural Systems, Envelope & Responsible Stewardship */}
      <section className="bg-obsidian text-ivory py-20 md:py-28 border-b border-white/10">
        <div className="editorial-container space-y-14">
          <GsapReveal className="space-y-3 max-w-3xl">
            <p className="font-technical text-[11px] tracking-[0.18em] uppercase text-terracotta">
              03 / Engineering &amp; Material Selection
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-light text-ivory">
              How materials become enduring systems.
            </h2>
          </GsapReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-white/15 pt-10">
            {ENGINEERING_SYSTEMS.map((sys, idx) => (
              <GsapReveal key={sys.title} delay={idx * 0.06} className="space-y-3">
                <p className="font-technical text-[11px] tracking-[0.16em] text-terracotta">
                  {String(idx + 1).padStart(2, "0")}
                </p>
                <h3 className="font-editorial text-3xl font-light text-ivory">
                  {sys.title}
                </h3>
                <p className="text-sm leading-relaxed text-white/75">{sys.summary}</p>
              </GsapReveal>
            ))}
          </div>

          {/* Material Selection Process */}
          <GsapReveal className="border border-white/15 p-8 md:p-10 bg-white/[0.03] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-2">
              <p className="font-technical text-[10px] tracking-[0.18em] uppercase text-terracotta">
                Selection Protocol
              </p>
              <h3 className="font-editorial text-3xl font-light text-ivory">
                Physical mockups before commitment.
              </h3>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-white/80">
              <div className="space-y-1.5">
                <p className="font-technical text-ivory">01. Studio Sample Tray</p>
                <p>Compare quarry stone, oak finishes, and patinated metals in natural daylight.</p>
              </div>
              <div className="space-y-1.5">
                <p className="font-technical text-ivory">02. Quarry &amp; Mill Vetting</p>
                <p>Verify lead times, block consistency, and regional fabrication tolerances early.</p>
              </div>
              <div className="space-y-1.5">
                <p className="font-technical text-ivory">03. On-Site Mockup</p>
                <p>Approve full-scale concrete pours and stone joints under actual site sunlight.</p>
              </div>
            </div>
          </GsapReveal>
        </div>
      </section>

      <ClosingCtaSection
        eyebrow="04 / Material Consultation"
        headline="Specify permanence from the ground up."
        description="Explore structural systems and tactile assemblies tailored to your climate and site."
      />
    </>
  );
}
