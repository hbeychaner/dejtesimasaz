// Creates/updates the Cal.com event types for the booking panel and writes src/data/booking.json.
// Usage (from site/):  node --env-file=../.env scripts/cal-setup.mjs
// Idempotent: matches on slug. Removes the Cal.com sample events (15min, 30min, secret) and the old test event.
import { writeFileSync } from 'node:fs';

const KEY = process.env.CAL_API_KEY;
if (!KEY) throw new Error('CAL_API_KEY missing');
const api = async (method, path, body, version = '2026-06-12') => {
  const r = await fetch('https://api.cal.com' + path, {
    method,
    headers: { Authorization: `Bearer ${KEY}`, 'cal-api-version': version, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.status === 'error') throw new Error(`${method} ${path} -> ${r.status} ${JSON.stringify(j).slice(0, 400)}`);
  return j.data;
};

const PHONE = '+420 604 517 383';
// slug, cs title, en title, options [minutes, cs variant, en variant, price]
const groups = [
  ['svedska', 'Švédská masáž', 'Swedish massage', [[30, 'záda a šíje', 'back & neck', 600], [60, 'částečná', 'partial', 1200], [90, 'celková', 'full body', 1700]]],
  ['svedska-sportovni', 'Švédská sportovní masáž', 'Swedish sports massage', [[120, '', '', 2200]]],
  ['thajska-olejova', 'Thajská olejová masáž', 'Thai oil massage', [[90, '', '', 1700]]],
  ['bankovani', 'Baňkování', 'Cupping', [[60, '', '', 1200]]],
  ['havajska', 'Havajská masáž – celková', 'Hawaiian massage – full body', [[60, '', '', 1200]]],
  ['masaz-chodidel', 'Masáž chodidel', 'Foot massage', [[30, 'nohy', 'feet', 600], [60, 'nohy a šíje', 'feet & neck', 1200]]],
  ['antistresova', 'Antistresová masáž', 'Anti-stress massage', [[30, '', '', 600], [60, '', '', 1200]]],
  ['lavove-kameny', 'Lávové kameny', 'Hot lava stones', [[30, 'záda a šíje', 'back & neck', 700], [60, 'celková', 'full body', 1400]]],
  ['tehotenska', 'Těhotenská masáž', 'Pregnancy massage', [[60, '', '', 1200]]],
];

const body = (slug, cs, opts) => ({
  title: cs,
  slug,
  lengthInMinutes: opts[0][0],
  ...(opts.length > 1 ? { lengthInMinutesOptions: opts.map((o) => o[0]) } : {}),
  description: `Platba na místě. Rezervace je závazná až po potvrzení masérem. Termín lze změnit nejpozději 24 hodin předem, později prosím volejte ${PHONE}.`,
  minimumBookingNotice: 720, // 12 h, adjust with Tomáš
  interfaceLanguage: 'cs',
  confirmationPolicy: { type: 'always', blockUnconfirmedBookingsInBooker: true },
  requiresBookerEmailVerification: false, // spam control is the site CAPTCHA + manual approval
  bookerActiveBookingsLimit: { maximumActiveBookings: 2, offerReschedule: false },
  disableRescheduling: { disabled: false, minutesBefore: 1440 },
  locations: [{ type: 'address', address: 'Bělohorská 42, Praha 6 – Břevnov', public: true }],
  bookingFields: [
    { field: 'name', slug: 'name', variant: 'fullName' },
    { field: 'email', slug: 'email', required: true, hidden: false },
    { field: 'attendeePhoneNumber', slug: 'attendeePhoneNumber', required: true, hidden: false },
    { field: 'location', slug: 'location' },
    { field: 'notes', slug: 'notes', required: false, hidden: false },
    { field: 'guests', slug: 'guests', required: false, hidden: true },
    { field: 'rescheduleReason', slug: 'rescheduleReason', required: false, hidden: false },
  ],
});

const existing = await api('GET', '/v2/event-types', undefined, '2024-06-14');
const bySlug = Object.fromEntries(existing.map((e) => [e.slug, e]));

for (const slug of ['15min', '30min', 'secret', 'svedska-zada-a-sije-30']) {
  if (bySlug[slug]) { await api('DELETE', `/v2/event-types/${bySlug[slug].id}`, undefined, '2024-06-14'); console.log('deleted', slug); }
}

const out = { username: null, groups: [] };
for (const [slug, cs, en, opts] of groups) {
  const b = body(slug, cs, opts);
  const cur = bySlug[slug];
  const et = cur ? await api('PATCH', `/v2/event-types/${cur.id}`, b) : await api('POST', '/v2/event-types', b);
  console.log(cur ? 'updated' : 'created', slug, et.id);
  out.groups.push({ slug, id: et.id, cs, en, options: opts.map(([min, vcs, ven, price]) => ({ min, cs: vcs, en: ven, price })) });
}
const me = await api('GET', '/v2/me', undefined, '2024-08-13');
out.username = me.username;
writeFileSync(new URL('../src/data/booking.json', import.meta.url), JSON.stringify(out, null, 2) + '\n');
console.log('wrote src/data/booking.json');
