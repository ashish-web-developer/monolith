"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { SITE_INFO } from "@/data/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const menuOpen = openPathname === pathname;

  const isHomeTop = pathname === "/" && !scrolled && !menuOpen;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenPathname(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
          isHomeTop
            ? "bg-gradient-to-b from-black/45 via-black/15 to-transparent text-ivory border-b border-transparent"
            : "bg-ivory/92 backdrop-blur-md text-charcoal border-b border-hairline"
        }`}
      >
        <div className="editorial-container flex items-center justify-between h-18 md:h-20">
          <Link
            href="/"
            className="group inline-flex items-baseline gap-3 tracking-[0.26em] text-sm font-semibold uppercase"
          >
            <span>{SITE_INFO.brand}</span>
            <span
              className={`hidden lg:inline-block font-technical text-[10px] tracking-[0.18em] transition-colors ${
                isHomeTop ? "text-ivory/65" : "text-stone"
              }`}
            >
              STUDIO
            </span>
          </Link>

          <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7 lg:gap-9">
            {SITE_INFO.navigation.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative text-[12px] tracking-[0.16em] uppercase transition-colors py-1 ${
                    isHomeTop
                      ? active
                        ? "text-ivory font-medium"
                        : "text-ivory/80 hover:text-ivory"
                      : active
                      ? "text-terracotta font-medium"
                      : "text-charcoal/80 hover:text-charcoal"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] ${
                        isHomeTop ? "bg-ivory" : "bg-terracotta"
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-4">
            <Link
              href="/contact"
              className={`hidden sm:inline-flex items-center gap-1.5 text-[11px] font-technical tracking-[0.16em] uppercase px-4 py-2 border transition-colors ${
                isHomeTop
                  ? "border-ivory/35 text-ivory hover:bg-ivory hover:text-obsidian"
                  : "border-charcoal/25 text-charcoal hover:border-terracotta hover:bg-terracotta hover:text-ivory"
              }`}
            >
              <span>Enquire</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setOpenPathname(menuOpen ? null : pathname)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className={`md:hidden inline-flex items-center justify-center w-10 h-10 border transition-colors ${
                isHomeTop
                  ? "border-ivory/35 text-ivory"
                  : "border-charcoal/20 text-charcoal"
              }`}
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen architectural navigation drawer */}
      {menuOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 bg-obsidian text-ivory flex flex-col justify-between px-6 pt-6 pb-10 md:hidden"
        >
          <div className="flex items-center justify-between border-b border-white/15 pb-5">
            <Link
              href="/"
              onClick={() => setOpenPathname(null)}
              className="tracking-[0.26em] text-sm font-semibold uppercase"
            >
              {SITE_INFO.brand}
            </Link>
            <button
              type="button"
              onClick={() => setOpenPathname(null)}
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center w-10 h-10 border border-white/25 text-ivory"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <nav aria-label="Mobile Menu Links" className="flex flex-col gap-3 my-auto py-8">
            <Link
              href="/"
              onClick={() => setOpenPathname(null)}
              className="flex items-baseline justify-between py-2.5 border-b border-white/10"
            >
              <span className="font-editorial text-3xl font-light">Home</span>
              <span className="font-technical text-[11px] text-white/50">00</span>
            </Link>
            {SITE_INFO.navigation.map((item, idx) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpenPathname(null)}
                  className="flex items-baseline justify-between py-2.5 border-b border-white/10"
                >
                  <span
                    className={`font-editorial text-3xl font-light ${
                      active ? "text-terracotta" : "text-ivory"
                    }`}
                  >
                    {item.label}
                  </span>
                  <span className="font-technical text-[11px] text-white/50">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="space-y-3 border-t border-white/15 pt-5 text-xs text-white/70">
            <p className="font-technical uppercase tracking-[0.15em] text-white/50">
              {SITE_INFO.tagline}
            </p>
            <p>{SITE_INFO.contact.email}</p>
          </div>
        </div>
      )}
    </>
  );
}
