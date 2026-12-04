import "dotenv/config";
import crypto from "crypto";
import express, { type Request, type Response, type NextFunction } from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import {
  buildLeadSchema,
  FORM_FIELD_REGISTRY,
  MAGNET_FIELD_REGISTRY,
} from "./src/lib/forms/schemas.ts";
import { scoreLead } from "./src/lib/crm/scoring.ts";
import { getCrmAdapter } from "./src/lib/crm/adapter.ts";
import { SERVICES } from "./src/content/services.ts";
import { CASE_STUDIES } from "./src/content/projects.ts";
import type { MagnetId, UtmParams } from "./src/types/forms.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const IS_PROD = process.env.NODE_ENV === "production";

// Server-only signing key with runtime random fallback (never exposed to browser)
const SIGNING_KEY = process.env.SIGNING_SECRET || crypto.randomBytes(32).toString("hex");

// In-memory sliding-window rate limiter (5 req / IP / 10 min per §6 spec)
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const rateBuckets = new Map<string, number[]>();

// Partial estimator session store (non-PII only, keyed by HttpOnly mv_est_sess cookie)
interface PartialEstimateSession {
  stepIndex: number;
  answers: {
    type?: string;
    size?: string;
    finish?: string;
    timeline?: string;
  };
  updatedAt: string;
}
const estimateSessions = new Map<string, PartialEstimateSession>();

function getClientIp(req: Request): string {
  const forwarded = req.headers["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.length > 0) {
    return forwarded.split(",")[0].trim();
  }
  return req.ip || req.socket.remoteAddress || "unknown";
}

function rateLimitLeadRoutes(req: Request, res: Response, next: NextFunction): void {
  const ip = getClientIp(req);
  const now = Date.now();
  const timestamps = (rateBuckets.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);

  if (timestamps.length >= RATE_MAX_REQUESTS) {
    const oldest = timestamps[0];
    const retryAfterSec = Math.max(1, Math.ceil((RATE_WINDOW_MS - (now - oldest)) / 1000));
    res.setHeader("Retry-After", String(retryAfterSec));
    res.status(429).json({
      ok: false,
      error: `Too many requests. Please wait ${retryAfterSec} seconds before retrying.`,
    });
    return;
  }

  timestamps.push(now);
  rateBuckets.set(ip, timestamps);
  next();
}

function parseCookies(cookieHeader?: string): Record<string, string> {
  if (!cookieHeader) return {};
  const result: Record<string, string> = {};
  for (const part of cookieHeader.split(";")) {
    const idx = part.indexOf("=");
    if (idx > 0) {
      const k = part.slice(0, idx).trim();
      const v = part.slice(idx + 1).trim();
      result[k] = decodeURIComponent(v);
    }
  }
  return result;
}

function isSameOriginOrXhr(req: Request): boolean {
  if (req.headers["x-requested-with"] === "XMLHttpRequest") {
    return true;
  }
  const origin = req.headers.origin;
  if (!origin) return true;
  const host = (req.headers["x-forwarded-host"] as string | undefined) || req.headers.host;
  if (!host) return false;
  try {
    const parsed = new URL(origin);
    return parsed.host === host;
  } catch {
    return false;
  }
}

async function verifyTurnstile(token: string, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    // Preview mode when Turnstile secret is not yet provisioned: require non-empty client check token
    return typeof token === "string" && token.length >= 8;
  }
  try {
    const formData = new URLSearchParams();
    formData.set("secret", secret);
    formData.set("response", token);
    formData.set("remoteip", ip);
    const resp = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: formData,
    });
    const data = (await resp.json()) as { success?: boolean };
    return Boolean(data.success);
  } catch {
    return false;
  }
}

async function dispatchServerNotifications(params: {
  email: string;
  whatsapp?: string;
  subject: string;
  textBody: string;
}): Promise<void> {
  // Transactional email via Resend if configured server-side
  if (process.env.RESEND_API_KEY) {
    try {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.EMAIL_FROM || "Multivate Construction <estimates@multivate.co.zw>",
          to: [params.email],
          subject: params.subject,
          text: params.textBody,
        }),
      });
    } catch {
      // Non-blocking notification failure
    }
  }

  // WhatsApp Business Platform automation if configured server-side
  if (process.env.WHATSAPP_API_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID && params.whatsapp) {
    try {
      const phoneId = encodeURIComponent(process.env.WHATSAPP_PHONE_NUMBER_ID);
      await fetch(`https://graph.facebook.com/v20.0/${phoneId}/messages`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.WHATSAPP_API_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messaging_product: "whatsapp",
          to: `263${params.whatsapp}`,
          type: "text",
          text: { body: params.textBody.slice(0, 900) },
        }),
      });
    } catch {
      // Non-blocking notification failure
    }
  }
}

