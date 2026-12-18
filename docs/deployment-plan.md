# Deployment plan: dejtesimasaz.cz

Status: draft for discussion. Written from public information only (DNS, HTTP headers, the public WordPress REST API). No logins to WordPress, hosting or Cloudflare have been used.

## What we know

| Fact | Evidence | Why it matters |
|---|---|---|
| DNS is on Cloudflare (`lovisa` / `gannon` nameservers) | `dig NS` | We can switch the site over instantly and roll back instantly. |
| `dejtesimasaz.cz`, `www` and `staging` all resolve to Cloudflare proxy IPs | `dig A` | Traffic already passes through Cloudflare. The origin server sits behind it. |
| Origin is PHP 8.4 WordPress behind a "StackCDN" cache | response headers | Shared WordPress hosting (provider to confirm). |
| Mail is hosted at `savana.cz` (MX), with a Brevo verification TXT record | `dig MX/TXT` | **Do not touch MX/TXT/SPF/DKIM records.** The mailbox `info@dejtesimasaz.cz` must keep working. |
| Staging runs Polylang, Contact Form 7, Spectra/Astro, Staatic | `/wp-json/` namespaces | Staatic is a WordPress-to-static exporter. We don't need it, since the new site is built separately. |
| The new site is static HTML (Astro), built into `site/dist/` | repo | It needs only a static host. It has no PHP, database or plugins. |

## "Pushing to WordPress": the three real options

A static Astro build cannot be "pushed into" WordPress, because WordPress renders pages with PHP and a database. These are the ways to publish it:

1. **Static host, WordPress retired (recommended).** Host `site/dist/` on Cloudflare Pages (or GitHub Pages), point the domain at it, and eventually cancel the WordPress hosting.
   - Free, fastest, nothing to patch or hack. No logins, plugins or PHP updates to maintain.
   - Rollback is a one-minute DNS or custom-domain change.
   - Trade-off: Tomáš can no longer edit in the WordPress dashboard. See "Editing content" below for a friendlier replacement.
2. **Upload the build to the existing hosting (keeps what he pays for today).** Put the contents of `site/dist/` in the web root via the host's file manager or SFTP, replacing WordPress for the main domain.
   - Works with no new accounts, but we maintain two things: the files and the leftover WordPress.
   - It needs care: WordPress's `.htaccess` rewrite rules and Polylang's `/en/` paths can clash with the static files. Do it in a separate document root or subdomain first.
   - Choose this only if the paid hosting must stay in use.
3. **Rebuild the design as a WordPress theme.** Possible (blank block theme, Polylang for CZ/EN), and Tomáš would keep WordPress editing.
   - It is the most work by far and brings back what we're moving away from: PHP, plugin updates, security patching, slower pages.
   - Not recommended unless he insists on the WordPress dashboard.

**Recommendation:** option 1, with Cloudflare Pages. DNS is already on Cloudflare, so there is nothing new to set up for the domain.

## Plan (option 1)

### Phase 0: confirm facts and take backups (no risk, about an hour)
- [ ] Confirm who owns each account: domain registrar, Cloudflare, WordPress hosting, mail (`savana.cz`). Ideally the **business owner owns them all** and you are added as a member.
- [ ] Confirm which hosting provider runs WordPress, what it costs, and when it renews.
- [ ] Take a full WordPress backup (files and database) from the host, and keep a copy off the server. The staging content is already mirrored in `mirror/`, but this is not a full backup.
- [ ] Export the old live site's URLs (Search Console, or a crawl) so no old page is forgotten.

### Phase 1: finish the site before launch
- [ ] Tomáš reviews all text: health wording (to be raised with him), English, privacy page and the company ID (IČO) that may be needed there.
- [ ] Real favicon and social-share image (current ones are placeholders).
- [ ] A custom 404 page.
- [ ] `_redirects` file: send the old WordPress URLs (`/masaze/`, `/cenik/`, `/o-mne/`, `/kontakt/`, `/en/...`) to the new pages with permanent (301) redirects so existing Google rankings carry over.
- [ ] `_headers` file: caching for images and a basic set of security headers.
- [ ] Check performance and accessibility (Lighthouse), real phones, and keyboard-only use.
- [x] Main address: the bare domain `dejtesimasaz.cz` (decided). `www` redirects to it.

