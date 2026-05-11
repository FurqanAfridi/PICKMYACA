"use client";

import { useFormContext } from "react-hook-form";
import type { FunnelData } from "@/lib/validations/funnel";

const MONTHS = [
  { value: "1", label: "January" },
  { value: "2", label: "February" },
  { value: "3", label: "March" },
  { value: "4", label: "April" },
  { value: "5", label: "May" },
  { value: "6", label: "June" },
  { value: "7", label: "July" },
  { value: "8", label: "August" },
  { value: "9", label: "September" },
  { value: "10", label: "October" },
  { value: "11", label: "November" },
  { value: "12", label: "December" },
];

const currentYear = new Date().getFullYear();
const YEARS = Array.from({ length: currentYear - 1960 - 17 }, (_, i) => currentYear - 18 - i);

function computeAge(month: string, year: string): number | null {
  if (!month || !year) return null;
  const today = new Date();
  const birth = new Date(parseInt(year), parseInt(month) - 1, 1);
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0) age--;
  return age;
}

interface StepProps {
  onNext: () => void;
  onBack: () => void;
  onSkip: () => void;
}

export default function Step3DOB({ onNext, onBack, onSkip }: StepProps) {
  const {
    watch,
    setValue,
    formState: { errors },
  } = useFormContext<FunnelData>();

  const month = watch("dobMonth");
  const year = watch("dobYear");
  const age = computeAge(month, year);

  const isTooOld = age !== null && age >= 65;
  const isTooYoung = age !== null && age < 18;
  const canProceed = !isTooOld && !isTooYoung;

  return (
    <div>
      <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-primary mb-2">
        When were you born?
      </h2>
      <p className="text-gray-700 text-sm mb-6">
        ACA plans are designed for adults under 65. Your age helps us estimate your subsidy.
      </p>

      <div className="flex gap-4">
        <div className="flex-1">
          <label htmlFor="dobMonth" className="block text-sm font-medium text-gray-700 mb-1.5">
            Month
          </label>
          <select
            id="dobMonth"
            value={month ?? ""}
            onChange={(e) => setValue("dobMonth", e.target.value, { shouldValidate: true })}
            className="w-full border-2 border-gray-300 rounded-lg px-3 py-3 text-gray-700 focus:border-brand-accent focus:outline-none transition-colors"
            aria-required="true"
          >
            <option value="">Select month</option>
            {MONTHS.map((m) => (
              <option key={m.value} value={m.value}>
                {m.label}
              </option>
            ))}
          </select>
          {errors.dobMonth && (
            <p className="mt-1 text-brand-accent text-xs" role="alert">
              {errors.dobMonth.message as string}
            </p>
          )}
        </div>

        <div className="flex-1">
          <label htmlFor="dobYear" className="block text-sm font-medium text-gray-700 mb-1.5">
            Year
          </label>
          <select
            id="dobYear"
            value={year ?? ""}
            onChange={(e) => setValue("dobYear", e.target.value, { shouldValidate: true })}
            className="w-full border-2 border-gray-300 rounded-lg px-3 py-3 text-gray-700 focus:border-brand-accent focus:outline-none transition-colors"
            aria-required="true"
          >
            <option value="">Select year</option>
            {YEARS.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
          {errors.dobYear && (
            <p className="mt-1 text-brand-accent text-xs" role="alert">
              {errors.dobYear.message as string}
            </p>
          )}
        </div>
      </div>

      {isTooOld && (
        <div
          className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-xl text-sm text-amber-800"
          role="alert"
        >
          <p>
            Based on your age, you may qualify for{" "}
            <strong>Medicare</strong> instead of an ACA Marketplace plan. Call{" "}
            <a href="tel:+18880000000" className="font-bold underline text-brand-accent">
              +1 (888) 000-0000
            </a>{" "}
            and we&rsquo;ll connect you with a licensed Medicare specialist.
          </p>
        </div>
      )}

      {isTooYoung && (
        <div
          className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-xl text-sm text-amber-800"
          role="alert"
        >
          <p>
            ACA Marketplace plans require the applicant to be 18 or older. A parent or guardian can
            apply on your behalf.
          </p>
        </div>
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
            disabled={!canProceed && age !== null}
            className="bg-brand-accent text-white font-semibold px-8 py-3 rounded-lg hover:bg-[#b5172a] disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2"
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}
