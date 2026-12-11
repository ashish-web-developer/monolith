import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PROJECTS, getProjectBySlug } from "@/data/projects";
import { GsapParallaxFrame, GsapReveal } from "@/components/motion/GsapScrollStage";
import { CinematicVideo } from "@/components/ui/CinematicVideo";
import { ConstructionJourneyInteractive } from "@/components/projects/ConstructionJourneyInteractive";
import { BeforeAfterSlider } from "@/components/projects/BeforeAfterSlider";
import { ClosingCtaSection } from "@/components/home/ClosingCtaSection";

export async function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found" };
  }
  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const related = project.relatedSlugs
    .map((relSlug) => getProjectBySlug(relSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      {/* 01 Project Film / Cinematic Hero */}
      <section className="relative min-h-[80vh] lg:min-h-[88vh] bg-obsidian text-ivory flex flex-col justify-end overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 z-0">
          {project.heroVideo ? (
            <CinematicVideo
              src={project.heroVideo}
              poster={project.heroImage}
              title={`${project.title} architectural film`}
              priority
            />
          ) : (
            <Image
              src={project.heroImage}
              alt={project.heroAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          )}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/35 to-obsidian/30 pointer-events-none"
          />
        </div>

        <div className="relative z-10 editorial-container pt-28 pb-14 md:pb-18 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/20 pb-4">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 font-technical text-[11px] tracking-[0.16em] uppercase text-ivory/80 hover:text-ivory transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>All Projects</span>
            </Link>
            <span className="font-technical text-[11px] tracking-[0.16em] uppercase text-terracotta">
              Case Study {project.index} — {project.category}
            </span>
          </div>

          <h1 className="font-editorial text-5xl sm:text-6xl lg:text-[5rem] font-light leading-[0.98] tracking-[-0.02em] text-ivory max-w-4xl">
            {project.title}
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-ivory/85 max-w-2xl">
            {project.summary}
          </p>
        </div>
      </section>

      {/* 02 Project Overview Metadata */}
      <section className="bg-limestone py-14 md:py-18 border-b border-hairline">
        <div className="editorial-container">
          <p className="eyebrow mb-6">02 / Project Overview</p>
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 border-t border-strong pt-6">
            <div>
              <dt className="font-technical text-[10px] tracking-[0.16em] uppercase text-stone">
                Project Name
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-charcoal">{project.title}</dd>
            </div>
            <div>
              <dt className="font-technical text-[10px] tracking-[0.16em] uppercase text-stone">
                Location
              </dt>
              <dd className="mt-1.5 text-sm text-charcoal">{project.location}</dd>
            </div>
            <div>
              <dt className="font-technical text-[10px] tracking-[0.16em] uppercase text-stone">
                Category
              </dt>
              <dd className="mt-1.5 text-sm text-charcoal">{project.category}</dd>
            </div>
            <div>
              <dt className="font-technical text-[10px] tracking-[0.16em] uppercase text-stone">
                Year &amp; Area
              </dt>
              <dd className="mt-1.5 text-sm text-charcoal">
                {project.year} · {project.areaSqm}
              </dd>
            </div>
            <div>
              <dt className="font-technical text-[10px] tracking-[0.16em] uppercase text-stone">
                Scope
              </dt>
              <dd className="mt-1.5 text-sm text-charcoal">{project.scope}</dd>
            </div>
            <div>
              <dt className="font-technical text-[10px] tracking-[0.16em] uppercase text-stone">
                Status
              </dt>
              <dd className="mt-1.5 text-sm text-terracotta">{project.status}</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* 03 Initial Brief & 04 Design Concept */}
      <section className="bg-ivory py-18 md:py-26 border-b border-hairline">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <GsapReveal className="lg:col-span-6 space-y-5">
            <p className="eyebrow">03 / Initial Brief</p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-light text-charcoal">
              Site conditions &amp; core ambitions.
            </h2>
            <div className="space-y-4 text-base leading-[1.8] text-muted">
              {project.brief.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </GsapReveal>

          <GsapReveal delay={0.08} className="lg:col-span-6 space-y-5">
            <p className="eyebrow">04 / Design Concept</p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-light text-charcoal">
              Spatial response &amp; tectonic direction.
            </h2>
            <div className="space-y-4 text-base leading-[1.8] text-muted">
              {project.concept.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </GsapReveal>
        </div>
      </section>

      {/* 05 Challenges & 06 Technical Approach */}
      <section className="bg-ivory py-18 md:py-26 border-b border-hairline architectural-grid-bg">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <GsapReveal className="lg:col-span-6 space-y-6">
            <p className="eyebrow">05 / Design &amp; Execution Challenges</p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-light text-charcoal">
              Constraints resolved through engineering.
            </h2>
            <div className="divide-y divide-hairline border-y border-hairline">
              {project.challenges.map((ch, idx) => (
                <div key={ch.title} className="py-5 space-y-2">
                  <div className="flex items-baseline gap-3">
                    <span className="font-technical text-[11px] text-terracotta">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-editorial text-2xl text-charcoal">{ch.title}</h3>
                  </div>
                  <p className="text-sm leading-relaxed text-muted pl-7">{ch.detail}</p>
                </div>
              ))}
            </div>
          </GsapReveal>

          <GsapReveal delay={0.1} className="lg:col-span-6 space-y-6 bg-limestone p-8 md:p-10 border border-hairline">
            <p className="eyebrow">06 / Technical Approach</p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-light text-charcoal">
              Structural system &amp; enclosure assembly.
            </h2>

            <div className="space-y-5 text-sm">
              <div className="border-b border-strong pb-4">
                <p className="font-technical text-[10px] tracking-[0.16em] uppercase text-stone mb-1">
                  Structural System
                </p>
                <p className="text-charcoal leading-relaxed">
                  {project.technicalApproach.structuralSystem}
                </p>
              </div>

              <div className="border-b border-strong pb-4">
                <p className="font-technical text-[10px] tracking-[0.16em] uppercase text-stone mb-1">
                  Envelope Strategy
                </p>
                <p className="text-charcoal leading-relaxed">
                  {project.technicalApproach.envelopeStrategy}
                </p>
              </div>

              <div className="border-b border-strong pb-4">
                <p className="font-technical text-[10px] tracking-[0.16em] uppercase text-stone mb-2">
                  Primary Material Palette
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technicalApproach.primaryMaterials.map((mat) => (
                    <span
                      key={mat}
                      className="px-3 py-1 bg-ivory border border-hairline font-technical text-[11px] text-charcoal"
                    >
                      {mat}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-technical text-[10px] tracking-[0.16em] uppercase text-stone mb-2">
                  Key Architectural Details
                </p>
                <ul className="space-y-2">
                  {project.technicalApproach.keyDetails.map((detail) => (
                    <li key={detail} className="flex items-start gap-2.5 text-charcoal/90">
                      <span className="w-1.5 h-1.5 bg-terracotta mt-2 shrink-0" aria-hidden="true" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </GsapReveal>
        </div>
      </section>

      {/* 07 Construction Journey */}
      <section className="bg-obsidian text-ivory py-18 md:py-26 border-b border-white/10">
        <div className="editorial-container">
          <ConstructionJourneyInteractive
            stages={project.constructionJourney}
            title="07 / Construction Journey"
          />
        </div>
      </section>

      {/* 08 Final Outcome — Gallery, Before/After & Drawings */}
      <section className="bg-ivory py-18 md:py-26 border-b border-hairline">
        <div className="editorial-container space-y-16">
          <GsapReveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-6 space-y-3">
              <p className="eyebrow">08 / Final Outcome</p>
              <h2 className="font-editorial text-4xl sm:text-5xl font-light text-charcoal">
                Completed spatial photography &amp; technical drawings.
              </h2>
            </div>
            <p className="lg:col-span-6 text-base leading-relaxed text-muted">
              {project.outcome.narrative}
            </p>
          </GsapReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {project.outcome.gallery.map((photo, idx) => (
              <GsapReveal
                key={photo.src}
                delay={idx * 0.08}
                className={idx === 0 ? "lg:col-span-7 space-y-3" : "lg:col-span-5 space-y-3"}
              >
                <GsapParallaxFrame className="relative aspect-[16/11] w-full bg-limestone border border-hairline">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    data-parallax-media
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                </GsapParallaxFrame>
                <p className="font-technical text-[11px] tracking-[0.08em] text-muted">
                  {photo.caption}
                </p>
              </GsapReveal>
            ))}
          </div>

          {project.outcome.beforeAfter && (
            <GsapReveal>
              <BeforeAfterSlider {...project.outcome.beforeAfter} />
            </GsapReveal>
          )}

          {/* Architectural Drawing Plate */}
          <GsapReveal className="bg-limestone p-6 md:p-10 border border-hairline space-y-4">
            <div className="flex items-center justify-between font-technical text-[10px] tracking-[0.16em] uppercase text-stone">
              <span>Architectural Documentation Plate</span>
              <span>Section &amp; Elevation Study</span>
            </div>
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-ivory border border-hairline">
              <Image
                src={project.outcome.drawingImage}
                alt={project.outcome.drawingAlt}
                fill
                sizes="100vw"
                className="object-cover"
              />
            </div>
            <p className="font-technical text-xs text-charcoal/85">
              {project.outcome.drawingCaption}
            </p>
          </GsapReveal>
        </div>
      </section>

      {/* 09 Related Projects */}
      {related.length > 0 && (
        <section className="bg-ivory py-18 md:py-24 border-b border-hairline">
          <div className="editorial-container">
            <div className="flex items-end justify-between gap-4 pb-10 border-b border-hairline">
              <div className="space-y-2">
                <p className="eyebrow">09 / Related Case Studies</p>
                <h2 className="font-editorial text-4xl font-light text-charcoal">
                  Continue exploring.
                </h2>
              </div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 font-technical text-[11px] tracking-[0.16em] uppercase text-charcoal hover:text-terracotta transition-colors"
              >
                <span>Full Portfolio</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-10">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/projects/${item.slug}`}
                  className="group block space-y-4"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-limestone border border-hairline">
                    <Image
                      src={item.heroImage}
                      alt={item.heroAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex items-center justify-between font-technical text-[10px] tracking-[0.16em] uppercase text-stone">
                    <span>{item.category}</span>
                    <span>
                      {item.location} · {item.year}
                    </span>
                  </div>
                  <h3 className="font-editorial text-3xl font-light text-charcoal group-hover:text-terracotta transition-colors">
                    {item.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 10 Project Enquiry CTA */}
      <ClosingCtaSection
        eyebrow="10 / Commission Similar Work"
        headline="Discuss a project with this level of craft."
        description="Share your site, brief, and schedule with our architecture and construction directors."
      />
    </>
  );
}
