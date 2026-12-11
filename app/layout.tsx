import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SITE_INFO } from "@/data/site";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://monolith-atelier.example"),
  title: {
    default: `${SITE_INFO.brand} — Architecture, Engineering & Construction Studio`,
    template: `%s | ${SITE_INFO.brand}`,
  },
  description:
    "MONOLITH is a fictional integrated architecture, structural engineering, interior design, and construction studio. From the first sketch to the final structure.",
  keywords: [
    "architecture studio",
    "construction studio",
    "structural engineering",
    "interior architecture",
    "architectural design-build",
    "monolithic architecture",
  ],
  openGraph: {
    type: "website",
    siteName: SITE_INFO.brand,
    title: `${SITE_INFO.brand} — Architecture, Engineering & Construction Studio`,
    description: SITE_INFO.heroIntro,
    images: ["/images/hero-threshold.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-ivory text-charcoal selection:bg-terracotta selection:text-ivory">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-obsidian focus:text-ivory focus:px-4 focus:py-2 focus:text-xs focus:tracking-widest focus:uppercase"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
