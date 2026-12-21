/**
 * Twin Towers landing page -> Google Sheet
 * 1. Create a Google Sheet (e.g. "Twin Towers Leads").  Extensions > Apps Script.
 * 2. Paste this file, set NOTIFY_EMAIL, Save.
 * 3. Deploy > New deployment > Web app.  Execute as: Me.  Who has access: Anyone.
 * 4. Copy the Web app URL into LEAD_ENDPOINT in index.html.
 */
const NOTIFY_EMAIL = ''; // optional: email to alert on every new lead
const COLS = ['ts','name','phone','email','unit','budget','purpose','lang',
  'utm_source','utm_medium','utm_campaign','utm_content','utm_term','fbclid','gclid',
  'page','referrer','event_id'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sh = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sh.getLastRow() === 0) sh.appendRow(COLS.concat(['status','notes']));
    const p = e.parameter || {};
    sh.appendRow(COLS.map(k => (p[k] || '').toString().slice(0, 500)).concat(['New', '']));
    if (NOTIFY_EMAIL) {
      MailApp.sendEmail(NOTIFY_EMAIL, 'New Twin Towers lead: ' + (p.name || ''),
        COLS.map(k => k + ': ' + (p[k] || '')).join('\n'));
    }
    return ContentService.createTextOutput('ok');
  } finally {
    lock.releaseLock();
  }
}
