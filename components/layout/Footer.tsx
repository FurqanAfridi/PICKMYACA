import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="bg-brand-primary text-white"
      role="contentinfo"
      aria-label="Site footer"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        {/* Logo + tagline */}
        <div className="flex flex-col items-center mb-8">
          <Link href="/" aria-label="PrimeHealthACA — Home">
            <Image
              src="/logo.svg"
              alt="PrimeHealthACA"
              width={220}
              height={64}
              className="h-16 w-auto brightness-0 invert mb-3"
            />
          </Link>
          <p className="text-white/80 text-sm text-center">
            Helping Americans find affordable ACA health coverage.
          </p>
        </div>

        {/* Compliance disclaimer */}
        <div className="border-t border-white/20 pt-8 mb-6">
          <p className="text-white/70 text-xs leading-relaxed mb-4">
            PrimeHealthACA is a private, independent insurance referral service. We are not affiliated with
            or endorsed by the U.S. government, Healthcare.gov, the Centers for Medicare &amp; Medicaid
            Services, or any state or federal Health Insurance Marketplace. Participating sales agencies
            represent ACA Marketplace plans, Short-Term Medical, Dental, Vision, and other supplemental
            health insurance products. We do not offer every plan available in your area. Currently, we work
            with [insert number] carriers offering [insert number] products in your area.
          </p>
          <p className="text-white/70 text-xs leading-relaxed mb-4">
            To ensure you have full information on all options available to you, please visit{" "}
            <a
              href="https://healthcare.gov"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white transition-colors"
            >
              Healthcare.gov
            </a>{" "}
            or call 1-800-318-2596 (TTY: 1-855-889-4325), which is available 24 hours a day, 7 days a week.
            Alternatively, you can contact your state&rsquo;s Marketplace directly.
          </p>
          <p className="text-white/60 text-xs">Last Updated: May 11, 2026.</p>
        </div>

        {/* Bottom strip */}
        <div className="border-t border-white/20 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/60 text-xs">
            &copy; {year} PrimeHealthACA. All rights reserved.
          </p>
          <nav aria-label="Legal links" className="flex items-center gap-4 text-xs">
            {[
              { href: "/privacy-policy", label: "Privacy Policy" },
              { href: "/terms-and-conditions", label: "Terms & Conditions" },
              { href: "/arbitration-policy", label: "Arbitration Policy" },
            ].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="text-white/70 hover:text-brand-accent transition-colors duration-150"
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Mobile sticky call bar */}
      <a
        href="tel:+18880000000"
        className="fixed bottom-0 left-0 right-0 z-30 lg:hidden flex items-center justify-center gap-3 bg-brand-accent text-white py-3 px-4 shadow-lg"
        aria-label="Call PrimeHealthACA now"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.64 3.36a2 2 0 0 1 1.99-2.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6.06 6.06l.98-.98a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
        <span className="font-semibold">Call Now — +1 (888) 000-0000</span>
      </a>
    </footer>
  );
}
