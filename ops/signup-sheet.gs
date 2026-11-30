// Apps Script for the "AI Engineering Monthly: signups" Google Sheet.
// Paste into the sheet's Extensions → Apps Script, then Deploy → New deployment → Web app,
// Execute as: Me, Who has access: Anyone. Put the web app URL in SIGNUP_ENDPOINT in index.html.

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function doPost(e) {
  const p = (e && e.parameter) || {};
  const email = String(p.email || "").trim().toLowerCase().slice(0, 254);
  if (!EMAIL.test(email)) return ContentService.createTextOutput("invalid");
  const page = String(p.page || "").slice(0, 300);
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    // One row per address: skip anyone already on the list.
    const last = sheet.getLastRow();
    if (last > 1) {
      const existing = sheet.getRange(2, 2, last - 1, 1).getValues().flat().map(String);
      if (existing.includes(email) || existing.includes("'" + email)) return ContentService.createTextOutput("ok");
    }
    // A leading apostrophe stops the sheet from treating input as a formula.
    const safe = v => /^[=+\-@]/.test(v) ? "'" + v : v;
    sheet.appendRow([new Date(), safe(email), safe(page)]);
  } finally {
    lock.releaseLock();
  }
  return ContentService.createTextOutput("ok");
}
