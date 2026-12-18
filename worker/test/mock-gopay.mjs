// Local stand-in for the GoPay REST API (sandbox-like) for end-to-end tests. Run: node test/mock-gopay.mjs
import http from 'node:http';
const payments = new Map(); let n = 3000000;
const send = (res, code, body, type = 'application/json') => { res.writeHead(code, { 'content-type': type }); res.end(typeof body === 'string' ? body : JSON.stringify(body)); };
const body = (req) => new Promise((r) => { let s = ''; req.on('data', (c) => (s += c)); req.on('end', () => r(s)); });
http.createServer(async (req, res) => {
  const u = new URL(req.url, 'http://x');
  if (req.method === 'POST' && u.pathname === '/oauth2/token') return send(res, 200, { access_token: 'mock-token', token_type: 'bearer', expires_in: 1800 });
  if (req.method === 'POST' && u.pathname === '/payments/payment') {
    if (req.headers.authorization !== 'Bearer mock-token') return send(res, 401, { errors: [{ error_name: 'AUTH' }] });
    const b = JSON.parse(await body(req)); const id = ++n;
    payments.set(String(id), { id, state: 'CREATED', amount: b.amount, currency: b.currency, order_number: b.order_number, callback: b.callback });
    return send(res, 200, { id, state: 'CREATED', gw_url: `http://127.0.0.1:8790/gw/${id}` });
  }
  let m;
  if (req.method === 'GET' && (m = u.pathname.match(/^\/payments\/payment\/(\d+)$/))) { const p = payments.get(m[1]); return p ? send(res, 200, { id: p.id, state: p.state, amount: p.amount, currency: p.currency, order_number: p.order_number }) : send(res, 404, {}); }
  if ((m = u.pathname.match(/^\/gw\/(\d+)$/))) return send(res, 200, `<h1>Mock GoPay</h1><p>Payment ${m[1]}</p><a id="pay" href="/gw/${m[1]}/pay">Pay</a> <a id="cancel" href="/gw/${m[1]}/cancel">Cancel</a>`, 'text/html');
  if ((m = u.pathname.match(/^\/gw\/(\d+)\/(pay|cancel)$/))) {
    const p = payments.get(m[1]); p.state = m[2] === 'pay' ? 'PAID' : 'CANCELED';
    try { await fetch(`${p.callback.notification_url}?id=${p.id}`); } catch (e) { console.log('notify failed', String(e)); } // like GoPay's server-to-server call
    res.writeHead(302, { location: `${p.callback.return_url}${p.callback.return_url.includes('?') ? '&' : '?'}id=${p.id}` }); return res.end();
  }
  send(res, 404, {});
}).listen(8790, '127.0.0.1', () => console.log('mock GoPay on :8790'));
