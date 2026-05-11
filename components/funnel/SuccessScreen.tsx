"use client";

import { CheckCircle2, Phone } from "lucide-react";

interface SuccessScreenProps {
  firstName: string;
  phone: string;
}

export default function SuccessScreen({ firstName, phone }: SuccessScreenProps) {
  return (
    <div className="text-center py-8 px-4" role="status" aria-live="polite">
      <div className="flex justify-center mb-4">
        <CheckCircle2
          className="w-20 h-20 text-brand-accent"
          aria-hidden="true"
        />
      </div>

      <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-primary mb-3">
        Thanks, {firstName}!
      </h2>
      <p className="text-gray-700 text-base mb-6">
        A licensed agent will call you shortly at{" "}
        <span className="font-semibold text-brand-primary">{phone}</span>.
        <br className="hidden sm:block" />
        {" "}We&rsquo;ll help you find the best ACA plan and maximize your subsidy.
      </p>

      <a
        href="tel:+18880000000"
        className="inline-flex items-center gap-2 bg-brand-accent text-white font-semibold px-8 py-3.5 rounded-lg hover:bg-[#b5172a] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2"
      >
        <Phone className="w-5 h-5" aria-hidden="true" />
        Call Now — +1 (888) 000-0000
      </a>

      <p className="mt-4 text-xs text-gray-700">
        Monday–Friday, 8:00am–7:00pm EST · Licensed in all 50 states
      </p>
    </div>
  );
}
