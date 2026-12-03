// Lê os caminhos da marca do arquivo TS sem transpilar
import fs from 'node:fs';
import path from 'node:path';
const file = fs.readFileSync(path.resolve(import.meta.dirname, '../src/components/brand-paths.ts'), 'utf8');
const val = (name) => JSON.parse(file.match(new RegExp(`export const ${name} = (.+);`))[1].replace(/'/g, '"'));
export const CAR_FILL = val('CAR_FILL');
export const CAR_STROKE = val('CAR_STROKE');
export const WORD_SOUZA = val('WORD_SOUZA');
export const WORD_VEICULOS = val('WORD_VEICULOS');
export const SILVER = `<stop offset="0" stop-color="#9da1a7"/><stop offset="0.42" stop-color="#ffffff"/><stop offset="0.68" stop-color="#c9ccd1"/><stop offset="1" stop-color="#8d9096"/>`;
const car = (g, k = 1) => CAR_FILL.map((d) => `<path d="${d}" fill="url(#${g})"/>`).join('') + CAR_STROKE.map((s) => `<path d="${s.d}" fill="none" stroke="url(#${g})" stroke-width="${s.w * k}" stroke-linecap="round"/>`).join('');
/** Ícone: só a linha do carro, centralizada no quadrado grafite */
export function markSvg(size, { pad = 0.12, bg = '#161618', radius = 0.2, stroke = size < 100 ? 2.8 : 1.7 } = {}) {
  // a linha do carro ocupa x 7..150, y 2..34 no viewBox da logo
  const w = 143, h = 32, inner = size * (1 - pad * 2), s = inner / w;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="0">${SILVER}</linearGradient></defs><rect width="${size}" height="${size}" rx="${size * radius}" fill="${bg}"/><g transform="translate(${size * pad - 7 * s} ${(size - h * s) / 2 - 2 * s}) scale(${s})">${car('g', stroke)}</g></svg>`;
}
/** Logo completa para os cartões de compartilhamento */
export function lockupSvg(width) {
  const W = 147, H = 35, k = width / W;
  return { w: width, h: H * k, svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${H * k}" viewBox="4 0 147 35"><defs><linearGradient id="l" x1="0" y1="0" x2="1" y2="0">${SILVER}</linearGradient></defs>${car('l')}<path d="${WORD_SOUZA}" fill="url(#l)"/><path d="${WORD_VEICULOS}" fill="url(#l)"/></svg>` };
}
