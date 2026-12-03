// Gera o HTML de cada rota (SEO), o sitemap, o robots e os cartões OG
import fs from 'node:fs';
import path from 'node:path';
import satori from 'satori';
import sharp from 'sharp';
import { lockupSvg } from './brand-data.mjs';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const ORIGIN = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'https://souzaveiculos.vercel.app';
const { render, STATIC_ROUTES, DYNAMIC_ROUTES, CARS } = await import(path.join(root, 'dist-ssr/entry-server.js'));
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');

for (const route of [...STATIC_ROUTES, ...DYNAMIC_ROUTES]) {
  const { html, head } = render(route);
  const page = template.replace('<!--app-head-->', head).replace('<!--app-html-->', html);
  const file = route === '/' ? 'index.html' : route === '/404' ? '404.html' : `${route.slice(1)}/index.html`;
  fs.mkdirSync(path.dirname(path.join(dist, file)), { recursive: true });
  fs.writeFileSync(path.join(dist, file), page);
}
console.log(`prerender: ${STATIC_ROUTES.length + DYNAMIC_ROUTES.length} páginas`);

const today = new Date().toISOString().slice(0, 10);
const urls = [...STATIC_ROUTES.filter((r) => r !== '/404'), ...DYNAMIC_ROUTES];
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${ORIGIN}${u === '/' ? '' : u}</loc><lastmod>${today}</lastmod><priority>${u === '/' ? '1.0' : u.startsWith('/estoque') ? '0.9' : '0.6'}</priority></url>`)
    .join('\n')}\n</urlset>\n`,
);
fs.writeFileSync(path.join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${ORIGIN}/sitemap.xml\n`);

// ---------- cartões OG ----------
const fontFile = (f) => fs.readFileSync(path.join(root, 'node_modules/@fontsource/jost/files', f));
const fonts = [
  { name: 'Jost', data: fontFile('jost-latin-300-normal.woff'), weight: 300, style: 'normal' },
  { name: 'Jost', data: fontFile('jost-latin-400-normal.woff'), weight: 400, style: 'normal' },
  { name: 'Jost', data: fontFile('jost-latin-500-normal.woff'), weight: 500, style: 'normal' },
];
const h = (type, style, ...children) => ({ type, props: { style: { display: 'flex', ...style }, children: children.flat() } });
const imgEl = (src, style) => ({ type: 'img', props: { src, style } });
const lock = lockupSvg(420);
const lockSrc = `data:image/svg+xml;base64,${Buffer.from(lock.svg).toString('base64')}`;
const brl = (v) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(v).replace(/ /g, ' ');
const bg = { width: 1200, height: 630, position: 'relative', fontFamily: 'Jost', color: '#f6f7f8', background: 'radial-gradient(ellipse at 50% 0%, #2a2b2f 0%, #121214 60%, #0b0b0c 100%)' };

async function toPng(tree, file) {
  const svg = await satori(tree, { width: 1200, height: 630, fonts });
  fs.mkdirSync(path.dirname(file), { recursive: true });
  await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(file);
}
async function photo(key) {
  const f = path.join(dist, 'fotos', `${key}.webp`);
  if (!fs.existsSync(f)) return null;
  const b = await sharp(f).resize({ width: 700, height: 630, fit: 'cover' }).jpeg({ quality: 80 }).toBuffer();
  return `data:image/jpeg;base64,${b.toString('base64')}`;
}

const showroom = await photo('cerato-1');
await toPng(
  h('div', bg,
    showroom ? imgEl(showroom, { position: 'absolute', right: 0, top: 0, width: 520, height: 630, objectFit: 'cover' }) : h('div', {}),
    h('div', { position: 'absolute', inset: 0, background: 'linear-gradient(90deg, #0b0b0c 52%, rgba(11,11,12,0.3) 75%, rgba(11,11,12,0))' }),
    h('div', { position: 'absolute', left: 72, top: 80, flexDirection: 'column' },
      imgEl(lockSrc, { width: 420, height: lock.h }),
      h('div', { marginTop: 70, fontSize: 30, fontWeight: 400, letterSpacing: 6, color: '#dfe1e5' }, 'COMPRA  VENDE  TROCA  FINANCIA'),
      h('div', { marginTop: 18, fontSize: 30, fontWeight: 300, color: '#b9bcc2' }, '19 anos de experiência em Guarulhos-SP'),
    ),
  ),
  path.join(dist, 'og/default.png'),
);

let n = 0;
for (const c of CARS) {
  const p = c.media ? await photo(`${c.media}-1`) : null;
  const name = [c.model, c.version].filter(Boolean).join(' ');
  await toPng(
    h('div', bg,
      p ? imgEl(p, { position: 'absolute', right: 0, top: 0, width: 520, height: 630, objectFit: 'cover' }) : h('div', {}),
      p ? h('div', { position: 'absolute', inset: 0, background: 'linear-gradient(90deg, #0b0b0c 52%, rgba(11,11,12,0.2) 80%, rgba(11,11,12,0))' }) : h('div', {}),
      h('div', { position: 'absolute', left: 72, top: 64, bottom: 64, width: p ? 600 : 1056, flexDirection: 'column', justifyContent: 'space-between' },
        imgEl(lockSrc, { width: 300, height: (lock.h * 300) / 420 }),
        h('div', { flexDirection: 'column' },
          h('div', { fontSize: 26, color: '#8b8f97', letterSpacing: 6 }, `${c.brand.toUpperCase()}  ${c.year}`),
          h('div', { fontSize: name.length > 18 ? 64 : 84, fontWeight: 300, letterSpacing: 3, lineHeight: 1.05, marginTop: 8 }, name.toUpperCase()),
          h('div', { marginTop: 28, fontSize: 60, fontWeight: 300, color: '#dfe1e5' }, brl(c.price)),
          h('div', { marginTop: 6, fontSize: 24, color: '#8b8f97' }, 'Preço à vista  |  Financia e aceita troca'),
        ),
      ),
    ),
    path.join(dist, 'og/carro', `${c.slug}.png`),
  );
  n++;
}
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'src/data/media-manifest.json'), 'utf8'));
console.log(`og: padrão + ${n} carros (${Object.keys(manifest.images).length} fotos no manifest)`);
