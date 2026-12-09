// Generates favicon / PWA / OG images from the SVG logomark using sharp.
import sharp from 'sharp';
import { readFileSync, writeFileSync } from 'node:fs';

const mark = readFileSync('src/assets/brand/logomark.svg');
const out = (f) => `public/${f}`;

const png = (size, file) => sharp(mark, { density: 512 }).resize(size, size).png().toFile(out(file));

await png(192, 'pwa-192.png');
await png(512, 'pwa-512.png');
await png(180, 'apple-touch-icon.png');

// Maskable: full-bleed background with the mark inside the 80% safe zone.
const maskable = Buffer.from(
  readFileSync('src/assets/brand/logomark.svg', 'utf8')
    .replace('<rect width="64" height="64" rx="16"', '<rect width="64" height="64" rx="0"')
    .replace('<svg ', '<svg ')
    .replace(/(<rect x=)/, '<g transform="translate(6.4 6.4) scale(0.8)">$1')
    .replace('</svg>', '</g></svg>'),
);
await sharp(maskable, { density: 512 }).resize(512, 512).png().toFile(out('pwa-maskable-512.png'));

// favicon.ico containing a single 32×32 PNG.
const ico32 = await sharp(mark, { density: 256 }).resize(32, 32).png().toBuffer();
const header = Buffer.alloc(22);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(1, 4);
header.writeUInt8(32, 6);
header.writeUInt8(32, 7);
header.writeUInt8(0, 8);
header.writeUInt8(0, 9);
header.writeUInt16LE(1, 10);
header.writeUInt16LE(32, 12);
header.writeUInt32LE(ico32.length, 14);
header.writeUInt32LE(22, 18);
writeFileSync(out('favicon.ico'), Buffer.concat([header, ico32]));

// Open Graph image (1200×630).
const og = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f3ff"/><stop offset="1" stop-color="#e6e4ff"/></linearGradient>
    <linearGradient id="m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6d5efc"/><stop offset="1" stop-color="#4338ca"/></linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <circle cx="1040" cy="120" r="220" fill="#5046e5" opacity=".07"/>
  <circle cx="1120" cy="560" r="180" fill="#f59e0b" opacity=".08"/>
  <g transform="translate(96 150)">
    <rect width="140" height="140" rx="36" fill="url(#m)"/>
    <rect x="28" y="88" width="84" height="24" rx="12" fill="#fff"/>
    <rect x="40" y="62" width="60" height="22" rx="11" fill="#fff" fill-opacity=".86" transform="rotate(-5 70 73)"/>
    <rect x="54" y="36" width="32" height="22" rx="11" fill="#fbbf24"/>
  </g>
  <text x="270" y="250" font-family="Plus Jakarta Sans, Inter, sans-serif" font-size="110" font-weight="800" fill="#161626" letter-spacing="-3">cairn</text>
  <text x="96" y="390" font-family="Inter, sans-serif" font-size="46" font-weight="600" fill="#2b2b45">Mark your path. Master your craft.</text>
  <text x="96" y="460" font-family="Inter, sans-serif" font-size="30" fill="#54566c">Roadmaps · Smart study planner · Focus timer · Flashcards · Analytics</text>
  <text x="96" y="560" font-family="Inter, sans-serif" font-size="26" fill="#5046e5" font-weight="600">Local-first · Works offline · No account needed</text>
</svg>`;
await sharp(Buffer.from(og)).png().toFile(out('og-image.png'));
console.log('icons generated');
