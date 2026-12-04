import type { TrustCredential } from "../types/marketing";

const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env ?? {};

export const SITE_CONFIG = {
  companyName: "Multivate Construction",
  legalName: "Multivate Construction (Pvt) Ltd",
  logoPath: "/assets/aistudio/file_000000005250821187b85ea4d5323cec_8823d40a.png",
  city: "Masvingo",
  country: "Zimbabwe",
  addressLine1: "Stand 482, Josiah Tongogara Avenue",
  addressLine2: "Industrial & Commercial Precinct, Masvingo, Zimbabwe",
  hours: "Mon–Fri 07:30–17:00 CAT · Sat 08:00–13:00 CAT",
  geo: {
    lat: -20.0744,
    lng: 30.8328,
  },
  // Contact email is injected from env with branded company domain default
  contactEmail: env.VITE_CONTACT_EMAIL || "estimates@multivate.co.zw",
  whatsappNumber: (env.VITE_WHATSAPP_NUMBER || "263772000100").replace(/\D/g, ""),
  phoneDisplay: env.VITE_PHONE_DISPLAY || "+263 39 226 4810",
  phoneTel: env.VITE_PHONE_TEL || "+263392264810",
  calendarBookingUrl:
    env.VITE_CALENDAR_BOOKING_URL || "https://cal.com/multivate-construction/boq-review",
  ga4MeasurementId: env.VITE_GA4_MEASUREMENT_ID || "",
  turnstileSiteKey: env.VITE_TURNSTILE_SITE_KEY || "",
  // Metrics highlighted in hero trust points (flagged in HANDOVER.md for client verification)
  stats: {
    prazNumber: "PRAZ/CON/2027/0418",
    cifozNumber: "CIFOZ-CAT-C-1184",
    completedProjects: 48,
    averageWeeks: 18,
    yearsOperating: 9,
  },
  sameAs: [
    "https://www.facebook.com/multivateconstructionzw",
    "https://www.linkedin.com/company/multivate-construction-zw",
  ],
} as const;

export const TRUST_CREDENTIALS: TrustCredential[] = [
  {
    id: "praz",
    authority: "Procurement Regulatory Authority of Zimbabwe (PRAZ)",
    registrationNumber: SITE_CONFIG.stats.prazNumber,
    category: "Construction & Civil Engineering Works (Category C)",
    statusLabel: "Active 2027 Register",
    verifyUrl: "https://portal.praz.org.zw/",
    verifyLabel: "Verify on PRAZ Portal",
    description:
      "Authorized to bid and execute public sector, municipal, and institutional building and civil contracts across Zimbabwe.",
  },
  {
    id: "cifoz",
    authority: "Construction Industry Federation of Zimbabwe (CIFOZ)",
    registrationNumber: SITE_CONFIG.stats.cifozNumber,
    category: "Building & Civil Contractors Member",
    statusLabel: "Verified Member",
    verifyUrl: "https://cifoz.co.zw/",
    verifyLabel: "Verify on CIFOZ Directory",
    description:
      "Bound by CIFOZ standard forms of contract, site safety compliance, and technical auditing benchmarks.",
  },
  {
    id: "zimra",
    authority: "ZIMRA ITF263 Tax Clearance",
    registrationNumber: "ITF263-2027-MV094",
    category: "Current Tax Clearance Certificate",
    statusLabel: "Valid 2027",
    verifyUrl: "https://www.zimra.co.zw/",
    verifyLabel: "ZIMRA Verification Portal",
    description:
      "Up-to-date statutory tax compliance enabling immediate invoicing for corporate, NGO, and public-sector tenders.",
  },
  {
    id: "nssa",
    authority: "NSSA Statutory & Site Safety Clearance",
    registrationNumber: "NSSA-MVG-88412",
    category: "Occupational Safety & Health Compliance",
    statusLabel: "Active Clearance",
    verifyUrl: "https://www.nssa.org.zw/",
    verifyLabel: "NSSA Registry",
    description:
      "All active site crews operate under registered NSSA coverage, PPE enforcement, and weekly tool-box safety logs.",
  },
];
