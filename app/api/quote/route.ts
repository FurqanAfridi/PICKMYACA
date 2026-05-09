import { NextRequest, NextResponse } from "next/server";
import { fullQuoteSchema } from "@/lib/validations/quote";

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const result = fullQuoteSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json(
      { ok: false, error: "Validation failed", issues: result.error.issues },
      { status: 422 }
    );
  }

  const data = result.data;

  // Format a readable summary for the email
  const summary = `
NEW ACA QUOTE REQUEST — PrimeHealthACA.com
==========================================
Name:         ${data.firstName} ${data.lastName}
Phone:        ${data.phone}
Email:        ${data.email}
Best Time:    ${data.bestTimeToCall}

HOUSEHOLD
ZIP Code:     ${data.zipCode}
Size:         ${data.householdSize}
Income:       ${data.annualIncome}
Insured:      ${data.currentlyInsured}

HEALTH NEEDS
DOB:          ${data.dateOfBirth}
Gender:       ${data.gender}
Tobacco:      ${data.tobaccoUse}
Priorities:   ${data.coveragePriorities?.join(", ") || "None selected"}
Tier:         ${data.preferredTier}

TCPA Consent: ${data.tcpaConsent ? "YES ✓" : "NO"}
Submitted:    ${new Date().toISOString()}
==========================================
  `.trim();

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.TO_EMAIL;

  if (apiKey && toEmail) {
    // Send via Resend if credentials are configured
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "PrimeHealthACA <noreply@primehealthaca.com>",
          to: [toEmail],
          subject: `New ACA Quote — ${data.firstName} ${data.lastName} (${data.zipCode})`,
          text: summary,
        }),
      });
      if (!res.ok) {
        console.error("Resend error:", await res.text());
      }
    } catch (err) {
      console.error("Email send failed:", err);
      // Don't fail the request — log it
    }
  } else {
    // No credentials configured — log payload to stdout (safe for development)
    console.log("[PrimeHealthACA] Quote submission (no email configured):\n", summary);
  }

  return NextResponse.json({ ok: true });
}
