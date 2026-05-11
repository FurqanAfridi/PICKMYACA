"use client";

import { useFormContext } from "react-hook-form";
import type { FunnelData } from "@/lib/validations/funnel";

const INCOME_OPTIONS = [
  { value: "", label: "Select income range (optional)" },
  { value: "under_20k", label: "Under $20,000" },
  { value: "20k_40k", label: "$20,000 – $40,000" },
  { value: "40k_60k", label: "$40,000 – $60,000" },
  { value: "60k_80k", label: "$60,000 – $80,000" },
  { value: "80k_100k", label: "$80,000 – $100,000" },
  { value: "over_100k", label: "Over $100,000" },
];

const TCPA_TEXT = `By clicking 'Submit', you represent that you are 18+ years of age and agree to the Privacy Policy and Terms & Conditions. By submitting this form, you provide your express written consent for a representative of PrimeHealthACA and its participating sales agencies to contact you at the phone number and email you provided, even if it is listed on the National Do Not Call Registry. You agree to receive telephonic sales and marketing calls and text messages using an automated system for dialing or selecting telephone numbers, AI generative voice calls, prerecorded messages, or emails regarding products or services, including ACA Marketplace plans, Short-Term Medical, Dental, Vision, and other health-related products. Calls and messages are for marketing purposes, and cellular charges may apply. Your consent does not impact your eligibility to enroll in a plan, and you can change your permission preferences at any time by contacting PrimeHealthACA at info@primehealthaca.com. You understand that this request was initiated by you and is an unscheduled contact request, constituting your affirmative consent to be contacted in compliance with all federal and state telemarketing and Do-Not-Call laws. Licensed Sales Agents are not connected with or endorsed by the U.S. government, Healthcare.gov, or any state or federal Health Insurance Marketplace. To receive quotes without providing consent, please call +1 (888) 000-0000. Please note this is a solicitation for insurance.`;

interface StepProps {
  onBack: () => void;
  isSubmitting: boolean;
}

