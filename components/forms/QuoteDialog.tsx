"use client";

import { useState, useEffect, useRef, ReactNode } from "react";
import { X } from "lucide-react";
import QuoteForm from "./QuoteForm";

interface QuoteDialogProps {
  trigger: ReactNode;
  initialTier?: string;
}

export default function QuoteDialog({ trigger, initialTier }: QuoteDialogProps) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLSpanElement>(null);

  const openDialog = () => setOpen(true);
  const closeDialog = () => {
    setOpen(false);
    // Return focus to trigger
    setTimeout(() => {
      const btn = triggerRef.current?.querySelector("button") as HTMLButtonElement | null;
      btn?.focus();
    }, 50);
  };

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";

    // Trap focus within dialog
    const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    if (focusable && focusable.length > 0) focusable[0].focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDialog();
      if (e.key === "Tab" && focusable) {
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first) { e.preventDefault(); last.focus(); }
        } else {
          if (document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <span ref={triggerRef} onClick={openDialog}>
        {trigger}
      </span>

      {open && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            aria-hidden="true"
            onClick={closeDialog}
          />

          {/* Dialog */}
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="quote-dialog-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div
              className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
              style={{ animation: "dialogEnter 0.25s ease-out forwards" }}
            >
              <style>{`
                @keyframes dialogEnter {
                  from { opacity: 0; transform: scale(0.95) translateY(-10px); }
                  to { opacity: 1; transform: scale(1) translateY(0); }
                }
              `}</style>

              {/* Close button */}
              <button
                onClick={closeDialog}
                className="absolute top-4 right-4 p-1.5 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors z-10"
                aria-label="Close quote dialog"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>

              <div className="p-6 sm:p-8">
                <h2 id="quote-dialog-title" className="sr-only">Get a Free Quote</h2>
                <QuoteForm initialTier={initialTier} onSuccess={closeDialog} />
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
