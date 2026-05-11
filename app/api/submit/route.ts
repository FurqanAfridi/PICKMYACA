import { NextRequest, NextResponse } from "next/server";

const INSURANCE_STATUS_LABELS: Record<string, string> = {
  insured: "Yes, currently insured",
  uninsured: "No coverage",
  losing_coverage: "About to lose coverage",
};

const COVERAGE_TYPE_LABELS: Record<string, string> = {
  just_me: "Just me",
  me_and_spouse: "Me and spouse/partner",
  family: "Family (with children)",
  self_employed: "Self-employed / freelancer",
};

const INCOME_LABELS: Record<string, string> = {
  under_20k: "Under $20,000",
  "20k_40k": "$20,000 – $40,000",
  "40k_60k": "$40,000 – $60,000",
  "60k_80k": "$60,000 – $80,000",
  "80k_100k": "$80,000 – $100,000",
  over_100k: "Over $100,000",
};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      firstName,
      lastName,
      phone,
      email,
      insuranceStatus,
      coverageType,
      dobMonth,
      dobYear,
      zipCode,
      income,
    } = body;

    // Validate required fields
    if (!firstName || !lastName || !phone || !email) {
      return NextResponse.json(
        { ok: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.TO_EMAIL;

    if (!apiKey || !toEmail) {
      console.error("Missing RESEND_API_KEY or TO_EMAIL env vars");
      return NextResponse.json({ ok: true });
    }

    const htmlBody = `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: #5D1F7D; color: white; padding: 24px; border-radius: 8px 8px 0 0;">
          <h1 style="margin: 0; font-size: 20px;">New ACA Quote Lead — PrimeHealthACA</h1>
        </div>
        <div style="background: #f9f9f9; padding: 24px; border-radius: 0 0 8px 8px; border: 1px solid #e5e7eb;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px 0; color: #374151; font-weight: 600; width: 40%;">Name</td>
              <td style="padding: 8px 0; color: #111827;">${firstName} ${lastName}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #374151; font-weight: 600;">Phone</td>
              <td style="padding: 8px 0; color: #111827;">${phone}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #374151; font-weight: 600;">Email</td>
              <td style="padding: 8px 0; color: #111827;">${email}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #374151; font-weight: 600;">Insurance Status</td>
              <td style="padding: 8px 0; color: #111827;">${INSURANCE_STATUS_LABELS[insuranceStatus] ?? insuranceStatus ?? "—"}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #374151; font-weight: 600;">Coverage Type</td>
              <td style="padding: 8px 0; color: #111827;">${COVERAGE_TYPE_LABELS[coverageType] ?? coverageType ?? "—"}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #374151; font-weight: 600;">Date of Birth</td>
              <td style="padding: 8px 0; color: #111827;">${dobMonth && dobYear ? `${dobMonth}/${dobYear}` : "—"}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #374151; font-weight: 600;">ZIP Code</td>
              <td style="padding: 8px 0; color: #111827;">${zipCode || "—"}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #374151; font-weight: 600;">Household Income</td>
              <td style="padding: 8px 0; color: #111827;">${INCOME_LABELS[income] ?? income || "—"}</td>
            </tr>
          </table>
          <div style="margin-top: 16px; padding: 12px; background: #D01B30; color: white; border-radius: 6px; text-align: center;">
            <strong>TCPA consent was given by the lead at time of submission.</strong>
          </div>
          <p style="margin-top: 12px; font-size: 12px; color: #6b7280;">
            Submitted: ${new Date().toLocaleString("en-US", { timeZone: "America/New_York" })} EST
          </p>
        </div>
      </div>
    `;

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "leads@primehealthaca.com",
        to: [toEmail],
        subject: `New ACA Lead: ${firstName} ${lastName} — ${phone}`,
        html: htmlBody,
      }),
    });

    if (!resendRes.ok) {
      console.error("Resend error", await resendRes.text());
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Submit error", err);
    return NextResponse.json(
      { ok: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
