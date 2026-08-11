/**
 * Google Apps Script — receives leads posted from /api/lead (see
 * app/api/lead/route.ts), appends each one as a row in this Sheet, and
 * emails a notification so you don't have to keep the Sheet open to
 * know a lead came in.
 *
 * SETUP:
 * 1. Create a new Google Sheet.
 * 2. In row 1, add these exact headers (order matches the row this
 *    script appends — rename the sheet tab to "Leads" or adjust
 *    SHEET_NAME below to match):
 *      Timestamp | Name | Phone | Zip | Service | Source | GCLID | Page URL | Submitted At
 * 3. Extensions → Apps Script. Delete the placeholder code and paste
 *    everything below. Save.
 * 4. Deploy → New deployment → gear icon → type: "Web app".
 *      Execute as: Me
 *      Who has access: Anyone
 *    Click Deploy, authorize when prompted, then copy the Web app URL.
 * 5. Paste that URL into .env.local as NEXT_PUBLIC_GOOGLE_SCRIPT_URL
 *    (replace the old value) and restart the app. No code changes
 *    needed on the Next.js side — /api/lead already falls back to this
 *    var whenever LEAD_WEBHOOK_URL (the future Make webhook) isn't set.
 * 6. Submit one test lead through the site form and confirm the row
 *    lands correctly AND that a notification email arrives — if a
 *    column is off, it means the field names below don't match what
 *    /api/lead is actually sending; check app/api/lead/route.ts and
 *    components/LeadForm/WindowCleaningLeadForm.tsx for the current
 *    payload shape.
 *
 * UPDATING THIS SCRIPT LATER:
 * Editing and saving the code here does NOT update the live URL by
 * itself. Go to Deploy → Manage deployments → pencil icon on the
 * existing deployment → "New version" → Deploy. The URL stays the same,
 * so you won't need to touch .env.local again.
 */

var SHEET_NAME = "Leads"; // change if your tab is named differently
var NOTIFY_EMAIL = "ecotouchservicecom@gmail.com"; // change to whoever should get lead alerts

function doPost(e) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    // No more silent fallback to "whatever tab happens to be active" — if
    // the "Leads" tab doesn't exist (wrong name, typo, deleted), create it
    // instead of guessing wrong and writing rows nobody looks at.
    var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);

    var data = JSON.parse(e.postData.contents);

    sheet.appendRow([
      new Date(),
      data.name || "",
      data.phone || "",
      data.zip || "",
      data.service || "",
      data.source || "",
      data.gclid || "",
      data.pageUrl || "",
      data.submittedAt || "",
    ]);

    sendNotificationEmail(data, sheet.getName(), ss.getUrl());

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true, sheet: sheet.getName() }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Emails a notification for a new lead. Wrapped in its own try/catch so
 * that a Gmail quota hiccup or bad address never breaks lead capture —
 * the row is already saved in the Sheet by the time this runs, which is
 * the part that actually matters.
 */
function sendNotificationEmail(data, sheetName, spreadsheetUrl) {
  try {
    var subject = "New lead: " + (data.name || "Unknown") + " (" + (data.service || "Window Cleaning") + ")";

    var body = [
      "New lead came in from the site:",
      "",
      "Name: " + (data.name || "—"),
      "Phone: " + (data.phone || "—"),
      "ZIP: " + (data.zip || "—"),
      "Service: " + (data.service || "—"),
      "Source: " + (data.source || "—"),
      "Page: " + (data.pageUrl || "—"),
      "GCLID: " + (data.gclid || "—"),
      "Submitted: " + (data.submittedAt || "—"),
      "",
      "Saved to sheet tab: " + sheetName,
      "Spreadsheet: " + spreadsheetUrl,
    ].join("\n");

    MailApp.sendEmail(NOTIFY_EMAIL, subject, body);
  } catch (err) {
    // Don't let a mail failure affect the lead-capture response.
    console.error("Notification email failed: " + err);
  }
}

/** Lets you sanity-check the deployment URL in a browser (GET request)
 *  without needing to submit a real lead. */
function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, message: "Lead capture endpoint is live." }))
    .setMimeType(ContentService.MimeType.JSON);
}
