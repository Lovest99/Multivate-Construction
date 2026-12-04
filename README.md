# Multivate Construction (Masvingo, Zimbabwe) — Web Platform

Conversion-focused, mobile-first web application for **Multivate Construction (Pvt) Ltd**, featuring a 5-step persisted 2027 Masvingo USD Cost Estimator, verifiable PRAZ/CIFOZ trust strips, gated procurement briefs with 24-hour HMAC-signed download URLs, and server-side lead scoring & CRM routing.

## Quick Start

```bash
npm install
npm run dev      # Starts Express API + Vite dev server on http://localhost:3000
npm run test     # Runs Vitest unit tests (estimator math, ZW WhatsApp schemas, CRM scoring)
npm run lint     # Runs TypeScript strict check (tsc --noEmit)
npm run build    # Builds production frontend bundle
npm start        # Runs production Express server serving dist/ + /api/*
```

## Environment Variables

Copy `.env.example` to `.env` and populate values before production launch. **Never prefix server-only secrets with `VITE_`.**

| Variable | Scope | Purpose |
| :--- | :--- | :--- |
| `VITE_CONTACT_EMAIL` | Public | Branded email displayed in header/footer/contact (never use a free webmail address). |
| `VITE_WHATSAPP_NUMBER` | Public | Digits-only WhatsApp Business number with country code (e.g. `263772...`). |
| `VITE_PHONE_DISPLAY` / `VITE_PHONE_TEL` | Public | Office phone display string and `tel:` URI. |
| `VITE_CALENDAR_BOOKING_URL` | Public | Scheduling link for 15-minute BOQ review and tender readiness calls. |
| `VITE_GA4_MEASUREMENT_ID` | Public | Optional GA4 property ID for the 12 tracked conversion events. |
| `CRM_PROVIDER` | Server | `hubspot` or `memory` (default preview fallback). |
| `HUBSPOT_ACCESS_TOKEN` | Server | HubSpot private app token when `CRM_PROVIDER=hubspot`. |
| `TURNSTILE_SECRET_KEY` | Server | Cloudflare Turnstile secret for server-side form verification. |
| `WHATSAPP_API_TOKEN` / `WHATSAPP_PHONE_NUMBER_ID` | Server | Meta WhatsApp Business Platform API credentials. |
| `RESEND_API_KEY` / `EMAIL_FROM` | Server | Transactional email dispatch for estimate confirmations & signed links. |
| `SIGNING_SECRET` | Server | HMAC-SHA256 signing key for 24-hour signed magnet download URLs. |

## How to Update Estimator Rate Bands (No Developer Required)

1. Open `src/content/estimator-config.ts`.
2. Locate the target discipline under `bands` (`residential`, `commercial`, `renovations`, or `civil-works`).
3. Edit `min`, `max`, `weeksMin`, or `weeksMax` for `basic`, `standard`, or `premium`.
4. Update `lastReviewedLabel` and run `npm run test` to confirm every band passes validation.

## How to Add a New Case Study

1. Add the completed project photograph under `src/assets/images/` (recommended `4:3` ratio, compressed WebP/JPG under 250 KB).
2. Open `src/content/projects.ts` and append a new `CaseStudy` object to `CASE_STUDIES` with a unique `slug`, `type`, `location` (`Masvingo`, `Harare`, or `Bulawayo`), `durationWeeks`, `budgetBand`, descriptive `imageAlt`, `challenge`, `outcome`, `scopeItems`, and an attributable `testimonial`.
3. The new case study automatically appears on `/projects`, filters cleanly by `?type=...&location=...`, renders at `/projects/<slug>`, and is included in `/sitemap.xml`.
