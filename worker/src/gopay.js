// Minimal GoPay REST client (payments API v3). Docs: https://doc.gopay.com/
// Sandbox base: https://gw.sandbox.gopay.com/api   Production base: https://gate.gopay.cz/api
const base = (env) => env.GOPAY_BASE || 'https://gate.gopay.cz/api';

export const gopayConfigured = (env) => Boolean(env.GOPAY_GOID && env.GOPAY_CLIENT_ID && env.GOPAY_CLIENT_SECRET);

async function accessToken(env) {
  const r = await fetch(`${base(env)}/oauth2/token`, {
    method: 'POST',
    headers: { Authorization: 'Basic ' + btoa(`${env.GOPAY_CLIENT_ID}:${env.GOPAY_CLIENT_SECRET}`), 'content-type': 'application/x-www-form-urlencoded', accept: 'application/json' },
    body: 'grant_type=client_credentials&scope=payment-all',
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.access_token) throw new Error(`gopay token ${r.status}`);
  return j.access_token;
}

export async function createPayment(env, { order, amountCzk, description, email, name, returnUrl, notifyUrl, lang }) {
  const [first, ...rest] = String(name || '').split(' ');
  const body = {
    payer: { default_payment_instrument: 'PAYMENT_CARD', contact: { first_name: first || '', last_name: rest.join(' '), email } },
    target: { type: 'ACCOUNT', goid: Number(env.GOPAY_GOID) },
    amount: amountCzk * 100, // haléře
    currency: 'CZK',
    order_number: order,
    order_description: description,
    items: [{ type: 'ITEM', name: description, amount: amountCzk * 100, count: 1 }],
    callback: { return_url: returnUrl, notification_url: notifyUrl },
    lang: lang === 'en' ? 'EN' : 'CS',
  };
  const token = await accessToken(env);
  const r = await fetch(`${base(env)}/payments/payment`, { method: 'POST', headers: { Authorization: `Bearer ${token}`, 'content-type': 'application/json', accept: 'application/json' }, body: JSON.stringify(body) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.gw_url) throw new Error(`gopay create ${r.status} ${JSON.stringify(j).slice(0, 300)}`);
  return { id: String(j.id), gwUrl: j.gw_url };
}

// Always ask GoPay for the payment state (never trust the browser redirect).
export async function getPayment(env, id) {
  const token = await accessToken(env);
  const r = await fetch(`${base(env)}/payments/payment/${encodeURIComponent(id)}`, { headers: { Authorization: `Bearer ${token}`, accept: 'application/json' } });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`gopay status ${r.status}`);
  return j; // { state: 'PAID' | 'CREATED' | 'CANCELED' | 'TIMEOUTED' | ..., amount, currency, order_number }
}
