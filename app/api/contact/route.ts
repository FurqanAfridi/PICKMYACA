import { NextRequest, NextResponse } from "next/server";
import { contactSchema } from "@/lib/validations/contact";

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const result = contactSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json(
      { ok: false, error: "Validation failed", issues: result.error.issues },
      { status: 422 }
    );
  }

  const data = result.data;

  const summary = `
NEW CONTACT MESSAGE — PrimeHealthACA.com
======================================
Name:     ${data.name}
Email:    ${data.email}
Phone:    ${data.phone || "Not provided"}

Message:
${data.message}

Submitted: ${new Date().toISOString()}
======================================
  `.trim();

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.TO_EMAIL;

  if (apiKey && toEmail) {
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
          reply_to: data.email,
          subject: `Contact Message — ${data.name}`,
          text: summary,
        }),
      });
      if (!res.ok) {
        console.error("Resend error:", await res.text());
      }
    } catch (err) {
      console.error("Email send failed:", err);
    }
  } else {
    console.log("[PrimeHealthACA] Contact message (no email configured):\n", summary);
  }

  return NextResponse.json({ ok: true });
}
