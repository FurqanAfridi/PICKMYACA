import { z } from "zod";

export const step1Schema = z.object({
  insuranceStatus: z.enum(["insured", "uninsured", "losing_coverage"], {
    required_error: "Please select your current insurance status",
  }),
});

export const step2Schema = z.object({
  coverageType: z.enum(["just_me", "me_and_spouse", "family", "self_employed"], {
    required_error: "Please select your coverage type",
  }),
});

export const step3Schema = z.object({
  dobMonth: z.string().min(1, "Please select your birth month"),
  dobYear: z.string().min(1, "Please select your birth year"),
});

export const step4Schema = z.object({
  zipCode: z
    .string()
    .regex(/^\d{5}$/, "Please enter a valid 5-digit ZIP code")
    .optional()
    .or(z.literal("")),
});

export const step5Schema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  phone: z
    .string()
    .regex(/^\(\d{3}\) \d{3}-\d{4}$/, "Please enter a valid US phone number"),
  email: z.string().email("Please enter a valid email address"),
  income: z.string().optional(),
  tcpaConsent: z.boolean().refine((val) => val === true, {
    message: "You must accept the terms to submit",
  }),
});

export const fullFunnelSchema = z.object({
  ...step1Schema.shape,
  ...step2Schema.shape,
  ...step3Schema.shape,
  ...step4Schema.shape,
  ...step5Schema.shape,
});

export type Step1Data = z.infer<typeof step1Schema>;
export type Step2Data = z.infer<typeof step2Schema>;
export type Step3Data = z.infer<typeof step3Schema>;
export type Step4Data = z.infer<typeof step4Schema>;
export type Step5Data = z.infer<typeof step5Schema>;
export type FunnelData = z.infer<typeof fullFunnelSchema>;
