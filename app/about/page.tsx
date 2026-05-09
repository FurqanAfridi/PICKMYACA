import type { Metadata } from "next";
import { Shield, Target, Eye, Heart, Users, Star, MapPin, Award } from "lucide-react";
import CTABanner from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "About PrimeHealthACA — Our Story, Mission & Licensed Agents",
  description:
    "Learn about PrimeHealthACA — a free, independent ACA insurance agency helping Americans navigate the Health Insurance Marketplace. Meet our licensed agents and learn our mission.",
  alternates: {
    canonical: "https://primehealthaca.com/about",
  },
};

const team = [
  {
    name: "James Carter",
    title: "Licensed Health Insurance Agent",
    npn: "NPN# 0000001",
    bio: "10+ years helping families find affordable coverage across the Southeast. Specializes in subsidy optimization.",
    initials: "JC",
  },
  {
    name: "Sandra Morales",
    title: "Senior ACA Enrollment Specialist",
    npn: "NPN# 0000002",
    bio: "Former healthcare navigator with expertise in marketplace plans, Special Enrollment Periods, and Medicaid transitions.",
    initials: "SM",
  },
  {
    name: "Kevin Okafor",
    title: "Licensed Insurance Agent",
    npn: "NPN# 0000003",
    bio: "Passionate about closing the coverage gap. Certified in 35 states with a focus on self-employed individuals and freelancers.",
    initials: "KO",
  },
  {
    name: "Lisa Tran",
    title: "Client Success Manager",
    npn: "NPN# 0000004",
    bio: "Ensures every client's enrollment goes smoothly from quote to ID card. Bilingual in English and Vietnamese.",
    initials: "LT",
  },
];

const stats = [
  { stat: "50,000+", label: "Quotes Delivered" },
  { stat: "A+", label: "Rated Carriers" },
  { stat: "4.9/5", label: "Avg Client Rating" },
  { stat: "50", label: "States Served" },
];

