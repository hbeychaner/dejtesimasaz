// End-to-end check of the voucher flow against the LOCAL worker + mock GoPay + mock Brevo (see worker/test/).
// Start: worker (npm run dev), node worker/test/mock-gopay.mjs, OUT=<dir> node worker/test/mock-brevo.mjs, astro dev --port 4331.
import { chromium } from 'playwright';
import { readdirSync } from 'node:fs';
const BASE = process.env.BASE || 'http://localhost:4331', MAIL = process.env.MAIL_DIR, SHOT = process.env.SHOT_DIR || '.';
const b = await chromium.launch(); const ctx = await b.newContext({ locale: 'cs-CZ', viewport: { width: 1100, height: 900 } }); const p = await ctx.newPage();
const errors = []; p.on('pageerror', (e) => errors.push(String(e)));
let ok = true; const check = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); ok &&= c; };

await p.goto(BASE + '/#services'); await p.waitForSelector('a[href="#voucher"]');
await p.click('a[href="#voucher"]'); await p.waitForSelector('#vc-form');
check(await p.isVisible('#vc-form'), 'voucher form opens from the prices panel');
await p.click('label:has(input[value="1700"])');
await p.fill('#vc-recipient', 'Eva Dvořáková'); await p.fill('#vc-sender', 'Martin Král'); await p.fill('#vc-message', 'Užij si to! Těším se na tvůj report.');
await p.fill('#vc-email', 'buyer@example.com');
await p.click('#vc-submit'); await p.waitForTimeout(300);
check((await p.textContent('#vc-err')).includes('Zkontrolujte'), 'missing consent is rejected');
await p.check('#vc-consent');
await p.waitForFunction(() => window.turnstile && window.turnstile.getResponse(), null, { timeout: 20000 });
await p.screenshot({ path: `${SHOT}/voucher-form.png` });
await Promise.all([p.waitForURL(/127\.0\.0\.1:8790\/gw\//), p.click('#vc-submit')]);
check(true, 'buyer is sent to the (mock) GoPay gateway');
await Promise.all([p.waitForURL(/voucher\/thanks\//), p.click('#pay')]);
await p.waitForFunction(() => document.getElementById('vt-msg').textContent.includes('Děkujeme'), null, { timeout: 30000 });
check(true, 'thank-you page confirms: ' + (await p.textContent('#vt-msg')));
await p.screenshot({ path: `${SHOT}/voucher-thanks.png` });
if (MAIL) { const pdfs = readdirSync(MAIL).filter((f) => f.endsWith('.pdf')); check(pdfs.length >= 1, 'voucher PDF was emailed: ' + pdfs.at(-1)); }

// admin
const token = process.env.ADMIN_TOKEN || 'dev-admin-token';
const a = await ctx.newPage(); await a.goto(BASE + '/admin/'); await a.fill('#token', token); await a.click('#login button');
await a.waitForSelector('#list li[data-code]'); const code = await a.getAttribute('#list li[data-code] >> nth=0', 'data-code');
check(/^DSM-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(code), 'admin lists the new voucher ' + code);
await a.fill('#q', 'dvořák'); await a.click('#search button'); await a.waitForTimeout(500);
check((await a.$$('#list li[data-code]')).length >= 1, 'admin search by recipient works');
await a.fill('#list li[data-code] .redeem input >> nth=0', '1000'); await a.click('#list li[data-code] .redeem button >> nth=0'); await a.waitForTimeout(600);
check((await a.textContent('#msg')).includes('zbývá'), 'redeem 1000 -> ' + (await a.textContent('#msg')));
await a.screenshot({ path: `${SHOT}/admin.png` });
console.log('page errors:', errors); await b.close(); process.exit(ok && !errors.length ? 0 : 1);
