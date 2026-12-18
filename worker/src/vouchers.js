// Gift vouchers: GoPay checkout -> verified payment -> unique code -> PDF by email. Plus a small admin API to redeem.
import voucherConfig from '../../site/src/data/vouchers.json';
import { json, clean, EMAIL, TZ, allowedOrigins, verifyTurnstile, escapeHtml } from './lib.js';
import { createPayment, getPayment, gopayConfigured } from './gopay.js';
import { sendMail } from './email.js';
import { buildVoucherPdf, formatMoney, formatDate } from './pdf.js';

const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // no 0/O/1/I
const randomChars = (n) => {
  let out = '';
  while (out.length < n) for (const b of crypto.getRandomValues(new Uint8Array(n))) if (b < 248 && out.length < n) out += ALPHABET[b % 31];
  return out;
};
const newCode = () => `DSM-${randomChars(4)}-${randomChars(4)}`;
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: TZ }).format(new Date());
const addMonths = (months) => { const d = new Date(); d.setUTCMonth(d.getUTCMonth() + months); return new Intl.DateTimeFormat('en-CA', { timeZone: TZ }).format(d); };
const toBase64 = (bytes) => { let s = ''; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000)); return btoa(s); };
const maskEmail = (e) => e.replace(/^(.).*(@.*)$/, '$1•••$2');

// ---- 1. Start a purchase ---------------------------------------------------------------------------------
export async function checkout(req, env, url) {
  if (!gopayConfigured(env) || !env.DB) return json({ error: 'unavailable' }, 503);
  let b; try { b = await req.json(); } catch { return json({ error: 'bad_request' }, 400); }
  const amount = Number(b.amount);
  const recipient = clean(b.recipient, 60), sender = clean(b.sender, 60), message = clean(b.message, 240), email = clean(b.email, 200);
  const lang = b.lang === 'en' ? 'en' : 'cs';
  if (!voucherConfig.amounts.includes(amount) || !recipient || !EMAIL.test(email) || b.consent !== true) return json({ error: 'invalid' }, 400);
  if (!(await verifyTurnstile(env, b.token, req))) return json({ error: 'captcha' }, 403);

  // Where GoPay sends the buyer afterwards: must be one of our own sites.
  let ret;
  try { ret = new URL(String(b.returnUrl)); } catch { return json({ error: 'invalid' }, 400); }
  if (!allowedOrigins(env).includes(ret.origin) || !/\/voucher\/thanks\/$/.test(ret.pathname)) return json({ error: 'invalid' }, 400);

  const id = `V${randomChars(10)}`;
  await env.DB.prepare('INSERT INTO vouchers (id, amount, recipient, sender, buyer_email, message, lang, created_at) VALUES (?,?,?,?,?,?,?,?)')
    .bind(id, amount, recipient, sender || null, email, message || null, lang, new Date().toISOString()).run();
  try {
    ret.searchParams.set('order', id);
    const p = await createPayment(env, {
      order: id, amountCzk: amount, email, name: sender,
      description: lang === 'en' ? `Gift voucher ${formatMoney(amount, 'en')}` : `Dárkový poukaz ${formatMoney(amount, 'cs')}`,
      returnUrl: ret.toString(), notifyUrl: `${url.origin}/api/voucher/notify`, lang,
    });
    await env.DB.prepare('UPDATE vouchers SET gopay_id=? WHERE id=?').bind(p.id, id).run();
    return json({ gwUrl: p.gwUrl, order: id });
  } catch (e) {
    console.log('checkout error', String(e));
    await env.DB.prepare("UPDATE vouchers SET status='failed' WHERE id=?").bind(id).run();
    return json({ error: 'payment' }, 502);
  }
}

// ---- 2. Confirm the payment with GoPay, issue the voucher, email it -------------------------------------------------
async function settle(env, row) {
  if (row.status === 'failed') return row;
  if (row.status === 'pending' && row.gopay_id) {
    const p = await getPayment(env, row.gopay_id);
    if (p.state === 'PAID') {
      if (Number(p.amount) !== row.amount * 100 || p.order_number !== row.id) { console.log('payment mismatch', row.id, p.amount, p.order_number); return row; }
      const claim = await env.DB.prepare("UPDATE vouchers SET status='paid', code=?, balance=amount, paid_at=?, expires_at=? WHERE id=? AND status='pending'")
        .bind(newCode(), new Date().toISOString(), addMonths(voucherConfig.validityMonths), row.id).run();
      if (!claim.meta.changes) console.log('already claimed', row.id);
    } else if (['CANCELED', 'TIMEOUTED'].includes(p.state)) {
      await env.DB.prepare("UPDATE vouchers SET status='failed' WHERE id=? AND status='pending'").bind(row.id).run();
    }
    row = await env.DB.prepare('SELECT * FROM vouchers WHERE id=?').bind(row.id).first();
  }
  if (row.status === 'paid' && row.email_sent === 0) {
    const lock = await env.DB.prepare('UPDATE vouchers SET email_sent=2 WHERE id=? AND email_sent=0').bind(row.id).run();
    if (lock.meta.changes) {
      try { await emailVoucher(env, row); await env.DB.prepare('UPDATE vouchers SET email_sent=1 WHERE id=?').bind(row.id).run(); }
      catch (e) { console.log('email failed', row.id, String(e)); await env.DB.prepare('UPDATE vouchers SET email_sent=0 WHERE id=?').bind(row.id).run(); }
      row = await env.DB.prepare('SELECT * FROM vouchers WHERE id=?').bind(row.id).first();
    }
  }
  return row;
}

