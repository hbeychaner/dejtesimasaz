import { chromium } from 'playwright';
const [,, base='http://localhost:4331', out='.'] = process.argv;
const b = await chromium.launch();
for (const [n, w, h, path, full] of [['v-editorial',1360,900,'/v/editorial',true],['v-bento',1360,900,'/v/bento',true],['v-panels',1360,900,'/v/panels',false],['v-panels-prices',1360,900,'/v/panels#cenik',false],['v-bento-mob',390,844,'/v/bento',false]]) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  await p.goto(base + path, { waitUntil: 'networkidle' });
  await p.evaluate(() => document.querySelectorAll('img[loading=lazy]').forEach((i) => (i.loading = 'eager')));
  await p.waitForTimeout(900);
  await p.screenshot({ path: `${out}/${n}.png`, fullPage: full });
}
await b.close();
