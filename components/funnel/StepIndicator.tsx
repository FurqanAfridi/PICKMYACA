"use client";

import { CheckIcon } from "lucide-react";

const STEPS = [
  { label: "Get Started" },
  { label: "Coverage" },
  { label: "DOB" },
  { label: "Zip" },
  { label: "Info" },
];

interface StepIndicatorProps {
  currentStep: number; // 1-indexed
}

export default function StepIndicator({ currentStep }: StepIndicatorProps) {
  return (
    <nav aria-label="Quote wizard progress" className="w-full">
      {/* Desktop: numbered circles with labels */}
      <ol className="hidden sm:flex items-center justify-between w-full">
        {STEPS.map((step, i) => {
          const stepNum = i + 1;
          const isCompleted = stepNum < currentStep;
          const isCurrent = stepNum === currentStep;

          return (
            <li key={step.label} className="flex-1 flex flex-col items-center">
              <div className="flex items-center w-full">
                {/* Left connector */}
                {i > 0 && (
                  <div
                    className={`h-0.5 flex-1 transition-colors duration-300 ${
                      isCompleted || isCurrent ? "bg-brand-accent" : "bg-gray-300"
                    }`}
                    aria-hidden="true"
                  />
                )}

                {/* Circle */}
                <div
                  className={`relative z-10 flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold shrink-0 transition-all duration-300 ${
                    isCompleted
                      ? "bg-brand-accent text-white"
                      : isCurrent
                      ? "bg-brand-accent text-white ring-4 ring-brand-accent/20"
                      : "bg-gray-300 text-gray-700"
                  }`}
                  aria-current={isCurrent ? "step" : undefined}
                >
                  {isCompleted ? (
                    <CheckIcon className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    stepNum
                  )}
                  <span className="sr-only">
                    {isCompleted
                      ? `Step ${stepNum}: ${step.label} (completed)`
                      : isCurrent
                      ? `Step ${stepNum}: ${step.label} (current)`
                      : `Step ${stepNum}: ${step.label}`}
                  </span>
                </div>

                {/* Right connector */}
                {i < STEPS.length - 1 && (
                  <div
                    className={`h-0.5 flex-1 transition-colors duration-300 ${
                      isCompleted ? "bg-brand-accent" : "bg-gray-300"
                    }`}
                    aria-hidden="true"
                  />
                )}
              </div>

              {/* Label */}
              <span
                className={`mt-1.5 text-xs font-medium ${
                  isCurrent ? "text-brand-accent" : isCompleted ? "text-brand-accent" : "text-gray-700"
                }`}
                aria-hidden="true"
              >
                {step.label}
              </span>
            </li>
          );
        })}
      </ol>

      {/* Mobile: dots + current label */}
      <div className="flex sm:hidden flex-col items-center gap-2">
        <div className="flex items-center gap-1.5">
          {STEPS.map((step, i) => {
            const stepNum = i + 1;
            const isCompleted = stepNum < currentStep;
            const isCurrent = stepNum === currentStep;
            return (
              <div
                key={step.label}
                className={`rounded-full transition-all duration-300 ${
                  isCurrent
                    ? "w-3 h-3 bg-brand-accent"
                    : isCompleted
                    ? "w-2.5 h-2.5 bg-brand-accent/60"
                    : "w-2.5 h-2.5 bg-gray-300"
                }`}
                aria-hidden="true"
              />
            );
          })}
        </div>
        <p className="text-xs font-semibold text-brand-accent">
          Step {currentStep} of {STEPS.length}: {STEPS[currentStep - 1]?.label}
        </p>
      </div>
    </nav>
  );
}
