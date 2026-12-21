import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

/**
 * Demo-request form handler: POST /api/contact
 *
 * Sends the enquiry by e-mail through your own mail server (SMTP). Nothing is
 * sent until these environment variables are set on the host (see .env.example):
 *
 *   SMTP_HOST      mail server, e.g. smtp.zoho.in / smtp.gmail.com
 *   SMTP_PORT      587 (STARTTLS, default) or 465 (SSL)
 *   SMTP_SECURE    "true" for port 465, otherwise leave empty
 *   SMTP_USER      mailbox user name
 *   SMTP_PASS      mailbox password or app password
 *   CONTACT_TO     who receives enquiries; several allowed, comma separated
 *   CONTACT_FROM   sender shown on the mail (defaults to SMTP_USER)
 *
 * Until they are set the route answers 503 "not_configured" and the form offers
 * the visitor a pre-filled e-mail instead, so no enquiry is lost.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const LIMITS = { name: 120, company: 160, email: 160, phone: 40, message: 4000, interest: 40, interests: 12 };
const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]+$/;

// Small in-memory limit per address: 5 enquiries per 10 minutes.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/\r/g, "").trim().slice(0, max) : "");
const oneLine = (v: string) => v.replace(/\n+/g, " ");
const esc = (v: string) => v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  if (limited(ip)) return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 });
  }

  // Hidden field real visitors never fill: quietly accept and drop bots.
  if (clean(body.website, 200)) return NextResponse.json({ ok: true });

  const data = {
    name: oneLine(clean(body.name, LIMITS.name)),
    company: oneLine(clean(body.company, LIMITS.company)),
    email: oneLine(clean(body.email, LIMITS.email)),
    phone: oneLine(clean(body.phone, LIMITS.phone)),
    message: clean(body.message, LIMITS.message),
    interests: (Array.isArray(body.interests) ? body.interests : [])
      .slice(0, LIMITS.interests)
      .map((x) => oneLine(clean(x, LIMITS.interest)))
      .filter(Boolean),
  };

  const missing = (["name", "company", "email"] as const).filter((k) => !data[k]);
  if (missing.length || !EMAIL_RE.test(data.email)) {
    return NextResponse.json({ ok: false, error: "invalid", fields: missing.length ? missing : ["email"] }, { status: 400 });
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!SMTP_HOST || !CONTACT_TO) return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });

  const rows: [string, string][] = [
    ["Name", data.name],
    ["Company", data.company],
    ["E-mail", data.email],
    ["Phone", data.phone || "-"],
    ["Interested in", data.interests.join(", ") || "-"],
  ];
  const text = `New NexaLink demo request\n\n${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nMessage:\n${data.message || "-"}\n`;
  const html = `<h2 style="font-family:Arial,sans-serif">New NexaLink demo request</h2>
<table style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="padding:4px 16px 4px 0;color:#666">${k}</td><td style="padding:4px 0"><b>${esc(v)}</b></td></tr>`)
    .join("")}</table>
<p style="font-family:Arial,sans-serif;font-size:14px;color:#666;margin-top:16px">Message</p>
<p style="font-family:Arial,sans-serif;font-size:14px;white-space:pre-wrap">${esc(data.message || "-")}</p>`;

  try {
    const transport = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT) || 587,
      secure: SMTP_SECURE === "true",
      auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
    });
    await transport.sendMail({
      from: CONTACT_FROM || SMTP_USER,
      to: CONTACT_TO.split(",").map((s) => s.trim()).filter(Boolean),
      replyTo: { name: data.name, address: data.email },
      subject: `NexaLink demo request - ${data.company}`,
      text,
      html,
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[contact] send failed:", err instanceof Error ? err.message : err);
    return NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 });
  }
}
