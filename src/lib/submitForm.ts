/**
 * Contact form submission, isolated here so the backend can be swapped later
 * without touching the form component.
 *
 * Default adapter: a Formspree-compatible endpoint (JSON POST) taken from
 * PUBLIC_FORM_ENDPOINT. With no endpoint configured the form falls back to a
 * prefilled email (see `mailtoHref`).
 */

export interface LeadPayload {
  name: string;
  email: string;
  company: string;
  teamSize: string;
  workflow: string;
  heardFrom: string;
}

export type SubmitResult = { ok: true } | { ok: false; reason: 'unconfigured' | 'rejected' | 'network' };

export async function submitForm(payload: LeadPayload, endpoint: string): Promise<SubmitResult> {
  if (!endpoint) return { ok: false, reason: 'unconfigured' };
  return submitToFormEndpoint(payload, endpoint);
}

/** Formspree-compatible: JSON in, JSON out. */
async function submitToFormEndpoint(payload: LeadPayload, endpoint: string): Promise<SubmitResult> {
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name: payload.name,
        email: payload.email,
        company: payload.company,
        team_size: payload.teamSize,
        workflow: payload.workflow,
        heard_from: payload.heardFrom,
        _subject: `New message from ${payload.name} (${payload.company})`,
      }),
    });
    return response.ok ? { ok: true } : { ok: false, reason: 'rejected' };
  } catch {
    return { ok: false, reason: 'network' };
  }
}

/** A prefilled email, used when no endpoint is configured or a submission fails. */
export function mailtoHref(payload: Partial<LeadPayload>, to: string): string {
  const details = [
    payload.name && `Name: ${payload.name}`,
    payload.email && `Email: ${payload.email}`,
    payload.company && `Company: ${payload.company}`,
    payload.teamSize && `Team size: ${payload.teamSize}`,
    payload.heardFrom && `Heard about PAIDI from: ${payload.heardFrom}`,
  ].filter((line): line is string => Boolean(line));
  const lines = [...details, '', payload.workflow ?? ''];
  const subject = payload.company ? `Workflow question from ${payload.company}` : 'Workflow question';
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
}

/* ---------------------------------------------------------------------------
 * ALTERNATIVE ADAPTER (disabled): insert leads straight into the CRM's Supabase.
 *
 * The table and its insert-only row level security policy are in
 * docs/supabase-inbound-leads.sql. To switch over:
 *   1. Run that SQL in the Supabase project.
 *   2. Add PUBLIC_SUPABASE_URL and PUBLIC_SUPABASE_ANON_KEY to .env, .env.example
 *      and src/env.d.ts. The anon key is safe to publish only because the policy
 *      allows inserts and nothing else.
 *   3. Uncomment the function below and call it from `submitForm` instead of
 *      `submitToFormEndpoint`.
 *
 * async function submitToSupabase(payload: LeadPayload): Promise<SubmitResult> {
 *   const base = import.meta.env.PUBLIC_SUPABASE_URL;
 *   const key = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;
 *   if (!base || !key) return { ok: false, reason: 'unconfigured' };
 *   try {
 *     const response = await fetch(`${base}/rest/v1/inbound_leads`, {
 *       method: 'POST',
 *       headers: {
 *         'Content-Type': 'application/json',
 *         apikey: key,
 *         Authorization: `Bearer ${key}`,
 *         Prefer: 'return=minimal',
 *       },
 *       body: JSON.stringify({
 *         name: payload.name,
 *         email: payload.email,
 *         company: payload.company,
 *         team_size: payload.teamSize,
 *         workflow: payload.workflow,
 *         heard_from: payload.heardFrom || null,
 *         source: 'website',
 *       }),
 *     });
 *     return response.ok ? { ok: true } : { ok: false, reason: 'rejected' };
 *   } catch {
 *     return { ok: false, reason: 'network' };
 *   }
 * }
 * ------------------------------------------------------------------------- */
