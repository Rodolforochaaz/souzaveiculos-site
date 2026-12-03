// Gera src/components/brand-paths.ts: linha do carro redesenhada da logo + SOUZA VEICULOS em Jost (curvas)
import opentype from 'opentype.js';
import fs from 'node:fs';
// Sistema de coordenadas: logo original 150px, recorte y 55..90 -> viewBox 0 0 150 35 (subtrai 55)
const off = (d) => d.replace(/(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/g, (_, x, y) => `${x},${(parseFloat(y) - 55).toFixed(2)}`);
const CAR_FILL = [
  off('M24,68 C50,67.4 80,68.2 110,70.4 C96,73.4 79,73 60,71.2 C45,70 35,69 24,68 Z'),
];
const CAR_STROKE = [
  { d: off('M47,66.2 C58,59.4 72,57.5 84,58.3 C96,59.1 104,62.5 108.5,67.4'), w: 2.5 },
  { d: off('M8.2,76.5 L8.2,69.6 Q8.6,67.6 13,67.1 C25,66.3 38,66.1 50,65.6'), w: 1.25 },
  { d: off('M110.5,68.8 C116,66.7 121,66.6 126,68 C134,70.8 142,77.5 149,89'), w: 1.6 },
];
const font = opentype.loadSync('node_modules/@fontsource/jost/files/jost-latin-400-normal.woff');
function word(text, size, track, x0, base) {
  let x = x0; const parts = [];
  for (const ch of text) { const g = font.charToGlyph(ch); parts.push(g.getPath(x, base - 55, size).toPathData(2)); x += g.advanceWidth * size / font.unitsPerEm + track; }
  return { d: parts.join(''), end: x - track };
}
const souza = word('SOUZA', 16.8, 0.9, 14.5, 87.4);
const veic = word('VEICULOS', 12.4, 0.55, souza.end + 7.5, 87.4);
const out = `// Gerado por scripts/dev-brand.mjs. Linha do carro redesenhada a partir da logo da Souza Veículos; texto em Jost.
export const LOGO_VIEWBOX = '4 0 147 35';
export const CAR_FILL = ${JSON.stringify(CAR_FILL)};
export const CAR_STROKE = ${JSON.stringify(CAR_STROKE)};
export const WORD_SOUZA = ${JSON.stringify(souza.d)};
export const WORD_VEICULOS = ${JSON.stringify(veic.d)};
`;
fs.writeFileSync('src/components/brand-paths.ts', out);
console.log('ok', souza.end, veic.end);
