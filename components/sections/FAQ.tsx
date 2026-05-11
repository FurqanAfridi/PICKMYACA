"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";

const FAQS = [
  {
    q: "Is PrimeHealthACA really free?",
    a: "Yes. We're paid by the carriers when you enroll. You pay nothing for our quote-matching and enrollment assistance service — ever.",
  },
  {
    q: "Can I be denied for a pre-existing condition?",
    a: "No. ACA Marketplace plans cannot deny you coverage or charge you more because of a pre-existing condition. This is guaranteed by federal law.",
  },
  {
    q: "When can I enroll in an ACA Marketplace plan?",
    a: "Open Enrollment runs November 1 – January 15 each year. Outside that window, you may qualify for a Special Enrollment Period (SEP) if you've had a qualifying life event — such as losing employer coverage, getting married, having a baby, or moving to a new area.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-14 bg-gray-100" aria-labelledby="faq-heading">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          id="faq-heading"
          className="font-heading font-bold text-2xl sm:text-3xl text-brand-primary text-center mb-10"
        >
          Frequently Asked Questions
        </h2>

        <div className="flex flex-col gap-3">
          {FAQS.map((faq, i) => (
            <div
              key={i}
              className="bg-white rounded-xl border border-gray-100 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                aria-controls={`faq-body-${i}`}
                className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-gray-100/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-inset"
              >
                <span className="font-semibold text-brand-primary text-sm sm:text-base pr-4">
                  {faq.q}
                </span>
                <ChevronRight
                  className={`w-5 h-5 text-brand-accent shrink-0 transition-transform duration-200 ${
                    open === i ? "rotate-90" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
              <div
                id={`faq-body-${i}`}
                role="region"
                className={`transition-all duration-200 overflow-hidden ${
                  open === i ? "max-h-96" : "max-h-0"
                }`}
              >
                <p className="px-6 pb-5 text-gray-700 text-sm leading-relaxed">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
