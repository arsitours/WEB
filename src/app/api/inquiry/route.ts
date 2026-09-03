import { NextResponse } from "next/server";
import { inquirySchema } from "@/lib/validation";
import { siteConfig } from "@/data/siteConfig";

/**
 * Receives inquiries from every form on the site and forwards them to a Google
 * Apps Script web app, which writes the row to a Google Sheet and sends both
 * emails (the notification to you, and the thank-you to the visitor).
 *
 * ── SETUP ────────────────────────────────────────────────────────────────
 * The full walkthrough, including the Apps Script code to paste in, is in
 * GOOGLE-SHEETS-SETUP.md at the root of this project.
 *
 * When you have deployed the Apps Script, add these to your hosting
 * environment variables (in Vercel: Project → Settings → Environment
 * Variables):
 *
 *   GOOGLE_SCRIPT_URL   the /exec web app URL Apps Script gives you
 *   GOOGLE_SCRIPT_TOKEN the same secret word you put in the script
 *
 * Until those are set, the route still accepts submissions and logs them, so
 * nothing crashes in development, but nothing is recorded either. Please
 * complete the setup before launch.
 * ─────────────────────────────────────────────────────────────────────────
 *
 * Why the submission goes through this route rather than straight from the
 * browser: it keeps the Apps Script URL and the shared token out of the public
 * bundle, and it lets the honeypot and validation run on a server the visitor
 * cannot edit.
 */

/** Which sheet tab the row belongs in. */
export type InquiryKind = "general" | "umrah";

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = inquirySchema.safeParse(payload);

  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please check the form and try again.",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const { company, ...inquiry } = parsed.data;

  // Honeypot tripped: accept it so the bot does not learn, but record nothing.
  if (company) {
    return NextResponse.json({ ok: true });
  }

  // Which of the two forms this came from, so the script picks the right tab.
  const kind: InquiryKind =
    (payload as { formType?: string })?.formType === "umrah" ? "umrah" : "general";

  const row = {
    token: process.env.GOOGLE_SCRIPT_TOKEN ?? "",
    formType: kind,
    submittedAt: new Date().toISOString(),
    name: inquiry.name,
    email: inquiry.email,
    phone: inquiry.phone || "",
    interest: inquiry.interest || "",
    travellers: inquiry.travellers || "",
    message: inquiry.message,
    // Free-form extras from the Umrah form, passed straight through.
    details: (payload as { details?: string })?.details ?? "",
    source: siteConfig.url,
  };

  const endpoint = process.env.GOOGLE_SCRIPT_URL;

  if (!endpoint || !process.env.GOOGLE_SCRIPT_TOKEN) {
    // Visible in the hosting platform's runtime logs.
    console.warn(
      "[inquiry] GOOGLE_SCRIPT_URL / GOOGLE_SCRIPT_TOKEN are not set. " +
        "This submission was NOT recorded or emailed:\n" +
        JSON.stringify({ ...row, token: undefined }, null, 2),
    );
    return NextResponse.json({ ok: true, delivered: false });
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(row),
      // Apps Script answers a POST with a 302 to its own storage host.
      redirect: "follow",
    });

    if (!res.ok) throw new Error(`Apps Script responded ${res.status}`);

    return NextResponse.json({ ok: true, delivered: true });
  } catch (error) {
    // The visitor is told plainly, and given a route that always works.
    console.error("[inquiry] Could not reach Apps Script", error);
    return NextResponse.json(
      {
        error:
          "We could not send your inquiry just now. Please WhatsApp us instead, or email " +
          siteConfig.contact.email +
          ".",
      },
      { status: 502 },
    );
  }
}
