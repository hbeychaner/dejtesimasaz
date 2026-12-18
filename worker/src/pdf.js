// Builds the printable gift voucher (A4 landscape). Fonts are embedded so Czech letters render correctly.
import { PDFDocument, rgb } from 'pdf-lib';
import fontkit from '@pdf-lib/fontkit';
import { MARK_PATH } from './logo-path.js';
import latoRegular from './fonts/Lato-Regular.ttf';
import latoBold from './fonts/Lato-Bold.ttf';
import serifRegular from './fonts/PT_Serif-Web-Regular.ttf';
import serifItalic from './fonts/PT_Serif-Web-Italic.ttf';

const W = 841.89, H = 595.28;
const CREAM = rgb(0.957, 0.918, 0.851), BROWN = rgb(0.541, 0.353, 0.231), INK = rgb(0.227, 0.165, 0.125), SOFT = rgb(0.478, 0.396, 0.333), LINE = rgb(0.863, 0.796, 0.698);

const T = {
  cs: { title: 'Dárkový poukaz', to: 'Pro', from: 'Od', code: 'KÓD POUKAZU', valid: 'Platnost do', how: 'Uplatníte jej při rezervaci na dejtesimasaz.cz nebo telefonicky. Poukaz nelze vyplatit v hotovosti.' },
  en: { title: 'Gift voucher', to: 'For', from: 'From', code: 'VOUCHER CODE', valid: 'Valid until', how: 'Redeem it when you book at dejtesimasaz.cz or by phone. The voucher cannot be exchanged for cash.' },
};

export const formatMoney = (n, lang) => (lang === 'en' ? `${n.toLocaleString('en-GB')} CZK` : `${n.toLocaleString('cs-CZ').replace(/\u00a0/g, ' ')} Kč`);
export const formatDate = (iso, lang) => new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'cs-CZ', { day: 'numeric', month: lang === 'en' ? 'long' : 'numeric', year: 'numeric', timeZone: 'UTC' }).format(new Date(iso + 'T12:00:00Z')).replace(/\u00a0/g, ' ');

function wrap(text, font, size, maxW) {
  const lines = []; let line = '';
  for (const word of text.split(' ')) {
    const next = line ? `${line} ${word}` : word;
    if (font.widthOfTextAtSize(next, size) <= maxW) line = next; else { if (line) lines.push(line); line = word; }
  }
  if (line) lines.push(line);
  return lines;
}

export async function buildVoucherPdf({ lang = 'cs', code, amount, recipient, sender, message, expiresOn }) {
  const t = T[lang] || T.cs;
  const doc = await PDFDocument.create();
  doc.registerFontkit(fontkit);
  doc.setTitle(`${t.title} ${code}`); doc.setAuthor('Tomáš Kubiena – Dejte si masáž');
  const [lato, latoB, serif, serifI] = await Promise.all([
    doc.embedFont(latoRegular, { subset: true }), doc.embedFont(latoBold, { subset: true }),
    doc.embedFont(serifRegular, { subset: true }), doc.embedFont(serifItalic, { subset: true }),
  ]);
  const page = doc.addPage([W, H]);
  const center = (text, font, size, y, color = INK) => page.drawText(text, { x: (W - font.widthOfTextAtSize(text, size)) / 2, y, size, font, color });

  page.drawRectangle({ x: 0, y: 0, width: W, height: H, color: CREAM });
  page.drawRectangle({ x: 24, y: 24, width: W - 48, height: H - 48, borderColor: BROWN, borderWidth: 1.5 });
  page.drawRectangle({ x: 32, y: 32, width: W - 64, height: H - 64, borderColor: LINE, borderWidth: 0.6 });

  const mh = 30, ms = mh / 1368;
  page.drawSvgPath(MARK_PATH, { x: W / 2 - (1008 * ms) / 2, y: H - 46, scale: ms, color: rgb(0.70, 0.50, 0.32), borderWidth: 0 });
  center('TOMÁŠ KUBIENA  ·  DEJTE SI MASÁŽ', latoB, 10, H - 84, BROWN);
  center(t.title, serif, 54, 456);
  page.drawLine({ start: { x: W / 2 - 40, y: 434 }, end: { x: W / 2 + 40, y: 434 }, thickness: 1.2, color: BROWN });
  center(formatMoney(amount, lang), serif, 92, 348, BROWN);

  let y = 308;
  center(`${t.to}: ${recipient}`, latoB, 18, y); y -= 22;
  if (sender) { center(`${t.from}: ${sender}`, lato, 13, y, SOFT); y -= 20; }
  if (message) for (const line of wrap(message, serifI, 15, 560).slice(0, 3)) { center(line, serifI, 15, y - 8, INK); y -= 19; }

  const bx = (W - 320) / 2;
  center(t.code, latoB, 9, 184, SOFT);
  page.drawRectangle({ x: bx, y: 130, width: 320, height: 46, borderColor: BROWN, borderWidth: 1.2, color: rgb(1, 0.98, 0.95) });
  center(code, latoB, 26, 144, INK);
  center(`${t.valid} ${formatDate(expiresOn, lang)}`, lato, 13, 108, INK);

  center(t.how, lato, 10, 70, SOFT);
  center('Bělohorská 42, Praha 6 – Břevnov  ·  +420 604 517 383  ·  dejtesimasaz.cz', lato, 10, 54, SOFT);
  return doc.save();
}
