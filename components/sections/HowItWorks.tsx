import QuoteDialog from "@/components/forms/QuoteDialog";

const steps = [
  {
    number: "1",
    title: "Tell Us About Your Household",
    description: "Enter your ZIP code, family size, and estimated income to check subsidy eligibility and plan availability in your area.",
  },
  {
    number: "2",
    title: "See Your Matched Plans",
    description: "We compare Marketplace options across carriers and calculate your estimated tax credits so you can see real premiums.",
  },
  {
    number: "3",
    title: "Enroll With Confidence",
    description: "A licensed agent walks you through the enrollment process step by step — at no charge, ever.",
  },
];

export default function HowItWorks() {
  return (
    <section
      className="py-20 bg-gray-50"
      aria-labelledby="how-it-works-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-brand-light font-semibold text-sm uppercase tracking-wider mb-3">
            Simple Process
          </p>
          <h2 id="how-it-works-heading" className="font-heading text-3xl sm:text-4xl font-bold text-brand-dark mb-4">
            How It Works
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            From first click to enrolled — we make ACA coverage simple.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connector line — desktop only */}
          <div className="hidden lg:block absolute top-10 left-1/6 right-1/6 h-0.5 bg-brand-light/30" aria-hidden="true" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {steps.map(({ number, title, description }) => (
              <div key={number} className="relative flex flex-col items-center text-center lg:items-center">
                {/* Step circle */}
                <div className="w-20 h-20 rounded-full bg-brand-dark flex items-center justify-center mb-5 shrink-0 shadow-md relative z-10">
                  <span className="font-heading text-2xl font-bold text-white">{number}</span>
                </div>
                <h3 className="font-heading text-xl font-bold text-brand-dark mb-3">{title}</h3>
                <p className="text-gray-600 leading-relaxed max-w-xs">{description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-14">
          <QuoteDialog
            trigger={
              <button className="bg-brand-light text-white font-semibold px-8 py-4 rounded-xl text-lg hover:bg-[#1e96cc] hover:-translate-y-0.5 transition-all duration-150 shadow-md">
                Start Step 1 — Get Your Free Quote
              </button>
            }
          />
        </div>
      </div>
    </section>
  );
}
