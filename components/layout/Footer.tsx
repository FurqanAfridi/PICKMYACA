import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, Clock } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="bg-brand-dark text-white"
      role="contentinfo"
      aria-label="Site footer"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        {/* 4-column grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Col 1: Brand */}
          <div>
            <Link href="/" aria-label="PickMyACA — Home">
              <Image
                src="/logo.svg"
                alt="PickMyACA"
                width={180}
                height={46}
                className="h-11 w-auto brightness-0 invert mb-4"
              />
            </Link>
            <p className="text-gray-300 text-sm leading-relaxed mb-3">
              Helping Americans find affordable ACA health coverage.
            </p>
            <p className="text-gray-400 text-xs leading-relaxed">
              PickMyACA is a private, independent insurance agency. Licensed insurance agents are available to assist with plan selection and enrollment.
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About PickMyACA" },
                { href: "/contact", label: "Contact Us" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-gray-300 text-sm hover:text-brand-light transition-colors duration-150"
                  >
                    {label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contact"
                  className="text-brand-light text-sm font-semibold hover:text-white transition-colors duration-150"
                >
                  Get a Free Quote →
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Legal */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
              Legal
            </h3>
            <ul className="space-y-2">
              {[
                { href: "/privacy-policy", label: "Privacy Policy" },
                { href: "/terms-and-conditions", label: "Terms & Conditions" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-gray-300 text-sm hover:text-brand-light transition-colors duration-150"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact */}
          <div>
            <h3 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">
              Contact Us
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+18880000000"
                  className="flex items-center gap-2 text-gray-300 text-sm hover:text-brand-light transition-colors duration-150"
                  aria-label="Phone number"
                >
                  <Phone className="w-4 h-4 shrink-0 text-brand-light" aria-hidden="true" />
                  <span>+1 (888) 000-0000</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@pickmyaca.com"
                  className="flex items-center gap-2 text-gray-300 text-sm hover:text-brand-light transition-colors duration-150"
                  aria-label="Email address"
                >
                  <Mail className="w-4 h-4 shrink-0 text-brand-light" aria-hidden="true" />
                  <span>info@pickmyaca.com</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-2 text-gray-300 text-sm">
                  <Clock className="w-4 h-4 shrink-0 text-brand-light mt-0.5" aria-hidden="true" />
                  <div>
                    <p>Mon–Fri: 9am–7pm EST</p>
                    <p>Sat: 10am–4pm EST</p>
                    <p>Sun: Closed</p>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          {/* Compliance disclaimer */}
          <p className="text-gray-400 text-xs leading-relaxed mb-4 max-w-4xl">
            <em>
              PickMyACA is a private, independent insurance agency and is not affiliated with or endorsed by the U.S. government, Healthcare.gov, the Centers for Medicare &amp; Medicaid Services, or any state or federal Marketplace. Plans and benefits vary by state and provider.
            </em>
          </p>
          <p className="text-gray-500 text-xs">
            &copy; {year} PickMyACA. All rights reserved.
          </p>
        </div>
      </div>

      {/* Mobile floating call button */}
      <a
        href="tel:+18880000000"
        className="fixed bottom-6 right-6 z-30 lg:hidden bg-brand-light text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center hover:bg-[#1e96cc] transition-colors active:scale-95"
        aria-label="Call PickMyACA"
      >
        <Phone className="w-6 h-6" aria-hidden="true" />
      </a>
    </footer>
  );
}
