# Open items – meeting with Tomáš

Fill in **Answer** as you talk. Tick `[x]` when settled. Anything marked 🔴 blocks launch; 🟡 can follow later.
Where an answer changes the site, the "Then" column says what I (Claude) will do with it.

---

## 0. Bring to the meeting
- [ ] Laptop + phone (to test booking, approval and the voucher flow together)
- [ ] His ID / IČO / bank account details (for GoPay)
- [ ] Logins he can find: WEDOS, 20i/hosting, Cloudflare (if any), Brevo, Google (calendar)
- [ ] The preview link: https://hbeychaner.github.io/dejtesimasaz/

---

## 1. Business & legal questions

| # | Question | Why it matters | Answer | Then |
|---|---|---|---|---|
| 1.1 🔴 | Is he a **VAT payer (plátce DPH)**? | Changes how gift vouchers are invoiced/taxed and what the PDF says | | Update voucher terms + PDF footer |
| 1.2 🔴 | IČO, registered business name and address for the privacy page and voucher terms | Legally required on the site | | Fill in privacy page footer |
| 1.3 🔴 | **Health claims** on the old site (Breuss, honey massage, cupping, "heals/relieves…") – keep, soften or drop? | Probably non-compliant advertising of treatment effects | | Rewrite wording |
| 1.4 🟡 | Voucher validity: **12 months** from purchase (decided). Is that OK for him? | Printed on every voucher | | – |
| 1.5 🔴 | Voucher terms for online sale: 14-day withdrawal right for distance purchases, no cash payout, refund on expiry? Ask his accountant | Required for online sales | | Add terms text |
| 1.6 🟡 | Is he fine publishing fixed voucher amounts 600 / 1 200 / 1 700 / 2 200 Kč? Other amounts? | Edit `vouchers.json` | | |
| 1.7 🟡 | Is lymphatic drainage offered? (it was left out of the old site) | Could be added as a service | | |
| 1.8 🟡 | Deposit or late-cancellation fee? Today clients can cancel any time | Reduces no-shows; needs a payment step | | |

## 2. Services & prices

| # | Question | Answer |
|---|---|---|
| 2.1 🔴 | Confirm every price/length in `site/src/data/treatments.json` (one file drives site + booking) | |
| 2.2 🔴 | **Anti-stress massage**: 30 and 60 min – confirm | |
| 2.3 🟡 | Breuss, honey, bamboo, kinesiotaping: prices and lengths so they become bookable (currently "on request") | |
| 2.4 🟡 | Anything to add or remove from the list of 12 services? | |
| 2.5 🟡 | Contraindications ("when massage isn't suitable") – approve wording | |
| 2.6 🟡 | **Reviews**: the two on the site (David Svoboda, Michael W Everett) came from the old site – OK to keep with full names? Does he have a Google Business profile? (paste its reviews link into `reviews.json` → "More reviews on Google" appears.) Ask 3–5 happy clients for a short quote + permission | |

## 2b. 🔴 Booking system: he uses **Reservio**, not Cal.com
The site's booking form is currently built on Cal.com (my test account). Decide before launch:

| # | Question | Answer |
|---|---|---|
| 2b.1 | Which **Reservio plan** is he on? (API needs *Pro*; no free tier found) | |
| 2b.2 | His Reservio **booking page link** (to point "Book now" at it) | |
| 2b.3 | Does his Reservio have **manual approval** of requests? Required phone number? Spam/CAPTCHA protection? | |
| 2b.4 | Can clients **reschedule only >24 h ahead** in Reservio? Can he set a cancellation limit? | |
| 2b.5 | Does he want to **keep Reservio** (recommended: link to it, no migration) or move to Cal.com? | |
| 2b.6 | If he wants our own form on the site: ask Reservio support for **API docs** and whether it's in his plan (no webhooks, so new bookings can't be pushed to us) | |
| 2b.7 | Does Reservio offer an **embeddable booking widget/button** for websites? | |

Then I will: (A) point Book buttons at his Reservio page, remove the Cal.com form, update the privacy text (Cal.com → Reservio) and `docs/features.md`; or (B) build on the Reservio API.
Sections 3 and 6.1 below describe Cal.com and may become obsolete.

## 2c. Studio U Marjánky (the whole Studio panel: one text, massage-room photos first, then the shared studio)

| # | Question | Answer |
|---|---|---|
| 2c.1 🔴 | **Consent** from the colleagues (nail technician, fellow masseur, anyone in the photos) to appear on the website | |
| 2c.2 🟡 | Names, services and contact/booking links for each colleague? (Today the text names no one – a card per colleague could be added) | |
| 2c.3 🟡 | Is the text OK for all of them? Does the nail salon / cosmetics have its own name, site, Instagram or Reservio page to link? | |
| 2c.4 🟡 | The text says he alternates the massage room with a colleague masseur – does that colleague want a mention or booking link? Does it affect Tomáš's available hours? | |
| 2c.5 🟡 | Preferred photos? Currently: 6 massage-room photos, then façade, the two masseurs, nail stations, nail technician at work, pedicure room, cosmetics room | |
| 2c.6 🟡 | `/studio/` page exists (no names). Add per-colleague cards (name, specialty, link)? Old note: separate page vs. section? It is the Studio panel itself (the bottom bar has no room for a 5th button); could be a separate page `/studio/` if wanted | |

## 3. Booking rules (Cal.com – only if we keep it)

