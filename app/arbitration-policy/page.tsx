import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Arbitration Policy | PrimeHealthACA",
  description:
    "PrimeHealthACA Arbitration Policy — dispute resolution, class action waiver, and opt-out procedure.",
  alternates: {
    canonical: "https://primehealthaca.com/arbitration-policy",
  },
};

export default function ArbitrationPolicyPage() {
  return (
    <div className="bg-white">
      <div className="bg-brand-primary py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-white">
            Arbitration Policy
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

        <section className="mb-10" aria-labelledby="ap-agree">
          <h2 id="ap-agree" className="font-heading text-2xl font-bold text-brand-primary mb-4">
            1. Agreement to Arbitrate
          </h2>
          <p className="text-gray-700">
            By using primehealthaca.com or any services offered by PrimeHealthACA, you agree that
            any dispute, claim, or controversy arising out of or relating to your use of our
            website, services, or these Terms &amp; Conditions — including disputes about their
            formation, interpretation, or breach — will be resolved exclusively through binding
            individual arbitration, except as otherwise provided herein.
          </p>
          <p className="text-gray-700 mt-3">
            This arbitration agreement applies to all disputes including, but not limited to, those
            arising from TCPA claims, insurance referrals, data privacy, and marketing
            communications.
          </p>
        </section>

        <section className="mb-10" aria-labelledby="ap-waiver">
          <h2 id="ap-waiver" className="font-heading text-2xl font-bold text-brand-primary mb-4">
            2. Class Action Waiver
          </h2>
          <div className="p-4 bg-brand-primary/5 border border-brand-primary/20 rounded-xl">
            <p className="text-gray-700 font-semibold">
              YOU AND PRIMEHEALTHACA AGREE THAT EACH MAY BRING CLAIMS AGAINST THE OTHER ONLY IN
              YOUR OR ITS INDIVIDUAL CAPACITY AND NOT AS A PLAINTIFF OR CLASS MEMBER IN ANY
              PURPORTED CLASS, COLLECTIVE, CONSOLIDATED, OR REPRESENTATIVE ACTION OR PROCEEDING.
            </p>
          </div>
          <p className="text-gray-700 mt-4">
            No arbitration or proceeding may be combined with another without the prior written
            consent of all parties to all affected arbitration agreements or proceedings.
          </p>
        </section>

        <section className="mb-10" aria-labelledby="ap-provider">
          <h2 id="ap-provider" className="font-heading text-2xl font-bold text-brand-primary mb-4">
            3. Arbitration Provider
          </h2>
          <p className="text-gray-700">
            Arbitration shall be conducted by the{" "}
            <strong>American Arbitration Association (AAA)</strong> under its Consumer Arbitration
            Rules, which are available at{" "}
            <a
              href="https://www.adr.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-accent underline"
            >
              www.adr.org
            </a>{" "}
            or by calling 1-800-778-7879. The arbitrator shall be a neutral party selected
            pursuant to AAA procedures.
          </p>
        </section>

        <section className="mb-10" aria-labelledby="ap-venue">
          <h2 id="ap-venue" className="font-heading text-2xl font-bold text-brand-primary mb-4">
            4. Venue and Governing Law
          </h2>
          <p className="text-gray-700">
            Unless you and PrimeHealthACA agree otherwise, arbitration will take place in
            [Placeholder County], [Placeholder State]. This agreement is governed by the Federal
            Arbitration Act and, where applicable, the laws of [Placeholder State], without regard
            to conflict-of-law principles.
          </p>
        </section>

        <section className="mb-10" aria-labelledby="ap-costs">
          <h2 id="ap-costs" className="font-heading text-2xl font-bold text-brand-primary mb-4">
            5. Costs and Fees
          </h2>
          <p className="text-gray-700">
            For consumer claims under $10,000, PrimeHealthACA will pay all AAA filing, administration,
            and arbitrator fees unless the arbitrator finds your claim frivolous. For claims of
            $10,000 or more, the AAA Consumer Arbitration Rules govern the payment of fees.
            Each party bears its own attorneys&rsquo; fees except as otherwise provided by law.
          </p>
        </section>

        <section className="mb-10" aria-labelledby="ap-optout">
          <h2 id="ap-optout" className="font-heading text-2xl font-bold text-brand-primary mb-4">
            6. 30-Day Opt-Out Procedure
          </h2>
          <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl mb-4">
            <p className="text-amber-800 text-sm font-semibold">
              You have the right to opt out of this arbitration agreement.
            </p>
          </div>
          <p className="text-gray-700">
            If you do not wish to be bound by this arbitration agreement, you must send written
            notice of your decision to opt out within <strong>30 days of first using our website
            or services</strong> by emailing{" "}
            <a href="mailto:privacy@primehealthaca.com" className="text-brand-accent underline">
              privacy@primehealthaca.com
            </a>{" "}
            with the subject line &ldquo;Arbitration Opt-Out.&rdquo; Your notice must include your
            name, address, and a clear statement that you wish to opt out of this arbitration
            agreement. Opting out will not affect any other terms of service.
          </p>
        </section>

        <section className="mb-10" aria-labelledby="ap-sever">
          <h2 id="ap-sever" className="font-heading text-2xl font-bold text-brand-primary mb-4">
            7. Severability
          </h2>
          <p className="text-gray-700">
            If any portion of this arbitration agreement is found to be unenforceable, that portion
            will be severed and the remaining provisions will remain in full force and effect.
            However, if the class action waiver is found unenforceable in a particular case, the
            entire arbitration agreement will be unenforceable for that case only.
          </p>
        </section>

        <section className="mb-10" aria-labelledby="ap-contact">
          <h2 id="ap-contact" className="font-heading text-2xl font-bold text-brand-primary mb-4">
            8. Contact
          </h2>
          <p className="text-gray-700">
            For questions about this Arbitration Policy, contact us at{" "}
            <a href="mailto:privacy@primehealthaca.com" className="text-brand-accent underline">
              privacy@primehealthaca.com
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
