"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { X, Phone } from "lucide-react";
import QuoteDialog from "@/components/forms/QuoteDialog";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isOpen) {
      closeButtonRef.current?.focus();
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
        aria-hidden="true"
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        id="mobile-nav"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className="fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-white shadow-xl flex flex-col animate-slide-down"
        style={{ animation: "slideIn 0.3s ease-out forwards" }}
      >
        <style>{`
          @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
          }
        `}</style>

        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <Link href="/" onClick={onClose}>
            <Image
              src="/logo.svg"
              alt="PickMyACA"
              width={160}
              height={42}
              className="h-9 w-auto"
            />
          </Link>
          <button
            ref={closeButtonRef}
            onClick={onClose}
            className="p-2 rounded-md text-gray-700 hover:text-brand-light hover:bg-gray-100 transition-colors"
            aria-label="Close navigation menu"
          >
            <X className="w-6 h-6" aria-hidden="true" />
          </button>
        </div>

        {/* Nav links */}
        <nav className="flex flex-col p-6 gap-2 flex-1" aria-label="Mobile navigation">
          {[
            { href: "/", label: "Home" },
            { href: "/about", label: "About" },
            { href: "/contact", label: "Contact" },
          ].map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={onClose}
              className="text-xl font-semibold text-brand-dark py-3 px-4 rounded-lg hover:bg-blue-50 hover:text-brand-light transition-colors"
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Bottom CTAs */}
        <div className="p-6 border-t border-gray-200 flex flex-col gap-3">
          <a
            href="tel:+18880000000"
            className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-lg border-2 border-brand-dark text-brand-dark font-semibold hover:bg-brand-dark hover:text-white transition-colors"
            aria-label="Call us"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>+1 (888) 000-0000</span>
          </a>
          <QuoteDialog
            trigger={
              <button
                className="w-full py-3 px-4 bg-brand-light text-white font-semibold rounded-lg hover:bg-[#1e96cc] transition-colors"
                onClick={onClose}
              >
                Get a Free Quote
              </button>
            }
          />
        </div>
      </div>
    </>
  );
}
