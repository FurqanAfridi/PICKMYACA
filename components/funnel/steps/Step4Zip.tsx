"use client";

import { useFormContext } from "react-hook-form";
import type { FunnelData } from "@/lib/validations/funnel";

interface StepProps {
  onNext: () => void;
  onBack: () => void;
  onSkip: () => void;
}

export default function Step4Zip({ onNext, onBack, onSkip }: StepProps) {
  const {
    register,
    setValue,
    watch,
    formState: { errors },
  } = useFormContext<FunnelData>();

  const zip = watch("zipCode") ?? "";

  function handleZipChange(e: React.ChangeEvent<HTMLInputElement>) {
    const digits = e.target.value.replace(/\D/g, "").slice(0, 5);
    setValue("zipCode", digits, { shouldValidate: digits.length === 5 });
  }

  return (
    <div>
      <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-primary mb-2">
        What&rsquo;s your ZIP code?
      </h2>
      <p className="text-gray-700 text-sm mb-6">
        Plan availability and pricing vary by location.{" "}
        <span className="text-gray-700 italic">This question is not mandatory.</span>
      </p>

      <div>
        <label htmlFor="zipCode" className="block text-sm font-medium text-gray-700 mb-1.5">
          ZIP Code
        </label>
        <input
          id="zipCode"
          type="text"
          inputMode="numeric"
          autoComplete="postal-code"
          maxLength={5}
          value={zip}
          onChange={handleZipChange}
          placeholder="e.g. 90210"
          className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 text-gray-700 text-lg focus:border-brand-accent focus:outline-none transition-colors"
          aria-describedby={errors.zipCode ? "zip-error" : undefined}
        />
        {errors.zipCode && (
          <p id="zip-error" className="mt-1.5 text-brand-accent text-sm" role="alert">
            {errors.zipCode.message as string}
          </p>
        )}
      </div>

      <div className="flex items-center justify-between mt-8">
        <button
          type="button"
          onClick={onBack}
          className="text-gray-700 text-sm font-medium hover:text-brand-primary transition-colors"
        >
          ← Back
        </button>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onSkip}
            className="text-gray-700 text-sm hover:text-brand-primary underline underline-offset-2 transition-colors"
          >
            Skip
          </button>
          <button
            type="button"
            onClick={onNext}
            className="bg-brand-accent text-white font-semibold px-8 py-3 rounded-lg hover:bg-[#b5172a] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2"
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}
