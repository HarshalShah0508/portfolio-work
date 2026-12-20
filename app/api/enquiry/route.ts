import { NextResponse } from "next/server";

/**
 * Enquiry intake for the /hire contact form.
 *
 * Forwards to whatever webhook `ENQUIRY_WEBHOOK_URL` points at — in practice
 * the SmartFlow n8n intake, which does the validation, duplicate check,
 * Sheets write, customer acknowledgement, and owner alert. Keeping that logic
 * out of here is the point: the automation being sold is the same automation
 * running this site.
 *
 * With no webhook configured the route fails loudly with 503 so the form can
 * tell the visitor to email instead, rather than silently swallowing a lead.
 */

type Payload = {
  name?: unknown;
  email?: unknown;
  project?: unknown;
  budget?: unknown;
  message?: unknown;
  company?: unknown; // honeypot
};

function asString(v: unknown, max: number): string {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Malformed request." }, { status: 400 });
  }

  // Bots fill every field they find. Humans never see this one.
  if (asString(body.company, 200)) {
    return NextResponse.json({ ok: true });
  }

  const enquiry = {
    name: asString(body.name, 120),
    email: asString(body.email, 200),
    project: asString(body.project, 80),
    budget: asString(body.budget, 80),
    message: asString(body.message, 4000),
    source: new URL(request.url).host,
    receivedAt: new Date().toISOString(),
  };

  if (!enquiry.name || !enquiry.message) {
    return NextResponse.json(
      { error: "Name and a short description are both required." },
      { status: 400 },
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(enquiry.email)) {
    return NextResponse.json(
      { error: "That email address does not look right." },
      { status: 400 },
    );
  }

  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  if (!webhook) {
    return NextResponse.json(
      { error: "Form is not connected yet." },
      { status: 503 },
    );
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(enquiry),
      signal: AbortSignal.timeout(8000),
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: "Could not record the enquiry." },
        { status: 502 },
      );
    }
  } catch {
    return NextResponse.json(
      { error: "Could not reach the intake service." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
