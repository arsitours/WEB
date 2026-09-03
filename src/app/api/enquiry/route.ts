import { NextResponse } from "next/server";
import { enquirySchema } from "@/lib/validation";
import { siteConfig } from "@/data/siteConfig";

/**
 * Receives enquiries from every form on the site.
 *
 * ── TO TURN ON EMAIL DELIVERY ─────────────────────────────────────────────
 * 1. Create a free account at https://resend.com and verify the arsitours.com
 *    domain (Resend walks you through the DNS records).
 * 2. Create an API key.
 * 3. Add these to your hosting environment variables (in Vercel:
 *    Project → Settings → Environment Variables):
 *
 *      RESEND_API_KEY   = re_xxxxxxxxxxxxxxxx
 *      ENQUIRY_TO       = info@arsitours.com
 *      ENQUIRY_FROM     = website@arsitours.com
 *
 * 4. Run: npm install resend
 * 5. Uncomment the block marked "SEND THE EMAIL" below.
 *
 * Until then the route still works: it validates the submission and records it
 * in the server log, and the visitor gets a proper confirmation rather than an
 * error. Nothing is silently lost, but nothing is emailed either, so please do
 * complete the steps above before the site goes live.
 * ──────────────────────────────────────────────────────────────────────────
 */

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = enquirySchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please check the form and try again.",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const { company, ...enquiry } = parsed.data;

  // Honeypot tripped: accept it so the bot does not learn, but do nothing.
  if (company) {
    return NextResponse.json({ ok: true });
  }

  const summary = [
    `New enquiry from ${siteConfig.url}`,
    "",
    `Name:      ${enquiry.name}`,
    `Email:     ${enquiry.email}`,
    `Phone:     ${enquiry.phone || "not given"}`,
    `Interest:  ${enquiry.interest || "not specified"}`,
    `Travellers:${enquiry.travellers ? ` ${enquiry.travellers}` : " not specified"}`,
    "",
    "Message:",
    enquiry.message,
  ].join("\n");

  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    // Visible in the hosting platform's runtime logs.
    console.warn(
      "[enquiry] RESEND_API_KEY is not set, this enquiry was NOT emailed.\n" + summary,
    );
    return NextResponse.json({ ok: true, delivered: false });
  }

  /* ── SEND THE EMAIL ──────────────────────────────────────────────────────
  try {
    const { Resend } = await import("resend");
    const resend = new Resend(apiKey);

    await resend.emails.send({
      from: process.env.ENQUIRY_FROM ?? "website@arsitours.com", to: process.env.ENQUIRY_TO ?? siteConfig.contact.email, replyTo: enquiry.email, subject: `Website enquiry, ${enquiry.interest || "general"}, ${enquiry.name}`, text: summary, });

    return NextResponse.json({ ok: true, delivered: true });
  } catch (error) {
    console.error("[enquiry] Resend failed", error);
    return NextResponse.json(
      { error: "We could not send your enquiry. Please WhatsApp us instead." }, { status: 502 });
  }
  ─────────────────────────────────────────────────────────────────────────── */

  console.warn("[enquiry] Email sending is not enabled yet.\n" + summary);
  return NextResponse.json({ ok: true, delivered: false });
}