export default function Step5Info({ onBack, isSubmitting }: StepProps) {
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext<FunnelData>();

  const phone = watch("phone") ?? "";

  function handlePhoneChange(e: React.ChangeEvent<HTMLInputElement>) {
    const digits = e.target.value.replace(/\D/g, "").slice(0, 10);
    let formatted = digits;
    if (digits.length >= 6) {
      formatted = `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
    } else if (digits.length >= 3) {
      formatted = `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
    } else if (digits.length > 0) {
      formatted = `(${digits}`;
    }
    setValue("phone", formatted, { shouldValidate: digits.length === 10 });
  }

  return (
    <div>
      <h2 className="font-heading font-bold text-2xl sm:text-3xl text-brand-primary mb-2">
        Almost done — where should we send your quote?
      </h2>
      <p className="text-gray-700 text-sm mb-6">
        A licensed agent will contact you with personalized plan options.
      </p>

      <div className="flex flex-col gap-4">
        {/* First / Last name row */}
        <div className="flex gap-4">
          <div className="flex-1">
            <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-1.5">
              First Name <span className="text-brand-accent">*</span>
            </label>
            <input
              id="firstName"
              type="text"
              autoComplete="given-name"
              {...register("firstName")}
              className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 text-gray-700 focus:border-brand-accent focus:outline-none transition-colors min-h-[48px]"
              aria-required="true"
              aria-describedby={errors.firstName ? "fn-error" : undefined}
            />
            {errors.firstName && (
              <p id="fn-error" className="mt-1 text-brand-accent text-xs" role="alert">
                {errors.firstName.message as string}
              </p>
            )}
          </div>
          <div className="flex-1">
            <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-1.5">
              Last Name <span className="text-brand-accent">*</span>
            </label>
            <input
              id="lastName"
              type="text"
              autoComplete="family-name"
              {...register("lastName")}
              className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 text-gray-700 focus:border-brand-accent focus:outline-none transition-colors min-h-[48px]"
              aria-required="true"
              aria-describedby={errors.lastName ? "ln-error" : undefined}
            />
            {errors.lastName && (
              <p id="ln-error" className="mt-1 text-brand-accent text-xs" role="alert">
                {errors.lastName.message as string}
              </p>
            )}
          </div>
        </div>

        {/* Phone */}
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1.5">
            Phone Number <span className="text-brand-accent">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            value={phone}
            onChange={handlePhoneChange}
            placeholder="(555) 555-5555"
            className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 text-gray-700 focus:border-brand-accent focus:outline-none transition-colors min-h-[48px]"
            aria-required="true"
            aria-describedby={errors.phone ? "phone-error" : undefined}
          />
          {errors.phone && (
            <p id="phone-error" className="mt-1 text-brand-accent text-xs" role="alert">
              {errors.phone.message as string}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
            Email Address <span className="text-brand-accent">*</span>
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            {...register("email")}
            className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 text-gray-700 focus:border-brand-accent focus:outline-none transition-colors min-h-[48px]"
            aria-required="true"
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && (
            <p id="email-error" className="mt-1 text-brand-accent text-xs" role="alert">
              {errors.email.message as string}
            </p>
          )}
        </div>

        {/* Income */}
        <div>
          <label htmlFor="income" className="block text-sm font-medium text-gray-700 mb-1.5">
            Household Income{" "}
            <span className="text-gray-700 font-normal">(Optional)</span>
          </label>
          <p className="text-xs text-gray-700 mb-1.5">
            Optional. Used to estimate subsidy eligibility.
          </p>
          <select
            id="income"
            {...register("income")}
            className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 text-gray-700 focus:border-brand-accent focus:outline-none transition-colors min-h-[48px]"
          >
            {INCOME_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* TCPA consent */}
        <div className="mt-2">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              {...register("tcpaConsent")}
              className="mt-0.5 w-5 h-5 accent-[#D01B30] shrink-0"
              aria-required="true"
              aria-describedby={errors.tcpaConsent ? "tcpa-error" : "tcpa-text"}
            />
            <p id="tcpa-text" className="text-xs text-gray-700 leading-relaxed">
              By clicking &lsquo;Submit&rsquo;, you represent that you are 18+ years of age and agree
              to the{" "}
              <a href="/privacy-policy" className="text-brand-accent underline" target="_blank">
                Privacy Policy
              </a>{" "}
              and{" "}
              <a href="/terms-and-conditions" className="text-brand-accent underline" target="_blank">
                Terms &amp; Conditions
              </a>
              . By submitting this form, you provide your express written consent for a representative
              of PrimeHealthACA and its participating sales agencies to contact you at the phone number
              and email you provided, even if it is listed on the National Do Not Call Registry. You
              agree to receive telephonic sales and marketing calls and text messages using an automated
              system for dialing or selecting telephone numbers, AI generative voice calls, prerecorded
              messages, or emails regarding products or services, including ACA Marketplace plans,
              Short-Term Medical, Dental, Vision, and other health-related products. Calls and messages
              are for marketing purposes, and cellular charges may apply. Your consent does not impact
              your eligibility to enroll in a plan, and you can change your permission preferences at
              any time by contacting PrimeHealthACA at{" "}
              <a href="mailto:info@primehealthaca.com" className="text-brand-accent underline">
                info@primehealthaca.com
              </a>
              . You understand that this request was initiated by you and is an unscheduled contact
              request, constituting your affirmative consent to be contacted in compliance with all
              federal and state telemarketing and Do-Not-Call laws. Licensed Sales Agents are not
              connected with or endorsed by the U.S. government, Healthcare.gov, or any state or federal
              Health Insurance Marketplace. To receive quotes without providing consent, please call{" "}
              <a href="tel:+18880000000" className="text-brand-accent underline">
                +1 (888) 000-0000
              </a>
              . Please note this is a solicitation for insurance.
            </p>
          </label>
          {errors.tcpaConsent && (
            <p id="tcpa-error" className="mt-1 text-brand-accent text-xs" role="alert">
              {errors.tcpaConsent.message as string}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between mt-8">
        <button
          type="button"
          onClick={onBack}
          className="text-gray-700 text-sm font-medium hover:text-brand-primary transition-colors"
        >
          ← Back
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full sm:w-auto bg-brand-accent text-white font-bold px-10 py-3.5 rounded-lg hover:bg-[#b5172a] disabled:opacity-60 disabled:cursor-not-allowed transition-colors duration-150 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2"
        >
          {isSubmitting ? "Submitting…" : "Submit"}
        </button>
      </div>

      <p className="mt-3 text-center text-xs text-gray-700">
        To receive quotes without providing consent, please call{" "}
        <a href="tel:+18880000000" className="text-brand-accent underline">
          +1 (888) 000-0000
        </a>
        .
      </p>
    </div>
  );
}
