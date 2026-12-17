import { chromium } from 'playwright';
const [,, base = 'http://localhost:4331', outDir = '.'] = process.argv;
const b = await chromium.launch();
for (const [n, w, h, scheme, path] of [['desk', 1360, 900, 'light', '/'], ['mob', 390, 844, 'light', '/'], ['dark', 1360, 900, 'dark', '/'], ['en', 1360, 900, 'light', '/en/']]) {
  const p = await b.newPage({ viewport: { width: w, height: h }, colorScheme: scheme });
  await p.goto(base + path, { waitUntil: 'networkidle' });
  await p.evaluate(async () => { document.querySelectorAll('img[loading=lazy]').forEach((i) => (i.loading = 'eager')); for (let y = 0; y < document.body.scrollHeight; y += 400) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } scrollTo(0, 0); });
  await p.waitForTimeout(400);
  await p.screenshot({ path: `${outDir}/${n}.png`, fullPage: true });
}
await b.close();
