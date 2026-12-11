import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EXPERTISE_LIST } from "@/data/expertise";
import { GsapReveal } from "@/components/motion/GsapScrollStage";
import { ClosingCtaSection } from "@/components/home/ClosingCtaSection";

export const metadata: Metadata = {
  title: "Expertise",
  description:
    "Six integrated disciplines under MONOLITH: Architecture & Design, Construction, Interior Design, Structural Engineering, Renovation, and Project Management.",
};

export default function ExpertiseIndexPage() {
  return (
    <>
      <section className="bg-ivory pt-32 pb-16 md:pt-40 md:pb-24 border-b border-hairline architectural-grid-bg">
        <div className="editorial-container">
          <GsapReveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-5">
              <p className="eyebrow">01 / Integrated Disciplines</p>
              <h1 className="font-editorial text-5xl sm:text-6xl lg:text-[4.75rem] font-light leading-[0.98] tracking-[-0.02em] text-charcoal">
                Six disciplines. One continuous responsibility.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm sm:text-base leading-relaxed text-muted">
                Each service operates as a specialized studio within MONOLITH—connected through shared drawings, shared engineering models, and unified field execution.
              </p>
            </div>
          </GsapReveal>
        </div>
      </section>

      {/* Alternating Asymmetric Editorial Service Plates */}
      <section className="bg-ivory py-16 md:py-24 border-b border-hairline">
        <div className="editorial-container space-y-20 md:space-y-28">
          {EXPERTISE_LIST.map((service, idx) => {
            const imageFirst = idx % 2 === 0;
            return (
              <GsapReveal key={service.slug}>
                <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pb-16 md:pb-20 border-b border-hairline last:border-b-0 last:pb-0">
                  <div
                    className={`lg:col-span-7 ${
                      imageFirst ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <Link
                      href={`/expertise/${service.slug}`}
                      className="group block relative aspect-[16/10] w-full overflow-hidden bg-limestone"
                    >
                      <Image
                        src={service.heroImage}
                        alt={service.heroAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </Link>
                  </div>

                  <div
                    className={`lg:col-span-5 space-y-6 ${
                      imageFirst ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="flex items-center justify-between font-technical text-[11px] tracking-[0.18em] uppercase text-stone border-b border-hairline pb-3">
                      <span className="text-terracotta">Discipline {service.index}</span>
                      <span>{service.narrativeTone}</span>
                    </div>

                    <h2 className="font-editorial text-4xl sm:text-5xl font-light text-charcoal">
                      <Link
                        href={`/expertise/${service.slug}`}
                        className="hover:text-terracotta transition-colors"
                      >
                        {service.title}
                      </Link>
                    </h2>

                    <p className="text-base leading-relaxed text-muted">
                      {service.introduction[0]}
                    </p>

                    <div className="grid grid-cols-2 gap-x-4 gap-y-2 pt-2">
                      {service.covers.slice(0, 4).map((cov) => (
                        <p
                          key={cov.title}
                          className="text-xs text-charcoal/85 border-l border-terracotta/50 pl-2.5 py-0.5"
                        >
                          {cov.title}
                        </p>
                      ))}
                    </div>

                    <div className="pt-2">
                      <Link
                        href={`/expertise/${service.slug}`}
                        className="inline-flex items-center gap-2 px-5 py-3 border border-charcoal text-charcoal hover:bg-charcoal hover:text-ivory font-technical text-[11px] tracking-[0.16em] uppercase transition-colors"
                      >
                        <span>Explore {service.shortTitle}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </GsapReveal>
            );
          })}
        </div>
      </section>

      <ClosingCtaSection
        eyebrow="02 / Tailored Scope"
        headline="Need architectural clarity or full design–build delivery?"
        description="Commission individual disciplines or engage MONOLITH from initial feasibility through handover."
      />
    </>
  );
}
