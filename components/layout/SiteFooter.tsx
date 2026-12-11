import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE_INFO } from "@/data/site";
import { EXPERTISE_LIST } from "@/data/expertise";

export function SiteFooter() {
  return (
    <footer className="bg-obsidian text-ivory border-t border-white/10">
      <div className="editorial-container py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 pb-16 border-b border-white/12">
          {/* Brand Identity */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <p className="tracking-[0.3em] text-base font-semibold uppercase text-ivory">
                {SITE_INFO.brand}
              </p>
              <p className="mt-3 font-editorial text-2xl md:text-3xl font-light leading-snug text-ivory/90">
                {SITE_INFO.tagline}
              </p>
            </div>
            <p className="text-sm leading-relaxed text-white/65 max-w-sm">
              {SITE_INFO.demonstrationNotice}
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 font-technical text-[11px] tracking-[0.16em] uppercase px-5 py-3 bg-terracotta text-ivory hover:bg-terracotta-dark transition-colors"
            >
              <span>Start a Project Enquiry</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <p className="font-technical text-[11px] tracking-[0.18em] uppercase text-white/45">
              Navigation
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-ivory/80 hover:text-ivory transition-colors">
                  Home
                </Link>
              </li>
              {SITE_INFO.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-ivory/80 hover:text-ivory transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Expertise Links */}
          <div className="lg:col-span-3 space-y-4">
            <p className="font-technical text-[11px] tracking-[0.18em] uppercase text-white/45">
              Expertise
            </p>
            <ul className="space-y-2.5 text-sm">
              {EXPERTISE_LIST.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/expertise/${service.slug}`}
                    className="text-ivory/80 hover:text-ivory transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Channels */}
          <div className="lg:col-span-3 space-y-4">
            <p className="font-technical text-[11px] tracking-[0.18em] uppercase text-white/45">
              Demonstration Studio
            </p>
            <div className="space-y-2 text-sm text-ivory/80">
              <p>{SITE_INFO.contact.addressLine1}</p>
              <p>{SITE_INFO.contact.addressLine2}</p>
              <p className="pt-2">
                <a
                  href={`mailto:${SITE_INFO.contact.email}`}
                  className="hover:text-terracotta transition-colors"
                >
                  {SITE_INFO.contact.email}
                </a>
              </p>
              <p className="text-white/65">{SITE_INFO.contact.phone}</p>
            </div>

            <div className="pt-4 space-y-2">
              <p className="font-technical text-[10px] tracking-[0.18em] uppercase text-white/45">
                Channels
              </p>
              <div className="flex flex-wrap gap-4 text-xs text-white/70">
                {SITE_INFO.socials.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="hover:text-ivory underline underline-offset-4 decoration-white/25 transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/50">
          <p>
            © 2026 {SITE_INFO.brand} Studio. Fictional architectural demonstration concept.
          </p>
          <div className="flex items-center gap-6 font-technical text-[11px] uppercase tracking-[0.14em]">
            <Link href="/process" className="hover:text-ivory transition-colors">
              5-Stage Process
            </Link>
            <Link href="/materials" className="hover:text-ivory transition-colors">
              Materials Index
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
