// Baixa as fotos e vídeos do Drive no build, recorta as composições de post e gera o manifest.
// Nunca derruba o build: o que falhar fica fora do manifest e a interface usa o fundo reserva.
import fs from 'node:fs';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import sharp from 'sharp';

const run = promisify(execFile);
const root = path.resolve(import.meta.dirname, '..');
const src = JSON.parse(fs.readFileSync(path.join(root, 'scripts/media-sources.json'), 'utf8'));
const outDir = path.join(root, 'public/fotos');
const manifestPath = path.join(root, 'src/data/media-manifest.json');
fs.mkdirSync(outDir, { recursive: true });
const PROD = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : null;
const manifest = { images: {}, videos: {} };

async function get(url, { minBytes = 2000, type } = {}) {
  try {
    const r = await fetch(url, { redirect: 'follow', headers: { 'user-agent': 'Mozilla/5.0 (build da Avory)' }, signal: AbortSignal.timeout(90000) });
    if (!r.ok) return null;
    const ct = r.headers.get('content-type') || '';
    if (type && !ct.startsWith(type)) return null;
    const b = Buffer.from(await r.arrayBuffer());
    return b.length >= minBytes ? b : null;
  } catch {
    return null;
  }
}

async function driveImage(id) {
  for (const u of [
    `https://lh3.googleusercontent.com/d/${id}=w2400`,
    `https://drive.google.com/thumbnail?id=${id}&sz=w2400`,
    `https://drive.usercontent.google.com/download?id=${id}&export=download&confirm=t`,
  ]) {
    const b = await get(u, { minBytes: 20000, type: 'image/' });
    if (b) return b;
  }
  return null;
}

async function writeImg(name, input, region) {
  const meta = await sharp(input).metadata();
  let img = sharp(input).rotate();
  if (region) {
    const [x0, y0, x1, y1] = region;
    img = img.extract({ left: Math.round(x0 * meta.width), top: Math.round(y0 * meta.height), width: Math.round((x1 - x0) * meta.width), height: Math.round((y1 - y0) * meta.height) });
  }
  const base = await img.toBuffer();
  const big = await sharp(base).resize({ width: 1400, withoutEnlargement: true }).webp({ quality: 78 }).toBuffer({ resolveWithObject: true });
  const small = await sharp(base).resize({ width: 720, withoutEnlargement: true }).webp({ quality: 72 }).toBuffer();
  fs.writeFileSync(path.join(outDir, `${name}.webp`), big.data);
  fs.writeFileSync(path.join(outDir, `${name}-sm.webp`), small);
  return { src: `/fotos/${name}.webp`, sm: `/fotos/${name}-sm.webp`, w: big.info.width, h: big.info.height };
}

async function fromLocalOrProd(name) {
  const f = path.join(outDir, `${name}.webp`);
  const s = path.join(outDir, `${name}-sm.webp`);
  if (!fs.existsSync(f) && PROD) {
    const a = await get(`${PROD}/fotos/${name}.webp`, { type: 'image/' });
    const b = a && (await get(`${PROD}/fotos/${name}-sm.webp`, { type: 'image/' }));
    if (a && b) {
      fs.writeFileSync(f, a);
      fs.writeFileSync(s, b);
    }
  }
  if (fs.existsSync(f) && fs.existsSync(s)) {
    const m = await sharp(f).metadata();
    return { src: `/fotos/${name}.webp`, sm: `/fotos/${name}-sm.webp`, w: m.width, h: m.height };
  }
  return null;
}

for (const im of src.images) {
  const cached = await fromLocalOrProd(im.key);
  if (cached) {
    manifest.images[im.key] = cached;
    console.log(`foto ${im.key}: cache`);
    continue;
  }
  const buf = await driveImage(im.id);
  if (!buf) {
    console.warn(`foto ${im.key}: falhou no Drive, fica sem foto`);
    continue;
  }
  try {
    manifest.images[im.key] = await writeImg(im.key, buf, im.crop);
    console.log(`foto ${im.key}: Drive`);
  } catch (e) {
    console.warn(`foto ${im.key}: ${e.message}`);
  }
}

let ffmpeg = null;
try {
  ffmpeg = (await import('ffmpeg-static')).default;
  if (!ffmpeg || !fs.existsSync(ffmpeg)) ffmpeg = null;
} catch {
  ffmpeg = null;
}

for (const v of src.videos) {
  const mp4 = path.join(outDir, `${v.key}.mp4`);
  const poster = path.join(outDir, `${v.key}.webp`);
  try {
    if (!fs.existsSync(mp4) && PROD) {
      const a = await get(`${PROD}/fotos/${v.key}.mp4`, { type: 'video/', minBytes: 50000 });
      const b = a && (await get(`${PROD}/fotos/${v.key}.webp`, { type: 'image/' }));
      if (a && b) {
        fs.writeFileSync(mp4, a);
        fs.writeFileSync(poster, b);
      }
    }
    if (!fs.existsSync(mp4) || !fs.existsSync(poster)) {
      if (!ffmpeg) throw new Error('ffmpeg indisponível');
      const raw = await get(`https://drive.usercontent.google.com/download?id=${v.id}&export=download&confirm=t`, { type: 'video/', minBytes: 100000 });
      if (!raw) throw new Error('download do Drive falhou');
      const tmp = path.join(root, `.tmp-${v.key}.mp4`);
      fs.writeFileSync(tmp, raw);
      await run(ffmpeg, ['-y', '-i', tmp, '-t', String(v.seconds ?? 12), '-vf', 'scale=540:-2,fps=30', '-c:a', 'aac', '-b:a', '96k', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '28', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', mp4]);
      const jpg = path.join(root, `.tmp-${v.key}.jpg`);
      await run(ffmpeg, ['-y', '-ss', '1', '-i', mp4, '-frames:v', '1', jpg]);
      await sharp(jpg).webp({ quality: 70 }).toFile(poster);
      fs.rmSync(tmp, { force: true });
      fs.rmSync(jpg, { force: true });
    }
    const m = await sharp(poster).metadata();
    manifest.videos[v.key] = { src: `/fotos/${v.key}.mp4`, poster: `/fotos/${v.key}.webp`, w: m.width, h: m.height };
    console.log(`vídeo ${v.key}: ok`);
  } catch (e) {
    console.warn(`vídeo ${v.key}: ${e.message}, fica fora do site`);
  }
}

// Fotos do catálogo do WhatsApp da loja, versionadas em public/catalogo (<slug>-<n>.webp)
const catDir = path.join(root, 'public/catalogo');
if (fs.existsSync(catDir)) {
  for (const f of fs.readdirSync(catDir).filter((x) => x.endsWith('.webp')).sort()) {
    const key = f.replace(/\.webp$/, '');
    const m = await sharp(path.join(catDir, f)).metadata();
    manifest.images[key] = { src: `/catalogo/${f}`, sm: `/catalogo/${f}`, w: m.width, h: m.height };
  }
}
fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
console.log(`manifest: ${Object.keys(manifest.images).length} fotos, ${Object.keys(manifest.videos).length} vídeos`);
