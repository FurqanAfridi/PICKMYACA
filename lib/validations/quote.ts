import { z } from "zod";

export const step1Schema = z.object({
  zipCode: z
    .string()
    .regex(/^\d{5}$/, "Please enter a valid 5-digit ZIP code"),
  householdSize: z
    .number()
    .int()
    .min(1, "Minimum 1 person")
    .max(10, "Maximum 10 people"),
  annualIncome: z.enum([
    "under_20k",
    "20k_40k",
    "40k_60k",
    "60k_80k",
    "80k_100k",
    "over_100k",
  ]),
  currentlyInsured: z.enum(["yes", "no", "losing_coverage"]),
});

export const step2Schema = z.object({
  dateOfBirth: z
    .string()
    .min(1, "Date of birth is required")
    .refine((val) => {
      const date = new Date(val);
      const now = new Date();
      const age = now.getFullYear() - date.getFullYear();
      return age >= 18 && age <= 110;
    }, "Applicant must be at least 18 years old"),
  gender: z.enum(["male", "female", "prefer_not_to_say"]),
  tobaccoUse: z.enum(["yes", "no"]),
  coveragePriorities: z.array(z.string()),
  preferredTier: z.enum(["bronze", "silver", "gold", "platinum", "not_sure"]),
});

export const step3Schema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  phone: z
    .string()
    .regex(
      /^\(\d{3}\) \d{3}-\d{4}$/,
      "Please enter a valid US phone number"
    ),
  email: z.string().email("Please enter a valid email address"),
  bestTimeToCall: z.enum(["morning", "afternoon", "evening", "anytime"]),
  tcpaConsent: z.boolean().refine((val) => val === true, {
    message: "You must accept the terms to continue",
  }),
});

export const fullQuoteSchema = step1Schema.merge(step2Schema).merge(step3Schema);
export type QuoteFormData = z.infer<typeof fullQuoteSchema>;
export type Step1Data = z.infer<typeof step1Schema>;
export type Step2Data = z.infer<typeof step2Schema>;
export type Step3Data = z.infer<typeof step3Schema>;
