import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GsapReveal } from "@/components/motion/GsapScrollStage";

export function ClosingCtaSection({
  eyebrow = "07 / Commission a Work",
  headline = "Let's build something that lasts.",
  description = "Share your site, timeline, and architectural ambitions. Our studio reviews every enquiry across architecture, engineering, and construction feasibility.",
}: {
  eyebrow?: string;
  headline?: string;
  description?: string;
}) {
  return (
    <section className="bg-limestone py-20 md:py-28 border-b border-hairline">
      <div className="editorial-container">
        <GsapReveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-5">
            <p className="eyebrow">{eyebrow}</p>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-[4rem] font-light leading-[1.02] tracking-[-0.015em] text-charcoal max-w-2xl">
              {headline}
            </h2>
            <p className="text-base leading-relaxed text-muted max-w-xl">
              {description}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2.5 px-7 py-4 bg-terracotta hover:bg-terracotta-dark text-ivory font-technical text-[11px] tracking-[0.18em] uppercase transition-colors"
            >
              <span>Initiate Project Enquiry</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </GsapReveal>
      </div>
    </section>
  );
}
