import QuoteDialog from "@/components/forms/QuoteDialog";

interface CTABannerProps {
  heading?: string;
  subtext?: string;
}

export default function CTABanner({
  heading = "Get Covered Today — Your Free ACA Quote Takes Less Than 2 Minutes.",
  subtext = "Compare plans, check your subsidy, and talk to a licensed agent — all for free.",
}: CTABannerProps) {
  return (
    <section
      className="py-16 bg-brand-purple"
      aria-labelledby="cta-banner-heading"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 id="cta-banner-heading" className="font-heading text-3xl sm:text-4xl font-bold text-white mb-4">
          {heading}
        </h2>
        <p className="text-purple-200 text-lg mb-8">{subtext}</p>
        <QuoteDialog
          trigger={
            <button className="bg-brand-red text-white font-bold px-10 py-4 rounded-xl text-lg hover:bg-[#b01626] hover:-translate-y-0.5 transition-all duration-150 shadow-lg">
              Get My Free Quote →
            </button>
          }
        />
      </div>
    </section>
  );
}
