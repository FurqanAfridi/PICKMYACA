import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import TrustStrip from "@/components/sections/TrustStrip";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import HowItWorks from "@/components/sections/HowItWorks";
import MetalTiers from "@/components/sections/MetalTiers";
import SubsidyBanner from "@/components/sections/SubsidyBanner";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import CTABanner from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "Free ACA Health Insurance Quotes | PrimeHealthACA",
  description:
    "Find and compare Affordable Care Act health insurance plans. Check your subsidy eligibility, compare Bronze, Silver, Gold & Platinum plans, and enroll with a licensed agent — completely free.",
  alternates: {
    canonical: "https://primehealthaca.com",
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <WhyChooseUs />
      <HowItWorks />
      <MetalTiers />
      <SubsidyBanner />
      <Testimonials />
      <FAQ />
      <CTABanner />
    </>
  );
}
