import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions | PrimeHealthACA",
  description:
    "PrimeHealthACA Terms and Conditions — the rules governing your use of our free ACA health insurance quote and enrollment assistance service.",
  alternates: {
    canonical: "https://primehealthaca.com/terms-and-conditions",
  },
};

export default function TermsPage() {
  return (
    <div className="bg-white">
      <div className="bg-brand-primary py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-white">
            Terms &amp; Conditions
          </h1>
          <p className="text-white/70 mt-2 text-sm">Last Updated: May 11, 2026</p>
        </div>
      </div>

      <div className="bg-amber-50 border-b border-amber-200 py-4">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-amber-800 text-sm">
            <strong>Attorney Review Notice:</strong> This template should be reviewed by a licensed
            insurance compliance attorney before going live.
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16" style={{ lineHeight: "1.8" }}>

        <section className="mb-10" aria-labelledby="tc-accept">
          <h2 id="tc-accept" className="font-heading text-2xl font-bold text-brand-primary mb-4">
            1. Acceptance
          </h2>
          <p className="text-gray-700">
            By accessing or using the PrimeHealthACA website (primehealthaca.com) or any of our
            services, you agree to be bound by these Terms &amp; Conditions. If you do not agree,
            you may not use our website or services.
          </p>
        </section>

        <section className="mb-10" aria-labelledby="tc-service">
          <h2 id="tc-service" className="font-heading text-2xl font-bold text-brand-primary mb-4">
            2. Description of Service
          </h2>
          <p className="text-gray-700">
            PrimeHealthACA is a <strong>free quote-matching and lead-referral service</strong> that
            connects consumers with licensed insurance agents and carriers offering ACA-compliant
            health insurance plans. PrimeHealthACA is <strong>not an insurer</strong>, not a
            government agency, and is <strong>not affiliated with Healthcare.gov</strong> or any
            state or federal Marketplace. We do not underwrite insurance policies.
          </p>
        </section>

        <section className="mb-10" aria-labelledby="tc-no-guarantee">
          <h2 id="tc-no-guarantee" className="font-heading text-2xl font-bold text-brand-primary mb-4">
            3. No Guarantee of Subsidy, Availability, or Premiums
          </h2>
          <p className="text-gray-700">
            PrimeHealthACA makes no guarantee of subsidy approval, plan availability, or specific
            premium amounts. Subsidy eligibility is determined by the federal government based on
            the information you provide. Actual plan pricing and availability depend on your state
            and carrier offerings.
          </p>
        </section>

        <section className="mb-10" aria-labelledby="tc-user">
          <h2 id="tc-user" className="font-heading text-2xl font-bold text-brand-primary mb-4">
            4. User Responsibilities
          </h2>
          <p className="text-gray-700">
            You agree to provide accurate, current, and complete information when using our
            services. Providing false information may result in inaccurate plan recommendations
            or subsidy estimates and may violate applicable laws.
          </p>
        </section>

        <section className="mb-10" aria-labelledby="tc-ip">
          <h2 id="tc-ip" className="font-heading text-2xl font-bold text-brand-primary mb-4">
            5. Intellectual Property
          </h2>
          <p className="text-gray-700">
            All content on primehealthaca.com, including text, graphics, logos, and software, is
            the property of PrimeHealthACA or its licensors and is protected by copyright and
            other intellectual property laws. You may not reproduce or distribute any content
            without prior written permission.
          </p>
        </section>

        <section className="mb-10" aria-labelledby="tc-third">
          <h2 id="tc-third" className="font-heading text-2xl font-bold text-brand-primary mb-4">
            6. Third-Party Links and Carrier Sites
          </h2>
          <p className="text-gray-700">
            Our website may link to carrier or agent websites. PrimeHealthACA is not responsible
            for the content, privacy practices, or accuracy of third-party websites. Visiting those
            sites is at your own risk.
          </p>
        </section>

        <section className="mb-10" aria-labelledby="tc-disclaimer">
          <h2 id="tc-disclaimer" className="font-heading text-2xl font-bold text-brand-primary mb-4">
            7. Disclaimer of Warranties
          </h2>
          <p className="text-gray-700">
            Our services are provided &ldquo;AS IS&rdquo; and &ldquo;AS AVAILABLE&rdquo; without
            warranties of any kind, express or implied, including without limitation warranties of
            merchantability, fitness for a particular purpose, or non-infringement.
          </p>
        </section>

        <section className="mb-10" aria-labelledby="tc-liability">
          <h2 id="tc-liability" className="font-heading text-2xl font-bold text-brand-primary mb-4">
            8. Limitation of Liability
          </h2>
          <p className="text-gray-700">
            To the fullest extent permitted by law, PrimeHealthACA shall not be liable for any
            indirect, incidental, special, consequential, or punitive damages arising out of or
            related to your use of our services, even if we have been advised of the possibility
            of such damages.
          </p>
        </section>

        <section className="mb-10" aria-labelledby="tc-indemnify">
          <h2 id="tc-indemnify" className="font-heading text-2xl font-bold text-brand-primary mb-4">
            9. Indemnification
          </h2>
          <p className="text-gray-700">
            You agree to indemnify and hold harmless PrimeHealthACA and its officers, directors,
            employees, and agents from any claims, damages, or expenses (including reasonable
            attorneys&rsquo; fees) arising from your use of our services or violation of these
            Terms.
          </p>
        </section>

        <section className="mb-10" aria-labelledby="tc-law">
          <h2 id="tc-law" className="font-heading text-2xl font-bold text-brand-primary mb-4">
            10. Governing Law
          </h2>
          <p className="text-gray-700">
            These Terms shall be governed by the laws of [Placeholder State], without regard to
            its conflict-of-law principles. Any disputes not subject to arbitration shall be
            resolved in the courts located in [Placeholder County], [Placeholder State].
          </p>
        </section>

        <section className="mb-10" aria-labelledby="tc-changes">
          <h2 id="tc-changes" className="font-heading text-2xl font-bold text-brand-primary mb-4">
            11. Changes to Terms
          </h2>
          <p className="text-gray-700">
            We reserve the right to modify these Terms at any time. Changes will be effective upon
            posting to primehealthaca.com. Your continued use of the site constitutes acceptance
            of the revised Terms.
          </p>
        </section>

        <section className="mb-10" aria-labelledby="tc-contact">
          <h2 id="tc-contact" className="font-heading text-2xl font-bold text-brand-primary mb-4">
            12. Contact
          </h2>
          <p className="text-gray-700">
            For questions about these Terms, contact us at{" "}
            <a href="mailto:info@primehealthaca.com" className="text-brand-accent underline">
              info@primehealthaca.com
            </a>{" "}
            or call{" "}
            <a href="tel:+18880000000" className="text-brand-accent underline">
              +1 (888) 000-0000
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