function createSignedDeliverableUrl(magnetId: MagnetId): { url: string; expiresAtIso: string } {
  const expiresAtMs = Date.now() + 24 * 60 * 60 * 1000;
  const exp = String(expiresAtMs);
  const sig = crypto
    .createHmac("sha256", SIGNING_KEY)
    .update(`${magnetId}:${exp}`)
    .digest("hex");
  return {
    url: `/api/deliverable/${magnetId}?exp=${exp}&sig=${sig}`,
    expiresAtIso: new Date(expiresAtMs).toISOString(),
  };
}

function verifyDeliverableSignature(magnetId: string, exp: string, sig: string): boolean {
  if (magnetId !== "boq-teardown" && magnetId !== "praz-checklist") return false;
  const expNum = Number(exp);
  if (!Number.isFinite(expNum) || Date.now() > expNum) return false;
  const expected = crypto
    .createHmac("sha256", SIGNING_KEY)
    .update(`${magnetId}:${exp}`)
    .digest("hex");
  const sigBuf = Buffer.from(sig, "utf8");
  const expBuf = Buffer.from(expected, "utf8");
  if (sigBuf.length !== expBuf.length) return false;
  return crypto.timingSafeEqual(sigBuf, expBuf);
}

function sanitizeUtm(raw: unknown): UtmParams {
  if (!raw || typeof raw !== "object") return {};
  const obj = raw as Record<string, unknown>;
  const out: UtmParams = {};
  const keys: (keyof UtmParams)[] = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_term",
    "utm_content",
  ];
  for (const k of keys) {
    if (typeof obj[k] === "string" && obj[k].trim()) {
      out[k] = obj[k].trim().slice(0, 120);
    }
  }
  return out;
}

