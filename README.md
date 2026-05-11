# PrimeHealthACA — ACA Health Insurance Quote Funnel

A complete, production-ready ACA (Affordable Care Act) health insurance quote funnel for **PrimeHealthACA** (primehealthaca.com), built with Next.js, TypeScript, TailwindCSS, and Framer Motion.

## What This Is

A **single-page conversion funnel** — the site IS the 5-step quote wizard. There are no traditional About / Contact / Blog pages. The only secondary routes are three legal pages required for TCPA compliance.

## Routes

| Route | Purpose |
|---|---|
| `/` | Landing page = 5-step quote wizard |
| `/privacy-policy` | Privacy Policy |
| `/terms-and-conditions` | Terms & Conditions |
| `/arbitration-policy` | Arbitration Policy + class-action waiver |

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env.example .env.local
# Edit .env.local — fill in RESEND_API_KEY and TO_EMAIL

# 3. Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

| Variable | Description | Required |
|---|---|---|
| `RESEND_API_KEY` | Resend API key for emailing leads | Optional (skipped if absent) |
| `TO_EMAIL` | Inbox to receive new lead notifications | Optional |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL | Optional |

Without `RESEND_API_KEY`, form submissions return `{ ok: true }` silently — useful during development.

## Email Setup (Resend)

1. Sign up at [resend.com](https://resend.com)
2. Add and verify your sending domain (`primehealthaca.com`)
3. Create an API key and add it to `.env.local` as `RESEND_API_KEY`
4. Set `TO_EMAIL` to the inbox that should receive leads (e.g. `leads@primehealthaca.com`)

## Logo

The logo is at `/public/logo.svg`. The footer renders it with `brightness-0 invert` (white version on the dark purple background). If you replace the SVG with a PNG, update the `src` attribute in `Header.tsx` and `Footer.tsx`.

## Brand Colors

| Token | Hex | Usage |
|---|---|---|
| `brand-primary` | `#5D1F7D` | Headings, header border, footer background, step circles |
| `brand-accent` | `#D01B30` | All CTA buttons, active step, phone number |

These are registered in both `tailwind.config.ts` and `app/globals.css` (`@theme inline`).

## Deploy to Vercel

```bash
# Option 1: Push to GitHub → import at vercel.com
# Option 2: CLI
npx vercel --prod
```

In the Vercel dashboard:
1. Add `RESEND_API_KEY` and `TO_EMAIL` as environment variables
2. Set the custom domain to `primehealthaca.com`
3. Vercel auto-detects Next.js — no build configuration needed

## Project Structure

```
app/
  layout.tsx                     # Root layout — fonts, Header, Footer, JSON-LD
  page.tsx                       # Landing page (funnel + WhyUs + FAQ)
  privacy-policy/page.tsx
  terms-and-conditions/page.tsx
  arbitration-policy/page.tsx
  api/submit/route.ts            # POST handler → Resend lead email
  sitemap.ts                     # Auto-generated sitemap.xml
  robots.ts                      # robots.txt

components/
  layout/
    Header.tsx                   # Sticky header — logo + Get Started CTA
    Footer.tsx                   # Compliance disclaimer + legal links + mobile call bar
    CallCard.tsx                 # Always-visible phone block (desktop right rail)
  funnel/
    QuoteFunnel.tsx              # 5-step wizard orchestrator
    StepIndicator.tsx            # Progress circles / mobile dots
    steps/
      Step1Coverage.tsx          # Insurance status radio
      Step2Plans.tsx             # Coverage type radio
      Step3DOB.tsx               # DOB selects + age guardrail
      Step4Zip.tsx               # ZIP input (optional)
      Step5Info.tsx              # Name / phone / email / TCPA consent + submit
    SuccessScreen.tsx            # Post-submit confirmation

  sections/
    WhyUs.tsx                    # 3-card trust section
    FAQ.tsx                      # 3-question accordion

lib/
  validations/funnel.ts          # Per-step Zod schemas + full schema
  utils.ts                       # cn() utility

public/
  logo.svg                       # PrimeHealthACA brand logo
```

## Legal Compliance

⚠️ **Before going live**, have a licensed insurance compliance attorney review:
- Privacy Policy (TCPA, CCPA, CMS marketing rules)
- Terms & Conditions (governing law placeholder)
- Arbitration Policy (AAA rules, class-action waiver, opt-out procedure)
- TCPA consent language on Step 5 for current FCC/FTC compliance
