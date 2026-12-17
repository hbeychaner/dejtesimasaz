import { chromium } from 'playwright';
const [,, base='http://localhost:4331', out='.'] = process.argv;
const b = await chromium.launch();
const jobs = [];
for (const v of ['glass','dusk','rail','dock']) { jobs.push([`p-${v}`,'/v/panels-'+v,'cs',null]); jobs.push([`p-${v}-prices-en`,'/v/panels-'+v+'#prices-en','en',null]); }
for (const [n, path, locale] of jobs) {
  const ctx = await b.newContext({ viewport: { width: 1360, height: 860 }, locale });
  const p = await ctx.newPage(); await p.goto(base + path, { waitUntil: 'networkidle' });
  await p.waitForTimeout(800); await p.screenshot({ path: `${out}/${n}.png` }); await ctx.close();
}
await b.close();
