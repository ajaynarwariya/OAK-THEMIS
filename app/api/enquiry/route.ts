import nodemailer from "nodemailer";
import { firm, practices } from "@/lib/content";

// Sends website enquiries to the firm by email.
// Configure with SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS (and optionally ENQUIRY_TO, SMTP_FROM).
// Without them the route answers 503 and the form falls back to the visitor's email app.

const LIMITS = { name: 120, org: 160, email: 200, phone: 40, message: 5000 };
const isEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot filled in: treat as sent without delivering.
  if (clean(body.website, 200)) return Response.json({ ok: true });

  const data = {
    name: clean(body.name, LIMITS.name),
    org: clean(body.org, LIMITS.org),
    email: clean(body.email, LIMITS.email),
    phone: clean(body.phone, LIMITS.phone),
    office: firm.cities.includes(String(body.office)) ? String(body.office) : firm.cities[0],
    area: practices.some((p) => p.name === body.area) ? String(body.area) : "",
    message: clean(body.message, LIMITS.message),
  };

  if (!data.name || !data.message || !isEmail(data.email)) {
    return Response.json({ error: "Please give your name, a valid email address and a message." }, { status: 422 });
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, ENQUIRY_TO, SMTP_FROM } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    return Response.json({ error: "Email delivery is not configured." }, { status: 503 });
  }

  const port = Number(SMTP_PORT || 587);
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  const text = [
    `Name: ${data.name}`,
    `Organisation: ${data.org || "-"}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone || "-"}`,
    `Nearest office: ${data.office}`,
    `Area: ${data.area || "-"}`,
    "",
    data.message,
  ].join("\n");

  try {
    await transporter.sendMail({
      from: SMTP_FROM || SMTP_USER,
      to: ENQUIRY_TO || firm.email,
      replyTo: data.email,
      subject: `Website enquiry: ${data.area || "General"} (${data.name})`,
      text,
    });
  } catch (err) {
    console.error("Enquiry email failed", err);
    return Response.json({ error: `The enquiry could not be sent. Please write to ${firm.email}.` }, { status: 502 });
  }

  return Response.json({ ok: true });
}
