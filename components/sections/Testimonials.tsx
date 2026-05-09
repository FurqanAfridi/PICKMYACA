import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Maria G.",
    location: "Orlando, FL",
    quote:
      "I had no idea I qualified for a $0 premium plan. The agent walked me through every step and I was enrolled in less than an hour. I couldn't believe how easy it was!",
    initials: "MG",
  },
  {
    name: "David L.",
    location: "Phoenix, AZ",
    quote:
      "After losing my job, I was terrified about losing coverage. PrimeHealthACA found me a Silver plan for my whole family at a price I could afford. Truly a lifesaver.",
    initials: "DL",
  },
  {
    name: "Tasha R.",
    location: "Atlanta, GA",
    quote:
      "The 3-step quote form was so simple, and my agent called me the same day. No pressure, just helpful. I finally have peace of mind about my health coverage.",
    initials: "TR",
  },
];

function StarRating() {
  return (
    <div className="flex gap-0.5 mb-4" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" aria-hidden="true" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section
      className="py-20 bg-gray-50"
      aria-labelledby="testimonials-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-brand-red font-semibold text-sm uppercase tracking-wider mb-3">
            Real Stories
          </p>
          <h2 id="testimonials-heading" className="font-heading text-3xl sm:text-4xl font-bold text-brand-purple mb-4">
            Families Who Found Coverage With PrimeHealthACA
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <figure
              key={t.name}
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200 flex flex-col"
            >
              <StarRating />
              <blockquote className="text-gray-700 leading-relaxed mb-6 flex-1">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full bg-brand-purple flex items-center justify-center text-white font-bold text-sm shrink-0"
                  aria-hidden="true"
                >
                  {t.initials}
                </div>
                <div>
                  <p className="font-semibold text-brand-purple text-sm">{t.name}</p>
                  <p className="text-gray-500 text-xs">{t.location}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
