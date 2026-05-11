import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | PrimeHealthACA",
  description:
    "PrimeHealthACA Privacy Policy — how we collect, use, and protect your personal information when you use our ACA health insurance quote service.",
  alternates: {
    canonical: "https://primehealthaca.com/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white">
      <div className="bg-brand-primary py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-white">Privacy Policy</h1>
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

        <section className="mb-10" aria-labelledby="pp-intro">
          <h2 id="pp-intro" className="font-heading text-2xl font-bold text-brand-primary mb-4">
            1. Introduction &amp; Scope
          </h2>
          <p className="text-gray-700">
            PrimeHealthACA (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) operates the
            website primehealthaca.com and provides a free health insurance quote-matching and
            enrollment assistance service. This Privacy Policy explains how we collect, use, share,
            and protect your personal information when you visit our website, submit a quote request,
            or communicate with us.
          </p>
          <p className="text-gray-700 mt-3">
            By using our website or submitting information, you agree to the practices described in
            this Privacy Policy. If you do not agree, please do not use our services.
          </p>
        </section>

        <section className="mb-10" aria-labelledby="pp-collect">
          <h2 id="pp-collect" className="font-heading text-2xl font-bold text-brand-primary mb-4">
            2. Information We Collect
          </h2>
          <h3 className="font-semibold text-brand-primary mt-4 mb-2">
            Personal Information You Provide
          </h3>
          <p className="text-gray-700">When you request a quote or contact us, we collect:</p>
          <ul className="list-disc pl-6 text-gray-700 space-y-1 mt-2">
            <li>Name (first and last)</li>
            <li>Email address and phone number</li>
            <li>ZIP code and state of residence</li>
            <li>Date of birth and age range</li>
            <li>Household income band (optional)</li>
            <li>Coverage preferences and current insurance status</li>
          </ul>
          <h3 className="font-semibold text-brand-primary mt-6 mb-2">
            Automatically Collected Information
          </h3>
          <p className="text-gray-700">
            We automatically collect IP address, browser type, device information, pages visited,
            referring URLs, and cookie data when you visit our website.
          </p>
          <h3 className="font-semibold text-brand-primary mt-6 mb-2">Cookies &amp; Tracking</h3>
          <p className="text-gray-700">
            We use cookies, web beacons, and similar technologies for session management, analytics,
            and marketing attribution. You may disable cookies in your browser settings, though some
            site features may not function properly.
          </p>
        </section>

        <section className="mb-10" aria-labelledby="pp-use">
          <h2 id="pp-use" className="font-heading text-2xl font-bold text-brand-primary mb-4">
            3. How We Use Your Information
          </h2>
          <p className="text-gray-700">We use your information to:</p>
          <ul className="list-disc pl-6 text-gray-700 space-y-1 mt-2">
            <li>Match you with ACA health insurance plans appropriate for your household</li>
            <li>Estimate your subsidy eligibility based on income and household size</li>
            <li>Connect you with licensed insurance agents for enrollment assistance</li>
            <li>Communicate with you about your quote request via phone, email, and SMS</li>
            <li>Improve our website, tools, and services</li>
            <li>Comply with legal and regulatory obligations</li>
            <li>Send marketing communications where you have provided consent</li>
          </ul>
        </section>

        <section className="mb-10" aria-labelledby="pp-sharing">
          <h2 id="pp-sharing" className="font-heading text-2xl font-bold text-brand-primary mb-4">
            4. Sharing with Carriers and Licensed Agents
          </h2>
          <p className="text-gray-700">We may share your information with:</p>
          <ul className="list-disc pl-6 text-gray-700 space-y-2 mt-2">
            <li>
              <strong>Licensed insurance agents and agencies</strong> appointed to sell ACA plans in
              your state.
            </li>
            <li>
              <strong>Insurance carriers</strong> for the purpose of obtaining quotes or completing
              enrollment.
            </li>
            <li>
              <strong>Service providers</strong> (e.g., email platforms, CRM, analytics) who assist
              our operations under data processing agreements.
            </li>
            <li>
              <strong>Legal authorities</strong> when required by law, court order, or to protect
              our legal rights.
            </li>
          </ul>
          <p className="text-gray-700 mt-4">
            <strong>We do not sell your personal information to third-party data brokers.</strong>
          </p>
        </section>

        <section className="mb-10" aria-labelledby="pp-tcpa">
          <h2 id="pp-tcpa" className="font-heading text-2xl font-bold text-brand-primary mb-4">
            5. TCPA Consent &amp; Communications
          </h2>
          <p className="text-gray-700">
            By submitting a quote request and checking the TCPA consent box, you expressly consent
            to be contacted by PrimeHealthACA and its licensed insurance agents at the phone number
            and email address you provided, including through autodialed or prerecorded calls, SMS /
            text messages, and email communications.
          </p>
          <p className="text-gray-700 mt-3">
            Consent is not a condition of purchasing any insurance product. You may opt out at any
            time by replying STOP to any text, clicking &ldquo;Unsubscribe&rdquo; in any email, or
            calling us at{" "}
            <a href="tel:+18880000000" className="text-brand-accent underline">
              +1 (888) 000-0000
            </a>
            .
          </p>
        </section>

        <section className="mb-10" aria-labelledby="pp-cookies">
          <h2 id="pp-cookies" className="font-heading text-2xl font-bold text-brand-primary mb-4">
            6. Cookies, Pixels, and Analytics
          </h2>
          <p className="text-gray-700">
            We may use third-party analytics (e.g., Google Analytics) and advertising pixels to
            understand user behavior, measure campaign effectiveness, and improve our service. These
            tools may set their own cookies. Please review the respective privacy policies of those
            services for more information.
          </p>
        </section>

        <section className="mb-10" aria-labelledby="pp-security">
          <h2 id="pp-security" className="font-heading text-2xl font-bold text-brand-primary mb-4">
            7. Data Security
          </h2>
          <p className="text-gray-700">
            We implement industry-standard security measures including SSL/TLS encryption, access
            controls, and regular security assessments to protect your information. No transmission
            over the internet is 100% secure, however, and we cannot guarantee absolute security.
          </p>
        </section>

        <section className="mb-10" aria-labelledby="pp-rights">
          <h2 id="pp-rights" className="font-heading text-2xl font-bold text-brand-primary mb-4">
            8. Your Rights (CCPA, GDPR, Do Not Sell)
          </h2>
          <p className="text-gray-700">Depending on your state of residence, you may have the right to:</p>
          <ul className="list-disc pl-6 text-gray-700 space-y-1 mt-2">
            <li>Access the personal information we hold about you</li>
            <li>Request correction of inaccurate data</li>
            <li>Request deletion of your personal information</li>
            <li>Opt out of marketing communications</li>
            <li>
              <strong>California residents (CCPA):</strong> Opt out of sale of personal data (we do
              not sell personal data)
            </li>
            <li>
              <strong>EEA/UK residents (GDPR):</strong> Data portability, right to object, and
              right to erasure
            </li>
          </ul>
          <p className="text-gray-700 mt-3">
            To exercise any rights, contact us at{" "}
            <a href="mailto:privacy@primehealthaca.com" className="text-brand-accent underline">
              privacy@primehealthaca.com
            </a>
            .
          </p>
        </section>

        <section className="mb-10" aria-labelledby="pp-children">
          <h2 id="pp-children" className="font-heading text-2xl font-bold text-brand-primary mb-4">
            9. Children&apos;s Privacy
          </h2>
          <p className="text-gray-700">
            Our services are intended for adults 18 years of age and older. We do not knowingly
            collect personal information from children under 18. If you believe we have
            inadvertently collected such information, please contact us immediately.
          </p>
        </section>

        <section className="mb-10" aria-labelledby="pp-hipaa">
          <h2 id="pp-hipaa" className="font-heading text-2xl font-bold text-brand-primary mb-4">
            10. HIPAA Note
          </h2>
          <p className="text-gray-700">
            PrimeHealthACA is not a HIPAA-covered entity. We treat any health-related information
            you share with us with strict confidentiality and share it only as necessary to match
            you with appropriate insurance plans.
          </p>
        </section>

        <section className="mb-10" aria-labelledby="pp-changes">
          <h2 id="pp-changes" className="font-heading text-2xl font-bold text-brand-primary mb-4">
            11. Changes to This Policy
          </h2>
          <p className="text-gray-700">
            We may update this Privacy Policy periodically. When we do, we will update the &ldquo;Last
            Updated&rdquo; date. Continued use of our services after changes constitutes acceptance
            of the updated policy.
          </p>
        </section>

        <section className="mb-10" aria-labelledby="pp-contact">
          <h2 id="pp-contact" className="font-heading text-2xl font-bold text-brand-primary mb-4">
            12. Contact
          </h2>
          <p className="text-gray-700">
            For privacy-related questions or requests, contact our Privacy Team:
          </p>
          <div className="mt-3 text-gray-700">
            <p>
              <strong>Email:</strong>{" "}
              <a href="mailto:privacy@primehealthaca.com" className="text-brand-accent underline">
                privacy@primehealthaca.com
              </a>
            </p>
            <p>
              <strong>Phone:</strong>{" "}
              <a href="tel:+18880000000" className="text-brand-accent underline">
                +1 (888) 000-0000
              </a>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
