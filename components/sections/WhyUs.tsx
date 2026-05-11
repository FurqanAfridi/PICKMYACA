import { ShieldCheck, DollarSign, HeartPulse } from "lucide-react";

const ITEMS = [
  {
    icon: ShieldCheck,
    title: "Free, No-Obligation Quotes",
    body: "There&rsquo;s no cost to compare plans or talk to an agent. We&rsquo;re here to help — no pressure, ever.",
  },
  {
    icon: DollarSign,
    title: "Subsidy-Maximized Plans",
    body: "We help you claim every tax credit you qualify for under the ACA, so you pay as little as possible.",
  },
  {
    icon: HeartPulse,
    title: "Licensed in All 50 States",
    body: "Top-rated carriers, real human agents. We find the plan that fits your life and your budget.",
  },
];

export default function WhyUs() {
  return (
    <section
      className="py-14 bg-white"
      aria-labelledby="why-us-heading"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2
          id="why-us-heading"
          className="font-heading font-bold text-2xl sm:text-3xl text-brand-primary text-center mb-10"
        >
          Why PrimeHealthACA?
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {ITEMS.map(({ icon: Icon, title, body }) => (
            <div
              key={title}
              className="flex flex-col items-center text-center p-6 rounded-2xl border border-gray-100 bg-gray-100 hover:shadow-md transition-shadow duration-200"
            >
              <div className="w-12 h-12 rounded-full bg-brand-accent/10 flex items-center justify-center mb-4">
                <Icon className="w-6 h-6 text-brand-accent" aria-hidden="true" />
              </div>
              <h3 className="font-heading font-bold text-brand-primary text-lg mb-2">{title}</h3>
              <p
                className="text-gray-700 text-sm leading-relaxed"
                dangerouslySetInnerHTML={{ __html: body }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
