"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Phone, Menu } from "lucide-react";
import MobileNav from "./MobileNav";
import QuoteDialog from "@/components/forms/QuoteDialog";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full bg-white transition-shadow duration-200 border-b-2 border-brand-purple ${
          scrolled ? "shadow-md" : "shadow-sm"
        }`}
        role="banner"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center shrink-0" aria-label="PrimeHealthACA — Home">
              <Image
                src="/logo.svg"
                alt="PrimeHealthACA logo"
                width={220}
                height={54}
                className="h-10 lg:h-12 w-auto"
                priority
              />
            </Link>

            {/* Desktop nav */}
            <nav
              className="hidden lg:flex items-center gap-8"
              aria-label="Main navigation"
            >
              <Link
                href="/"
                className="text-gray-700 font-medium hover:text-brand-purple transition-colors duration-150"
              >
                Home
              </Link>
              <Link
                href="/about"
                className="text-gray-700 font-medium hover:text-brand-purple transition-colors duration-150"
              >
                About
              </Link>
              <Link
                href="/contact"
                className="text-gray-700 font-medium hover:text-brand-purple transition-colors duration-150"
              >
                Contact
              </Link>
            </nav>

            {/* Desktop right side */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href="tel:+18880000000"
                className="flex items-center gap-2 text-brand-purple font-semibold hover:text-brand-red transition-colors duration-150"
                aria-label="Call us at 1-888-000-0000"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>+1 (888) 000-0000</span>
              </a>
              <QuoteDialog
                trigger={
                  <button className="bg-brand-red text-white font-semibold px-5 py-2.5 rounded-lg hover:bg-[#b01626] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150 shadow-sm">
                    Get a Free Quote
                  </button>
                }
              />
            </div>

            {/* Mobile hamburger */}
            <button
              className="lg:hidden p-2 rounded-md text-gray-700 hover:text-brand-purple hover:bg-gray-100 transition-colors"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
            >
              <Menu className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <MobileNav isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
