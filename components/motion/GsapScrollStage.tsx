"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface GsapRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

export function GsapReveal({
  children,
  className = "",
  delay = 0,
  yOffset = 28,
}: GsapRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      gsap.set(el, { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y: yOffset },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [delay, yOffset]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

interface GsapParallaxImageProps {
  children: ReactNode;
  className?: string;
}

export function GsapParallaxFrame({ children, className = "" }: GsapParallaxImageProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isSmallScreen = window.matchMedia("(max-width: 767px)").matches;
    if (prefersReduced || isSmallScreen) return;

    const target = wrapper.querySelector("[data-parallax-media]");
    if (!target) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        target,
        { scale: 1.07, yPercent: -3 },
        {
          scale: 1.07,
          yPercent: 3,
          ease: "none",
          scrollTrigger: {
            trigger: wrapper,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, wrapper);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapperRef} className={`overflow-hidden ${className}`}>
      {children}
    </div>
  );
}
