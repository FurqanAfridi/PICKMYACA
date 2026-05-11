import { Phone, Clock, Shield } from "lucide-react";

export default function CallCard() {
  return (
    <div
      className="bg-white rounded-2xl shadow-md border border-gray-100 p-6"
      aria-label="Contact a licensed insurance agent"
    >
      <div className="flex items-center gap-2 mb-1">
        <Phone className="w-5 h-5 text-brand-accent shrink-0" aria-hidden="true" />
        <p className="text-gray-700 text-sm font-medium">Speak with a licensed insurance agent</p>
      </div>

      <a
        href="tel:+18880000000"
        className="block text-brand-accent font-heading font-bold text-2xl lg:text-3xl hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 rounded mt-1 mb-3"
        aria-label="Call +1 (888) 000-0000"
      >
        +1 (888) 000-0000
      </a>

      <div className="flex items-center gap-1.5 text-gray-700 text-xs mb-4">
        <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>Monday–Friday, 8:00am–7:00pm EST</span>
      </div>

      <a
        href="tel:+18880000000"
        className="block w-full text-center bg-brand-accent text-white font-semibold py-3 rounded-lg hover:bg-[#b5172a] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2"
        aria-label="Call now"
      >
        Call Now — Free
      </a>

      <div className="flex items-center justify-center gap-1.5 mt-3 text-gray-700 text-xs">
        <Shield className="w-3.5 h-3.5 text-brand-primary shrink-0" aria-hidden="true" />
        <span>Licensed in all 50 states · No obligation</span>
      </div>
    </div>
  );
}
