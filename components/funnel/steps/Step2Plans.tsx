"use client";

import { useFormContext } from "react-hook-form";
import type { FunnelData } from "@/lib/validations/funnel";

const OPTIONS = [
  {
    value: "just_me",
    label: "Just me",
    description: "Individual coverage for myself only",
  },
  {
    value: "me_and_spouse",
    label: "Me and my spouse / partner",
    description: "Coverage for two adults",
  },
  {
    value: "family",
    label: "My family (with children)",
    description: "Coverage for adults and dependent children",
  },
  {
    value: "self_employed",
    label: "Self-employed / freelancer",
    description: "Individual or family coverage outside of an employer plan",
  },
] as const;

interface StepProps {
  onNext: () => void;
  onBack: () => void;
  onSkip: () => void;
}

export default function Step2Plans({ onNext, onBack, onSkip }: StepProps) {
  const {
    watch,
    setValue,
    formState: { errors },
  } = useFormContext<FunnelData>();

  const selected = watch("coverageType");

  return (
    <div>
      <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-primary mb-2">
        What kind of coverage are you looking for?
      </h2>
      <p className="text-gray-700 text-sm mb-6">
        This helps us find plans that match your household needs.
      </p>

      <fieldset>
        <legend className="sr-only">Coverage type</legend>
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
                name="coverageType"
                value={opt.value}
                checked={selected === opt.value}
                onChange={() => setValue("coverageType", opt.value, { shouldValidate: true })}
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

      {errors.coverageType && (
        <p className="mt-2 text-brand-accent text-sm" role="alert">
          {errors.coverageType.message as string}
        </p>
      )}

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
