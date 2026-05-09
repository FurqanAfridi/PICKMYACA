"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, ChevronRight, ChevronLeft, Phone, Lock, Zap, MessageCircle, Gift } from "lucide-react";
import { step1Schema, step2Schema, step3Schema, type Step1Data, type Step2Data, type Step3Data } from "@/lib/validations/quote";
import { formatPhone } from "@/lib/utils";
import { z } from "zod";

const STORAGE_KEY = "pickmyaca_quote_draft";

const INCOME_OPTIONS = [
  { value: "under_20k", label: "Under $20,000" },
  { value: "20k_40k", label: "$20,000 – $40,000" },
  { value: "40k_60k", label: "$40,000 – $60,000" },
  { value: "60k_80k", label: "$60,000 – $80,000" },
  { value: "80k_100k", label: "$80,000 – $100,000" },
  { value: "over_100k", label: "Over $100,000" },
];

const COVERAGE_PRIORITIES = [
  "Low monthly premium",
  "Low deductible",
  "Prescription coverage",
  "Doctor visits",
  "Mental health",
  "Maternity",
  "Dental & vision",
];

const TIER_OPTIONS = [
  { value: "bronze", label: "Bronze" },
  { value: "silver", label: "Silver" },
  { value: "gold", label: "Gold" },
  { value: "platinum", label: "Platinum" },
  { value: "not_sure", label: "Not Sure — Show Me Options" },
];

type AllData = Step1Data & Step2Data & Step3Data;

interface QuoteFormProps {
  initialTier?: string;
  onSuccess?: () => void;
}

