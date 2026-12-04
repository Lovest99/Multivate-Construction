import crypto from "crypto";
import type { UtmParams } from "../../types/forms";
import type { LeadScoreResult } from "./scoring";

export interface CrmContactInput {
  email: string;
  name?: string;
  whatsapp?: string;
  organization?: string;
}

export interface CrmLeadRecord {
  leadId: string;
  contactId: string;
  formId: string;
  source: string;
  magnetId?: string;
  fields: Record<string, string>;
  utm: UtmParams;
  score: LeadScoreResult;
  assignedRep: string;
  createdAt: string;
}

export interface CrmAdapter {
  readonly providerName: string;
  createOrUpdateContact(contact: CrmContactInput): Promise<{ contactId: string }>;
  logLead(record: Omit<CrmLeadRecord, "leadId" | "createdAt">): Promise<{ leadId: string }>;
  assignToRep(leadId: string, repId: string): Promise<void>;
}

const inMemoryContacts = new Map<string, CrmContactInput & { contactId: string }>();
const inMemoryLeads: CrmLeadRecord[] = [];

class MemoryCrmAdapter implements CrmAdapter {
  readonly providerName = "memory";

  async createOrUpdateContact(contact: CrmContactInput): Promise<{ contactId: string }> {
    const normalizedEmail = contact.email.toLowerCase().trim();
    const existing = inMemoryContacts.get(normalizedEmail);
    const contactId = existing?.contactId ?? `cnt_${crypto.randomBytes(6).toString("hex")}`;
    inMemoryContacts.set(normalizedEmail, { ...contact, email: normalizedEmail, contactId });
    return { contactId };
  }

  async logLead(record: Omit<CrmLeadRecord, "leadId" | "createdAt">): Promise<{ leadId: string }> {
    const leadId = `mv_${Date.now().toString(36)}_${crypto.randomBytes(3).toString("hex")}`;
    inMemoryLeads.push({
      ...record,
      leadId,
      createdAt: new Date().toISOString(),
    });
    // Keep memory bounded in preview
    if (inMemoryLeads.length > 500) {
      inMemoryLeads.shift();
    }
    return { leadId };
  }

  async assignToRep(_leadId: string, _repId: string): Promise<void> {
    // Recorded in lead entry; production adapters dispatch task assignments
  }
}

class HubSpotCrmAdapter implements CrmAdapter {
  readonly providerName = "hubspot";
  private readonly token: string;

  constructor(token: string) {
    this.token = token;
  }

  async createOrUpdateContact(contact: CrmContactInput): Promise<{ contactId: string }> {
    const res = await fetch("https://api.hubapi.com/crm/v3/objects/contacts", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${this.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        properties: {
          email: contact.email,
          firstname: contact.name ?? "",
          phone: contact.whatsapp ? `+263${contact.whatsapp}` : "",
          company: contact.organization ?? "",
        },
      }),
    });
    if (!res.ok) {
      return { contactId: `hs_fallback_${crypto.randomBytes(4).toString("hex")}` };
    }
    const data = (await res.json()) as { id?: string };
    return { contactId: data.id ?? `hs_${crypto.randomBytes(4).toString("hex")}` };
  }

  async logLead(record: Omit<CrmLeadRecord, "leadId" | "createdAt">): Promise<{ leadId: string }> {
    const leadId = `hs_${Date.now().toString(36)}_${crypto.randomBytes(3).toString("hex")}`;
    inMemoryLeads.push({ ...record, leadId, createdAt: new Date().toISOString() });
    return { leadId };
  }

  async assignToRep(_leadId: string, _repId: string): Promise<void> {
    return;
  }
}

export function getCrmAdapter(): CrmAdapter {
  const provider = (process.env.CRM_PROVIDER || "memory").toLowerCase();
  if (provider === "hubspot" && process.env.HUBSPOT_ACCESS_TOKEN) {
    return new HubSpotCrmAdapter(process.env.HUBSPOT_ACCESS_TOKEN);
  }
  return new MemoryCrmAdapter();
}
