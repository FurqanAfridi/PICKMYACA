"use client";

import QuoteDialog from "@/components/forms/QuoteDialog";

const tiers = [
  {
    name: "Bronze",
    topBarColor: "#B45309",
    value: "bronze",
    emoji: "🥉",
    description: "Lowest monthly premium, highest deductible.",
    bestFor: "Healthy individuals who want catastrophic protection and rarely use medical care.",
    tradeoff: "Low premium / High out-of-pocket",
  },
  {
    name: "Silver",
    topBarColor: "#6B7280",
    value: "silver",
    emoji: "🥈",
    description: "Balanced monthly cost and out-of-pocket expenses.",
    bestFor: "Most households — the only tier eligible for cost-sharing reductions (CSR) if income qualifies.",
    tradeoff: "Moderate premium / Moderate out-of-pocket",
    highlight: true,
  },
  {
    name: "Gold",
    topBarColor: "#D97706",
    value: "gold",
    emoji: "🥇",
    description: "Higher premium, much lower out-of-pocket costs.",
    bestFor: "Frequent doctor visits or ongoing prescriptions — pays for itself with higher use.",
    tradeoff: "Higher premium / Lower out-of-pocket",
  },
  {
    name: "Platinum",
    topBarColor: "#94A3B8",
    value: "platinum",
    emoji: "💎",
    description: "Highest premium, lowest possible out-of-pocket.",
    bestFor: "High medical use — chronic conditions, frequent hospitalizations, or heavy prescription needs.",
    tradeoff: "Highest premium / Lowest out-of-pocket",
  },
];

export default function MetalTiers() {
  return (
    <section
      className="py-20 bg-white"
      aria-labelledby="metal-tiers-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-brand-red font-semibold text-sm uppercase tracking-wider mb-3">
            ACA Plan Tiers
          </p>
          <h2 id="metal-tiers-heading" className="font-heading text-3xl sm:text-4xl font-bold text-brand-purple mb-4">
            Find the Right Metal Tier for You
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            ACA plans are grouped into four metal tiers based on how costs are split between you and your insurer.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative rounded-2xl border-2 flex flex-col overflow-hidden transition-all duration-200 hover:shadow-xl hover:-translate-y-1 ${
                tier.highlight
                  ? "border-brand-purple shadow-lg"
                  : "border-gray-200"
              }`}
            >
              {/* Tier color top bar — only allowed accent color outside brand palette */}
              <div
                className="h-1 w-full"
                style={{ backgroundColor: tier.topBarColor }}
                aria-hidden="true"
              />

              {tier.highlight && (
                <div className="bg-brand-purple text-white text-xs font-semibold text-center py-1.5 px-4">
                  Most Popular — Best for Subsidies
                </div>
              )}

              <div className="p-6 flex flex-col flex-1">
                <div className="text-4xl mb-3" aria-hidden="true">{tier.emoji}</div>
                <h3 className="font-heading text-xl font-bold text-brand-purple mb-2">{tier.name} Plan</h3>
                <p className="text-gray-600 text-sm mb-3">{tier.description}</p>

                <div className="bg-gray-50 rounded-lg p-3 mb-4">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Best For</p>
                  <p className="text-sm text-gray-700">{tier.bestFor}</p>
                </div>

                <div className="text-xs font-medium text-brand-purple mb-5">
                  {tier.tradeoff}
                </div>

                <div className="mt-auto">
                  <QuoteDialog
                    initialTier={tier.value}
                    trigger={
                      <button className="w-full py-2.5 px-4 bg-brand-red text-white text-sm font-semibold rounded-lg hover:bg-[#b01626] transition-colors">
                        Get {tier.name} Quote
                      </button>
                    }
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
