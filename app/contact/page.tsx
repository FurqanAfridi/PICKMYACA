import type { Metadata } from "next";
import { Phone, Mail, Clock, MessageCircle, CheckCircle2, Info } from "lucide-react";
import QuoteForm from "@/components/forms/QuoteForm";
import ContactForm from "@/components/forms/ContactForm";
import CTABanner from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "Contact a Licensed ACA Specialist | PrimeHealthACA",
  description:
    "Speak with a licensed ACA insurance specialist. Call, email, or submit your free quote request — we respond within one business day and enrollment help is always free.",
  alternates: {
    canonical: "https://primehealthaca.com/contact",
  },
};

const contactFaqs = [
  {
    q: "How fast will an agent call me?",
    a: "Most clients hear from a licensed agent within 1–4 business hours after submitting a quote request. You can also select your preferred call time when filling out the form.",
  },
  {
    q: "Is the consultation really free?",
    a: "Yes — completely free, no hidden fees. Licensed agents are compensated by insurance carriers when you enroll, so there is zero cost to you for the quote, the consultation, and the enrollment assistance.",
  },
  {
    q: "What information should I have ready?",
    a: "It helps to know your household size, estimated annual income, and the ZIP codes of everyone who will be on the plan. You do not need your Social Security number to get a quote — only to officially enroll.",
  },
];

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "PrimeHealthACA",
  url: "https://primehealthaca.com",
  telephone: "+1-888-000-0000",
  email: "info@primehealthaca.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "[Company Address]",
    addressLocality: "[City]",
    addressRegion: "[State]",
    postalCode: "[ZIP]",
    addressCountry: "US",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "19:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "10:00",
      closes: "16:00",
    },
  ],
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />

      {/* Hero */}
      <section className="bg-brand-purple py-16" aria-labelledby="contact-heading">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-brand-red font-semibold text-sm uppercase tracking-wider mb-4">Get in Touch</p>
          <h1 id="contact-heading" className="font-heading text-4xl sm:text-5xl font-bold text-white mb-4">
            Talk to a Licensed ACA Specialist
          </h1>
          <p className="text-purple-100 text-xl max-w-2xl mx-auto">
            We&apos;re here to answer your questions — and help you enroll, free of charge.
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="py-16 bg-white" aria-label="Contact information and quote request">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Left: Contact info */}
            <div className="lg:col-span-2">
              <div className="bg-brand-purple rounded-2xl p-8 text-white sticky top-24">
                <h2 className="font-heading text-2xl font-bold mb-6">Contact Information</h2>

                <div className="space-y-5">
                  <a
                    href="tel:+18880000000"
                    className="flex items-start gap-4 group"
                    aria-label="Phone number"
                  >
                    <div className="w-10 h-10 rounded-xl bg-brand-red/20 flex items-center justify-center shrink-0 group-hover:bg-brand-red/30 transition-colors">
                      <Phone className="w-5 h-5 text-brand-red" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-gray-400 text-xs mb-0.5">Phone (Click to call)</p>
                      <p className="font-semibold text-white group-hover:text-brand-red transition-colors">
                        +1 (888) 000-0000
                      </p>
                    </div>
                  </a>

                  <a
                    href="mailto:info@primehealthaca.com"
                    className="flex items-start gap-4 group"
                    aria-label="Email address"
                  >
                    <div className="w-10 h-10 rounded-xl bg-brand-red/20 flex items-center justify-center shrink-0 group-hover:bg-brand-red/30 transition-colors">
                      <Mail className="w-5 h-5 text-brand-red" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-gray-400 text-xs mb-0.5">Email</p>
                      <p className="font-semibold text-white group-hover:text-brand-red transition-colors">
                        info@primehealthaca.com
                      </p>
                    </div>
                  </a>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-brand-red/20 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 text-brand-red" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-gray-400 text-xs mb-1">Business Hours (EST)</p>
                      <table className="text-sm text-white">
                        <tbody>
                          <tr>
                            <td className="pr-4 py-0.5 text-gray-300">Mon–Fri</td>
                            <td className="font-medium">9:00am – 7:00pm</td>
                          </tr>
                          <tr>
                            <td className="pr-4 py-0.5 text-gray-300">Saturday</td>
                            <td className="font-medium">10:00am – 4:00pm</td>
                          </tr>
                          <tr>
                            <td className="pr-4 py-0.5 text-gray-300">Sunday</td>
                            <td className="font-medium text-gray-400">Closed</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10">
                  <div className="flex items-start gap-3">
                    <MessageCircle className="w-5 h-5 text-brand-red shrink-0 mt-0.5" aria-hidden="true" />
                    <p className="text-purple-200 text-sm">
                      Most clients receive a callback within 1–4 business hours. For enrollment deadlines, call directly for fastest service.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Forms */}
            <div className="lg:col-span-3 space-y-10">
              {/* Quote form */}
              <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
                <h2 className="font-heading text-2xl font-bold text-brand-purple mb-2">
                  Request Your Free Quote
                </h2>
                <p className="text-gray-600 text-sm mb-6">
                  Fill out our 3-step form and a licensed agent will contact you with personalized ACA plan options.
                </p>
                <QuoteForm />
              </div>

              {/* Simple contact form */}
              <div className="bg-gray-50 border border-gray-200 rounded-2xl p-8">
                <h2 className="font-heading text-xl font-bold text-brand-purple mb-2">
                  Have a Quick Question?
                </h2>
                <p className="text-gray-600 text-sm mb-6">
                  Send us a message and we&apos;ll respond within one business day.
                </p>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map section */}
      <section className="bg-gray-50 py-12" aria-label="Office location map">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-brand-purple mb-6">Our Location</h2>
          <div className="rounded-2xl overflow-hidden border border-gray-200 h-64">
            {/* TODO: Replace the src with your actual Google Maps embed URL */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d387193.305935303!2d-74.25987368715491!3d40.69714941932609!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sus!4v1620000000000"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="PrimeHealthACA office location"
              aria-label="Google map showing our office location"
            />
          </div>
        </div>
      </section>

      {/* Contact FAQ */}
      <section className="py-16 bg-white" aria-labelledby="contact-faq-heading">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="contact-faq-heading" className="font-heading text-2xl font-bold text-brand-purple mb-8 text-center">
            Common Questions About Contacting Us
          </h2>
          <div className="space-y-6">
            {contactFaqs.map(({ q, a }) => (
              <div key={q} className="flex gap-4">
                <div className="shrink-0 mt-0.5">
                  <CheckCircle2 className="w-5 h-5 text-brand-red" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-semibold text-brand-purple mb-1.5">{q}</h3>
                  <p className="text-gray-700 text-sm leading-relaxed">{a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        heading="Ready to Get Started? Your Free Quote Takes 2 Minutes."
        subtext="No obligation. No pressure. Just expert guidance from licensed agents."
      />
    </>
  );
}
