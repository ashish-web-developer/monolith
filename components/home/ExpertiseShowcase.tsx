"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EXPERTISE_LIST } from "@/data/expertise";
import { GsapReveal } from "@/components/motion/GsapScrollStage";

export function ExpertiseShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = EXPERTISE_LIST[activeIndex];

  return (
    <section
      aria-labelledby="expertise-heading"
      className="bg-limestone py-20 md:py-32 border-b border-hairline"
    >
      <div className="editorial-container">
        <GsapReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-strong">
          <div className="space-y-4">
            <p className="eyebrow">03 / Our Expertise</p>
            <h2
              id="expertise-heading"
              className="font-editorial text-4xl sm:text-5xl lg:text-[3.5rem] font-light leading-[1.04] tracking-[-0.015em] text-charcoal"
            >
              From vision to reality.
            </h2>
          </div>

          <Link
            href="/expertise"
            className="inline-flex items-center gap-2 font-technical text-[11px] tracking-[0.18em] uppercase text-charcoal hover:text-terracotta transition-colors"
          >
            <span>All Six Disciplines</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </GsapReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-10 lg:pt-14 items-start">
          {/* Interactive Editorial Ledger */}
          <div className="lg:col-span-7 divide-y divide-hairline border-b border-hairline">
            {EXPERTISE_LIST.map((service, index) => {
              const isActive = index === activeIndex;
              return (
                <div
                  key={service.slug}
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  className={`group py-6 md:py-7 transition-colors ${
                    isActive ? "bg-ivory/55 px-4 -mx-4" : ""
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <Link
                      href={`/expertise/${service.slug}`}
                      className="flex-1 space-y-2 focus:outline-none"
                    >
                      <div className="flex items-baseline gap-4">
                        <span
                          className={`font-technical text-xs tracking-[0.16em] ${
                            isActive ? "text-terracotta" : "text-stone"
                          }`}
                        >
                          {service.index}
                        </span>
                        <h3 className="font-editorial text-2xl sm:text-3xl font-normal text-charcoal group-hover:text-terracotta transition-colors">
                          {service.title}
                        </h3>
                      </div>
                      <p className="text-sm leading-relaxed text-muted pl-8 max-w-xl">
                        {service.summary}
                      </p>
                    </Link>

                    <Link
                      href={`/expertise/${service.slug}`}
                      aria-label={`Explore ${service.title}`}
                      className="mt-1 inline-flex items-center justify-center w-9 h-9 border border-hairline group-hover:border-terracotta group-hover:bg-terracotta group-hover:text-ivory transition-colors shrink-0"
                    >
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>

                  {/* Mobile-only inline visual so mobile gets every discipline image */}
                  <div className="mt-4 pl-8 lg:hidden">
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-travertine">
                      <Image
                        src={service.heroImage}
                        alt={service.heroAlt}
                        fill
                        sizes="100vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Desktop Sticky Architectural Plate */}
          <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28">
            <div className="bg-ivory p-4 border border-hairline">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-travertine">
                <Image
                  key={activeService.slug}
                  src={activeService.heroImage}
                  alt={activeService.heroAlt}
                  fill
                  sizes="40vw"
                  className="object-cover transition-opacity duration-500"
                />
              </div>
              <div className="pt-5 pb-2 px-1 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-technical text-[11px] tracking-[0.18em] uppercase text-terracotta">
                    Discipline {activeService.index}
                  </span>
                  <span className="font-technical text-[11px] tracking-[0.12em] text-stone">
                    {activeService.narrativeTone}
                  </span>
                </div>
                <p className="font-editorial text-2xl text-charcoal">
                  {activeService.tagline}
                </p>
                <div className="pt-2">
                  <Link
                    href={`/expertise/${activeService.slug}`}
                    className="inline-flex items-center gap-2 font-technical text-[11px] tracking-[0.16em] uppercase text-charcoal hover:text-terracotta transition-colors"
                  >
                    <span>Explore {activeService.shortTitle} Scope</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
