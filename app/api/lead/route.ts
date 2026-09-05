import { NextRequest, NextResponse } from "next/server";

/**
 * Receives leads from the site's own forms (QuoteLeadForm) and forwards
 * them straight into ServiceWizard CRM via its "Lead Incoming" inbound
 * webhook (Settings → Integrations → Inbound — External → ServiceWizard →
 * Lead Incoming). Confirmed working 2026-09 with a live test POST — the
 * endpoint requires `businessId` (not documented on the "Expected Data
 * Format" card in the ServiceWizard UI, but the API rejects requests
 * without it) and dedupes incoming leads by phone/email automatically.
 *
 * This deliberately bypasses the ServiceWizard *embed form* (the iframe
 * used elsewhere on the site) and Make.com — this route exists so our own
 * QuoteLeadForm can fire the Google Ads conversion client-side (same-origin,
 * see trackFormSubmit() in lib/gtagEvents.ts) AND still land the lead in
 * the same CRM as every other source, without a cross-origin iframe in the
 * way of the conversion event.
 */

const SERVICEWIZARD_WEBHOOK_URL =
  process.env.SERVICEWIZARD_LEAD_WEBHOOK_URL ||
  "https://us-central1-washw-e2d6c.cloudfunctions.net/adsLeadWebhook";

// From ServiceWizard → Integrations → Ads Integration → "Your Webhook URL"
// card (same business the Meta Lead Ads → Make.com flow already posts to).
const SERVICEWIZARD_BUSINESS_ID =
  process.env.SERVICEWIZARD_BUSINESS_ID || "EcFdKLiEWIbj5NAfmLU5mFWDqF92";

export async function POST(req: NextRequest) {
  let payload: Record<string, unknown>;

  try {
    payload = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const phone = typeof payload.phone === "string" ? payload.phone.trim() : "";
  const address = typeof payload.address === "string" ? payload.address.trim() : "";
  const zip = typeof payload.zip === "string" ? payload.zip.trim() : "";
  const service = typeof payload.service === "string" ? payload.service.trim() : "";
  const source = typeof payload.source === "string" ? payload.source.trim() : "website";
  const gclid = typeof payload.gclid === "string" ? payload.gclid.trim() : "";
  const pageUrl = typeof payload.pageUrl === "string" ? payload.pageUrl.trim() : "";

  if (!name || !phone || !address || !zip) {
    return NextResponse.json(
      { error: "Missing required fields: name, phone, address, zip" },
      { status: 400 }
    );
  }

  // ServiceWizard's "Expected Data Format" is name/phone/email/address/
  // city/state/zip/notes/source/estimatedValue + businessId. We collect
  // name/phone/address/zip in QuoteLeadForm (no email/city/state field yet),
  // so those map straight across. Service + gclid + page URL don't have
  // dedicated fields on their side, so they ride along in `notes` instead
  // of getting silently dropped.
  const noteLines = [
    service && `Service requested: ${service}`,
    gclid && `gclid: ${gclid}`,
    pageUrl && `Submitted from: ${pageUrl}`,
  ].filter(Boolean);

  const crmPayload = {
    businessId: SERVICEWIZARD_BUSINESS_ID,
    name,
    phone,
    address,
    zip,
    source,
    notes: noteLines.join("\n"),
  };

  try {
    const webhookRes = await fetch(SERVICEWIZARD_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(crmPayload),
    });

    const resultText = await webhookRes.text();

    if (!webhookRes.ok) {
      console.error(
        `[api/lead] ServiceWizard webhook rejected the lead (status ${webhookRes.status}):`,
        resultText,
        payload
      );
      // Still tell the visitor it worked — don't make them resubmit over a
      // CRM-side hiccup, but this MUST be watched via hosting logs, since a
      // silent failure here means a real lead never reaches the business.
      return NextResponse.json({ ok: true, forwarded: false });
    }

    return NextResponse.json({ ok: true, forwarded: true, destination: "servicewizard" });
  } catch (err) {
    console.error("[api/lead] Forwarding to ServiceWizard threw an error:", err, payload);
    return NextResponse.json({ ok: true, forwarded: false });
  }
}
