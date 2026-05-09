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
      {/* Header */}
      <div className="bg-brand-purple py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-white">Privacy Policy</h1>
          <p className="text-purple-200 mt-2">Last updated: May 9, 2026</p>
        </div>
      </div>

      {/* Compliance disclaimer */}
      <div className="bg-yellow-50 border-b border-yellow-200 py-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-yellow-800 text-sm">
            <strong>Attorney Review Notice:</strong> This template is provided as a starting point and should be reviewed by a licensed insurance compliance attorney before going live, especially regarding TCPA, CMS, and state-specific marketing rules.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="prose prose-gray max-w-none" style={{ lineHeight: "1.8" }}>

          <section className="mb-10" aria-labelledby="privacy-intro">
            <h2 id="privacy-intro" className="font-heading text-2xl font-bold text-brand-purple mb-4">1. Introduction & Scope</h2>
            <p className="text-gray-700">
              PrimeHealthACA (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) operates the website primehealthaca.com and provides a free health insurance quote-matching and enrollment assistance service. This Privacy Policy explains how we collect, use, share, and protect your personal information when you visit our website, submit a quote request, or communicate with us.
            </p>
            <p className="text-gray-700 mt-3">
              By using our website or submitting information, you agree to the practices described in this Privacy Policy. If you do not agree, please do not use our services.
            </p>
          </section>

          <section className="mb-10" aria-labelledby="privacy-collect">
            <h2 id="privacy-collect" className="font-heading text-2xl font-bold text-brand-purple mb-4">2. Information We Collect</h2>
            <h3 className="font-semibold text-brand-purple mt-4 mb-2">Personal Information You Provide</h3>
            <p className="text-gray-700">When you request a quote or contact us, we collect:</p>
            <ul className="list-disc pl-6 text-gray-700 space-y-1 mt-2">
              <li>Name (first and last)</li>
              <li>Email address and phone number</li>
              <li>ZIP code and state of residence</li>
              <li>Date of birth and age range</li>
              <li>Household size and estimated annual income</li>
              <li>Coverage preferences (plan tier, health priorities)</li>
              <li>Current insurance status</li>
              <li>Tobacco use status (required for ACA rating)</li>
            </ul>
            <h3 className="font-semibold text-brand-purple mt-6 mb-2">Automatically Collected Information</h3>
            <p className="text-gray-700">
              We automatically collect IP address, browser type, device information, pages visited, referring URLs, and cookie data when you visit our website. This information is used to improve site performance and user experience.
            </p>
            <h3 className="font-semibold text-brand-purple mt-6 mb-2">Cookies & Tracking Technologies</h3>
            <p className="text-gray-700">
              We use cookies, web beacons, and similar technologies for session management, analytics (e.g., Google Analytics), and marketing attribution. You may disable cookies in your browser settings, though some site features may not function properly.
            </p>
          </section>

          <section className="mb-10" aria-labelledby="privacy-use">
            <h2 id="privacy-use" className="font-heading text-2xl font-bold text-brand-purple mb-4">3. How We Use Your Information</h2>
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

          <section className="mb-10" aria-labelledby="privacy-sharing">
            <h2 id="privacy-sharing" className="font-heading text-2xl font-bold text-brand-purple mb-4">4. Sharing Your Information</h2>
            <p className="text-gray-700">We may share your information with:</p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2 mt-2">
              <li><strong>Licensed insurance agents and agencies</strong> who are appointed to sell ACA plans in your state.</li>
              <li><strong>Insurance carriers</strong> for the purpose of obtaining quotes or completing enrollment.</li>
              <li><strong>Service providers</strong> (e.g., email platforms, CRM tools, analytics) who assist our operations under data processing agreements.</li>
              <li><strong>Legal authorities</strong> when required by law, court order, or to protect our legal rights.</li>
            </ul>
            <p className="text-gray-700 mt-4">
              <strong>We do not sell your personal information to third-party data brokers.</strong> Agent and carrier partners are contractually required to use your information only for insurance-related purposes.
            </p>
          </section>

          <section className="mb-10" aria-labelledby="privacy-tcpa">
            <h2 id="privacy-tcpa" className="font-heading text-2xl font-bold text-brand-purple mb-4">5. TCPA Consent & Communications</h2>
            <p className="text-gray-700">
              By submitting a quote request and checking the TCPA consent box, you expressly consent to be contacted by PrimeHealthACA and its licensed insurance agents at the phone number and email address you provided, including through:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-1 mt-2">
              <li>Autodialed or prerecorded telephone calls</li>
              <li>SMS / text messages</li>
              <li>Email communications</li>
            </ul>
            <p className="text-gray-700 mt-3">
              Consent is not a condition of purchasing any insurance product. Message and data rates may apply. You may opt out at any time by replying STOP to any text message, clicking &ldquo;Unsubscribe&rdquo; in any email, or calling us at +1 (888) 000-0000.
            </p>
          </section>

          <section className="mb-10" aria-labelledby="privacy-security">
            <h2 id="privacy-security" className="font-heading text-2xl font-bold text-brand-purple mb-4">6. Data Security</h2>
            <p className="text-gray-700">
              We implement industry-standard security measures including SSL/TLS encryption, access controls, and regular security assessments to protect your information. However, no transmission over the internet is 100% secure. We encourage you to use strong passwords and protect your devices.
            </p>
          </section>

          <section className="mb-10" aria-labelledby="privacy-rights">
            <h2 id="privacy-rights" className="font-heading text-2xl font-bold text-brand-purple mb-4">7. Your Rights</h2>
            <p className="text-gray-700">Depending on your state of residence, you may have the right to:</p>
            <ul className="list-disc pl-6 text-gray-700 space-y-1 mt-2">
              <li>Access the personal information we hold about you</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your personal information</li>
              <li>Opt out of marketing communications</li>
              <li><strong>California residents (CCPA):</strong> Request disclosure of data sold or shared, and opt out via &ldquo;Do Not Sell My Personal Information&rdquo; (we do not sell personal data)</li>
              <li><strong>EEA/UK residents (GDPR):</strong> Additional rights including data portability and the right to object to processing</li>
            </ul>
            <p className="text-gray-700 mt-3">
              To exercise any of these rights, contact us at <a href="mailto:privacy@primehealthaca.com" className="text-brand-red underline">privacy@primehealthaca.com</a>.
            </p>
          </section>

          <section className="mb-10" aria-labelledby="privacy-children">
            <h2 id="privacy-children" className="font-heading text-2xl font-bold text-brand-purple mb-4">8. Children&apos;s Privacy</h2>
            <p className="text-gray-700">
              Our services are intended for adults 18 years of age and older. We do not knowingly collect personal information from children under 18. If you believe we have inadvertently collected such information, please contact us immediately.
            </p>
          </section>

          <section className="mb-10" aria-labelledby="privacy-hipaa">
            <h2 id="privacy-hipaa" className="font-heading text-2xl font-bold text-brand-purple mb-4">9. HIPAA Note</h2>
            <p className="text-gray-700">
              PrimeHealthACA is not a HIPAA-covered entity (we are not a healthcare provider, health plan, or healthcare clearinghouse). However, we treat any health-related information you share with us — such as tobacco use status or coverage priorities — with the highest level of confidentiality and share it only as necessary to match you with appropriate insurance plans.
            </p>
          </section>

          <section className="mb-10" aria-labelledby="privacy-changes">
            <h2 id="privacy-changes" className="font-heading text-2xl font-bold text-brand-purple mb-4">10. Changes to This Policy</h2>
            <p className="text-gray-700">
              We may update this Privacy Policy periodically. When we do, we will update the &ldquo;Last updated&rdquo; date at the top. We encourage you to review this page regularly. Continued use of our services after changes constitutes acceptance of the updated policy.
            </p>
          </section>

          <section className="mb-10" aria-labelledby="privacy-contact">
            <h2 id="privacy-contact" className="font-heading text-2xl font-bold text-brand-purple mb-4">11. Contact for Privacy Questions</h2>
            <p className="text-gray-700">
              If you have questions, concerns, or requests regarding this Privacy Policy, please contact our Privacy Team:
            </p>
            <div className="mt-3 text-gray-700">
              <p><strong>Email:</strong> <a href="mailto:privacy@primehealthaca.com" className="text-brand-red underline">privacy@primehealthaca.com</a></p>
              <p><strong>Address:</strong> [Company Address]</p>
              <p><strong>Phone:</strong> +1 (888) 000-0000</p>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}
