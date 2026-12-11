"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ArrowRight, ArrowDown } from "lucide-react";
import { SITE_INFO } from "@/data/site";

export function HeroThreshold() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(
        "[data-hero-media]",
        { scale: 1.08 },
        { scale: 1.0, duration: 1.8, ease: "power2.out" },
        0
      )
        .fromTo(
          "[data-hero-stagger]",
          { y: 26, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.1 },
          0.18
        );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      aria-label="The Threshold — Studio Introduction"
      className="relative min-h-[92vh] lg:min-h-screen w-full flex flex-col justify-end overflow-hidden bg-obsidian text-ivory"
    >
      {/* Background architectural hero visual */}
      <div className="absolute inset-0 z-0">
        <div data-hero-media className="relative w-full h-full">
          <Image
            src="/images/hero-threshold.jpg"
            alt="Cantilevered board-formed concrete and limestone architectural pavilion over a reflecting pool at dusk"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        {/* Subtle directional scrims preserving light and shadow */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/35 to-obsidian/30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-obsidian/55 via-transparent to-transparent"
        />
      </div>

      {/* Architectural datum bar */}
      <div className="relative z-10 editorial-container pt-28 pb-12 md:pb-16 lg:pb-20">
        <div
          data-hero-stagger
          className="flex flex-wrap items-center justify-between gap-4 border-b border-white/20 pb-4 mb-8 md:mb-12"
        >
          <span className="font-technical text-[11px] tracking-[0.2em] uppercase text-ivory/75">
            01 — The Threshold
          </span>
          <span className="font-technical text-[11px] tracking-[0.18em] uppercase text-ivory/65">
            Architecture · Engineering · Construction
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-8">
            <h1
              data-hero-stagger
              className="font-editorial font-light tracking-[-0.02em] leading-[0.95] text-[clamp(2.65rem,6.1vw,6.1rem)] text-ivory max-w-[16ch]"
            >
              {SITE_INFO.heroHeadline}
            </h1>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <p
              data-hero-stagger
              className="text-sm md:text-base leading-relaxed text-ivory/85 max-w-md"
            >
              {SITE_INFO.heroIntro}
            </p>

            <div data-hero-stagger className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-terracotta hover:bg-terracotta-dark text-ivory font-technical text-[11px] tracking-[0.16em] uppercase transition-colors"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/expertise"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-ivory/40 hover:bg-ivory hover:text-obsidian text-ivory font-technical text-[11px] tracking-[0.16em] uppercase transition-colors"
              >
                <span>Explore Expertise</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Subtle scroll indicator */}
        <div
          data-hero-stagger
          className="mt-10 md:mt-14 flex items-center justify-between text-ivory/65"
        >
          <span className="font-technical text-[10px] tracking-[0.2em] uppercase">
            {SITE_INFO.tagline}
          </span>
          <a
            href="#philosophy"
            className="inline-flex items-center gap-2.5 font-technical text-[10px] tracking-[0.2em] uppercase hover:text-ivory transition-colors"
          >
            <span>Scroll</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
