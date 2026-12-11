import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { STUDIO_DATA } from "@/data/studio";
import { SITE_INFO } from "@/data/site";
import { GsapParallaxFrame, GsapReveal } from "@/components/motion/GsapScrollStage";
import { ClosingCtaSection } from "@/components/home/ClosingCtaSection";

export const metadata: Metadata = {
  title: "Studio",
  description:
    "Inside MONOLITH — our integrated architecture, structural engineering, and construction philosophy, practice principles, and fictional leadership team.",
};

export default function StudioPage() {
  return (
    <>
      {/* Editorial Studio Masthead */}
      <section className="bg-ivory pt-32 pb-16 md:pt-40 md:pb-24 border-b border-hairline architectural-grid-bg">
        <div className="editorial-container">
          <GsapReveal className="space-y-6 max-w-4xl">
            <p className="eyebrow">01 / The Studio — {STUDIO_DATA.eyebrow}</p>
            <h1 className="font-editorial text-5xl sm:text-6xl lg:text-[4.75rem] font-light leading-[0.98] tracking-[-0.02em] text-charcoal">
              {STUDIO_DATA.headline}
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-muted max-w-2xl">
              {STUDIO_DATA.intro}
            </p>
          </GsapReveal>

          <GsapReveal delay={0.1} className="mt-14">
            <GsapParallaxFrame className="relative aspect-[16/9] w-full bg-limestone border border-hairline">
              <Image
                src="/images/studio-team.jpg"
                alt="Architects and engineers reviewing a physical architectural model inside the MONOLITH studio"
                fill
                priority
                data-parallax-media
                sizes="100vw"
                className="object-cover"
              />
            </GsapParallaxFrame>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
              <span className="font-technical text-[10px] tracking-[0.16em] uppercase">
                Studio Monograph — Portland Demonstration Atelier
              </span>
              <span className="font-technical text-[10px] tracking-[0.12em]">
                {SITE_INFO.tagline}
              </span>
            </div>
          </GsapReveal>
        </div>
      </section>

      {/* Philosophy & Architectural Thinking */}
      <section className="bg-ivory py-20 md:py-28 border-b border-hairline">
        <div className="editorial-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <GsapReveal className="lg:col-span-5 space-y-5">
              <p className="eyebrow">02 / Philosophy &amp; Thinking</p>
              <h2 className="font-editorial text-4xl sm:text-5xl font-light leading-[1.06] text-charcoal">
                {STUDIO_DATA.philosophy.headline}
              </h2>
              <div className="relative aspect-[3/4] w-full mt-6 overflow-hidden bg-limestone">
                <Image
                  src="/images/studio-philosophy.jpg"
                  alt="Natural daylight beam cutting across limestone wall and oak bench"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </GsapReveal>

            <div className="lg:col-span-6 lg:col-start-7 space-y-12">
              <GsapReveal className="space-y-5 text-base sm:text-[1.0625rem] leading-[1.8] text-muted">
                {STUDIO_DATA.philosophy.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </GsapReveal>

              <GsapReveal delay={0.1} className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8 border-t border-hairline">
                {STUDIO_DATA.principles.map((principle) => (
                  <div key={principle.index} className="space-y-2.5">
                    <p className="font-technical text-[11px] tracking-[0.16em] text-terracotta">
                      {principle.index}
                    </p>
                    <h3 className="font-editorial text-2xl font-normal text-charcoal">
                      {principle.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted">
                      {principle.description}
                    </p>
                  </div>
                ))}
              </GsapReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering & Construction Philosophy */}
      <section className="bg-obsidian text-ivory py-20 md:py-28 border-b border-white/10">
        <div className="editorial-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <GsapReveal className="lg:col-span-6 space-y-5">
              <p className="font-technical text-[11px] tracking-[0.18em] uppercase text-terracotta">
                03 / Engineering &amp; Construction Alignment
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl font-light leading-[1.06] text-ivory">
                {STUDIO_DATA.engineeringThinking.headline}
              </h2>
              <p className="text-base leading-[1.75] text-white/75 max-w-xl">
                {STUDIO_DATA.engineeringThinking.description}
              </p>
              <div className="pt-4 flex flex-wrap gap-6">
                <Link
                  href="/process"
                  className="inline-flex items-center gap-2 font-technical text-[11px] tracking-[0.18em] uppercase text-ivory hover:text-terracotta transition-colors"
                >
                  <span>Inspect Our 5-Stage Process</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/materials"
                  className="inline-flex items-center gap-2 font-technical text-[11px] tracking-[0.18em] uppercase text-white/70 hover:text-ivory transition-colors"
                >
                  <span>Materials &amp; Systems</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </GsapReveal>

            <GsapReveal delay={0.1} className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/15 border border-white/15">
              {STUDIO_DATA.engineeringThinking.metrics.map((metric) => (
                <div key={metric.label} className="bg-obsidian p-7 space-y-2">
                  <p className="font-technical text-[10px] tracking-[0.18em] uppercase text-white/50">
                    {metric.label}
                  </p>
                  <p className="font-editorial text-2xl sm:text-3xl font-light text-ivory">
                    {metric.value}
                  </p>
                </div>
              ))}
            </GsapReveal>
          </div>
        </div>
      </section>

      {/* Fictional Studio Leadership */}
      <section className="bg-ivory py-20 md:py-28 border-b border-hairline">
        <div className="editorial-container">
          <GsapReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-hairline">
            <div className="space-y-3">
              <p className="eyebrow">04 / Practice Leadership</p>
              <h2 className="font-editorial text-4xl sm:text-5xl font-light text-charcoal">
                Disciplines around one table.
              </h2>
            </div>
            <p className="text-xs font-technical tracking-[0.12em] text-stone max-w-xs">
              Fictional sample leadership profiles representing MONOLITH&apos;s integrated practice model.
            </p>
          </GsapReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pt-12">
            {STUDIO_DATA.team.map((member, idx) => (
              <GsapReveal
                key={member.id}
                delay={idx * 0.06}
                className="border-t border-charcoal/20 pt-5 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between font-technical text-[10px] tracking-[0.16em] uppercase text-terracotta">
                    <span>{String(idx + 1).padStart(2, "0")}</span>
                    <span>{member.discipline}</span>
                  </div>
                  <h3 className="font-editorial text-3xl font-normal text-charcoal">
                    {member.name}
                  </h3>
                  <p className="text-xs font-medium text-charcoal/80">{member.role}</p>
                  <p className="text-sm leading-relaxed text-muted">{member.bio}</p>
                </div>

                <div className="pt-4 border-t border-hairline">
                  <p className="font-technical text-[10px] tracking-[0.15em] uppercase text-stone mb-1">
                    Primary Focus
                  </p>
                  <p className="text-xs text-charcoal/85">{member.focus}</p>
                </div>
              </GsapReveal>
            ))}
          </div>
        </div>
      </section>

      <ClosingCtaSection
        eyebrow="05 / Studio Collaboration"
        headline="Begin a conversation with our directors."
        description="Whether you are evaluating an undeveloped site or adapting an existing structure, we bring architectural clarity and buildability analysis from the first meeting."
      />
    </>
  );
}
