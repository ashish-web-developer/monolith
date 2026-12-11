import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MATERIALS_DATA } from "@/data/materials";
import { GsapReveal } from "@/components/motion/GsapScrollStage";

export function MaterialsOverviewSection() {
  return (
    <section
      aria-labelledby="materials-heading"
      className="bg-ivory architectural-grid-bg py-20 md:py-32 border-b border-hairline"
    >
      <div className="editorial-container">
        <GsapReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-14 border-b border-hairline">
          <div className="space-y-4">
            <p className="eyebrow">06 / Materials &amp; Engineering</p>
            <h2
              id="materials-heading"
              className="font-editorial text-4xl sm:text-5xl lg:text-[3.5rem] font-light leading-[1.04] tracking-[-0.015em] text-charcoal"
            >
              The science behind the form.
            </h2>
          </div>

          <Link
            href="/materials"
            className="inline-flex items-center gap-2 font-technical text-[11px] tracking-[0.18em] uppercase text-charcoal hover:text-terracotta transition-colors"
          >
            <span>Explore Material Library</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </GsapReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 pt-12">
          {MATERIALS_DATA.map((mat, idx) => (
            <GsapReveal key={mat.id} delay={idx * 0.05}>
              <Link
                href={`/materials#${mat.id}`}
                className="group block bg-ivory border border-hairline hover:border-charcoal transition-colors h-full"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-limestone">
                  <Image
                    src={mat.image}
                    alt={mat.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 space-y-2.5">
                  <div className="flex items-center justify-between font-technical text-[10px] tracking-[0.16em] text-stone">
                    <span>{mat.index}</span>
                    <span
                      aria-hidden="true"
                      className="w-3 h-3 border border-charcoal/20"
                      style={{ backgroundColor: mat.swatchHex }}
                    />
                  </div>
                  <h3 className="font-editorial text-2xl font-normal text-charcoal group-hover:text-terracotta transition-colors">
                    {mat.name}
                  </h3>
                  <p className="text-xs leading-relaxed text-muted">
                    {mat.subtitle}
                  </p>
                </div>
              </Link>
            </GsapReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