### Phase 2: repository and hosting
- [ ] Push this folder to a **private GitHub repository** (`.env` is already ignored by git).
- [ ] Create a Cloudflare Pages project connected to the repo: root directory `site`, build command `npm run build`, output directory `dist`, Node version pinned.
- [ ] Every branch then gets its own preview address (`something.pages.dev`) to share with Tomáš for approval.
- [ ] Optionally point `staging.dejtesimasaz.cz` at the new site's preview, replacing the old staging WordPress (keep a copy first).

### Phase 3: editing content later (optional, can be after launch)
Today, text and prices live in `site/src/data/content.ts`. To let Tomáš change prices himself:
- Move prices and text into plain data files.
- Add a browser-based editor such as **Pages CMS**. Your personal site already has a `.pages.yml`, so you know it. He logs in, edits a price, and saves. A rebuild publishes the change in about a minute.
- Alternative: he messages you the change and you edit. Fine if updates are rare.

### Phase 4: launch day
Do this at a quiet hour (e.g. early morning), with the old site left intact until step 6.
1. Final backup, and a last review of the preview address by Tomáš.
2. In Cloudflare Pages, add the custom domains (`www` and the bare domain). Cloudflare creates the DNS records and the HTTPS certificate.
3. **Do not edit any MX, SPF, DKIM or TXT records.** Only the `A`/`AAAA`/`CNAME` records for the website change. Send a test email to `info@dejtesimasaz.cz` afterwards.
4. Check in a private window, on desktop and phone: `/`, `/en/`, the privacy pages, the phone link, the old URLs redirecting, and the language switch.
5. Submit the new `sitemap.xml` in Google Search Console and use the URL Inspection tool on the home page.
6. Keep the WordPress hosting running (untouched) for about 30 days as the fallback.
- **Rollback:** point the DNS records back to the old origin in Cloudflare. It takes effect within a minute or two.

### Phase 5: after launch
- [ ] Update Google Business Profile and any directory listings (Firmy.cz, Mapy.cz) to the new address and wording.
- [ ] Watch Search Console for crawl errors, mainly redirects that point nowhere.
- [ ] After about 30 days with no problems, cancel the old WordPress hosting. Keep the backup from Phase 0 and the `mirror/` folder.
- [ ] Later: hero video (the slot is built in), then the booking and calendar module.

## Online booking (decided: hosted Cal.com, free plan)

**Why Cal.com:** about 100 bookings a month (5 a day, 5 days a week) is over Reservio's free cap of 40 per rolling 30 days, and SimplyBook caps at 50. Cal.com's free plan is one user with no usage limits (confirm on cal.com/pricing). Building our own was considered and postponed: more maintenance, security and email-deliverability work than a one-person practice justifies. Revisit only if Cal.com fails the test below.

**Rules Tomáš wants**
- Client picks the massage type first (one Cal.com event type per treatment, 14 in total, lengths from the price list).
- Manual approval of every booking ("requires confirmation").
- Clients can cancel or reschedule only more than 24 h ahead. Closer than that: call.
- Cancellation policy written on the booking page and on our site.
- Spam protection: manual approval, email verification of the booker, CAPTCHA if available.
- No health questions in the booking form (name, phone and email only).
- Privacy page names Cal.com as a processor.

**Test checklist (free account, before building anything)**
1. Create one event type and turn on requires confirmation.
2. Set minimum notice and the minimum reschedule notice to 24 h; check a client cannot cancel or reschedule inside 24 h.
3. Book from a phone. Can Tomáš approve and reject from the Cal.com mobile app? If not, is the mobile web dashboard good enough?
4. Is email verification of the booker available on the free plan?
5. Is a CAPTCHA or bot protection available? If not, manual approval has to carry it.
6. Does the client-facing booking page appear in Czech? Can we set the language, and the event titles and descriptions in Czech?
7. Are working hours, breaks, buffers between sessions and days off easy to set from the phone?
8. Does it sync to his phone's calendar, and do the emails (booking received, approved, rejected, reminder) look right and avoid spam folders?

