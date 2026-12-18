# What's built – dejtesimasaz.cz rebuild

A static website (no WordPress) with a small booking/voucher backend. Preview: https://hbeychaner.github.io/dejtesimasaz/

## Site
- **Stack:** Astro 5 (static) + Tailwind v4, hosted as plain files. Source in `site/`.
- **One-page "dock" design:** full-screen hero photo (DSC01819) with a translucent tan bottom bar: *Massages & prices · About · Studio · Contact · Book now · Call*. Each item opens a popup panel (pure CSS `:target`, so it works without JS; ✕, Esc and clicking outside all close it).
- **Look:** "Sand" (light) and "Dusk" (dark) tan/brown palette, switching with the visitor's system setting. No green.
- **Logo:** flame mark traced from Tomáš's logo (`site/public/img/logo-mark.svg`) in the header lockup, favicon, apple-touch icon, share image, voucher PDF, privacy/thank-you/admin pages.
- **Languages:** Czech at `/`, English at `/en/`. First visit to `/` picks the language from browser settings (cs/sk → Czech, else English); the CS/EN switch remembers the choice. English copy rewritten to read naturally.
- **Massages & prices:** one merged panel, a card per massage with its lengths and prices. Tapping a price opens the booking form with that massage and length preselected. Unpriced services show "on request".
- **Single source of prices:** `site/src/data/treatments.json` feeds the cards, the booking form, the Cal.com setup script and search-engine data.
- **About:** photo, text, and client reviews (`site/src/data/reviews.json` – the two reviews from the old site; optional "More reviews on Google" link via `googleUrl`).
- **Studio:** photo gallery + "Studio U Marjánky" section (shared-studio intro and photos of the building, colleagues and nail salon), with a lightbox with a lightbox (click to enlarge, prev/next, thumbnails, keyboard, swipe, zoom – stays open while browsing).
- **Studio page** `/studio/` and `/en/studio/`: its own full page like the home page (hero photo of the front room, no people, bottom menu with Massage / Manicure & pedicure / Cosmetics / Studio popups, back link to the massage site). Studio U Marjánky overview (massage, manicure & pedicure, cosmetics) with photos and address; no names or personal data of colleagues yet. Linked from the Studio panel, in the sitemap.
- **Contact:** address, phone, e-mail, map link, contraindications note.
- **Privacy page** (cs/en) covering booking, Turnstile and vouchers.
- **SEO/basics:** sitemap, robots, JSON-LD business data, Open Graph image, canonical address (bare domain, no www). The GitHub preview is `noindex`.

## Online booking
- Our own form inside the site (not an embedded widget): choose massage → length → day → time, then name, phone (required), e-mail, notes, consent.
- **Free slots shrink with the chosen length** (e.g. 30 min shows more times than 90 min).
- **Spam protection:** Cloudflare Turnstile CAPTCHA, a hidden honeypot field, server-side checks, and **manual approval** – every request is *pending* until Tomáš accepts it in the Cal.com app or by e-mail.
- **Rules set in Cal.com:** reschedule only >24 h ahead, max 2 active bookings per client, 12 h minimum notice (placeholder), phone required, Czech interface. Cancelling is currently allowed any time.
- **How it works:** the site talks to a Cloudflare Worker (`worker/`) that holds the Cal.com key and proxies slots/bookings. If the API is unreachable the form falls back to a phone link.

## Gift vouchers (built, switched off until GoPay + Brevo credentials exist)
- Fixed amounts 600 / 1 200 / 1 700 / 2 200 Kč, valid **12 months** (`site/src/data/vouchers.json`).
- Buyer fills recipient, sender, message, e-mail, accepts terms → redirected to **GoPay** → returns to a thank-you page that waits for payment confirmation.
- On payment the Worker issues a code `DSM-XXXX-XXXX`, stores it in a Cloudflare **D1** database, generates a **PDF voucher** (with logo) and e-mails it via **Brevo** (copy to the studio).
- **Admin page** `/admin/` (phone friendly, noindex): enter the access code, search by code/name/e-mail, redeem a partial or full amount; over-redeeming is refused.
- Safe against duplicate payment notifications (one voucher, one e-mail).

## Testing & tooling
- `site/scripts/e2e.mjs` – navigation, closing, language routing (14 checks).
- `site/scripts/book-e2e.mjs` – real booking against Cal.com (creates a pending test booking that must be cancelled).
- `site/scripts/voucher-e2e.mjs` – voucher flow against local mock GoPay/Brevo (8 checks).
- `site/scripts/cal-setup.mjs --sync` – creates/updates Cal.com event types from `treatments.json`.
- GitHub Actions publishes the preview on every push to `main`.

## Where things live
| What | Where |
|---|---|
| Texts (cs/en), services, contact | `site/src/data/content.ts` |
| Prices and lengths | `site/src/data/treatments.json` |
| Reviews | `site/src/data/reviews.json` |
| Voucher amounts/validity | `site/src/data/vouchers.json` |
| Backend | `worker/src/` (secrets in Cloudflare, never in git) |
| Plans / open questions | `docs/deployment-plan.md`, `docs/open-items.md` |
