import { NextRequest, NextResponse } from "next/server";

/**
 * Receives leads from the site's own forms (e.g. the window-cleaning
 * landing page) instead of the CRM's hosted iframe form.
 *
 * Forwarding priority:
 *   1. LEAD_WEBHOOK_URL — your future Make.com (or Zapier/n8n) scenario
 *      that pushes into the CRM. Not set yet as of this writing.
 *   2. NEXT_PUBLIC_GOOGLE_SCRIPT_URL — the Apps Script web app the old
 *      site form used to write leads into a Google Sheet. It's still in
 *      .env.local but nothing in the codebase called it anymore, so this
 *      wires it back up as an interim destination until Make is ready.
 *      CAVEAT: the Apps Script itself lives on Google's side, not in this
 *      repo, so its expected field names are unknown here — this sends
 *      { name, phone, zip, service, source, gclid, pageUrl, submittedAt }
 *      as JSON. Submit one test lead and check the Sheet to confirm the
 *      columns land where you expect; adjust the script (or the payload
 *      shape below) if they don't line up.
 *   3. Neither set — leads are only logged server-side, not stored
 *      anywhere durable. Don't run real traffic in this state.
 */
export async function POST(req: NextRequest) {
  let payload: Record<string, unknown>;

  try {
    payload = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const phone = typeof payload.phone === "string" ? payload.phone.trim() : "";
  const zip = typeof payload.zip === "string" ? payload.zip.trim() : "";

  if (!name || !phone || !zip) {
    return NextResponse.json(
      { error: "Missing required fields: name, phone, zip" },
      { status: 400 }
    );
  }

  const webhookUrl = process.env.LEAD_WEBHOOK_URL || process.env.NEXT_PUBLIC_GOOGLE_SCRIPT_URL;
  const destination = process.env.LEAD_WEBHOOK_URL ? "make" : "google-sheet";

  if (!webhookUrl) {
    // No forwarding destination configured at all. Log so the lead is at
    // least visible in hosting logs, but this is NOT a durable store.
    console.warn(
      "[api/lead] No LEAD_WEBHOOK_URL or NEXT_PUBLIC_GOOGLE_SCRIPT_URL set — lead was received but not forwarded anywhere:",
      payload
    );
    return NextResponse.json({ ok: true, forwarded: false });
  }

  try {
    const webhookRes = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!webhookRes.ok) {
      console.error(
        `[api/lead] Forwarding to ${destination} failed with status ${webhookRes.status}`,
        payload
      );
      return NextResponse.json({ ok: true, forwarded: false });
    }

    return NextResponse.json({ ok: true, forwarded: true, destination });
  } catch (err) {
    console.error(`[api/lead] Forwarding to ${destination} threw an error:`, err, payload);
    // Still return ok to the visitor — their submission was received and
    // logged, the failure is purely on the forwarding side. Surfacing a
    // hard error here would make them think their request failed
    // entirely and possibly submit twice.
    return NextResponse.json({ ok: true, forwarded: false });
  }
}
