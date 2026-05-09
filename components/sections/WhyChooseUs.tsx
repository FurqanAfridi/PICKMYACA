import { Shield, DollarSign, HeartPulse } from "lucide-react";

const features = [
  {
    icon: DollarSign,
    title: "Save With Subsidies",
    description:
      "Most enrollees qualify for premium tax credits that dramatically lower monthly premiums. We help you find and apply every dollar of savings you're entitled to.",
  },
  {
    icon: Shield,
    title: "Plans for Every Budget",
    description:
      "Bronze, Silver, Gold, and Platinum tiers across major carriers — we compare dozens of plans to match your coverage needs with your budget.",
  },
  {
    icon: HeartPulse,
    title: "Real Human Help",
    description:
      "Licensed agents guide you through every step of enrollment at no cost. No chatbots, no runaround — just real experts who care about your health coverage.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      className="py-20 bg-white"
      aria-labelledby="why-primehealthaca-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-brand-red font-semibold text-sm uppercase tracking-wider mb-3">
            Why PrimeHealthACA
          </p>
          <h2 id="why-primehealthaca-heading" className="font-heading text-3xl sm:text-4xl font-bold text-brand-purple mb-4">
            The Smarter Way to Get ACA Coverage
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            We do the heavy lifting so you can focus on what matters — your family&apos;s health.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group bg-white border border-gray-200 rounded-2xl p-8 hover:shadow-lg hover:border-brand-red/30 transition-all duration-200 text-center"
            >
              <div className="w-14 h-14 rounded-2xl bg-brand-purple/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-brand-purple/20 transition-colors">
                <Icon className="w-7 h-7 text-brand-purple" aria-hidden="true" />
              </div>
              <div className="w-12 h-1 bg-brand-red rounded-full mx-auto mb-4" aria-hidden="true" />
              <h3 className="font-heading text-xl font-bold text-brand-purple mb-3">{title}</h3>
              <p className="text-gray-600 leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
