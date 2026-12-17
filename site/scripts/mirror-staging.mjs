// Mirrors the public staging WordPress content into ../mirror (pages, media index, media files, rendered HTML).
// Usage: npm run mirror   (reads WP_STAGING_URL from ../.env; only its origin is used)
import { readFileSync, mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join, basename } from 'node:path';

const env = Object.fromEntries(readFileSync(new URL('../../.env', import.meta.url), 'utf8').split('\n')
  .filter((l) => l.includes('=')).map((l) => { const i = l.indexOf('='); return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^["']|["']$/g, '')]; }));
const origin = new URL(env.WP_STAGING_URL).origin;
const out = new URL('../../mirror/', import.meta.url).pathname;
mkdirSync(join(out, 'media'), { recursive: true }); mkdirSync(join(out, 'html'), { recursive: true });

const get = async (u) => { const r = await fetch(u, { headers: { 'user-agent': 'site-mirror/1.0' } }); if (!r.ok) throw new Error(`${r.status} ${u}`); return r; };
const json = async (path) => (await get(`${origin}/wp-json${path}`)).json();

const pages = await json('/wp/v2/pages?per_page=100');
writeFileSync(join(out, 'pages.json'), JSON.stringify(pages, null, 2));
const media = await json('/wp/v2/media?per_page=100');
writeFileSync(join(out, 'media.json'), JSON.stringify(media.map(({ id, slug, source_url, alt_text, mime_type, media_details }) => ({ id, slug, source_url, alt_text, mime_type, w: media_details?.width, h: media_details?.height })), null, 2));
writeFileSync(join(out, 'site.json'), JSON.stringify(await json('/'), null, 2));

for (const p of pages) { // fully rendered page, as visitors see it
  const html = await (await get(p.link)).text();
  writeFileSync(join(out, 'html', `${p.slug}.html`), html);
}
let n = 0;
for (const m of media) {
  const f = join(out, 'media', basename(new URL(m.source_url).pathname));
  if (!existsSync(f)) { writeFileSync(f, Buffer.from(await (await get(m.source_url)).arrayBuffer())); n++; }
}
console.log(`mirrored ${pages.length} pages, ${media.length} media (${n} new files) from ${origin}`);
