import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getFeaturedProjects } from "@/data/projects";
import { GsapParallaxFrame, GsapReveal } from "@/components/motion/GsapScrollStage";

export function SelectedWorksSection() {
  const featured = getFeaturedProjects();
  const [first, second, third, fourth] = featured;

  return (
    <section
      aria-labelledby="selected-works-heading"
      className="bg-ivory py-20 md:py-32 border-b border-hairline"
    >
      <div className="editorial-container">
        <GsapReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-14 border-b border-hairline">
          <div className="space-y-4">
            <p className="eyebrow">04 / Selected Works</p>
            <h2
              id="selected-works-heading"
              className="font-editorial text-4xl sm:text-5xl lg:text-[3.5rem] font-light leading-[1.04] tracking-[-0.015em] text-charcoal"
            >
              Spaces shaped by purpose.
            </h2>
          </div>

          <div className="flex flex-col items-start md:items-end gap-2">
            <p className="text-xs text-muted">
              Conceptual architectural portfolio studies
            </p>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 font-technical text-[11px] tracking-[0.18em] uppercase text-charcoal hover:text-terracotta transition-colors"
            >
              <span>View All Projects</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </GsapReveal>

        <div className="space-y-20 md:space-y-28 pt-14">
          {/* Plate 01 — Wide Feature */}
          {first && (
            <GsapReveal>
              <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
                <Link
                  href={`/projects/${first.slug}`}
                  className="group lg:col-span-8 block"
                >
                  <GsapParallaxFrame className="relative aspect-[16/10] w-full bg-limestone">
                    <Image
                      src={first.heroImage}
                      alt={first.heroAlt}
                      fill
                      data-parallax-media
                      sizes="(max-width: 1024px) 100vw, 66vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </GsapParallaxFrame>
                </Link>

                <div className="lg:col-span-4 space-y-5 pb-1">
                  <div className="flex items-center justify-between border-t border-hairline pt-4 font-technical text-[11px] tracking-[0.16em] uppercase text-stone">
                    <span>{first.category}</span>
                    <span>
                      {first.location} · {first.year}
                    </span>
                  </div>
                  <h3 className="font-editorial text-3xl sm:text-4xl font-light text-charcoal">
                    <Link
                      href={`/projects/${first.slug}`}
                      className="hover:text-terracotta transition-colors"
                    >
                      {first.title}
                    </Link>
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">
                    {first.summary}
                  </p>
                  <Link
                    href={`/projects/${first.slug}`}
                    className="inline-flex items-center gap-2 font-technical text-[11px] tracking-[0.16em] uppercase text-charcoal hover:text-terracotta transition-colors"
                  >
                    <span>Open Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </GsapReveal>
          )}

          {/* Plate 02 & 03 — Staggered Asymmetric Pair */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {second && (
              <GsapReveal className="lg:col-span-5">
                <article className="space-y-5">
                  <Link href={`/projects/${second.slug}`} className="group block">
                    <GsapParallaxFrame className="relative aspect-[4/5] w-full bg-limestone">
                      <Image
                        src={second.heroImage}
                        alt={second.heroAlt}
                        fill
                        data-parallax-media
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </GsapParallaxFrame>
                  </Link>
                  <div className="flex items-center justify-between border-t border-hairline pt-3 font-technical text-[11px] tracking-[0.15em] uppercase text-stone">
                    <span>{second.category}</span>
                    <span>
                      {second.location} · {second.year}
                    </span>
                  </div>
                  <h3 className="font-editorial text-3xl font-light text-charcoal">
                    <Link
                      href={`/projects/${second.slug}`}
                      className="hover:text-terracotta transition-colors"
                    >
                      {second.title}
                    </Link>
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">{second.summary}</p>
                  <Link
                    href={`/projects/${second.slug}`}
                    className="inline-flex items-center gap-2 font-technical text-[11px] tracking-[0.16em] uppercase text-charcoal hover:text-terracotta transition-colors"
                  >
                    <span>Open Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </article>
              </GsapReveal>
            )}

            {third && (
              <GsapReveal delay={0.12} className="lg:col-span-6 lg:col-start-7 lg:mt-20">
                <article className="space-y-5">
                  <Link href={`/projects/${third.slug}`} className="group block">
                    <GsapParallaxFrame className="relative aspect-[4/3] w-full bg-limestone">
                      <Image
                        src={third.heroImage}
                        alt={third.heroAlt}
                        fill
                        data-parallax-media
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </GsapParallaxFrame>
                  </Link>
                  <div className="flex items-center justify-between border-t border-hairline pt-3 font-technical text-[11px] tracking-[0.15em] uppercase text-stone">
                    <span>{third.category}</span>
                    <span>
                      {third.location} · {third.year}
                    </span>
                  </div>
                  <h3 className="font-editorial text-3xl font-light text-charcoal">
                    <Link
                      href={`/projects/${third.slug}`}
                      className="hover:text-terracotta transition-colors"
                    >
                      {third.title}
                    </Link>
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">{third.summary}</p>
                  <Link
                    href={`/projects/${third.slug}`}
                    className="inline-flex items-center gap-2 font-technical text-[11px] tracking-[0.16em] uppercase text-charcoal hover:text-terracotta transition-colors"
                  >
                    <span>Open Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </article>
              </GsapReveal>
            )}
          </div>

          {/* Plate 04 — Wide Adaptive Reuse Study */}
          {fourth && (
            <GsapReveal>
              <article className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border-t border-hairline pt-14">
                <div className="lg:col-span-4 space-y-5 order-2 lg:order-1">
                  <div className="flex items-center justify-between border-t border-hairline pt-4 font-technical text-[11px] tracking-[0.16em] uppercase text-stone">
                    <span>{fourth.category}</span>
                    <span>
                      {fourth.location} · {fourth.year}
                    </span>
                  </div>
                  <h3 className="font-editorial text-3xl sm:text-4xl font-light text-charcoal">
                    <Link
                      href={`/projects/${fourth.slug}`}
                      className="hover:text-terracotta transition-colors"
                    >
                      {fourth.title}
                    </Link>
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">{fourth.summary}</p>
                  <Link
                    href={`/projects/${fourth.slug}`}
                    className="inline-flex items-center gap-2 font-technical text-[11px] tracking-[0.16em] uppercase text-charcoal hover:text-terracotta transition-colors"
                  >
                    <span>Open Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <Link
                  href={`/projects/${fourth.slug}`}
                  className="group lg:col-span-8 order-1 lg:order-2 block"
                >
                  <GsapParallaxFrame className="relative aspect-[16/9] w-full bg-limestone">
                    <Image
                      src={fourth.heroImage}
                      alt={fourth.heroAlt}
                      fill
                      data-parallax-media
                      sizes="(max-width: 1024px) 100vw, 66vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </GsapParallaxFrame>
                </Link>
              </article>
            </GsapReveal>
          )}
        </div>
      </div>
    </section>
  );
}
