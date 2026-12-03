// Gera favicons e ícones a partir do monograma vetorial
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { markSvg } from './brand-data.mjs';

const out = path.resolve(import.meta.dirname, '../public/brand');
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, 'favicon.svg'), markSvg(64, { pad: 0.1 }));
const png = (size, file, opts) => sharp(Buffer.from(markSvg(size, opts))).png().toFile(path.join(out, file));
await png(32, 'favicon-32.png', { pad: 0.08 });
await png(180, 'apple-touch-icon.png', { radius: 0 });
await png(192, 'icon-192.png');
await png(512, 'icon-512.png');
await png(512, 'icon-maskable-512.png', { pad: 0.24, radius: 0 });
console.log('marca: ícones gerados');