export default function QuoteForm({ initialTier, onSuccess }: QuoteFormProps) {
  const [step, setStep] = useState(1);
  const [allData, setAllData] = useState<Partial<AllData>>({});
  const [coveragePriorities, setCoveragePriorities] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isMedicare, setIsMedicare] = useState(false);

  // Load draft from sessionStorage
  useEffect(() => {
    try {
      const draft = sessionStorage.getItem(STORAGE_KEY);
      if (draft) {
        const parsed = JSON.parse(draft);
        setAllData(parsed.data || {});
        setCoveragePriorities(parsed.coveragePriorities || []);
        if (parsed.step) setStep(parsed.step);
      }
    } catch {}
  }, []);

  // Save draft to sessionStorage
  useEffect(() => {
    try {
      sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ data: allData, coveragePriorities, step })
      );
    } catch {}
  }, [allData, coveragePriorities, step]);

  // Step 1 form
  const form1 = useForm<Step1Data>({
    resolver: zodResolver(step1Schema),
    defaultValues: {
      zipCode: allData.zipCode || "",
      householdSize: allData.householdSize || undefined,
      annualIncome: (allData.annualIncome as Step1Data["annualIncome"]) || undefined,
      currentlyInsured: (allData.currentlyInsured as Step1Data["currentlyInsured"]) || undefined,
    },
  });

  // Step 2 form
  const form2 = useForm<Step2Data>({
    resolver: zodResolver(step2Schema),
    defaultValues: {
      dateOfBirth: allData.dateOfBirth || "",
      gender: (allData.gender as Step2Data["gender"]) || undefined,
      tobaccoUse: (allData.tobaccoUse as Step2Data["tobaccoUse"]) || undefined,
      coveragePriorities: coveragePriorities,
      preferredTier: (allData.preferredTier as Step2Data["preferredTier"]) || (initialTier as Step2Data["preferredTier"]) || undefined,
    },
  });

  // Step 3 form
  const form3 = useForm<Step3Data>({
    resolver: zodResolver(step3Schema),
    defaultValues: {
      firstName: allData.firstName || "",
      lastName: allData.lastName || "",
      phone: allData.phone || "",
      email: allData.email || "",
      bestTimeToCall: (allData.bestTimeToCall as Step3Data["bestTimeToCall"]) || undefined,
      tcpaConsent: false,
    },
  });

  const handleStep1 = (data: Step1Data) => {
    setAllData((prev) => ({ ...prev, ...data }));
    setStep(2);
  };

  const handleStep2 = (data: Step2Data) => {
    const dob = new Date(data.dateOfBirth);
    const age = new Date().getFullYear() - dob.getFullYear();
    if (age >= 65) {
      setIsMedicare(true);
      return;
    }
    setAllData((prev) => ({ ...prev, ...data, coveragePriorities }));
    setStep(3);
  };

  const handleStep3 = async (data: Step3Data) => {
    setIsSubmitting(true);
    setSubmitError(null);
    const payload: AllData = { ...(allData as AllData), ...data, coveragePriorities };
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Server error");
      setIsSuccess(true);
      sessionStorage.removeItem(STORAGE_KEY);
      onSuccess?.();
    } catch {
      setSubmitError("Something went wrong. Please try again or call us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const togglePriority = (p: string) => {
    setCoveragePriorities((prev) =>
      prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]
    );
  };

  // --- Success screen ---
  if (isSuccess) {
    const firstName = form3.getValues("firstName");
    return (
      <div className="text-center py-8 px-4">
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
            <CheckCircle2 className="w-9 h-9 text-green-500" aria-hidden="true" />
          </div>
        </div>
        <h3 className="text-2xl font-bold text-brand-dark font-heading mb-3">
          Thanks, {firstName}!
        </h3>
        <p className="text-gray-700 mb-6 max-w-sm mx-auto">
          A licensed agent will reach out shortly with your personalized ACA plan options.
        </p>
        <a
          href="tel:+18880000000"
          className="inline-flex items-center gap-2 bg-brand-dark text-white font-semibold px-6 py-3 rounded-lg hover:bg-brand-light transition-colors"
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
          Call Now: +1 (888) 000-0000
        </a>
      </div>
    );
  }

  // --- Medicare redirect screen ---
  if (isMedicare) {
    return (
      <div className="text-center py-8 px-4">
        <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-9 h-9 text-brand-light" aria-hidden="true" />
        </div>
        <h3 className="text-2xl font-bold text-brand-dark font-heading mb-3">
          You May Qualify for Medicare
        </h3>
        <p className="text-gray-700 mb-6 max-w-sm mx-auto">
          Based on your age, you may be eligible for Medicare. We can refer you to a Medicare specialist who can help.
        </p>
        <a
          href="tel:+18880000000"
          className="inline-flex items-center gap-2 bg-brand-light text-white font-semibold px-6 py-3 rounded-lg hover:bg-[#1e96cc] transition-colors mb-3"
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
          Speak to a Specialist
        </a>
        <button
          onClick={() => { setIsMedicare(false); setStep(2); }}
          className="block mx-auto text-sm text-gray-500 hover:text-brand-light underline mt-2"
        >
          Go back
        </button>
      </div>
    );
  }

  const progressPct = ((step - 1) / 3) * 100;

  return (
    <div>
      {/* Trust badges */}
      <div className="flex flex-wrap gap-2 justify-center mb-5 text-xs font-medium text-gray-600">
        {[
          { icon: Lock, text: "SSL Secure" },
          { icon: Zap, text: "Quote in 2 Minutes" },
          { icon: MessageCircle, text: "No Obligation" },
          { icon: Gift, text: "100% Free" },
        ].map(({ icon: Icon, text }) => (
          <span key={text} className="flex items-center gap-1 bg-green-50 text-green-700 px-2.5 py-1 rounded-full border border-green-200">
            <Icon className="w-3 h-3" aria-hidden="true" />
            {text}
          </span>
        ))}
      </div>

      {/* Progress bar */}
      <div className="mb-6">
        <div className="flex justify-between text-xs text-gray-500 mb-1.5">
          <span>Step {step} of 3</span>
          <span>{step === 1 ? "Household Info" : step === 2 ? "Health Needs" : "Contact Info"}</span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden" role="progressbar" aria-valuenow={step} aria-valuemin={1} aria-valuemax={3} aria-label={`Step ${step} of 3`}>
          <div
            className="h-full bg-brand-light rounded-full transition-all duration-500 ease-out"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>
      </div>

      {/* Step 1 */}
      {step === 1 && (
        <form onSubmit={form1.handleSubmit(handleStep1)} noValidate className="space-y-4">
          <h3 className="text-xl font-bold text-brand-dark font-heading">About Your Household</h3>

          <div>
            <label htmlFor="zipCode" className="block text-sm font-medium text-gray-700 mb-1">
              ZIP Code <span aria-hidden="true" className="text-red-500">*</span>
            </label>
            <input
              id="zipCode"
              type="text"
              inputMode="numeric"
              maxLength={5}
              placeholder="e.g. 90210"
              className="w-full h-12 px-4 border border-gray-300 rounded-lg text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-light focus:border-transparent transition"
              aria-required="true"
              aria-describedby={form1.formState.errors.zipCode ? "zip-error" : undefined}
              {...form1.register("zipCode")}
            />
            {form1.formState.errors.zipCode && (
              <p id="zip-error" className="text-red-500 text-xs mt-1" role="alert">{form1.formState.errors.zipCode.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="householdSize" className="block text-sm font-medium text-gray-700 mb-1">
              Household Size <span aria-hidden="true" className="text-red-500">*</span>
            </label>
            <input
              id="householdSize"
              type="number"
              min={1}
              max={10}
              placeholder="Include yourself, spouse, and dependents"
              className="w-full h-12 px-4 border border-gray-300 rounded-lg text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-light focus:border-transparent transition"
              aria-required="true"
              aria-describedby={form1.formState.errors.householdSize ? "household-error" : undefined}
              {...form1.register("householdSize", { valueAsNumber: true })}
            />
            {form1.formState.errors.householdSize && (
              <p id="household-error" className="text-red-500 text-xs mt-1" role="alert">{form1.formState.errors.householdSize.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="annualIncome" className="block text-sm font-medium text-gray-700 mb-1">
              Estimated Annual Household Income <span aria-hidden="true" className="text-red-500">*</span>
            </label>
            <p className="text-xs text-gray-500 mb-1.5">Used to estimate your subsidy eligibility.</p>
            <select
              id="annualIncome"
              className="w-full h-12 px-4 border border-gray-300 rounded-lg text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-brand-light focus:border-transparent transition"
              aria-required="true"
              aria-describedby={form1.formState.errors.annualIncome ? "income-error" : undefined}
              {...form1.register("annualIncome")}
            >
              <option value="">Select income range...</option>
              {INCOME_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
            {form1.formState.errors.annualIncome && (
              <p id="income-error" className="text-red-500 text-xs mt-1" role="alert">{String(form1.formState.errors.annualIncome.message)}</p>
            )}
          </div>

          <fieldset>
            <legend className="block text-sm font-medium text-gray-700 mb-2">
              Currently Insured? <span aria-hidden="true" className="text-red-500">*</span>
            </legend>
            <div className="flex flex-col gap-2">
              {[
                { value: "yes", label: "Yes" },
                { value: "no", label: "No" },
                { value: "losing_coverage", label: "About to lose coverage" },
              ].map((opt) => (
                <label key={opt.value} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="radio"
                    value={opt.value}
                    className="w-4 h-4 text-brand-light border-gray-300 focus:ring-brand-light"
                    {...form1.register("currentlyInsured")}
                  />
                  <span className="text-sm text-gray-700">{opt.label}</span>
                </label>
              ))}
            </div>
            {form1.formState.errors.currentlyInsured && (
              <p className="text-red-500 text-xs mt-1" role="alert">{String(form1.formState.errors.currentlyInsured.message)}</p>
            )}
          </fieldset>

          <button
            type="submit"
            className="w-full h-12 bg-brand-light text-white font-semibold rounded-lg hover:bg-[#1e96cc] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150 flex items-center justify-center gap-2 shadow-sm"
          >
            Next: Your Health Needs
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </form>
      )}

      {/* Step 2 */}
      {step === 2 && (
        <form onSubmit={form2.handleSubmit(handleStep2)} noValidate className="space-y-4">
          <h3 className="text-xl font-bold text-brand-dark font-heading">Your Health Needs</h3>

          <div>
            <label htmlFor="dob" className="block text-sm font-medium text-gray-700 mb-1">
              Date of Birth <span aria-hidden="true" className="text-red-500">*</span>
            </label>
            <input
              id="dob"
              type="date"
              className="w-full h-12 px-4 border border-gray-300 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-light focus:border-transparent transition"
              aria-required="true"
              aria-describedby={form2.formState.errors.dateOfBirth ? "dob-error" : undefined}
              {...form2.register("dateOfBirth")}
            />
            {form2.formState.errors.dateOfBirth && (
              <p id="dob-error" className="text-red-500 text-xs mt-1" role="alert">{form2.formState.errors.dateOfBirth.message}</p>
            )}
          </div>

          <fieldset>
            <legend className="block text-sm font-medium text-gray-700 mb-2">
              Gender <span aria-hidden="true" className="text-red-500">*</span>
            </legend>
            <div className="flex flex-wrap gap-3">
              {[
                { value: "male", label: "Male" },
                { value: "female", label: "Female" },
                { value: "prefer_not_to_say", label: "Prefer not to say" },
              ].map((opt) => (
                <label key={opt.value} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    value={opt.value}
                    className="w-4 h-4 text-brand-light border-gray-300 focus:ring-brand-light"
                    {...form2.register("gender")}
                  />
                  <span className="text-sm text-gray-700">{opt.label}</span>
                </label>
              ))}
            </div>
            {form2.formState.errors.gender && (
              <p className="text-red-500 text-xs mt-1" role="alert">{String(form2.formState.errors.gender.message)}</p>
            )}
          </fieldset>

          <fieldset>
            <legend className="block text-sm font-medium text-gray-700 mb-2">
              Tobacco Use in the Past 6 Months? <span aria-hidden="true" className="text-red-500">*</span>
            </legend>
            <div className="flex gap-6">
              {[
                { value: "yes", label: "Yes" },
                { value: "no", label: "No" },
              ].map((opt) => (
                <label key={opt.value} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    value={opt.value}
                    className="w-4 h-4 text-brand-light border-gray-300 focus:ring-brand-light"
                    {...form2.register("tobaccoUse")}
                  />
                  <span className="text-sm text-gray-700">{opt.label}</span>
                </label>
              ))}
            </div>
            {form2.formState.errors.tobaccoUse && (
              <p className="text-red-500 text-xs mt-1" role="alert">{String(form2.formState.errors.tobaccoUse.message)}</p>
            )}
          </fieldset>

          <div>
            <p className="block text-sm font-medium text-gray-700 mb-2">
              Coverage Priorities <span className="text-gray-400 font-normal">(select all that apply)</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {COVERAGE_PRIORITIES.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => togglePriority(p)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                    coveragePriorities.includes(p)
                      ? "bg-brand-light text-white border-brand-light"
                      : "bg-white text-gray-700 border-gray-300 hover:border-brand-light hover:text-brand-light"
                  }`}
                  aria-pressed={coveragePriorities.includes(p)}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="preferredTier" className="block text-sm font-medium text-gray-700 mb-1">
              Preferred Plan Tier <span aria-hidden="true" className="text-red-500">*</span>
            </label>
            <select
              id="preferredTier"
              className="w-full h-12 px-4 border border-gray-300 rounded-lg text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-brand-light focus:border-transparent transition"
              aria-required="true"
              {...form2.register("preferredTier")}
            >
              <option value="">Select a tier...</option>
              {TIER_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
            {form2.formState.errors.preferredTier && (
              <p className="text-red-500 text-xs mt-1" role="alert">{String(form2.formState.errors.preferredTier.message)}</p>
            )}
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="flex items-center gap-1 h-12 px-5 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:border-brand-dark hover:text-brand-dark transition-colors"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              Back
            </button>
            <button
              type="submit"
              className="flex-1 h-12 bg-brand-light text-white font-semibold rounded-lg hover:bg-[#1e96cc] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150 flex items-center justify-center gap-2 shadow-sm"
            >
              Next: Contact Info
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </form>
      )}

      {/* Step 3 */}
      {step === 3 && (
        <form onSubmit={form3.handleSubmit(handleStep3)} noValidate className="space-y-4">
          <h3 className="text-xl font-bold text-brand-dark font-heading">Your Contact Info</h3>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1">
                First Name <span aria-hidden="true" className="text-red-500">*</span>
              </label>
              <input
                id="firstName"
                type="text"
                autoComplete="given-name"
                className="w-full h-12 px-4 border border-gray-300 rounded-lg text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-light focus:border-transparent transition"
                aria-required="true"
                {...form3.register("firstName")}
              />
              {form3.formState.errors.firstName && (
                <p className="text-red-500 text-xs mt-1" role="alert">{form3.formState.errors.firstName.message}</p>
              )}
            </div>
            <div>
              <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1">
                Last Name <span aria-hidden="true" className="text-red-500">*</span>
              </label>
              <input
                id="lastName"
                type="text"
                autoComplete="family-name"
                className="w-full h-12 px-4 border border-gray-300 rounded-lg text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-light focus:border-transparent transition"
                aria-required="true"
                {...form3.register("lastName")}
              />
              {form3.formState.errors.lastName && (
                <p className="text-red-500 text-xs mt-1" role="alert">{form3.formState.errors.lastName.message}</p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number <span aria-hidden="true" className="text-red-500">*</span>
            </label>
            <input
              id="phone"
              type="tel"
              autoComplete="tel"
              placeholder="(555) 555-5555"
              className="w-full h-12 px-4 border border-gray-300 rounded-lg text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-light focus:border-transparent transition"
              aria-required="true"
              value={form3.watch("phone") || ""}
              onChange={(e) => {
                const formatted = formatPhone(e.target.value);
                form3.setValue("phone", formatted, { shouldValidate: form3.formState.isSubmitted });
              }}
            />
            {form3.formState.errors.phone && (
              <p className="text-red-500 text-xs mt-1" role="alert">{form3.formState.errors.phone.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email Address <span aria-hidden="true" className="text-red-500">*</span>
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              className="w-full h-12 px-4 border border-gray-300 rounded-lg text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-light focus:border-transparent transition"
              aria-required="true"
              {...form3.register("email")}
            />
            {form3.formState.errors.email && (
              <p className="text-red-500 text-xs mt-1" role="alert">{form3.formState.errors.email.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="bestTimeToCall" className="block text-sm font-medium text-gray-700 mb-1">
              Best Time to Call <span aria-hidden="true" className="text-red-500">*</span>
            </label>
            <select
              id="bestTimeToCall"
              className="w-full h-12 px-4 border border-gray-300 rounded-lg text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-brand-light focus:border-transparent transition"
              aria-required="true"
              {...form3.register("bestTimeToCall")}
            >
              <option value="">Select a time...</option>
              <option value="morning">Morning (9am–12pm)</option>
              <option value="afternoon">Afternoon (12pm–5pm)</option>
              <option value="evening">Evening (5pm–8pm)</option>
              <option value="anytime">Anytime</option>
            </select>
            {form3.formState.errors.bestTimeToCall && (
              <p className="text-red-500 text-xs mt-1" role="alert">{String(form3.formState.errors.bestTimeToCall.message)}</p>
            )}
          </div>

          {/* TCPA Consent */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <label className="flex gap-3 cursor-pointer">
              <input
                type="checkbox"
                className="w-5 h-5 mt-0.5 shrink-0 text-brand-light border-gray-300 rounded focus:ring-brand-light"
                aria-required="true"
                aria-describedby="tcpa-text"
                {...form3.register("tcpaConsent")}
              />
              <span id="tcpa-text" className="text-xs text-gray-600 leading-relaxed">
                By clicking &ldquo;Get My Free Quote&rdquo;, I agree to be contacted by PickMyACA and its licensed insurance agents at the phone number and email provided, including via autodialed calls, prerecorded messages, and SMS, even if my number is on a Do Not Call list. Consent is not a condition of purchase. Message and data rates may apply. I have read and accept the{" "}
                <a href="/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-brand-light underline hover:text-brand-dark">Privacy Policy</a>
                {" "}and{" "}
                <a href="/terms-and-conditions" target="_blank" rel="noopener noreferrer" className="text-brand-light underline hover:text-brand-dark">Terms &amp; Conditions</a>.
              </span>
            </label>
            {form3.formState.errors.tcpaConsent && (
              <p className="text-red-500 text-xs mt-2" role="alert">{form3.formState.errors.tcpaConsent.message}</p>
            )}
          </div>

          {submitError && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-lg" role="alert">
              {submitError}
            </div>
          )}

          <div className="flex gap-3 pt-1">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="flex items-center gap-1 h-12 px-5 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:border-brand-dark hover:text-brand-dark transition-colors"
              disabled={isSubmitting}
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              Back
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 h-12 bg-brand-light text-white font-semibold rounded-lg hover:bg-[#1e96cc] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150 flex items-center justify-center gap-2 shadow-sm disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                  </svg>
                  Submitting...
                </>
              ) : (
                <>
                  Get My Free Quote →
                </>
              )}
            </button>
          </div>

          <p className="text-center text-xs text-gray-500">
            Your information is 100% confidential and will never be sold.
          </p>
        </form>
      )}
    </div>
  );
}
