"use client";

import { useCallback, useEffect, useState } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import {
  fullFunnelSchema,
  step1Schema,
  step2Schema,
  step3Schema,
  step4Schema,
  step5Schema,
  type FunnelData,
} from "@/lib/validations/funnel";
import StepIndicator from "./StepIndicator";
import Step1Coverage from "./steps/Step1Coverage";
import Step2Plans from "./steps/Step2Plans";
import Step3DOB from "./steps/Step3DOB";
import Step4Zip from "./steps/Step4Zip";
import Step5Info from "./steps/Step5Info";
import SuccessScreen from "./SuccessScreen";

const STORAGE_KEY = "pha_funnel_state";
const TOTAL_STEPS = 5;

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 60 : -60,
    opacity: 0,
  }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({
    x: direction > 0 ? -60 : 60,
    opacity: 0,
  }),
};

export default function QuoteFunnel() {
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const methods = useForm<FunnelData>({
    mode: "onTouched",
    defaultValues: {
      insuranceStatus: undefined,
      coverageType: undefined,
      dobMonth: "",
      dobYear: "",
      zipCode: "",
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
      income: "",
      tcpaConsent: false,
    },
  });

  const { getValues, reset, watch } = methods;

  // Restore from sessionStorage on mount
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const { step: savedStep, data } = JSON.parse(saved);
        reset(data);
        setStep(Math.min(savedStep, TOTAL_STEPS));
      }
    } catch {
      // ignore corrupt storage
    }
  }, [reset]);

  // Persist to sessionStorage on every change
  useEffect(() => {
    const sub = watch((data) => {
      try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ step, data }));
      } catch {
        // ignore quota errors
      }
    });
    return () => sub.unsubscribe();
  }, [watch, step]);

  const goNext = useCallback(async (validate: () => Promise<boolean>) => {
    const ok = await validate();
    if (!ok) return;
    setDirection(1);
    setStep((s) => Math.min(s + 1, TOTAL_STEPS));
  }, []);

  const goBack = useCallback(() => {
    setDirection(-1);
    setStep((s) => Math.max(s - 1, 1));
  }, []);

  const goSkip = useCallback(() => {
    setDirection(1);
    setStep((s) => Math.min(s + 1, TOTAL_STEPS));
  }, []);

  async function validateStep1() {
    const result = step1Schema.safeParse({ insuranceStatus: getValues("insuranceStatus") });
    if (!result.success) {
      methods.setError("insuranceStatus", { message: "Please select an option to continue" });
      return false;
    }
    return true;
  }

  async function validateStep2() {
    const result = step2Schema.safeParse({ coverageType: getValues("coverageType") });
    if (!result.success) {
      methods.setError("coverageType", { message: "Please select an option to continue" });
      return false;
    }
    return true;
  }

  async function validateStep3() {
    const result = step3Schema.safeParse({
      dobMonth: getValues("dobMonth"),
      dobYear: getValues("dobYear"),
    });
    if (!result.success) {
      result.error.errors.forEach((e) => {
        if (e.path[0] === "dobMonth") methods.setError("dobMonth", { message: e.message });
        if (e.path[0] === "dobYear") methods.setError("dobYear", { message: e.message });
      });
      return false;
    }
    return true;
  }

  async function validateStep4() {
    const zip = getValues("zipCode");
    if (zip && zip.length > 0) {
      const result = step4Schema.safeParse({ zipCode: zip });
      if (!result.success) {
        methods.setError("zipCode", { message: "Please enter a valid 5-digit ZIP code" });
        return false;
      }
    }
    return true;
  }

  async function onSubmit(data: FunnelData) {
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Server error");
      sessionStorage.removeItem(STORAGE_KEY);
      setSubmitted(true);
    } catch {
      setSubmitError("Something went wrong. Please try again or call +1 (888) 000-0000.");
    } finally {
      setIsSubmitting(false);
    }
  }

  const firstName = watch("firstName");
  const phone = watch("phone");

  return (
    <div
      id="quote-funnel"
      className="bg-white rounded-2xl shadow-lg p-6 sm:p-8"
      aria-label="ACA health insurance quote wizard"
    >
      {submitted ? (
        <SuccessScreen firstName={firstName} phone={phone} />
      ) : (
        <FormProvider {...methods}>
          <form onSubmit={methods.handleSubmit(onSubmit)} noValidate>
            {/* Step indicator */}
            <div className="mb-6">
              <StepIndicator currentStep={step} />
            </div>

            {/* Step content with slide animation */}
            <div className="overflow-hidden">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={step}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.2, ease: "easeOut" }}
                >
                  {step === 1 && (
                    <Step1Coverage
                      onNext={() => goNext(validateStep1)}
                      onSkip={goSkip}
                    />
                  )}
                  {step === 2 && (
                    <Step2Plans
                      onNext={() => goNext(validateStep2)}
                      onBack={goBack}
                      onSkip={goSkip}
                    />
                  )}
                  {step === 3 && (
                    <Step3DOB
                      onNext={() => goNext(validateStep3)}
                      onBack={goBack}
                      onSkip={goSkip}
                    />
                  )}
                  {step === 4 && (
                    <Step4Zip
                      onNext={() => goNext(validateStep4)}
                      onBack={goBack}
                      onSkip={goSkip}
                    />
                  )}
                  {step === 5 && (
                    <Step5Info onBack={goBack} isSubmitting={isSubmitting} />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {submitError && (
              <div className="mt-4 p-3 bg-red-50 border border-brand-accent rounded-lg text-brand-accent text-sm" role="alert">
                {submitError}
              </div>
            )}
          </form>
        </FormProvider>
      )}
    </div>
  );
}
