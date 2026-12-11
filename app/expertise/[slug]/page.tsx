import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check } from "lucide-react";
import { EXPERTISE_LIST, getExpertiseBySlug } from "@/data/expertise";
import { getProjectBySlug } from "@/data/projects";
import { GsapParallaxFrame, GsapReveal } from "@/components/motion/GsapScrollStage";
import { ExpertiseFaqAccordion } from "@/components/expertise/ExpertiseFaqAccordion";
import { ClosingCtaSection } from "@/components/home/ClosingCtaSection";

export async function generateStaticParams() {
  return EXPERTISE_LIST.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getExpertiseBySlug(slug);
  if (!service) {
    return { title: "Discipline Not Found" };
  }
  return {
    title: service.title,
    description: service.summary,
  };
}

export default async function ExpertiseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getExpertiseBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedProjects = service.relatedProjectSlugs
    .map((projSlug) => getProjectBySlug(projSlug))
    .filter((proj): proj is NonNullable<typeof proj> => Boolean(proj));

  const currentIdx = EXPERTISE_LIST.findIndex((item) => item.slug === service.slug);
  const nextService = EXPERTISE_LIST[(currentIdx + 1) % EXPERTISE_LIST.length];

  return (
    <>
      {/* 1. Service-specific Cinematic Hero */}
      <section className="relative bg-obsidian text-ivory pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden border-b border-white/10">
        <div className="editorial-container">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-white/15">
            <Link
              href="/expertise"
              className="inline-flex items-center gap-2 font-technical text-[11px] tracking-[0.16em] uppercase text-white/70 hover:text-ivory transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>All Expertise</span>
            </Link>
            <span className="font-technical text-[11px] tracking-[0.18em] uppercase text-terracotta">
              Discipline {service.index} — {service.narrativeTone}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-12 items-end">
            <div className="lg:col-span-6 space-y-6">
              <h1 className="font-editorial text-5xl sm:text-6xl lg:text-[4.5rem] font-light leading-[0.98] tracking-[-0.02em] text-ivory">
                {service.title}
              </h1>
              <p className="font-editorial italic text-2xl sm:text-3xl font-light text-ivory/85">
                {service.tagline}
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-white/70 max-w-xl">
                {service.summary}
              </p>
            </div>

            <div className="lg:col-span-6">
              <GsapParallaxFrame className="relative aspect-[16/10] w-full bg-charcoal border border-white/15">
                <Image
                  src={service.heroImage}
                  alt={service.heroAlt}
                  fill
                  priority
                  data-parallax-media
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </GsapParallaxFrame>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Detailed Introduction */}
      <section className="bg-ivory py-18 md:py-26 border-b border-hairline">
        <div className="editorial-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
            <GsapReveal className="lg:col-span-4 space-y-3">
              <p className="eyebrow">01 / Discipline Overview</p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-light text-charcoal">
                Precision from brief to field reality.
              </h2>
            </GsapReveal>

            <GsapReveal delay={0.08} className="lg:col-span-7 lg:col-start-6 space-y-5 text-base sm:text-[1.0625rem] leading-[1.8] text-muted">
              {service.introduction.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </GsapReveal>
          </div>
        </div>
      </section>

      {/* 3. What the Service Covers */}
      <section className="bg-ivory py-18 md:py-26 border-b border-hairline architectural-grid-bg">
        <div className="editorial-container">
          <GsapReveal className="space-y-3 pb-12 border-b border-hairline">
            <p className="eyebrow">02 / Scope of Work</p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-light text-charcoal">
              What {service.shortTitle.toLowerCase()} covers.
            </h2>
          </GsapReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-hairline border border-hairline mt-10">
            {service.covers.map((item, idx) => (
              <GsapReveal
                key={item.title}
                delay={idx * 0.04}
                className="bg-ivory p-7 md:p-8 space-y-3"
              >
                <span className="font-technical text-[11px] tracking-[0.16em] text-terracotta">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="font-editorial text-2xl font-normal text-charcoal">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">{item.detail}</p>
              </GsapReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why the Service Matters */}
      <section className="bg-limestone py-18 md:py-26 border-b border-hairline">
        <div className="editorial-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <GsapReveal className="lg:col-span-5 space-y-4">
              <p className="eyebrow">03 / Strategic Value</p>
              <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-light leading-[1.08] text-charcoal">
                {service.whyItMatters.headline}
              </h2>
            </GsapReveal>

            <div className="lg:col-span-6 lg:col-start-7 divide-y divide-strong border-y border-strong">
              {service.whyItMatters.points.map((point, idx) => (
                <GsapReveal
                  key={idx}
                  delay={idx * 0.06}
                  className="py-5 flex items-start gap-4"
                >
                  <span className="mt-1 inline-flex items-center justify-center w-6 h-6 border border-terracotta text-terracotta shrink-0">
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                  <p className="text-base leading-relaxed text-charcoal/90">{point}</p>
                </GsapReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Complete Methodology */}
      <section className="bg-obsidian text-ivory py-18 md:py-26 border-b border-white/10">
        <div className="editorial-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <GsapReveal className="lg:col-span-6 space-y-4">
              <p className="font-technical text-[11px] tracking-[0.18em] uppercase text-terracotta">
                04 / Methodology
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl font-light text-ivory">
                {service.methodology.headline}
              </h2>
              <p className="text-base leading-relaxed text-white/75 max-w-xl">
                {service.methodology.description}
              </p>
            </GsapReveal>

            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {service.methodology.pillars.map((pillar, idx) => (
                <GsapReveal
                  key={pillar}
                  delay={idx * 0.05}
                  className="border border-white/15 p-6 space-y-3"
                >
                  <span className="font-technical text-[11px] tracking-[0.16em] text-terracotta">
                    Protocol {String(idx + 1).padStart(2, "0")}
                  </span>
                  <p className="font-editorial text-xl font-light text-ivory">{pillar}</p>
                </GsapReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Stages & Deliverables */}
      <section className="bg-ivory py-18 md:py-26 border-b border-hairline">
        <div className="editorial-container">
          <GsapReveal className="space-y-3 pb-12 border-b border-hairline">
            <p className="eyebrow">05 / Stages &amp; Deliverables</p>
            <h2 className="font-editorial text-4xl sm:text-5xl font-light text-charcoal">
              Structured sequence and tangible outputs.
            </h2>
          </GsapReveal>

          <div className="divide-y divide-hairline">
            {service.stages.map((stage, idx) => (
              <GsapReveal
                key={stage.phase}
                delay={idx * 0.05}
                className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              >
                <div className="lg:col-span-4 flex items-baseline gap-4">
                  <span className="font-technical text-xs tracking-[0.16em] text-terracotta">
                    Phase {stage.phase}
                  </span>
                  <h3 className="font-editorial text-3xl font-normal text-charcoal">
                    {stage.title}
                  </h3>
                </div>
                <p className="lg:col-span-4 text-sm sm:text-base leading-relaxed text-muted">
                  {stage.description}
                </p>
                <div className="lg:col-span-4 space-y-2">
                  <p className="font-technical text-[10px] tracking-[0.16em] uppercase text-stone">
                    Deliverables
                  </p>
                  <ul className="space-y-1.5">
                    {stage.deliverables.map((del) => (
                      <li key={del} className="text-sm text-charcoal flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-terracotta shrink-0" aria-hidden="true" />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </GsapReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Technical Considerations & 8. Relevant Materials or Technologies */}
      <section className="bg-limestone py-18 md:py-26 border-b border-hairline">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-14">
          <GsapReveal className="lg:col-span-6 space-y-8">
            <div className="space-y-3">
              <p className="eyebrow">06 / Technical Considerations</p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-light text-charcoal">
                Engineering details we verify early.
              </h2>
            </div>

            <div className="divide-y divide-strong border-y border-strong">
              {service.technicalConsiderations.map((item) => (
                <div key={item.label} className="py-4 space-y-1.5">
                  <h3 className="font-technical text-xs tracking-[0.14em] uppercase text-charcoal font-medium">
                    {item.label}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">{item.detail}</p>
                </div>
              ))}
            </div>
          </GsapReveal>

          <GsapReveal delay={0.1} className="lg:col-span-6 space-y-8">
            <div className="space-y-3">
              <p className="eyebrow">07 / Materials &amp; Technologies</p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-light text-charcoal">
                Primary tools and tectonic assemblies.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {service.materialsAndTech.map((tech) => (
                <div
                  key={tech.name}
                  className="bg-ivory p-6 border border-hairline space-y-2"
                >
                  <p className="font-editorial text-2xl text-charcoal">{tech.name}</p>
                  <p className="text-xs font-technical tracking-[0.08em] text-muted">
                    {tech.role}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href="/materials"
                className="inline-flex items-center gap-2 font-technical text-[11px] tracking-[0.16em] uppercase text-charcoal hover:text-terracotta transition-colors"
              >
                <span>Open Full Materials &amp; Engineering Library</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </GsapReveal>
        </div>
      </section>

      {/* 9. Relevant Project Examples */}
      {relatedProjects.length > 0 && (
        <section className="bg-ivory py-18 md:py-26 border-b border-hairline">
          <div className="editorial-container">
            <GsapReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-hairline">
              <div className="space-y-2">
                <p className="eyebrow">08 / Applied Case Studies</p>
                <h2 className="font-editorial text-4xl font-light text-charcoal">
                  Projects shaped by {service.shortTitle.toLowerCase()}.
                </h2>
              </div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 font-technical text-[11px] tracking-[0.16em] uppercase text-charcoal hover:text-terracotta transition-colors"
              >
                <span>All Portfolio Works</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </GsapReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10">
              {relatedProjects.map((project, idx) => (
                <GsapReveal key={project.slug} delay={idx * 0.06}>
                  <Link href={`/projects/${project.slug}`} className="group block space-y-4">
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-limestone">
                      <Image
                        src={project.heroImage}
                        alt={project.heroAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="flex items-center justify-between font-technical text-[10px] tracking-[0.15em] uppercase text-stone">
                      <span>{project.category}</span>
                      <span>{project.year}</span>
                    </div>
                    <h3 className="font-editorial text-2xl font-normal text-charcoal group-hover:text-terracotta transition-colors">
                      {project.title}
                    </h3>
                  </Link>
                </GsapReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 10. Frequently Asked Questions */}
      <section className="bg-ivory py-18 md:py-24 border-b border-hairline">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-3">
            <p className="eyebrow">09 / Questions</p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-light text-charcoal">
              Common enquiries on {service.shortTitle.toLowerCase()}.
            </h2>
          </div>

          <div className="lg:col-span-8">
            <ExpertiseFaqAccordion faqs={service.faqs} />
          </div>
        </div>
      </section>

      {/* Next Discipline Navigation Band */}
      <section className="bg-ivory py-12 border-b border-hairline">
        <div className="editorial-container flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <span className="eyebrow">Next Discipline</span>
          <Link
            href={`/expertise/${nextService.slug}`}
            className="group inline-flex items-center gap-3 font-editorial text-3xl text-charcoal hover:text-terracotta transition-colors"
          >
            <span>
              {nextService.index} — {nextService.title}
            </span>
            <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* 11. Project Enquiry CTA */}
      <ClosingCtaSection
        eyebrow={`10 / Commission ${service.shortTitle}`}
        headline={`Discuss your ${service.shortTitle.toLowerCase()} requirements.`}
        description="Share your project parameters and schedule a preliminary feasibility conversation with our studio directors."
      />
    </>
  );
}
