import { chromium } from 'playwright';
import { tmpdir } from 'node:os';
const base = process.argv[2] || 'http://localhost:4332', out = process.argv[3] || tmpdir();
const b = await chromium.launch(); let fail = 0;
const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) fail++; };
const open = (p) => p.evaluate(() => [...document.querySelectorAll('.sheet')].some((e) => e.matches(':target')));

// close behaviours
let ctx = await b.newContext({ viewport: { width: 1360, height: 860 }, locale: 'cs' }); let p = await ctx.newPage();
await p.goto(base + '/', { waitUntil: 'networkidle' });
await p.click('nav a[href="#services"]'); await p.waitForTimeout(500);
ok(await open(p), 'nav click opens Masáže a ceník'); await p.screenshot({ path: out + '/f-prices.png' });
await p.click('#services a[title="Zavřít"]'); ok(!(await open(p)), '✕ closes');
await p.click('nav a[href="#services"]'); await p.keyboard.press('Escape'); await p.waitForTimeout(200); ok(!(await open(p)), 'Esc closes');
await p.click('nav a[href="#about"]'); await p.mouse.click(40, 300); await p.waitForTimeout(200); ok(!(await open(p)), 'clicking outside closes');
await p.click('nav a[href="#contact"]'); await p.waitForTimeout(400); await p.screenshot({ path: out + '/f-contact.png' });
// scroll fade / bar
await p.keyboard.press('Escape'); await p.click('nav a[href="#services"]'); await p.waitForTimeout(400);
await p.evaluate(() => { document.querySelector('#services .panel-scroll').scrollTop = 120; }); await p.waitForTimeout(150); await p.screenshot({ path: out + '/f-services-scrolled.png' });
await ctx.close();

// language logic
for (const [loc, stored, path, expect] of [['cs', null, '/', '/'], ['en', null, '/', '/en/'], ['en-US', null, '/', '/en/'], ['sk', null, '/', '/'], ['de', null, '/', '/en/'], ['en', 'cs', '/', '/'], ['cs', 'en', '/', '/en/'], ['cs', null, '/en/', '/en/'], ['en', null, '/privacy/', '/privacy/']]) {
  const c2 = await b.newContext({ locale: loc }); const pg = await c2.newPage();
  if (stored) await pg.addInitScript((s) => localStorage.setItem('lang', s), stored);
  await pg.goto(base + path, { waitUntil: 'networkidle' }); await pg.waitForTimeout(200);
  ok(new URL(pg.url()).pathname === expect, `locale=${loc} stored=${stored} ${path} -> ${new URL(pg.url()).pathname}`); await c2.close();
}
// switch stores choice
ctx = await b.newContext({ locale: 'en' }); p = await ctx.newPage(); await p.goto(base + '/en/', { waitUntil: 'networkidle' });
await p.click('[data-lang="cs"]'); await p.waitForLoadState('networkidle'); ok(new URL(p.url()).pathname === '/', 'EN browser can switch to CS and stay'); await ctx.close();
// mobile
ctx = await b.newContext({ viewport: { width: 390, height: 800 }, locale: 'en' }); p = await ctx.newPage(); await p.goto(base + '/en/', { waitUntil: 'networkidle' });
await p.screenshot({ path: out + '/f-mob.png' }); await p.click('nav a[href="#services"]'); await p.waitForTimeout(500); await p.screenshot({ path: out + '/f-mob-prices.png' });
await b.close(); console.log(fail ? `${fail} FAILED` : 'ALL PASSED');
