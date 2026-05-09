# PrimeHealthACA — ACA Health Insurance Quote Site

A complete, production-ready ACA (Affordable Care Act / Obamacare) health insurance quote website built with Next.js 14, TypeScript, TailwindCSS, and shadcn/ui.

## Features

- **3-step quote wizard** with Zod validation, session storage persistence, and success state
- **Global "Get a Free Quote" modal** accessible from every page
- **5 fully built pages**: Home, About, Contact, Privacy Policy, Terms & Conditions
- **API routes** for quote and contact submissions (Resend email integration)
- **SEO-optimized**: sitemap, robots.txt, per-page metadata, JSON-LD structured data
- **Accessible**: WCAG AA contrast, keyboard navigation, focus traps, skip links
- **Mobile-first responsive** with hamburger menu and floating call button
- **TCPA consent** verbatim compliance text built into the form

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env.example .env.local
# Edit .env.local and fill in your RESEND_API_KEY and TO_EMAIL

# 3. Add your logo
# Place your logo file at /public/logo.png (or .svg)

# 4. Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

| Variable | Description | Required |
|---|---|---|
| `RESEND_API_KEY` | Your Resend API key for sending lead emails | Optional (logs to stdout if absent) |
| `TO_EMAIL` | Email address to receive quote/contact submissions | Optional |

Without these variables, form submissions are accepted and logged to stdout — useful for development.

## Email Setup (Resend)

1. Sign up at [resend.com](https://resend.com)
2. Add and verify your sending domain (`primehealthaca.com`)
3. Create an API key and add it to `.env.local`
4. Update `from` address in `/app/api/quote/route.ts` if using a different email

## Logo

Place your logo file at `/public/logo.png` (PNG or SVG). The site references `/logo.png` in the Header and Footer. Target size: ~180×48px (will be displayed at 48px height on desktop, 36px on mobile).

The footer uses CSS `brightness-0 invert` to display the logo in white on the dark background — ensure your logo works in this inverted state, or use a separate white-version logo.

## Swapping Placeholder Content

| Location | Placeholder | File |
|---|---|---|
| Phone number | `+1 (888) 000-0000` | `Header.tsx`, `Footer.tsx`, `MobileNav.tsx`, pages |
| Business email | `info@primehealthaca.com` | `Footer.tsx`, contact page |
| Agent names/NPNs | Placeholder team | `app/about/page.tsx` |
| Office address | `[Company Address]` | Legal pages, `contact/page.tsx` |
| Google Maps embed | Placeholder coordinates | `app/contact/page.tsx` |
| Company founding year | `2018` | `app/about/page.tsx` |
| Governing state (T&C) | `[Governing State]` | `app/terms-and-conditions/page.tsx` |

## Deploy to Vercel

```bash
# Push to GitHub, then:
# 1. Go to vercel.com and import your repository
# 2. Add environment variables in the Vercel dashboard
# 3. Deploy — zero config required
```

Or deploy via CLI:

```bash
npx vercel --prod
```

## Legal Compliance

⚠️ **Important:** The Privacy Policy and Terms & Conditions pages are templates. Before going live:
- Have a licensed insurance compliance attorney review both documents
- Verify TCPA consent language meets current FCC/FTC requirements
- Ensure CMS marketing guidelines are followed for ACA-related content
- Check state-specific insurance marketing regulations

## Project Structure

```
app/
  layout.tsx              # Global layout with fonts, Header, Footer
  page.tsx                # Home page
  about/page.tsx          # About page
  contact/page.tsx        # Contact page
  privacy-policy/         # Privacy Policy
  terms-and-conditions/   # Terms & Conditions
  api/quote/route.ts      # Quote submission API
  api/contact/route.ts    # Contact form API
  sitemap.ts              # Auto-generated sitemap
  robots.ts               # robots.txt

components/
  layout/
    Header.tsx            # Sticky header with nav + quote CTA
    Footer.tsx            # 4-column footer + compliance disclaimer
    MobileNav.tsx         # Full-height mobile drawer
  forms/
    QuoteForm.tsx         # 3-step quote wizard
    QuoteDialog.tsx       # Modal wrapper for QuoteForm
    ContactForm.tsx       # Simple contact form
  sections/
    Hero.tsx, TrustStrip.tsx, WhyChooseUs.tsx, HowItWorks.tsx
    MetalTiers.tsx, SubsidyBanner.tsx, Testimonials.tsx
    FAQ.tsx, CTABanner.tsx

lib/
  utils.ts                # cn() utility + phone formatter
  validations/
    quote.ts              # Zod schemas for 3-step form
    contact.ts            # Zod schema for contact form
```
