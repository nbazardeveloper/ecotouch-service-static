/**
 * Google Apps Script — receives leads posted from /api/lead (see
 * app/api/lead/route.ts) and appends each one as a row in this Sheet.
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
 *    lands correctly — if a column is off, it means the field names
 *    below don't match what /api/lead is actually sending; check
 *    app/api/lead/route.ts and components/LeadForm/WindowCleaningLeadForm.tsx
 *    for the current payload shape.
 */

var SHEET_NAME = "Leads"; // change if your tab is named differently

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SHEET_NAME)
      || SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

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

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/** Lets you sanity-check the deployment URL in a browser (GET request)
 *  without needing to submit a real lead. */
function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, message: "Lead capture endpoint is live." }))
    .setMimeType(ContentService.MimeType.JSON);
}
