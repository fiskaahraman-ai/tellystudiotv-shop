// Build-time image pipeline for a static export (Next does not optimise images there).
// Output: public/img (responsive WebP, AVIF for the hero), public/og (one 1200x630 card per page),
// src/data/image-manifest.json and src/app/apple-icon.png. Run by `npm run build` before `next build`.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { images } from '../src/data/images.js';
import { meta, guideMeta } from '../src/data/meta.js';
import { posts } from '../src/data/posts.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = path.join(root, 'assets', 'source');
const imgDir = path.join(root, 'public', 'img');
const ogDir = path.join(root, 'public', 'og');
fs.mkdirSync(imgDir, { recursive: true });
fs.mkdirSync(ogDir, { recursive: true });

const manifest = {};
for (const im of images) {
  const input = path.join(srcDir, im.source);
  const m0 = await sharp(input).metadata();
  const [rw, rh] = im.ratio;
  let cw = m0.width, ch = Math.round((cw * rh) / rw);
  if (ch > m0.height) { ch = m0.height; cw = Math.round((ch * rw) / rh); }
  const entry = { widths: [], ratio: im.ratio, hero: !!im.hero };
  for (const w of im.widths) {
    if (w > cw) continue;
    const h = Math.round((w * rh) / rw);
    let pipe = sharp(input)
      .rotate()
      .resize({ width: cw, height: ch, fit: 'cover', position: im.position === 'attention' ? sharp.strategy.attention : 'centre' })
      .resize({ width: w, height: h, kernel: 'lanczos3' })
      .sharpen({ sigma: 0.6 });
    if (!im.hero) pipe = pipe.modulate({ saturation: 0.9, brightness: 1.18 }); // tiles: a touch calmer, the CSS adds the cobalt grade
    await pipe.clone().webp({ quality: im.quality || 86 }).toFile(path.join(imgDir, `${im.name}-${w}.webp`));
    if (im.hero) await pipe.clone().avif({ quality: im.avifQuality || 50, effort: 6 }).toFile(path.join(imgDir, `${im.name}-${w}.avif`));
    entry.widths.push(w);
  }
  entry.width = Math.max(...entry.widths);
  entry.height = Math.round((entry.width * rh) / rw);
  manifest[im.name] = entry;
}
fs.writeFileSync(path.join(root, 'src', 'data', 'image-manifest.json'), JSON.stringify(manifest, null, 1));

// ---------- OG cards: paper background, cobalt title, tangerine dot (no photo, nothing to link to another site) ----------
const pages = [
  ...Object.values(meta),
  ...Object.entries(guideMeta).map(([k, v]) => ({ path: `/setup/iptv-on-${k}/`, ...v })),
  ...posts.map((p) => ({ path: `/blog/${p.slug}/`, title: p.title })),
];
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const wrap = (text, max) => {
  const lines = [];
  let line = '';
  for (const w of text.split(' ')) {
    if ((line + ' ' + w).trim().length > max) { lines.push(line.trim()); line = w; } else line += ' ' + w;
  }
  if (line.trim()) lines.push(line.trim());
  return lines.slice(0, 4);
};
for (const p of pages) {
  const slug = p.path === '/' ? 'home' : p.path.replace(/^\/|\/$/g, '').replace(/\//g, '-');
  const title = p.title.replace(/^TellyStudio\s*[–-]\s*/, '');
  const lines = wrap(title, 26);
  const tspans = lines.map((l, i) => `<tspan x="80" dy="${i === 0 ? 0 : 84}">${esc(l)}</tspan>`).join('');
  const svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
<rect width="1200" height="630" fill="#F4F1EA"/>
<rect x="0" y="560" width="1200" height="70" fill="#2D4BC4"/>
<circle cx="1090" cy="120" r="34" fill="#F28C28"/>
<rect x="80" y="70" width="46" height="46" rx="11" fill="#2D4BC4"/>
<path d="M92 84h22M103 84v22" stroke="#F4F1EA" stroke-width="7" stroke-linecap="round" fill="none"/>
<text x="142" y="106" font-family="Arial, Helvetica, sans-serif" font-size="38" font-weight="bold" fill="#1A1D24">TellyStudio</text>
<text x="80" y="250" font-family="Arial, Helvetica, sans-serif" font-size="70" font-weight="bold" fill="#1A1D24">${tspans}</text>
<text x="80" y="606" font-family="Arial, Helvetica, sans-serif" font-size="26" fill="#F4F1EA">tellystudiotv.shop  |  IPTV for the telly you already own</text>
</svg>`;
  await sharp(Buffer.from(svg)).png({ compressionLevel: 9, palette: true }).toFile(path.join(ogDir, `tt-${slug}.png`));
}
const icon = `<svg width="180" height="180" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="180" rx="38" fill="#2D4BC4"/><path d="M52 62h76M90 62v66" stroke="#F4F1EA" stroke-width="22" stroke-linecap="round" fill="none"/><circle cx="142" cy="38" r="15" fill="#F28C28"/></svg>`;
await sharp(Buffer.from(icon)).png().toFile(path.join(root, 'src', 'app', 'apple-icon.png'));
console.log(`images: ${images.length} sources, og: ${pages.length}`);
