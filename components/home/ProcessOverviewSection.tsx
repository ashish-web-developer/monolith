import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROCESS_STAGES } from "@/data/process";
import { GsapReveal } from "@/components/motion/GsapScrollStage";

export function ProcessOverviewSection() {
  return (
    <section
      aria-labelledby="process-heading"
      className="bg-obsidian text-ivory py-20 md:py-32 border-b border-white/10"
    >
      <div className="editorial-container">
        <GsapReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-14 border-b border-white/15">
          <div className="space-y-4">
            <p className="font-technical text-[11px] tracking-[0.18em] uppercase text-terracotta">
              05 / Our Process
            </p>
            <h2
              id="process-heading"
              className="font-editorial text-4xl sm:text-5xl lg:text-[3.5rem] font-light leading-[1.04] tracking-[-0.015em] text-ivory max-w-2xl"
            >
              Every great structure begins with a process.
            </h2>
          </div>

          <Link
            href="/process"
            className="inline-flex items-center gap-2 font-technical text-[11px] tracking-[0.18em] uppercase text-ivory/85 hover:text-terracotta transition-colors"
          >
            <span>Explore Full Lifecycle</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </GsapReveal>

        <div className="grid grid-cols-1 md:grid-cols-5 divide-y md:divide-y-0 md:divide-x divide-white/15 pt-12">
          {PROCESS_STAGES.map((stage, idx) => (
            <GsapReveal
              key={stage.slug}
              delay={idx * 0.06}
              className="py-6 md:py-0 md:px-6 first:md:pl-0 last:md:pr-0 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between font-technical text-[11px] tracking-[0.16em]">
                  <span className="text-terracotta">{stage.number}</span>
                  <span className="text-white/45">{stage.durationHint}</span>
                </div>
                <h3 className="font-editorial text-2xl font-light text-ivory">
                  {stage.title}
                </h3>
                <p className="text-sm leading-relaxed text-white/70">
                  {stage.tagline}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10">
                <p className="font-technical text-[10px] tracking-[0.15em] uppercase text-white/45 mb-2">
                  Key Output
                </p>
                <p className="text-xs text-ivory/85 mb-4">{stage.deliverables[0]}</p>
                <Link
                  href={`/process#${stage.slug}`}
                  className="inline-flex items-center gap-1.5 font-technical text-[10px] tracking-[0.16em] uppercase text-white/70 hover:text-terracotta transition-colors"
                >
                  <span>Stage Details</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </Link>
              </div>
            </GsapReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
