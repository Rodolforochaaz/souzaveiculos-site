import manifest from '../data/media-manifest.json';
import type { Car } from '../data/cars';

export interface Img { src: string; sm: string; w: number; h: number }
export interface Vid { src: string; poster: string; w: number; h: number }
const M = manifest as { images: Record<string, Img>; videos: Record<string, Vid> };

export const img = (key: string): Img | undefined => M.images[key];
export const vid = (key: string): Vid | undefined => M.videos[key];
/** Fotos do carro na ordem do post; se só houver vídeo, o pôster do vídeo vira a foto */
export const carPhotos = (c: Car): Img[] => {
  const out: Img[] = [];
  for (const key of c.media ? [c.media, c.slug] : [c.slug]) {
    for (let i = 1; i <= 12; i++) { const im = M.images[`${key}-${i}`]; if (im) out.push(im); }
    if (out.length) break;
  }
  if (!out.length && c.video) { const v = M.videos[c.video]; if (v) out.push({ src: v.poster, sm: v.poster, w: v.w, h: v.h }); }
  return out;
};
/** true quando o carro tem fotos de verdade (não só o pôster do vídeo) */
export const hasPhotos = (c: Car): boolean => carPhotos(c).some((p) => !p.src.endsWith(`/${c.video}.webp`));
