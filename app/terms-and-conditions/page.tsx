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
      {/* Header */}
      <div className="bg-brand-purple py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-white">Terms & Conditions</h1>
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

          <section className="mb-10" aria-labelledby="terms-acceptance">
            <h2 id="terms-acceptance" className="font-heading text-2xl font-bold text-brand-purple mb-4">1. Acceptance of Terms</h2>
            <p className="text-gray-700">
              By accessing or using the PrimeHealthACA website (primehealthaca.com) or any of our services, you agree to be bound by these Terms and Conditions. If you do not agree to these terms, you may not use our website or services. We reserve the right to modify these terms at any time, and your continued use of the site constitutes acceptance of any changes.
            </p>
          </section>

          <section className="mb-10" aria-labelledby="terms-service">
            <h2 id="terms-service" className="font-heading text-2xl font-bold text-brand-purple mb-4">2. Description of Service</h2>
            <p className="text-gray-700">
              PrimeHealthACA is a <strong>free quote-matching and lead-referral service</strong> that connects consumers with licensed insurance agents and carriers who offer ACA-compliant health insurance plans through the Health Insurance Marketplace.
            </p>
            <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mt-4">
              <p className="text-purple-800 text-sm font-medium">
                <strong>Important Disclosure:</strong> PrimeHealthACA is not an insurer, not a government agency, and is not affiliated with Healthcare.gov or any state or federal Marketplace. We do not underwrite insurance policies. All plans are offered by licensed insurance carriers.
              </p>
            </div>
            <p className="text-gray-700 mt-4">
              Our service includes:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-1 mt-2">
              <li>Collecting your household information to assess plan eligibility</li>
              <li>Estimating potential subsidy amounts based on the information you provide</li>
              <li>Connecting you with licensed agents who can present plan options and assist with enrollment</li>
              <li>Providing educational content about ACA coverage options</li>
            </ul>
          </section>

          <section className="mb-10" aria-labelledby="terms-no-guarantee">
            <h2 id="terms-no-guarantee" className="font-heading text-2xl font-bold text-brand-purple mb-4">3. No Guarantee of Subsidy, Plan Availability, or Rates</h2>
            <p className="text-gray-700">
              Any subsidy estimates provided through our service are approximations based on the information you supply and current federal poverty guidelines. Actual subsidy amounts are determined by the federal government and the Health Insurance Marketplace. We make no guarantee that:
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-1 mt-2">
              <li>Any specific plan will be available in your area</li>
              <li>You will qualify for a subsidy or specific premium tax credit amount</li>
              <li>Premium rates shown in any estimate will be the final rates at enrollment</li>
              <li>A specific doctor, hospital, or medication will be covered by any plan</li>
            </ul>
            <p className="text-gray-700 mt-3">
              Final plan availability, rates, and subsidy amounts are determined at the time of official enrollment through the Marketplace.
            </p>
          </section>

          <section className="mb-10" aria-labelledby="terms-user-responsibilities">
            <h2 id="terms-user-responsibilities" className="font-heading text-2xl font-bold text-brand-purple mb-4">4. User Responsibilities</h2>
            <p className="text-gray-700">You agree to:</p>
            <ul className="list-disc pl-6 text-gray-700 space-y-1 mt-2">
              <li>Provide accurate, complete, and current information when submitting a quote request, including your household income — as inaccurate income information can affect subsidy eligibility and may result in repayment obligations to the IRS</li>
              <li>Use our services only for lawful purposes</li>
              <li>Not misrepresent your identity or qualifications</li>
              <li>Not attempt to access areas of our systems you are not authorized to access</li>
              <li>Notify us promptly if your information changes</li>
            </ul>
          </section>

          <section className="mb-10" aria-labelledby="terms-ip">
            <h2 id="terms-ip" className="font-heading text-2xl font-bold text-brand-purple mb-4">5. Intellectual Property</h2>
            <p className="text-gray-700">
              All content on primehealthaca.com — including text, graphics, logos, images, and software — is the property of PrimeHealthACA or its licensors and is protected by applicable copyright and trademark laws. You may not reproduce, distribute, or create derivative works without our express written permission.
            </p>
          </section>

          <section className="mb-10" aria-labelledby="terms-third-party">
            <h2 id="terms-third-party" className="font-heading text-2xl font-bold text-brand-purple mb-4">6. Third-Party Links & Carrier Websites</h2>
            <p className="text-gray-700">
              Our website may contain links to third-party websites, including insurance carrier portals and Healthcare.gov. These links are provided for convenience only. We are not responsible for the content, privacy practices, or accuracy of third-party sites, and we do not endorse them. We encourage you to review the terms and privacy policies of any third-party site you visit.
            </p>
          </section>

          <section className="mb-10" aria-labelledby="terms-disclaimer">
            <h2 id="terms-disclaimer" className="font-heading text-2xl font-bold text-brand-purple mb-4">7. Disclaimer of Warranties</h2>
            <p className="text-gray-700">
              OUR SERVICES ARE PROVIDED &ldquo;AS IS&rdquo; AND &ldquo;AS AVAILABLE&rdquo; WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, OR NON-INFRINGEMENT. WE DO NOT WARRANT THAT OUR WEBSITE WILL BE UNINTERRUPTED, ERROR-FREE, OR FREE OF VIRUSES.
            </p>
          </section>

          <section className="mb-10" aria-labelledby="terms-liability">
            <h2 id="terms-liability" className="font-heading text-2xl font-bold text-brand-purple mb-4">8. Limitation of Liability</h2>
            <p className="text-gray-700">
              TO THE FULLEST EXTENT PERMITTED BY LAW, PICKMYACA AND ITS OFFICERS, DIRECTORS, EMPLOYEES, AND AGENTS SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES — INCLUDING LOSS OF PROFITS, DATA, OR GOODWILL — ARISING FROM YOUR USE OF OR INABILITY TO USE OUR SERVICES, EVEN IF WE HAVE BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES. OUR TOTAL LIABILITY SHALL NOT EXCEED ONE HUNDRED DOLLARS ($100).
            </p>
          </section>

          <section className="mb-10" aria-labelledby="terms-indemnification">
            <h2 id="terms-indemnification" className="font-heading text-2xl font-bold text-brand-purple mb-4">9. Indemnification</h2>
            <p className="text-gray-700">
              You agree to indemnify, defend, and hold harmless PrimeHealthACA and its officers, directors, employees, and agents from any claims, liabilities, damages, costs, or expenses (including reasonable attorneys&apos; fees) arising from your use of our services, your violation of these Terms, or your violation of any third-party rights.
            </p>
          </section>

          <section className="mb-10" aria-labelledby="terms-governing-law">
            <h2 id="terms-governing-law" className="font-heading text-2xl font-bold text-brand-purple mb-4">10. Governing Law</h2>
            <p className="text-gray-700">
              These Terms shall be governed by and construed in accordance with the laws of [Governing State], without regard to its conflict of law provisions. Any disputes shall be resolved in the courts of [Governing State].
            </p>
          </section>

          <section className="mb-10" aria-labelledby="terms-changes">
            <h2 id="terms-changes" className="font-heading text-2xl font-bold text-brand-purple mb-4">11. Changes to These Terms</h2>
            <p className="text-gray-700">
              We reserve the right to modify these Terms at any time. Changes are effective when posted to this page. We will update the &ldquo;Last updated&rdquo; date accordingly. Your continued use of our services constitutes acceptance of the revised Terms.
            </p>
          </section>

          <section className="mb-10" aria-labelledby="terms-contact">
            <h2 id="terms-contact" className="font-heading text-2xl font-bold text-brand-purple mb-4">12. Contact</h2>
            <p className="text-gray-700">
              If you have questions about these Terms and Conditions, please contact us:
            </p>
            <div className="mt-3 text-gray-700">
              <p><strong>Email:</strong> <a href="mailto:legal@primehealthaca.com" className="text-brand-red underline">legal@primehealthaca.com</a></p>
              <p><strong>Address:</strong> [Company Address]</p>
              <p><strong>Phone:</strong> +1 (888) 000-0000</p>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}
