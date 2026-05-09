import QuoteDialog from "@/components/forms/QuoteDialog";

export default function SubsidyBanner() {
  return (
    <section
      className="py-16 bg-brand-light"
      aria-labelledby="subsidy-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-white/80 text-sm font-medium uppercase tracking-wider mb-3">
          Premium Tax Credits
        </p>
        <h2 id="subsidy-heading" className="font-heading text-3xl sm:text-4xl font-bold text-white mb-4 max-w-2xl mx-auto">
          4 Out of 5 Enrollees Qualify for Premium Tax Credits
        </h2>
        <p className="text-white/90 text-lg mb-8 max-w-xl mx-auto">
          See if you qualify for government subsidies that could lower your monthly premium to as little as $0 — in under 2 minutes.
        </p>
        <QuoteDialog
          trigger={
            <button className="bg-brand-dark text-white font-bold px-10 py-4 rounded-xl text-lg hover:bg-[#0d3a5f] hover:-translate-y-0.5 transition-all duration-150 shadow-lg">
              Check My Subsidy →
            </button>
          }
        />
        <p className="text-white/70 text-sm mt-4">Free. No obligation. Takes 2 minutes.</p>
      </div>
    </section>
  );
}
