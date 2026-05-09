import { Shield, Star, DollarSign, MapPin } from "lucide-react";

const items = [
  { icon: MapPin, text: "Licensed in 50 States" },
  { icon: Star, text: "Top-Rated Carriers" },
  { icon: DollarSign, text: "Subsidy Eligibility Check" },
  { icon: Shield, text: "BBB Accredited" },
];

export default function TrustStrip() {
  return (
    <section
      className="bg-white border-b border-gray-200 py-8"
      aria-label="Trust indicators"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-3 justify-center">
              <div className="w-10 h-10 rounded-full bg-brand-purple/10 flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-brand-purple" aria-hidden="true" />
              </div>
              <span className="font-semibold text-brand-purple text-sm">{text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
