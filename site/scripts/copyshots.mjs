import { chromium } from 'playwright';
const base = process.argv[2], out = process.argv[3];
const b = await chromium.launch();
for (const [n, w, h, path, hash] of [['c-en-home',1360,860,'/en/',''],['c-cs-home',1360,860,'/',''],['c-en-about',1360,860,'/en/','#about'],['c-en-services',1360,860,'/en/','#services'],['c-cs-prices',1360,860,'/','#prices'],['c-en-mob',390,800,'/en/',''],['c-cs-mob-about',390,800,'/','#about']]) {
  const ctx = await b.newContext({ viewport:{width:w,height:h}, locale: path==='/'?'cs':'en' }); const p = await ctx.newPage();
  await p.goto(base+path+hash, { waitUntil:'networkidle' }); await p.waitForTimeout(700); await p.screenshot({ path:`${out}/${n}.png` }); await ctx.close();
}
await b.close();