function renderDeliverableDocument(magnetId: MagnetId): { filename: string; content: string } {
  if (magnetId === "boq-teardown") {
    return {
      filename: "Multivate-2027-Masvingo-BOQ-Teardown.html",
      content: `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>2027 Masvingo BOQ Teardown — Multivate Construction</title>
<style>
  body { font-family: system-ui, -apple-system, sans-serif; color: #0E0E0E; max-width: 760px; margin: 40px auto; padding: 0 24px; line-height: 1.6; }
  h1 { font-size: 28px; margin-bottom: 8px; }
  h2 { font-size: 18px; margin-top: 28px; border-bottom: 1px solid #E4DED4; padding-bottom: 6px; }
  table { width: 100%; border-collapse: collapse; margin: 16px 0; font-family: monospace; font-size: 14px; }
  th, td { border: 1px solid #E4DED4; padding: 8px 10px; text-align: left; }
  th { background: #F7F4EE; }
  .note { background: #F7F4EE; padding: 14px; border: 1px solid #E4DED4; margin-top: 20px; }
</style>
</head>
<body>
  <p><strong>MULTIVATE CONSTRUCTION (PVT) LTD — MASVINGO, ZIMBABWE</strong><br />PRAZ/CON/2027/0418 · CIFOZ-CAT-C-1184</p>
  <h1>The 2027 Masvingo BOQ Teardown</h1>
  <p>Annotated 240 m² 4-Bedroom Standard-Finish Residence Cost Breakdown (Q1 2027 Baseline USD).</p>
  <table>
    <thead><tr><th>Trade Section</th><th>Share</th><th>Indicative Range (USD)</th><th>Common Informal Contractor Trap</th></tr></thead>
    <tbody>
      <tr><td>01. Preliminaries & Council Fees</td><td>6%</td><td>$6,500 – $8,200</td><td>Omitted entirely, billed mid-build</td></tr>
      <tr><td>02. Substructure & Concrete Slab</td><td>19%</td><td>$20,500 – $26,200</td><td>Undersized strip footings without trench test</td></tr>
      <tr><td>03. Superstructure Brickwork & Lintels</td><td>24%</td><td>$25,900 – $33,100</td><td>Soft bricks & missing reinforced ring beams</td></tr>
      <tr><td>04. Roof Trusses & 0.5mm Chromadek</td><td>15%</td><td>$16,200 – $20,700</td><td>0.4mm sheet substitution without notice</td></tr>
      <tr><td>05. Plumbing, Electrical & Solar Pre-Wire</td><td>13%</td><td>$14,000 – $17,900</td><td>Zero pressure-test sign-off before plaster</td></tr>
      <tr><td>06. Plaster, Ceilings, Tiling & Joinery</td><td>23%</td><td>$24,900 – $31,900</td><td>Vague "PC sums" that double at finish stage</td></tr>
    </tbody>
  </table>
  <h2>5-Stage Milestone Payment Protection</h2>
  <ol>
    <li>25% Mobilization & Substructure (released on Masvingo City Council foundation & slab inspection)</li>
    <li>25% Wallplate Superstructure (released at lintel & ring-beam sign-off)</li>
    <li>20% Roof Structure & First-Fix MEP (released after roof sheeting & conduit pressure test)</li>
    <li>20% Plastering, Ceilings & Finishes</li>
    <li>10% Practical Completion & Occupation Certificate Handover</li>
  </ol>
  <div class="note"><strong>Next Step:</strong> Reply to our confirmation email with your stand size or architectural drawings for a 15-minute BOQ review.</div>
</body>
</html>`,
    };
  }

  return {
    filename: "Multivate-2027-PRAZ-Tender-Readiness-Checklist.html",
    content: `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>2027 PRAZ & CIFOZ Tender Readiness Checklist — Multivate Construction</title>
<style>
  body { font-family: system-ui, -apple-system, sans-serif; color: #0E0E0E; max-width: 760px; margin: 40px auto; padding: 0 24px; line-height: 1.6; }
  h1 { font-size: 28px; margin-bottom: 8px; }
  h2 { font-size: 18px; margin-top: 28px; border-bottom: 1px solid #E4DED4; padding-bottom: 6px; }
  ul { padding-left: 20px; }
  li { margin-bottom: 8px; }
  .box { background: #F7F4EE; border: 1px solid #E4DED4; padding: 14px; margin-top: 20px; }
</style>
</head>
<body>
  <p><strong>MULTIVATE CONSTRUCTION (PVT) LTD — MASVINGO, ZIMBABWE</strong><br />PRAZ/CON/2027/0418 · CIFOZ-CAT-C-1184 · ZIMRA ITF263-2027-MV094</p>
  <h1>2027 PRAZ & CIFOZ Construction Tender Readiness Checklist</h1>
  <p>For institutional procurement committees, NGOs, schools, and commercial property developers in Zimbabwe.</p>
  <h2>Part 1 — Mandatory Statutory Verification (Verify Before Opening Price Envelopes)</h2>
  <ul>
    <li>[ ] Active 2027 PRAZ Certificate verified directly on portal.praz.org.zw in the matching category (Building / Civil Works).</li>
    <li>[ ] Current ZIMRA ITF263 Tax Clearance Certificate (verify expiry date covers award period).</li>
    <li>[ ] CIFOZ Membership Certificate confirming active contractor grading and contract ethics compliance.</li>
    <li>[ ] NSSA Clearance Certificate and site-specific Occupational Safety & Health (HSE) plan.</li>
    <li>[ ] CR6 & CR14 company registration records matching named directors on the bid bond.</li>
  </ul>
  <h2>Part 2 — Technical & Financial Risk Audit</h2>
  <ul>
    <li>[ ] Priced Bill of Quantities checked for abnormally low foundation or steel rates (>20% below engineer estimate).</li>
    <li>[ ] Independent 7-day and 28-day concrete cube crushing & MOD AASHTO compaction tests included in prelims.</li>
    <li>[ ] Minimum 5%–10% retention clause with 12-month defects liability period specified in contract.</li>
    <li>[ ] Three attributable local project completion certificates from the past 36 months.</li>
  </ul>
  <div class="box"><strong>Commercial Tender Desk:</strong> Need a pre-qualification pack or competitive BOQ bid in Masvingo Province? Book a tender readiness call via Multivate Construction.</div>
</body>
</html>`,
  };
}

