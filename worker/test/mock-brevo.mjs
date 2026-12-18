// Local stand-in for Brevo's transactional email API: saves each email and its PDF to OUT. Run: OUT=/some/dir node test/mock-brevo.mjs
import http from 'node:http';
import { mkdirSync, writeFileSync } from 'node:fs';
const OUT = process.env.OUT || '/tmp/dsm-mail'; mkdirSync(OUT, { recursive: true }); let n = 0;
http.createServer(async (req, res) => {
  let s = ''; req.on('data', (c) => (s += c)); await new Promise((r) => req.on('end', r));
  if (req.method !== 'POST' || req.url !== '/v3/smtp/email' || req.headers['api-key'] !== 'mock-brevo') { res.writeHead(401); return res.end('{}'); }
  const m = JSON.parse(s); n++;
  for (const a of m.attachment ?? []) writeFileSync(`${OUT}/${n}-${a.name}`, Buffer.from(a.content, 'base64'));
  writeFileSync(`${OUT}/${n}.json`, JSON.stringify({ ...m, attachment: (m.attachment ?? []).map((a) => a.name), htmlContent: undefined }, null, 2));
  res.writeHead(201, { 'content-type': 'application/json' }); res.end('{"messageId":"mock"}');
}).listen(8791, '127.0.0.1', () => console.log('mock Brevo on :8791, saving to', OUT));
