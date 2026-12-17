import { chromium } from 'playwright';
const [,, base='http://localhost:4331', out='.'] = process.argv;
const b = await chromium.launch();
for (const v of ['dockdusk','docksand']) for (const [n,w,h,hash,loc] of [['',1360,860,'','cs'],['-prices',1360,860,'#prices-cs','cs'],['-mob',390,800,'','cs'],['-mob-about',390,800,'#about-en','en']]) {
  const ctx = await b.newContext({ viewport:{width:w,height:h}, locale:loc }); const p = await ctx.newPage();
  await p.goto(`${base}/v/panels-${v}${hash}`, { waitUntil:'networkidle' }); await p.waitForTimeout(700);
  await p.screenshot({ path:`${out}/b-${v}${n}.png` }); await ctx.close();
}
await b.close();
