"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "What is the ACA / Obamacare?",
    a: "The Affordable Care Act (ACA), often called Obamacare, is a federal law enacted in 2010 that expanded access to health insurance for millions of Americans. It created the Health Insurance Marketplace where individuals and families can shop for and enroll in private health plans, often with financial assistance from the government.",
  },
  {
    q: "When can I enroll in an ACA plan?",
    a: "The annual Open Enrollment Period (OEP) typically runs from November 1 through January 15 in most states. Outside of OEP, you may qualify for a Special Enrollment Period (SEP) if you experience a qualifying life event — such as losing job-based coverage, getting married, having a baby, or moving to a new coverage area. Contact us and we'll help determine your eligibility.",
  },
  {
    q: "Do I qualify for a subsidy (premium tax credit)?",
    a: "Most people who enroll through the ACA Marketplace qualify for premium tax credits. Eligibility is based on your household income relative to the federal poverty level. In recent years, expanded credits have made coverage more affordable than ever — 4 out of 5 enrollees pay $10 or less per month for a plan. Use our free quote tool to check your specific eligibility in minutes.",
  },
  {
    q: "Can I keep my current doctor?",
    a: "Many ACA plans include networks of doctors and hospitals, and in-network care costs significantly less. When you get a quote, we help you identify plans that include your preferred doctors and specialists. We'll also explain HMO, PPO, and EPO network structures so you can choose the plan that gives you the access you need.",
  },
  {
    q: "What if I have a pre-existing condition?",
    a: "Under the ACA, insurance companies cannot deny you coverage or charge you more because of a pre-existing condition. Whether you have diabetes, heart disease, cancer history, or any other health condition, you are guaranteed the right to purchase a Marketplace plan at the same rate as healthy enrollees.",
  },
  {
    q: "How much does PrimeHealthACA charge?",
    a: "Nothing — ever. Our quote-matching and agent assistance service is completely free to consumers. Licensed agents earn a commission from insurance carriers when you enroll, which means you get expert guidance at zero cost to you. There are no hidden fees, no subscriptions, and no obligation to enroll.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  return (
    <section
      className="py-20 bg-white"
      aria-labelledby="faq-heading"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-brand-red font-semibold text-sm uppercase tracking-wider mb-3">
            Common Questions
          </p>
          <h2 id="faq-heading" className="font-heading text-3xl sm:text-4xl font-bold text-brand-purple">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border border-gray-200 rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-gray-50 transition-colors"
                aria-expanded={openIndex === index}
                aria-controls={`faq-answer-${index}`}
                id={`faq-question-${index}`}
              >
                <span className="font-semibold text-brand-purple pr-4">{faq.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-brand-purple shrink-0 transition-transform duration-200 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
              {openIndex === index && (
                <div
                  id={`faq-answer-${index}`}
                  role="region"
                  aria-labelledby={`faq-question-${index}`}
                  className="px-6 pb-5 text-gray-700 leading-relaxed text-sm border-t border-gray-100 pt-4"
                >
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
