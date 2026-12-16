# NORTHVALE CREST LLC — Website (EN / ES)

Bilingual corporate website (English at `/`, Spanish at `/es/`) + one Vercel Serverless Function (`/api/contact`).
Canonical domain: **https://www.northvalecrestllc.com** (the apex redirects to www via Vercel → Domains).

## Data used (source: client kit — MASTER_PROMPT.md)
| Field | Value |
|---|---|
| Legal name / brand | NORTHVALE CREST LLC / NORTHVALE CREST |
| Activity | Digital Marketing and Advertising Services (suggested NAICS 541810 — not displayed) |
| Email | supportnvcllc@gmail.com |
| Phone | +52 998 844 7986 (shown as phone; WhatsApp **not enabled**) |
| Markets | United States and international markets |

**Not published (not confirmed in the kit):** address, state of formation/jurisdiction, EIN, members, employees, clients, offices, certifications, ratings, social networks, WhatsApp.

## Routes (each also under /es/)
`/` · `/about` · `/services` · `/services/digital-marketing` · `/services/online-advertising` · `/services/seo` · `/services/social-media-marketing` · `/services/brand-promotion` · `/services/campaign-management` · `/industries` · `/international-marketing` · `/our-approach` · `/campaign-planner` · `/creative-concepts` · `/contact` · `/privacy-policy` · `/terms-of-use` · `/cookie-policy` · `404.html` · `sitemap.xml` (with hreflang) · `robots.txt`.

## Interactive features
- **Campaign Planner** (home and `/campaign-planner`): 5 steps, live summary, suggested focus and next steps; the CTA pre-fills the contact form. Disclaimer included.
- **Performance dashboard**: 7 KPIs, line/bar/donut charts, 7/30/90-day selector; all values are consistent **sample data**, labelled as such.
- **Creative concepts**: 4 concept projects with overview, objective, audience, approach, creative concept and channels, labelled "Concept Project — Illustrative Demonstration".
- Stylized world map (generated from Natural Earth data; no office markers).

## Contact form — REQUIRED SETUP
The form posts to `/api/contact` (server-side validation, sanitization, honeypot, minimum time on page, rate limit, origin check) and delivers by email through **Resend**. A success message is shown only after the provider confirms delivery.
1. resend.com → Domains → add `northvalecrestllc.com` → add the SPF/DKIM records at the registrar → wait for "Verified".
2. Create an API key.
3. Vercel → Settings → Environment Variables: `RESEND_API_KEY`, `CONTACT_TO=supportnvcllc@gmail.com`, `CONTACT_FROM=Northvale Crest Website <inquiries@northvalecrestllc.com>`, `ALLOWED_ORIGINS=https://www.northvalecrestllc.com,https://northvalecrestllc.com` (+ the .vercel.app URL while testing).
4. Redeploy and send a test inquiry in EN and ES.
Without the key the form shows the official error message with the email address.

## Deploy (Vercel)
Upload this folder to GitHub → Vercel → Framework Preset **Other**, no build command. `vercel.json` sets clean URLs, security headers (CSP with JSON-LD hashes, HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy, COOP) and asset caching. `_build/` is excluded by `.vercelignore`.

## DNS
| Type | Name | Value |
|---|---|---|
| A | `@` | `216.198.79.1` |
| CNAME | `www` | `cname.vercel-dns.com` |
In Vercel → Domains: `www.northvalecrestllc.com` = Production, `northvalecrestllc.com` → redirect 308 to www. Do NOT add a host redirect in vercel.json (it creates a redirect loop). Use project-specific values if Vercel shows them. Keep MX/SPF/DKIM/DMARC records.

## Stack note
The kit suggested Next.js. This delivery uses static HTML/CSS/JS + a serverless function: same features, routes, bilingual content and form backend, with no build step and minimal JavaScript (better for the Lighthouse targets). Lighthouse targets were not measured.

## Editing
Content lives in `_build/content.py` and `_build/build.py` (EN/ES side by side) and legal texts in `_build/legal/`. Run `python3 build.py` with a `site/` folder next to it to regenerate pages and `vercel.json` (CSP hashes are recalculated automatically).

## Before publishing — to confirm
1. Domain registration and DNS access.
2. Business address and jurisdiction (then add governing law to Terms).
3. NAICS 541810 vs. the predominant activity.
4. WhatsApp (if confirmed, add `https://wa.me/529988447986` to the contact card and "WhatsApp" to the contact-method list in form + API).
5. Logo approval (concept, not a registered mark).
6. Legal texts reviewed.
7. Analytics (GA4/GTM/Meta Pixel) only after privacy review and consent banner update.
