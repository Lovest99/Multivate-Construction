# Multivate Construction — Pre-Launch Client Handover Checklist

Before switching DNS to production, confirm and sign off on every `[PLACEHOLDER]` data point listed below:

## 1. Estimator Rate Bands (`src/content/estimator-config.ts`)
- [ ] **[PLACEHOLDER]** Verify all USD `min`/`max` cost bands and `weeksMin`/`weeksMax` durations for `residential`, `commercial`, `renovations`, and `civil-works` against Multivate's latest signed 2026–2027 Masvingo BOQs.
- [ ] Confirm `volatilityNotice` wording and `validUntilDays` (currently `30`).

## 2. Statutory Registration Numbers & Links (`src/content/site.ts`)
- [ ] **[PLACEHOLDER]** Confirm exact 2027 PRAZ Certificate number (currently `PRAZ/CON/2027/0418`) and direct verification URL.
- [ ] **[PLACEHOLDER]** Confirm CIFOZ Membership ID (currently `CIFOZ-CAT-C-1184`).
- [ ] **[PLACEHOLDER]** Confirm ZIMRA ITF263 Tax Clearance reference and NSSA Clearance number.
- [ ] **[PLACEHOLDER]** Confirm Masvingo head office street address (`Stand 482, Josiah Tongogara Avenue`), operating hours, and exact GPS coordinates (`lat`/`lng`).
- [ ] **[PLACEHOLDER]** Confirm completed project count (`48`), average build weeks (`18`), and years operating (`9`).

## 3. Real Project Photography & Testimonials (`src/content/projects.ts`)
- [ ] **[PLACEHOLDER]** Replace the 4 documentary visual assets with Multivate's own photographed completed builds from Masvingo, Harare, and Bulawayo (keeping descriptive alt text for every photo).
- [ ] **[PLACEHOLDER]** Obtain written client sign-off for each named testimonial (`authorName`, `authorRole`, `organization`, realized budget band).

## 4. Integrations & Environment Secrets (`.env`)
- [ ] Provision branded email inbox (`VITE_CONTACT_EMAIL`, e.g. `estimates@multivate.co.zw`).
- [ ] Confirm Meta WhatsApp Business API number (`VITE_WHATSAPP_NUMBER`, `WHATSAPP_API_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`) and pre-approve Meta template messages (allow 48–72 hours).
- [ ] Choose and connect live CRM (`CRM_PROVIDER=hubspot` + `HUBSPOT_ACCESS_TOKEN`, or Zoho/Airtable adapter).
- [ ] Provision `RESEND_API_KEY`, `TURNSTILE_SECRET_KEY`, `SIGNING_SECRET`, and live `VITE_CALENDAR_BOOKING_URL`.
- [ ] Connect `VITE_GA4_MEASUREMENT_ID` and import the 12 conversion events defined in `src/lib/analytics/events.ts`.