async function emailVoucher(env, v) {
  const pdf = await buildVoucherPdf({ lang: v.lang, code: v.code, amount: v.amount, recipient: v.recipient, sender: v.sender, message: v.message, expiresOn: v.expires_at });
  const en = v.lang === 'en';
  const money = formatMoney(v.amount, v.lang), until = formatDate(v.expires_at, v.lang);
  const subject = en ? `Your gift voucher for ${money}` : `Váš dárkový poukaz v hodnotě ${money}`;
  const lines = en
    ? [`Thank you for your purchase. Your gift voucher for ${money} is attached as a PDF, ready to print or forward to ${v.recipient}.`, `Code: ${v.code}`, `Valid until: ${until}`, 'To use it, book at https://dejtesimasaz.cz or call +420 604 517 383 and quote the code.', '', 'Tomáš Kubiena · Dejte si masáž · Bělohorská 42, Praha 6']
    : [`Děkujeme za nákup. Váš dárkový poukaz v hodnotě ${money} najdete v příloze jako PDF, můžete ho vytisknout nebo přeposlat (${v.recipient}).`, `Kód poukazu: ${v.code}`, `Platnost do: ${until}`, 'Uplatníte ho při rezervaci na https://dejtesimasaz.cz nebo telefonicky na +420 604 517 383, stačí sdělit kód.', '', 'Tomáš Kubiena · Dejte si masáž · Bělohorská 42, Praha 6'];
  await sendMail(env, {
    to: v.buyer_email, bcc: env.MAIL_COPY_TO, subject, text: lines.join('\n'),
    html: `<div style="font-family:Arial,sans-serif;color:#3a2a20;line-height:1.55">${lines.map((l) => (l ? `<p>${escapeHtml(l)}</p>` : '')).join('')}</div>`,
    attachments: [{ name: `${en ? 'gift-voucher' : 'darkovy-poukaz'}-${v.code}.pdf`, base64: toBase64(pdf) }],
  });
}

// GoPay calls this with ?id=<payment id> whenever the payment state changes.
export async function notify(url, env) {
  const gid = url.searchParams.get('id');
  if (!gid || !env.DB) return new Response('bad request', { status: 400 });
  const row = await env.DB.prepare('SELECT * FROM vouchers WHERE gopay_id=?').bind(gid).first();
  if (!row) return new Response('unknown', { status: 404 });
  try { await settle(env, row); } catch (e) { console.log('notify error', String(e)); return new Response('retry', { status: 500 }); }
  return new Response('ok');
}

// The thank-you page polls this. It never reveals the code, only whether the voucher was sent.
export async function status(url, env) {
  const id = clean(url.searchParams.get('order'), 20);
  if (!id || !env.DB) return json({ error: 'bad_request' }, 400);
  let row = await env.DB.prepare('SELECT * FROM vouchers WHERE id=?').bind(id).first();
  if (!row) return json({ error: 'not_found' }, 404);
  try { row = await settle(env, row); } catch (e) { console.log('status error', String(e)); }
  return json({ status: row.status, emailSent: row.email_sent === 1, email: maskEmail(row.buyer_email), amount: row.amount, lang: row.lang });
}

// ---- 3. Admin (phone-friendly page at /admin/): look up and redeem ---------------------------------------------------
async function sameSecret(a, b) {
  const enc = new TextEncoder();
  const [x, y] = await Promise.all([crypto.subtle.digest('SHA-256', enc.encode(a)), crypto.subtle.digest('SHA-256', enc.encode(b))]);
  const [p, q] = [new Uint8Array(x), new Uint8Array(y)]; let diff = 0;
  for (let i = 0; i < p.length; i++) diff |= p[i] ^ q[i];
  return diff === 0;
}
const isAdmin = async (req, env) => Boolean(env.ADMIN_TOKEN) && await sameSecret((req.headers.get('authorization') || '').replace(/^Bearer\s+/i, ''), env.ADMIN_TOKEN);

export async function admin(req, env, url) {
  if (!env.DB) return json({ error: 'unavailable' }, 503);
  if (!(await isAdmin(req, env))) return json({ error: 'unauthorized' }, 401);
  if (req.method === 'GET' && url.pathname === '/api/admin/vouchers') {
    const q = `%${clean(url.searchParams.get('q'), 60).replace(/[%_]/g, '')}%`;
    const { results } = await env.DB.prepare("SELECT code, amount, balance, recipient, sender, buyer_email, message, paid_at, expires_at, email_sent FROM vouchers WHERE status='paid' AND (code LIKE ?1 OR recipient LIKE ?1 OR sender LIKE ?1 OR buyer_email LIKE ?1) ORDER BY paid_at DESC LIMIT 50").bind(q).all();
    return json({ today: today(), vouchers: results });
  }
  if (req.method === 'POST' && url.pathname === '/api/admin/redeem') {
    let b; try { b = await req.json(); } catch { return json({ error: 'bad_request' }, 400); }
    const code = clean(b.code, 20).toUpperCase(), amount = Math.floor(Number(b.amount)), note = clean(b.note, 120);
    if (!code || !(amount > 0)) return json({ error: 'invalid' }, 400);
    const v = await env.DB.prepare("SELECT balance, expires_at FROM vouchers WHERE code=? AND status='paid'").bind(code).first();
    if (!v) return json({ error: 'not_found' }, 404);
    if (v.expires_at < today() && b.force !== true) return json({ error: 'expired' }, 409);
    const r = await env.DB.prepare('UPDATE vouchers SET balance = balance - ?1 WHERE code=?2 AND balance >= ?1').bind(amount, code).run();
    if (!r.meta.changes) return json({ error: 'insufficient', balance: v.balance }, 409);
    await env.DB.prepare('INSERT INTO redemptions (code, amount, note, at) VALUES (?,?,?,?)').bind(code, amount, note || null, new Date().toISOString()).run();
    return json({ ok: true, balance: v.balance - amount });
  }
  return json({ error: 'not_found' }, 404);
}