async function startServer() {
  const app = express();
  app.set("trust proxy", true);
  app.use(express.json({ limit: "64kb" }));

  // 1. POST /api/lead — unified lead intake
  app.post("/api/lead", rateLimitLeadRoutes, async (req: Request, res: Response) => {
    try {
      const body = req.body as Record<string, unknown>;
      if (typeof body.honeypot === "string" && body.honeypot.trim().length > 0) {
        // Silent bot reject
        res.status(200).json({ ok: true, leadId: "filtered", scoreTier: "nurture", redirect: "/thank-you/contact" });
        return;
      }

      const formId = typeof body.formId === "string" ? body.formId : "contact";
      const source = typeof body.source === "string" ? body.source.slice(0, 120) : "web";
      const turnstileToken = typeof body.turnstileToken === "string" ? body.turnstileToken : "";
      const ip = getClientIp(req);

      const turnstileOk = await verifyTurnstile(turnstileToken, ip);
      if (!turnstileOk) {
        res.status(400).json({ ok: false, error: "Verification check failed. Please retry submitting the form." });
        return;
      }

      const reg = FORM_FIELD_REGISTRY[formId] ?? FORM_FIELD_REGISTRY.contact;
      const schema = buildLeadSchema(reg.fields, {
        requirePhone: reg.requirePhone,
        requireConsent: true,
      });

      const rawFields = (body.fields && typeof body.fields === "object" ? body.fields : {}) as Record<string, unknown>;
      const parsed = schema.safeParse({
        ...rawFields,
        consent: body.consent === true,
      });

      if (!parsed.success) {
        const firstIssue = parsed.error.issues[0];
        res.status(400).json({
          ok: false,
          error: firstIssue?.message || "Please check your form details and try again.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        });
        return;
      }

      const cleanFields: Record<string, string> = {};
      for (const [k, v] of Object.entries(parsed.data)) {
        if (k === "consent") continue;
        if (typeof v === "string") cleanFields[k] = v;
      }

      // Preserve optional non-schema context fields (e.g. estimator range summary) safely
      for (const extraKey of ["name", "projectType", "sizeLabel", "finish", "timeline", "estimatedRangeUsd"]) {
        if (!cleanFields[extraKey] && typeof rawFields[extraKey] === "string") {
          cleanFields[extraKey] = rawFields[extraKey].trim().slice(0, 200);
        }
      }

      const utm = sanitizeUtm(body.utm);
      const estimatedMinUsd =
        typeof rawFields.estimatedMinUsd === "number"
          ? rawFields.estimatedMinUsd
          : Number(rawFields.estimatedMinUsd || 0) || undefined;

      const score = scoreLead({
        formId,
        projectType: cleanFields.projectType,
        timeline: cleanFields.timeline,
        budgetBand: cleanFields.budgetBand,
        estimatedMinUsd,
        hasWhatsApp: Boolean(cleanFields.whatsapp),
        organization: cleanFields.organization,
      });

      const crm = getCrmAdapter();
      const { contactId } = await crm.createOrUpdateContact({
        email: cleanFields.email,
        name: cleanFields.name,
        whatsapp: cleanFields.whatsapp,
        organization: cleanFields.organization,
      });

      const { leadId } = await crm.logLead({
        contactId,
        formId,
        source,
        fields: cleanFields,
        utm,
        score,
        assignedRep: score.recommendedRep,
      });

      await crm.assignToRep(leadId, score.recommendedRep);

      void dispatchServerNotifications({
        email: cleanFields.email,
        whatsapp: cleanFields.whatsapp,
        subject: `Multivate Construction — Request Received (${leadId})`,
        textBody: `Thank you for contacting Multivate Construction in Masvingo (Ref: ${leadId}). Our estimating desk will respond within 1 working day.`,
      });

      const redirectSlug = formId === "estimator" ? "estimator" : formId;
      res.status(200).json({
        ok: true,
        leadId,
        scoreTier: score.tier,
        redirect: `/thank-you/${encodeURIComponent(redirectSlug)}?lead=${encodeURIComponent(leadId)}`,
      });
    } catch {
      res.status(500).json({ ok: false, error: "Could not process your request. Please retry." });
    }
  });

  // 2. POST /api/estimate — fire-and-forget partial estimator state persistence (no PII)
  app.post("/api/estimate", (req: Request, res: Response) => {
    if (!isSameOriginOrXhr(req)) {
      res.status(403).json({ ok: false, error: "Invalid request origin." });
      return;
    }

    const cookies = parseCookies(req.headers.cookie);
    let sessionId = cookies.mv_est_sess;
    if (!sessionId || !/^[a-f0-9]{32}$/.test(sessionId)) {
      sessionId = crypto.randomBytes(16).toString("hex");
      const maxAgeSeconds = 30 * 24 * 60 * 60;
      res.setHeader(
        "Set-Cookie",
        `mv_est_sess=${sessionId}; Path=/; Max-Age=${maxAgeSeconds}; HttpOnly; Secure; SameSite=None; Partitioned`
      );
    }

    const body = req.body as Record<string, unknown>;
    const stepIndex = typeof body.stepIndex === "number" ? Math.max(0, Math.min(5, body.stepIndex)) : 0;
    const rawAnswers = (body.answers && typeof body.answers === "object" ? body.answers : {}) as Record<string, unknown>;

    // Explicitly whitelist non-PII keys only
    const nonPiiAnswers: PartialEstimateSession["answers"] = {
      type: typeof rawAnswers.type === "string" ? rawAnswers.type.slice(0, 32) : undefined,
      size: typeof rawAnswers.size === "string" ? rawAnswers.size.slice(0, 32) : undefined,
      finish: typeof rawAnswers.finish === "string" ? rawAnswers.finish.slice(0, 32) : undefined,
      timeline: typeof rawAnswers.timeline === "string" ? rawAnswers.timeline.slice(0, 32) : undefined,
    };

    estimateSessions.set(sessionId, {
      stepIndex,
      answers: nonPiiAnswers,
      updatedAt: new Date().toISOString(),
    });

    if (estimateSessions.size > 2000) {
      const firstKey = estimateSessions.keys().next().value;
      if (firstKey) estimateSessions.delete(firstKey);
    }

    res.status(200).json({ ok: true, stepIndex });
  });

  // 3. POST /api/magnet — gated resource download with 24h signed URL
  app.post("/api/magnet", rateLimitLeadRoutes, async (req: Request, res: Response) => {
    try {
      const body = req.body as Record<string, unknown>;
      const magnetId = body.magnetId;
      if (magnetId !== "boq-teardown" && magnetId !== "praz-checklist") {
        res.status(400).json({ ok: false, error: "Invalid resource identifier." });
        return;
      }

      if (typeof body.honeypot === "string" && body.honeypot.trim().length > 0) {
        res.status(200).json({
          ok: true,
          leadId: "filtered",
          redirect: `/thank-you/${magnetId}`,
          signedDownloadUrl: "",
          expiresAtIso: new Date().toISOString(),
        });
        return;
      }

      const ip = getClientIp(req);
      const turnstileToken = typeof body.turnstileToken === "string" ? body.turnstileToken : "";
      const turnstileOk = await verifyTurnstile(turnstileToken, ip);
      if (!turnstileOk) {
        res.status(400).json({ ok: false, error: "Verification check failed. Please retry." });
        return;
      }

      const reg = MAGNET_FIELD_REGISTRY[magnetId];
      const schema = buildLeadSchema(reg.fields, {
        requirePhone: reg.requirePhone,
        requireConsent: true,
      });

      const rawFields = (body.fields && typeof body.fields === "object" ? body.fields : {}) as Record<string, unknown>;
      const parsed = schema.safeParse({
        ...rawFields,
        consent: body.consent === true,
      });

      if (!parsed.success) {
        res.status(400).json({
          ok: false,
          error: parsed.error.issues[0]?.message || "Please check your details and try again.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        });
        return;
      }

      const cleanFields: Record<string, string> = {};
      for (const [k, v] of Object.entries(parsed.data)) {
        if (k === "consent") continue;
        if (typeof v === "string") cleanFields[k] = v;
      }

      const utm = sanitizeUtm(body.utm);
      const source = typeof body.source === "string" ? body.source.slice(0, 120) : "resources";

      const score = scoreLead({
        formId: `magnet-${magnetId}`,
        projectType: cleanFields.projectType,
        hasWhatsApp: Boolean(cleanFields.whatsapp),
        organization: cleanFields.organization,
        magnetId,
      });

      const crm = getCrmAdapter();
      const { contactId } = await crm.createOrUpdateContact({
        email: cleanFields.email,
        name: cleanFields.name,
        whatsapp: cleanFields.whatsapp,
        organization: cleanFields.organization,
      });

      const { leadId } = await crm.logLead({
        contactId,
        formId: `magnet-${magnetId}`,
        source,
        magnetId,
        fields: cleanFields,
        utm,
        score,
        assignedRep: score.recommendedRep,
      });

      await crm.assignToRep(leadId, score.recommendedRep);

      const signed = createSignedDeliverableUrl(magnetId);

      void dispatchServerNotifications({
        email: cleanFields.email,
        whatsapp: cleanFields.whatsapp,
        subject:
          magnetId === "boq-teardown"
            ? "Your 2027 Masvingo BOQ Teardown (24h Signed Link)"
            : "Your 2027 PRAZ Tender Readiness Checklist (24h Signed Link)",
        textBody: `Your Multivate Construction guide is ready (Ref: ${leadId}). This signed download link expires in 24 hours: ${process.env.APP_URL || ""}${signed.url}`,
      });

      res.status(200).json({
        ok: true,
        leadId,
        redirect: `/thank-you/${magnetId}?lead=${encodeURIComponent(leadId)}`,
        signedDownloadUrl: signed.url,
        expiresAtIso: signed.expiresAtIso,
      });
    } catch {
      res.status(500).json({ ok: false, error: "Could not generate download link. Please retry." });
    }
  });

  // 4. GET /api/deliverable/:magnetId — verified 24h signed URL download
  app.get("/api/deliverable/:magnetId", (req: Request, res: Response) => {
    const magnetId = req.params.magnetId;
    const exp = typeof req.query.exp === "string" ? req.query.exp : "";
    const sig = typeof req.query.sig === "string" ? req.query.sig : "";

    if (!verifyDeliverableSignature(magnetId, exp, sig)) {
      res.status(403).json({
        ok: false,
        error: "This signed download link has expired or is invalid. Please request a fresh copy.",
      });
      return;
    }

    const doc = renderDeliverableDocument(magnetId as MagnetId);
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Content-Disposition", `attachment; filename="${doc.filename}"`);
    res.setHeader("Cache-Control", "private, no-store");
    res.status(200).send(doc.content);
  });

  // 5. Dynamic SEO robots.txt & sitemap.xml
  app.get("/robots.txt", (req: Request, res: Response) => {
    const baseUrl =
      process.env.APP_URL && process.env.APP_URL !== "MY_APP_URL"
        ? process.env.APP_URL.replace(/\/$/, "")
        : `${req.protocol}://${req.get("host")}`;

    res.type("text/plain").send(
      [
        "User-agent: *",
        "Allow: /",
        "Disallow: /api/",
        "Disallow: /thank-you/",
        "Disallow: /cost-estimator?utm_",
        `Sitemap: ${baseUrl}/sitemap.xml`,
      ].join("\n")
    );
  });

  app.get("/sitemap.xml", (req: Request, res: Response) => {
    const baseUrl =
      process.env.APP_URL && process.env.APP_URL !== "MY_APP_URL"
        ? process.env.APP_URL.replace(/\/$/, "")
        : `${req.protocol}://${req.get("host")}`;

    const staticRoutes = [
      "/",
      "/services",
      "/projects",
      "/cost-estimator",
      "/resources",
      "/resources/boq-teardown",
      "/resources/praz-tender-checklist",
      "/credentials",
      "/about",
      "/contact",
      "/privacy",
      "/terms",
    ];
    const dynamicRoutes = [
      ...SERVICES.map((s) => s.href),
      ...CASE_STUDIES.map((c) => c.href),
    ];

    const today = new Date().toISOString().split("T")[0];
    const urls = [...staticRoutes, ...dynamicRoutes]
      .map(
        (route) =>
          `  <url><loc>${baseUrl}${route}</loc><lastmod>${today}</lastmod><changefreq>monthly</changefreq></url>`
      )
      .join("\n");

    res.type("application/xml").send(
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`
    );
  });

  if (!IS_PROD) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    app.use(express.static(distDir));
    app.get("*", (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Multivate Construction server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
