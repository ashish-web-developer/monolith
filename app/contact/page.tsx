import type { Metadata } from "next";
import { SITE_INFO } from "@/data/site";
import { GsapReveal } from "@/components/motion/GsapScrollStage";
import { ContactEnquiryForm } from "@/components/contact/ContactEnquiryForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Initiate a project enquiry with MONOLITH Studio. Demonstration contact information and interactive project brief intake.",
};

export default function ContactPage() {
  return (
    <>
      <section className="bg-ivory pt-32 pb-16 md:pt-40 md:pb-20 border-b border-hairline architectural-grid-bg">
        <div className="editorial-container">
          <GsapReveal className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-5">
              <p className="eyebrow">01 / Project Enquiry</p>
              <h1 className="font-editorial text-5xl sm:text-6xl lg:text-[4.75rem] font-light leading-[0.98] tracking-[-0.02em] text-charcoal">
                Let&apos;s shape what endures.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-sm sm:text-base leading-relaxed text-muted">
                Every commission starts with an open conversation about site constraints, architectural aspiration, and construction reality.
              </p>
            </div>
          </GsapReveal>
        </div>
      </section>

      <section className="bg-ivory py-16 md:py-24 border-b border-hairline">
        <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Enquiry Form */}
          <div className="lg:col-span-8">
            <ContactEnquiryForm />
          </div>

          {/* Fictional Demonstration Studio Contact Details */}
          <aside
            id="studio-channels"
            className="lg:col-span-4 bg-limestone p-8 border border-hairline space-y-8"
          >
            <div className="space-y-2 border-b border-strong pb-5">
              <p className="font-technical text-[10px] tracking-[0.18em] uppercase text-terracotta">
                Demonstration Studio Details
              </p>
              <h2 className="font-editorial text-3xl font-light text-charcoal">
                {SITE_INFO.brand} Atelier
              </h2>
              <p className="text-xs leading-relaxed text-muted">
                Fictional contact information displayed for architectural portfolio demonstration.
              </p>
            </div>

            <div className="space-y-4 text-sm">
              <div>
                <p className="font-technical text-[10px] tracking-[0.16em] uppercase text-stone">
                  Studio Address
                </p>
                <p className="mt-1 text-charcoal">{SITE_INFO.contact.addressLine1}</p>
                <p className="text-muted">{SITE_INFO.contact.addressLine2}</p>
              </div>

              <div>
                <p className="font-technical text-[10px] tracking-[0.16em] uppercase text-stone">
                  Direct Desk (Fictional)
                </p>
                <p className="mt-1 text-charcoal">{SITE_INFO.contact.email}</p>
                <p className="text-muted">{SITE_INFO.contact.phone}</p>
              </div>

              <div>
                <p className="font-technical text-[10px] tracking-[0.16em] uppercase text-stone">
                  Studio Hours
                </p>
                <p className="mt-1 text-charcoal">{SITE_INFO.contact.hours}</p>
              </div>
            </div>

            <div className="border-t border-strong pt-5 space-y-2">
              <p className="font-technical text-[10px] tracking-[0.16em] uppercase text-stone">
                What Happens After Enquiry
              </p>
              <p className="text-xs leading-relaxed text-muted">
                In a live practice engagement, our principals review site coordinates, zoning context, and scope fit before proposing an initial 45-minute feasibility call.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
