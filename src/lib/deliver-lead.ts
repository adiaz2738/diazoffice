import { supabase } from "@/lib/supabase";

export type LeadType = "contact" | "newsletter";

export type LeadInput = {
  type: LeadType;
  name?: string;
  email: string;
  phone?: string;
  message?: string;
  source: string;
  submittedAt?: string; // ISO string; defaults to now
};

const TABLE_BY_TYPE: Record<LeadType, string> = {
  contact: "contact_submissions",
  newsletter: "newsletter_subscribers",
};

function supabaseConfigured(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
}

async function deliverToSupabase(lead: LeadInput): Promise<boolean> {
  const table = TABLE_BY_TYPE[lead.type];

  const { error } =
    lead.type === "contact"
      ? await supabase
          .from(table)
          .insert({ name: lead.name, email: lead.email, phone: lead.phone ?? null, message: lead.message })
      : await supabase.from(table).insert({ email: lead.email });

  if (error) {
    // Unique constraint violation on a newsletter signup just means they're
    // already subscribed — that's a successful outcome, not a failure.
    if (lead.type === "newsletter" && error.code === "23505") {
      return true;
    }
    console.error(`deliver-lead: Supabase insert into "${table}" failed:`, error.message);
    return false;
  }

  return true;
}

async function deliverToWebhook(lead: LeadInput): Promise<boolean> {
  const url = process.env.CONTACT_WEBHOOK_URL!;
  const secret = process.env.CONTACT_WEBHOOK_SECRET;

  // Only include fields that actually apply to this lead type.
  const payload =
    lead.type === "contact"
      ? {
          type: lead.type,
          name: lead.name,
          email: lead.email,
          phone: lead.phone,
          message: lead.message,
          source: lead.source,
          submittedAt: lead.submittedAt,
        }
      : {
          type: lead.type,
          email: lead.email,
          source: lead.source,
          submittedAt: lead.submittedAt,
        };

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(secret && { "x-webhook-secret": secret }),
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      console.error(`deliver-lead: webhook POST to CONTACT_WEBHOOK_URL responded with ${res.status}`);
      return false;
    }
    return true;
  } catch (err) {
    console.error(
      "deliver-lead: webhook POST to CONTACT_WEBHOOK_URL failed:",
      err instanceof Error ? err.message : err
    );
    return false;
  }
}

/**
 * Delivers a lead to whichever targets are configured (Supabase insert,
 * a webhook POST, or both). Succeeds if at least one configured target
 * succeeds. If nothing is configured, or every configured target fails,
 * returns ok: false — callers must surface that as a real error, never
 * swallow it silently. Every failure is logged server-side with which
 * step failed.
 */
export async function deliverLead(input: LeadInput): Promise<{ ok: boolean }> {
  const lead: LeadInput = { ...input, submittedAt: input.submittedAt ?? new Date().toISOString() };

  const useSupabase = supabaseConfigured();
  const useWebhook = Boolean(process.env.CONTACT_WEBHOOK_URL);

  if (!useSupabase && !useWebhook) {
    console.error(
      `deliver-lead: no delivery target configured for ${lead.type} submission ` +
        "(Supabase env vars and CONTACT_WEBHOOK_URL are both unset)."
    );
    return { ok: false };
  }

  const results = await Promise.all([
    useSupabase ? deliverToSupabase(lead) : null,
    useWebhook ? deliverToWebhook(lead) : null,
  ]);

  const attempted = results.filter((r): r is boolean => r !== null);
  const ok = attempted.some(Boolean);

  if (!ok) {
    console.error(`deliver-lead: every configured target failed for ${lead.type} submission.`);
  }

  return { ok };
}
