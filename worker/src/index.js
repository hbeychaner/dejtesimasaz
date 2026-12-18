// Booking API for dejtesimasaz.cz: a thin, locked-down proxy in front of Cal.com.
// - GET  /api/slots?group=svedska&duration=60  -> available start times (ISO strings)
// - POST /api/book                              -> verifies Turnstile, creates a pending booking
// The Cal.com API key lives only here (secret CAL_API_KEY), never in the website.
import treatments from '../../site/src/data/treatments.json'; // slugs, lengths, prices (single source of truth)
import booking from '../../site/src/data/booking.json'; // Cal.com event type ids

const TZ = 'Europe/Prague';
const groups = Object.fromEntries(treatments.groups.map((g) => [g.slug, { ...g, id: booking.ids[g.slug] }]));

const json = (body, status = 200, extra = {}) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...extra } });

const corsHeaders = (req, env) => {
  const origin = req.headers.get('Origin');
  const allowed = (env.ALLOWED_ORIGINS || '').split(',').map((s) => s.trim());
  return origin && allowed.includes(origin)
    ? { 'access-control-allow-origin': origin, vary: 'Origin', 'access-control-allow-methods': 'GET,POST,OPTIONS', 'access-control-allow-headers': 'content-type', 'access-control-max-age': '86400' }
    : {};
};

const cal = async (env, method, path, version, body) => {
  const r = await fetch('https://api.cal.com' + path, {
    method,
    headers: { Authorization: `Bearer ${env.CAL_API_KEY}`, 'cal-api-version': version, 'content-type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const j = await r.json().catch(() => ({}));
  return { ok: r.ok && j.status !== 'error', status: r.status, data: j.data, raw: j };
};

const pick = (groupSlug, duration) => {
  const g = groups[groupSlug];
  const d = Number(duration);
  if (!g || !g.options.some((o) => o.min === d)) return null;
  return { g, d };
};

async function slots(url, env) {
  const p = pick(url.searchParams.get('group'), url.searchParams.get('duration'));
  if (!p) return json({ error: 'bad_request' }, 400);
  const start = new Date().toISOString().slice(0, 10);
  const end = new Date(Date.now() + 28 * 864e5).toISOString().slice(0, 10);
  const q = new URLSearchParams({ eventTypeId: String(p.g.id), start, end, duration: String(p.d), timeZone: TZ });
  const r = await cal(env, 'GET', `/v2/slots?${q}`, '2024-09-04');
  if (!r.ok) return json({ error: 'upstream' }, 502);
  const all = Object.values(r.data || {}).flat().map((s) => s.start);
  return json({ slots: all }, 200, { 'cache-control': 'public, max-age=30' });
}

const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,255}\.[^\s@]{2,}$/;
const PHONE = /^\+?[0-9 ()-]{7,20}$/;
const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max);

async function book(req, env) {
  let b;
  try { b = await req.json(); } catch { return json({ error: 'bad_request' }, 400); }
  if (b.website) return json({ ok: true, status: 'pending' }); // honeypot: pretend success

  const p = pick(b.group, b.duration);
  const name = clean(b.name, 80), email = clean(b.email, 200), phone = clean(b.phone, 25), notes = clean(b.notes, 500);
  const start = new Date(b.start);
  const lang = b.lang === 'en' ? 'en' : 'cs';
  if (!p || !name || !EMAIL.test(email) || !PHONE.test(phone) || Number.isNaN(+start) || +start < Date.now()) return json({ error: 'invalid' }, 400);

  // CAPTCHA (Cloudflare Turnstile)
  const form = new FormData();
  form.set('secret', env.TURNSTILE_SECRET);
  form.set('response', clean(b.token, 2048));
  const ip = req.headers.get('CF-Connecting-IP');
  if (ip) form.set('remoteip', ip);
  const v = await (await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: form })).json().catch(() => ({}));
  if (!v.success) return json({ error: 'captcha' }, 403);

  const body = {
    start: start.toISOString(),
    eventTypeId: p.g.id,
    attendee: { name, email, timeZone: TZ, phoneNumber: (phone.startsWith('+') ? '+' : '+420') + phone.replace(/\D/g, '').replace(/^00/, ''), language: lang },
    ...(p.g.options.length > 1 ? { lengthInMinutes: p.d } : {}),
    bookingFieldsResponses: notes ? { notes } : {},
    metadata: { source: 'website' },
  };
  const r = await cal(env, 'POST', '/v2/bookings', '2026-02-25', body);
  if (!r.ok) {
    const msg = JSON.stringify(r.raw).toLowerCase();
    if (r.status === 409 || msg.includes('not available') || msg.includes('already') || msg.includes('no_available')) return json({ error: 'slot_taken' }, 409);
    if (msg.includes('cannot receive mail') || msg.includes('email_domain')) return json({ error: 'email' }, 400);
    if (msg.includes('invalid_number')) return json({ error: 'phone' }, 400);
    if (msg.includes('limit')) return json({ error: 'too_many' }, 429);
    console.log('cal error', r.status, JSON.stringify(r.raw).slice(0, 500));
    return json({ error: 'upstream' }, 502);
  }
  return json({ ok: true, status: r.data?.status ?? 'pending' });
}

export default {
  async fetch(req, env) {
    const cors = corsHeaders(req, env);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    const url = new URL(req.url);
    let res;
    try {
      if (req.method === 'GET' && url.pathname === '/api/slots') res = await slots(url, env);
      else if (req.method === 'POST' && url.pathname === '/api/book') res = await book(req, env);
      else res = json({ error: 'not_found' }, 404);
    } catch (e) {
      console.log('error', String(e));
      res = json({ error: 'server' }, 500);
    }
    for (const [k, v] of Object.entries(cors)) res.headers.set(k, v);
    return res;
  },
};