const values = [
  {
    icon: Target,
    title: "Mission",
    description: "Make quality health coverage accessible to every American — regardless of income, age, or health status.",
  },
  {
    icon: Eye,
    title: "Vision",
    description: "A world where no family skips the doctor because of cost. We believe healthcare is a right, not a luxury.",
  },
  {
    icon: Heart,
    title: "Values",
    description: "Transparency · Empathy · Compliance · No High-Pressure Sales. We earn your trust — not your money.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-brand-purple py-20 relative overflow-hidden" aria-labelledby="about-heading">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <svg className="absolute bottom-0 left-0 w-full opacity-10" viewBox="0 0 1440 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path fill="white" d="M0,80L60,90C120,100,240,120,360,120C480,120,600,100,720,85C840,70,960,60,1080,65C1200,70,1320,90,1380,100L1440,110L1440,200L0,200Z" />
          </svg>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <p className="text-brand-red font-semibold text-sm uppercase tracking-wider mb-4">Who We Are</p>
          <h1 id="about-heading" className="font-heading text-4xl sm:text-5xl font-bold text-white mb-6">
            About PrimeHealthACA
          </h1>
          <p className="text-purple-100 text-xl leading-relaxed max-w-2xl mx-auto">
            Helping Americans navigate the Health Insurance Marketplace since 2018.
          </p>
        </div>
      </section>

      {/* Stats strip */}
      <section className="bg-white border-b border-gray-200 py-10" aria-label="Company statistics">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
            {stats.map(({ stat, label }) => (
              <div key={label}>
                <p className="font-heading text-3xl font-bold text-brand-red">{stat}</p>
                <p className="text-gray-600 text-sm mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white" aria-labelledby="our-story-heading">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div>
              <p className="text-brand-red font-semibold text-sm uppercase tracking-wider mb-3">Our Story</p>
              <h2 id="our-story-heading" className="font-heading text-3xl sm:text-4xl font-bold text-brand-purple mb-6">
                Why We Started PrimeHealthACA
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  PrimeHealthACA was founded by a team of licensed insurance professionals who watched too many Americans overpay for health coverage — or go uninsured entirely — simply because they didn&apos;t know their options. The ACA Marketplace can be genuinely confusing: metal tiers, deductibles, subsidies, Special Enrollment Periods. We built PrimeHealthACA to cut through that complexity.
                </p>
                <p>
                  Our platform combines a smart quote engine with real licensed agents who call you, answer your questions, and walk you through enrollment — at no charge. We believe you shouldn&apos;t need a law degree to get decent health insurance.
                </p>
                <p>
                  Since 2018, we&apos;ve helped tens of thousands of families across all 50 states find coverage they can actually afford. We&apos;re proud to be a private, independent agency with no allegiance to any single carrier — our only allegiance is to you.
                </p>
              </div>
            </div>
            {/* Placeholder image area */}
            <div className="rounded-2xl bg-gradient-to-br from-brand-purple to-[#4a1863] h-80 lg:h-full min-h-64 flex items-center justify-center" aria-label="PrimeHealthACA team">
              <div className="text-center px-8">
                <Shield className="w-16 h-16 text-brand-red mx-auto mb-4" aria-hidden="true" />
                <p className="text-white font-heading font-bold text-xl mb-2">Licensed & Independent</p>
                <p className="text-purple-200 text-sm">Serving all 50 states since 2018</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission / Vision / Values */}
      <section className="py-20 bg-gray-50" aria-labelledby="values-heading">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-brand-red font-semibold text-sm uppercase tracking-wider mb-3">What Drives Us</p>
            <h2 id="values-heading" className="font-heading text-3xl sm:text-4xl font-bold text-brand-purple">
              Our Mission, Vision & Values
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map(({ icon: Icon, title, description }) => (
              <div key={title} className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200 text-center">
                <div className="w-14 h-14 rounded-2xl bg-brand-red/10 flex items-center justify-center mx-auto mb-5">
                  <Icon className="w-7 h-7 text-brand-red" aria-hidden="true" />
                </div>
                <h3 className="font-heading text-xl font-bold text-brand-purple mb-3">{title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white" aria-labelledby="team-heading">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-brand-red font-semibold text-sm uppercase tracking-wider mb-3">The People Behind PrimeHealthACA</p>
            <h2 id="team-heading" className="font-heading text-3xl sm:text-4xl font-bold text-brand-purple">
              Meet Our Licensed Agents
            </h2>
            <p className="text-gray-600 text-lg mt-4 max-w-2xl mx-auto">
              Real people, real licenses, real commitment to finding you the right coverage.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <div key={member.name} className="bg-white border border-gray-200 rounded-2xl p-6 text-center hover:shadow-md transition-shadow">
                <div className="w-16 h-16 rounded-full bg-brand-purple flex items-center justify-center mx-auto mb-4">
                  <span className="font-heading font-bold text-white text-lg">{member.initials}</span>
                </div>
                <h3 className="font-semibold text-brand-purple mb-0.5">{member.name}</h3>
                <p className="text-brand-red text-xs font-medium mb-1">{member.title}</p>
                <p className="text-gray-400 text-xs mb-3">{member.npn}</p>
                <p className="text-gray-600 text-xs leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Licensed & Compliant */}
      <section className="py-16 bg-gray-50 border-y border-gray-200" aria-labelledby="compliance-heading">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="shrink-0">
              <div className="w-16 h-16 rounded-2xl bg-brand-purple flex items-center justify-center">
                <Award className="w-8 h-8 text-brand-red" aria-hidden="true" />
              </div>
            </div>
            <div>
              <h2 id="compliance-heading" className="font-heading text-2xl font-bold text-brand-purple mb-4">
                Licensed, Independent & Fully Compliant
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                PrimeHealthACA operates as a licensed independent insurance agency. Our agents hold active licenses in all 50 states and are appointed by multiple major carriers including Blue Cross Blue Shield affiliates, Aetna, Cigna, Molina, Oscar, and more. We are not affiliated with or endorsed by the U.S. government, Healthcare.gov, the Centers for Medicare &amp; Medicaid Services, or any state or federal Marketplace.
              </p>
              <p className="text-gray-700 leading-relaxed">
                We adhere strictly to CMS marketing guidelines, state insurance department regulations, and TCPA requirements. Our agents never use high-pressure tactics — our business is built on referrals and trust.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTABanner
        heading="Ready to Find Your Perfect ACA Plan?"
        subtext="Our licensed agents are standing by. Get your free quote in under 2 minutes."
      />
    </>
  );
}
