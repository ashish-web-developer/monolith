import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="bg-ivory min-h-[75vh] flex items-center pt-28 pb-20 architectural-grid-bg border-b border-hairline">
      <div className="editorial-container space-y-6 max-w-2xl">
        <p className="eyebrow">404 — Coordinate Not Found</p>
        <h1 className="font-editorial text-5xl sm:text-6xl font-light text-charcoal">
          This architectural plate does not exist.
        </h1>
        <p className="text-base leading-relaxed text-muted">
          The route you requested could not be located in the MONOLITH archive. Return to the threshold or explore our portfolio works.
        </p>
        <div className="pt-2 flex flex-wrap gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-obsidian text-ivory hover:bg-terracotta font-technical text-[11px] tracking-[0.16em] uppercase transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Return to Threshold</span>
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 px-6 py-3.5 border border-charcoal text-charcoal hover:bg-charcoal hover:text-ivory font-technical text-[11px] tracking-[0.16em] uppercase transition-colors"
          >
            <span>Browse Projects</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
