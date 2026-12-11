import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GsapParallaxFrame, GsapReveal } from "@/components/motion/GsapScrollStage";
import { STUDIO_DATA } from "@/data/studio";

export function PhilosophySection() {
  return (
    <section
      id="philosophy"
      aria-labelledby="philosophy-heading"
      className="bg-ivory py-20 md:py-32 border-b border-hairline"
    >
      <div className="editorial-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Asymmetric Portrait Photography Plate */}
          <div className="lg:col-span-5">
            <GsapReveal>
              <GsapParallaxFrame className="relative aspect-[3/4] w-full bg-limestone">
                <Image
                  src="/images/studio-philosophy.jpg"
                  alt="Monolithic architectural gallery threshold illuminated by a narrow diagonal beam of natural daylight"
                  fill
                  data-parallax-media
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </GsapParallaxFrame>
              <div className="mt-4 flex items-center justify-between text-xs text-muted border-t border-hairline pt-3">
                <span className="font-technical text-[10px] tracking-[0.16em] uppercase">
                  Study 02 — Daylight &amp; Mass
                </span>
                <span className="font-technical text-[10px] tracking-[0.12em]">
                  Honed Limestone · Oak
                </span>
              </div>
            </GsapReveal>
          </div>

          {/* Editorial Statement & Studio Pillars */}
          <div className="lg:col-span-6 lg:col-start-7 flex flex-col justify-between space-y-10 lg:pt-6">
            <GsapReveal className="space-y-6">
              <p className="eyebrow">02 / Our Philosophy</p>
              <h2
                id="philosophy-heading"
                className="font-editorial text-4xl sm:text-5xl lg:text-[3.5rem] font-light leading-[1.04] tracking-[-0.015em] text-charcoal"
              >
                {STUDIO_DATA.philosophy.headline}
              </h2>
              <div className="space-y-4 text-base md:text-[1.0625rem] leading-[1.75] text-muted max-w-[58ch]">
                {STUDIO_DATA.philosophy.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </GsapReveal>

            <GsapReveal delay={0.12} className="border-t border-hairline pt-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {STUDIO_DATA.principles.slice(0, 2).map((item) => (
                  <div key={item.index} className="space-y-2">
                    <p className="font-technical text-[11px] tracking-[0.16em] text-terracotta">
                      {item.index} — {item.title}
                    </p>
                    <p className="text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  href="/studio"
                  className="group inline-flex items-center gap-2 font-technical text-[11px] tracking-[0.18em] uppercase text-charcoal hover:text-terracotta transition-colors"
                >
                  <span>Read Studio Manifesto</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </GsapReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
