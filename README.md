# Twin Towers landing page (Ahmed Anany)

Static site: upload the whole folder to any host (Netlify Drop, Vercel, GitHub Pages, cPanel).
- index.html      main page, Arabic + English (toggle; force with ?lang=ar or ?lang=en)
- thank-you.html  page after form submit; fires the Meta "Lead" event (use it for conversions)
- apps-script.gs  paste into a Google Sheet (Extensions > Apps Script) to receive leads
- img/            optimised renders from the developer's media pack (WebP)

Before launch, edit LP_CONFIG at the top of index.html (and the 2 values in thank-you.html):
META_PIXEL_ID, LEAD_ENDPOINT, WHATSAPP_NUMBER, TRAKHEESI_PERMIT, BRN, AGENCY.

Tracking: PageView + ViewContent on load, FormStart (custom) on first form focus,
Lead on thank-you page (with eventID = event_id saved in the sheet, for CAPI dedupe),
Contact on WhatsApp clicks. Also pushes form_start / generate_lead to dataLayer for GTM.
UTMs, fbclid and gclid are saved with every lead.
Ad links: use ?lang=ar for Arabic ads and ?lang=en for English ads, plus UTMs.
