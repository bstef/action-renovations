import type { APIRoute } from 'astro';

export const prerender = false;

interface LeadPayload {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  address?: string;
  service?: string;
  message?: string;
  source?: string;
  company?: string; // honeypot
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export const POST: APIRoute = async ({ request, locals }) => {
  let body: LeadPayload;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON body' }), { status: 400 });
  }

  // Honeypot: bots that fill hidden fields get a fake success, no forwarding.
  if (body.company) {
    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  }

  const firstName = (body.firstName || '').trim();
  const lastName = (body.lastName || '').trim();
  const email = (body.email || '').trim();
  const phone = (body.phone || '').trim();

  if (!firstName || !lastName || !email || !phone) {
    return new Response(JSON.stringify({ error: 'Missing required fields' }), { status: 400 });
  }
  if (!isValidEmail(email)) {
    return new Response(JSON.stringify({ error: 'Invalid email' }), { status: 400 });
  }

  const env = (locals as { runtime?: { env?: Record<string, string | undefined> } }).runtime?.env ?? {};
  const webhookUrl = env.QUOTE_EMAIL_URL;

  const lead = {
    firstName,
    lastName,
    email,
    phone,
    address: (body.address || '').trim(),
    service: (body.service || '').trim(),
    message: (body.message || '').trim(),
    source: body.source === 'facebook' || body.source === 'google' ? body.source : 'website',
    submittedAt: new Date().toISOString(),
    pageUrl: request.headers.get('referer') || '',
  };

  if (!webhookUrl) {
    // Tell the visitor to call instead of pretending the request was received.
    console.error('QUOTE_EMAIL_URL is not set; quote request was not delivered.');
    return new Response(JSON.stringify({ error: 'Failed to forward lead' }), { status: 500 });
  }

  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(lead),
    });
    // Apps Script answers 200 even for its own error pages, so check for the script's own reply.
    const result = (await res.json().catch(() => null)) as { ok?: boolean } | null;
    if (!res.ok || result?.ok !== true) {
      console.error('Quote email script did not confirm delivery', res.status);
      return new Response(JSON.stringify({ error: 'Failed to forward lead' }), { status: 500 });
    }
  } catch (err) {
    console.error('Failed to reach the quote email script', err);
    return new Response(JSON.stringify({ error: 'Failed to forward lead' }), { status: 500 });
  }

  return new Response(JSON.stringify({ ok: true, forwarded: true }), { status: 200 });
};
