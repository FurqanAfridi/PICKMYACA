"use client";

import Link from "next/link";
import { Phone, ChevronRight } from "lucide-react";
import QuoteForm from "@/components/forms/QuoteForm";
import QuoteDialog from "@/components/forms/QuoteDialog";

export default function Hero() {
  return (
    <section
      className="bg-brand-dark relative overflow-hidden"
      aria-label="Hero — Get a Free ACA Health Insurance Quote"
    >
      {/* Subtle SVG wave pattern */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <svg
          className="absolute bottom-0 left-0 w-full opacity-10"
          viewBox="0 0 1440 200"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path
            fill="#26A9E0"
            d="M0,80L60,90C120,100,240,120,360,120C480,120,600,100,720,85C840,70,960,60,1080,65C1200,70,1320,90,1380,100L1440,110L1440,200L0,200Z"
          />
        </svg>
        <svg
          className="absolute top-0 right-0 w-1/2 opacity-5"
          viewBox="0 0 600 600"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="300" cy="300" r="300" fill="#26A9E0" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
          {/* Left: Copy */}
          <div className="lg:col-span-3 text-white">
            <div className="inline-flex items-center gap-2 bg-brand-light/20 border border-brand-light/30 text-brand-light text-sm font-medium px-4 py-1.5 rounded-full mb-6">
              <span className="w-2 h-2 bg-brand-light rounded-full animate-pulse" aria-hidden="true" />
              Open Enrollment Now Available
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-5xl xl:text-6xl font-bold leading-tight mb-6">
              Find an Affordable ACA Health Plan That Fits Your Family — and Your Budget.
            </h1>

            <p className="text-blue-100 text-lg sm:text-xl leading-relaxed mb-8 max-w-xl">
              Compare Marketplace plans, check your subsidy, and enroll with help from licensed agents — all in one place.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10 lg:hidden">
              <QuoteDialog
                trigger={
                  <button className="w-full sm:w-auto bg-brand-light text-white font-semibold px-8 py-4 rounded-xl text-lg hover:bg-[#1e96cc] hover:-translate-y-0.5 transition-all duration-150 shadow-lg flex items-center justify-center gap-2">
                    Get a Free Quote
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                }
              />
              <a
                href="tel:+18880000000"
                className="w-full sm:w-auto flex items-center justify-center gap-2 border-2 border-white text-white font-semibold px-8 py-4 rounded-xl text-lg hover:bg-white hover:text-brand-dark transition-colors"
              >
                <Phone className="w-5 h-5" aria-hidden="true" />
                Call Now
              </a>
            </div>

            {/* Stats */}
            <div className="hidden lg:grid grid-cols-3 gap-6 pt-8 border-t border-white/15">
              {[
                { stat: "4 out of 5", label: "enrollees qualify for subsidies" },
                { stat: "$0", label: "cost for our service — always free" },
                { stat: "50", label: "states served by licensed agents" },
              ].map(({ stat, label }) => (
                <div key={stat}>
                  <p className="text-3xl font-bold font-heading text-brand-light">{stat}</p>
                  <p className="text-blue-200 text-sm mt-1">{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Quote Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8">
              <h2 className="text-xl font-bold text-brand-dark font-heading text-center mb-1">
                Get Your Free Quote
              </h2>
              <p className="text-sm text-gray-500 text-center mb-5">
                Takes less than 2 minutes. No obligation.
              </p>
              <QuoteForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