| # | Question | Current setting | Answer |
|---|---|---|---|
| 3.1 🔴 | Working days and hours, lunch/breaks, days off | Mon–Fri 09:00–17:00 (placeholder) | |
| 3.2 🔴 | Minimum notice before a booking | 12 h (my guess) | |
| 3.3 🟡 | Slot start times: every 30 min or only on the hour? Gap between clients? | Starts follow the length | |
| 3.4 🟡 | Max active bookings per client | 2 | |
| 3.5 🔴 | Which email receives booking requests? Which phone gets the approve/decline notification? | | |
| 3.6 🟡 | Sync with his own calendar (Google/Apple) to avoid double-booking | Not connected | |
| 3.7 🟡 | Rescheduling only >24 h ahead (set). Cancelling: allowed any time. Keep? | | |
| 3.8 🟡 | Booking emails in Czech only, or Czech + English? | Czech | |

**Test to do together:** book from a private (logged-out) window, then reschedule it as the client – does it ask Tomáš to confirm again? (My API test said it auto-accepts; a real client test is needed.)

## 4. Accounts & ownership

| # | Question | Answer |
|---|---|---|
| 4.1 🔴 | Who has the **WEDOS** login (domain expires 03.06.2027)? Can he log in and see the nameservers? | |
| 4.2 🔴 | Hosting: 20i (StackCP)? Who pays, when does it renew? Does the Cloudflare nameserver belong to 20i or to him? | |
| 4.3 🔴 | Who owns the **email** (info@dejtesimasaz.cz – savana.cz)? Where do contact-form mails land? | |
| 4.4 🟡 | WordPress has two users – who is the second? | |
| 4.5 🟡 | Does he have a Google Business profile? (Maps listing should point to the new site) | |

## 5. Decisions about hosting and editing

- [ ] 🔴 **Hosting**: Cloudflare Pages (free, fast) **or** upload to his existing 20i hosting. Answer: ____
- [ ] 🟡 **How he edits text/prices later**: Pages CMS (phone-friendly) / ask me / other. Answer: ____
- [ ] 🟡 Repo ownership: currently under my GitHub (public). Move to his account / make private? Answer: ____
- [ ] 🟡 Replace the "Cal.com username" (contains my name; appears in booking and cancel links): new name ____

---

## 6. Tasks for Tomáš (step by step)

### 6.1 Cal.com (booking) – only if we keep it; see 2b
1. Create an account at cal.com with his email (free plan).
2. Install the Cal.com app on his phone, turn on push + email notifications.
3. Settings → Calendars: connect his calendar.
4. Send me an API key (Settings → Developer → API keys) – *later, when we migrate from my test account.*

### 6.2 Cloudflare
1. Create a free account (his email).
2. Add the domain `dejtesimasaz.cz` **only after** we've copied the DNS records (see §8).
3. Turnstile: create a widget for `dejtesimasaz.cz`; send me the **site key** and **secret key**.

### 6.3 GoPay (payments)
1. Register as a merchant at gopay.com (needs IČO, bank account, ID check; approval can take days).
2. Send me the sandbox credentials: **GoID, Client ID, Client Secret**.
3. After my tests: production credentials, and set the notification URL I'll give you.

### 6.4 Brevo (voucher emails)
1. Check whether the account at Brevo already exists (his mail goes via savana.cz/Brevo).
2. Create an **API key**; verify `info@dejtesimasaz.cz` as sender (SPF/DKIM DNS records).

### 6.5 Domain (WEDOS)
1. Log in, confirm owner, enable auto-renew (expires 03.06.2027).
2. Do **not** change nameservers until we say so.

### 6.6 Photos & content
- [ ] Send the real **opening hours**, final price list, and any new photos
- [ ] Hero video (later, optional)

## 7. Tasks for you (the site builder)

- [ ] Test client-style reschedule from a private window
- [ ] Get answers for §1–§5; type them into this file
- [ ] Run `npx wrangler logout` when you no longer need your Cloudflare session on this machine
- [ ] Decide whether to keep old commit SHAs (public photos) – they stay fetchable on GitHub until GitHub garbage-collects them; deleting the repo is the only guaranteed fix
- [ ] Rotate `ADMIN_TOKEN` and give the new one to Tomáš (admin page for redeeming vouchers)

## 8. Tasks for me once answers arrive

- [ ] Put real hours/notice/prices into Cal.com and `treatments.json`; run `scripts/cal-setup.mjs --sync`
- [ ] Set Worker secrets: `GOPAY_GOID`, `GOPAY_CLIENT_ID`, `GOPAY_CLIENT_SECRET`, `BREVO_API_KEY`; test with GoPay test cards
- [ ] Turn on vouchers (`PUBLIC_VOUCHERS: "1"` in `.github/workflows/pages.yml`), then switch `GOPAY_BASE` to production
- [ ] Migrate Cal.com, Worker, D1 database and Turnstile to Tomáš's accounts
- [ ] Voucher terms page + VAT wording; privacy page: IČO and address
- [ ] 301 redirects from old WordPress URLs; `_headers` (caching/security); 404 page
- [ ] Lighthouse + accessibility pass, real-phone test (iPhone + Android)
- [ ] Sitemap to Search Console; set staging WordPress to noindex
- [ ] **Before go-live:** export WordPress backup; copy *all* DNS records (esp. MX and TXT for mail) before touching nameservers; keep Brevo domain verification
- [ ] After go-live: watch bookings for a week; then cancel 20i hosting if no longer needed
- [ ] Replace the placeholder privacy review with a lawyer/accountant check
- [ ] Update project notes (memory) with final decisions

---

## 9. Notes from the meeting

(free space)
