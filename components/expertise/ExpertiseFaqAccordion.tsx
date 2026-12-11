"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import type { ExpertiseFAQ } from "@/data/expertise";

export function ExpertiseFaqAccordion({ faqs }: { faqs: ExpertiseFAQ[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-hairline border-y border-hairline">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={faq.question} className="py-5">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-start justify-between gap-6 text-left group"
            >
              <span className="font-editorial text-2xl sm:text-[1.65rem] font-normal text-charcoal group-hover:text-terracotta transition-colors">
                {faq.question}
              </span>
              <span className="mt-1.5 inline-flex items-center justify-center w-7 h-7 border border-hairline text-charcoal shrink-0">
                {isOpen ? (
                  <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </span>
            </button>
            {isOpen && (
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-muted max-w-3xl pr-10">
                {faq.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