**Fallback if it fails:** Reservio paid plan (about 200 Kč a month excl. VAT, 200 bookings per 30 days; verify current prices), or build our own on Cloudflare Workers.

**Site integration (after the test):** the "Book / Rezervovat" button opens the Cal.com page, either as a link or as an embed in a new sheet. The link is more robust. Update the privacy page and the cancellation text at the same time.

## Gift vouchers and payments (built, waiting for accounts)

**Decisions:** GoPay for payment, fixed amounts (listed in `site/src/data/vouchers.json`), emailed PDF, 3 months validity (as in the existing terms; consider longer, ask the accountant).

**How it works:** buyer fills the form on the site (CAPTCHA) -> our API (`worker/`) creates a GoPay payment -> buyer pays at GoPay -> GoPay notifies the API, which asks GoPay for the payment state (never trusts the browser) -> unique code `DSM-XXXX-XXXX` is stored in the Cloudflare D1 database -> PDF voucher is built and emailed to the buyer, with a copy to Tomáš. Each payment issues exactly one voucher, even if GoPay notifies twice. Tomáš redeems at `/admin/` (phone-friendly, access code in `.env` as `ADMIN_TOKEN`): search by code or name, tick off an amount; partial use is supported.

**Tested locally** against stand-ins for GoPay and Brevo (`worker/test/`, `site/scripts/voucher-e2e.mjs`). Not yet tested against the real GoPay sandbox or Brevo.

**To switch it on (sandbox first)**
1. Register at GoPay and open the sandbox: credentials are under *Settings -> E-shops -> Sandbox*. Needs `GoID`, `ClientID`, `ClientSecret`.
2. In `worker/`: `npx wrangler secret put GOPAY_GOID`, `GOPAY_CLIENT_ID`, `GOPAY_CLIENT_SECRET`. `GOPAY_BASE` in `wrangler.toml` is already the sandbox.
3. Brevo (the domain is already verified there): create an API key, verify the sender `info@dejtesimasaz.cz`, then `npx wrangler secret put BREVO_API_KEY`.
4. Add `PUBLIC_VOUCHERS: "1"` to the build step env in `.github/workflows/pages.yml` so the "Buy a voucher online" button appears. Test a purchase with GoPay's test cards.
5. **Go live:** Tomáš opens a GoPay merchant account (IČO, bank account, identity checks), then put his production credentials in the secrets and set `GOPAY_BASE = "https://gate.gopay.cz/api"`.

**Open questions for Tomáš / the accountant:** is he a VAT payer (single-purpose vs multi-purpose voucher rules)? Validity period (3 months may be challenged). Terms and conditions for online sale (14-day withdrawal right for distance contracts, complaints). Does he want to accept payments for booking deposits too (same gateway)?

**Admin address:** `https://<site>/admin/` (not indexed, protected by the access code). Rotate the code with `npx wrangler secret put ADMIN_TOKEN` and update `.env`.

## Decisions needed

1. Option 1 (Cloudflare Pages), 2 (upload to current hosting) or 3 (WordPress theme)?
2. Who owns and administers Cloudflare, the hosting, and the GitHub repository (yours or his)?
3. Does Tomáš need to edit text and prices himself, or is "ask you" fine?
4. ~~Main address~~ decided: bare `dejtesimasaz.cz`.

## Risks to watch

| Risk | Mitigation |
|---|---|
| Email stops working after a DNS change | Never edit MX/TXT records. Send a test email right after the switch. |
| Losing Google rankings | 301 redirects from every old URL; submit the sitemap; keep the same address and titles. |
| Text inside popups is hidden until opened, which can hold back search ranking | Structured data already lists prices and contact details. If local search matters, add visible text or a page per massage. |
| Health-claim wording | Review with Tomáš before launch. |
| Nobody can edit the site | Phase 3, or agree that changes go through you. |
