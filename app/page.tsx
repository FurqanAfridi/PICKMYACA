import type { Metadata } from "next";
import QuoteFunnel from "@/components/funnel/QuoteFunnel";
import CallCard from "@/components/layout/CallCard";
import WhyUs from "@/components/sections/WhyUs";
import FAQ from "@/components/sections/FAQ";

export const metadata: Metadata = {
  title: "Free ACA Marketplace Health Insurance Quotes | PrimeHealthACA",
  description:
    "Compare ACA Marketplace health insurance plans, check your subsidy eligibility, and enroll with a licensed agent — free, in under 2 minutes.",
  alternates: {
    canonical: "https://primehealthaca.com",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Is PrimeHealthACA really free?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. We are paid by the carriers when you enroll. You pay nothing for our service.",
      },
    },
    {
      "@type": "Question",
      name: "Can I be denied for a pre-existing condition?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. ACA Marketplace plans cannot deny you or charge more for pre-existing conditions.",
      },
    },
    {
      "@type": "Question",
      name: "When can I enroll in an ACA Marketplace plan?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Open Enrollment is November 1 – January 15. Outside that window, you need a qualifying life event for a Special Enrollment Period.",
      },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero + Funnel section */}
      <section className="bg-gray-100 py-10 lg:py-14" aria-labelledby="hero-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero copy */}
          <div className="text-center mb-8">
            <h1
              id="hero-heading"
              className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-brand-primary leading-tight mb-4"
            >
              Review ACA Marketplace plans and check your subsidy eligibility —{" "}
              <span className="whitespace-nowrap">free, in under 2 minutes.</span>
            </h1>
            <p className="text-brand-accent font-semibold text-base sm:text-lg max-w-3xl mx-auto">
              Open Enrollment Period (OEP) runs November 1 – January 15. You may also qualify for a
              Special Enrollment Period (SEP) if you&rsquo;ve had a recent life event — new job,
              marriage, baby, moved, or lost coverage.
            </p>
          </div>

          {/* Two-column: funnel + call card */}
          <div className="flex flex-col lg:flex-row gap-6 items-start">
            {/* Call card on mobile stacks above */}
            <div className="w-full lg:hidden">
              <CallCard />
            </div>

            {/* Funnel card */}
            <div className="flex-1 min-w-0">
              <QuoteFunnel />
            </div>

            {/* Sticky call card on desktop */}
            <div className="hidden lg:block w-72 shrink-0 sticky top-24">
              <CallCard />
            </div>
          </div>

          {/* Trust strip */}
          <div className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-3">
            {[
              { icon: "🔒", label: "SSL Secure" },
              { icon: "🆓", label: "Free Service" },
              { icon: "⚡", label: "Licensed Agents" },
              { icon: "🛡️", label: "No Obligation" },
            ].map(({ icon, label }) => (
              <div key={label} className="flex items-center gap-2 text-gray-700 font-medium text-sm">
                <span aria-hidden="true">{icon}</span>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WhyUs />
      <FAQ />
    </>
  );
}
