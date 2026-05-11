"use client";

import { useFormContext } from "react-hook-form";
import type { FunnelData } from "@/lib/validations/funnel";

const OPTIONS = [
  {
    value: "insured",
    label: "Yes, I'm currently insured",
    description: "Including employer coverage, Medicaid, COBRA, or a Marketplace plan",
  },
  {
    value: "uninsured",
    label: "No, I have no coverage",
    description: "I'm currently uninsured",
  },
  {
    value: "losing_coverage",
    label: "I'm about to lose coverage",
    description: "Job change, aging off a parent's plan, or other life event",
  },
] as const;

interface StepProps {
  onNext: () => void;
  onSkip: () => void;
}

export default function Step1Coverage({ onNext, onSkip }: StepProps) {
  const {
    watch,
    setValue,
    formState: { errors },
  } = useFormContext<FunnelData>();

  const selected = watch("insuranceStatus");

  return (
    <div>
      <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-primary mb-2">
        Are you currently enrolled in a health insurance plan?
      </h2>
      <p className="text-gray-700 text-sm mb-6">
        Including employer coverage, Medicaid, COBRA, or a Marketplace plan.
      </p>

      <fieldset>
        <legend className="sr-only">Current insurance status</legend>
        <div className="flex flex-col gap-3">
          {OPTIONS.map((opt) => (
            <label
              key={opt.value}
              className={`flex items-start gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all duration-150 ${
                selected === opt.value
                  ? "border-brand-accent bg-brand-accent/5"
                  : "border-gray-300 hover:border-brand-primary/40"
              }`}
            >
              <input
                type="radio"
                name="insuranceStatus"
                value={opt.value}
                checked={selected === opt.value}
                onChange={() => setValue("insuranceStatus", opt.value, { shouldValidate: true })}
                className="mt-0.5 w-4 h-4 accent-[#D01B30] shrink-0"
                aria-label={opt.label}
              />
              <div>
                <p className={`font-semibold text-sm ${selected === opt.value ? "text-brand-accent" : "text-gray-700"}`}>
                  {opt.label}
                </p>
                <p className="text-xs text-gray-700 mt-0.5">{opt.description}</p>
              </div>
            </label>
          ))}
        </div>
      </fieldset>

      {errors.insuranceStatus && (
        <p className="mt-2 text-brand-accent text-sm" role="alert">
          {errors.insuranceStatus.message as string}
        </p>
      )}

      <div className="flex items-center justify-between mt-8">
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
  );
}
