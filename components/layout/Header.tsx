"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone } from "lucide-react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-white border-b-2 border-brand-primary transition-shadow duration-200 ${
        scrolled ? "shadow-md" : ""
      }`}
      role="banner"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center shrink-0" aria-label="PrimeHealthACA — Home">
            <Image
              src="/logo.svg"
              alt="PrimeHealthACA"
              width={220}
              height={48}
              className="h-10 lg:h-12 w-auto"
              priority
            />
          </Link>

          {/* Desktop: Get Started CTA */}
          <div className="hidden lg:flex items-center">
            <a
              href="#quote-funnel"
              className="bg-brand-accent text-white font-semibold px-6 py-2.5 rounded-lg hover:bg-[#b5172a] transition-colors duration-150 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2"
            >
              Get Started
            </a>
          </div>

          {/* Mobile: tap-to-call icon */}
          <a
            href="tel:+18880000000"
            className="lg:hidden flex items-center justify-center w-10 h-10 rounded-full text-brand-accent hover:bg-gray-100 transition-colors"
            aria-label="Call PrimeHealthACA at +1 (888) 000-0000"
          >
            <Phone className="w-6 h-6" aria-hidden="true" />
          </a>
        </div>
      </div>
    </header>
  );
}
