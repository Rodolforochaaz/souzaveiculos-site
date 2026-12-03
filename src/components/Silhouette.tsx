import { useEffect, useId, useRef, useState } from 'react';
import type { Body } from '../data/cars';

/**
 * Silhuetas em linha prata, no traço da logo, uma por tipo de carroceria.
 * Todas têm 10 pontos de contorno na mesma ordem, então dá para transformar uma na outra.
 * viewBox 0 0 400 150, chão em y=128.
 */
type Pt = [number, number];
interface Shape {
  top: Pt[];
  wheels: [number, number];
  r: number;
}
const SHAPES: Record<Body | 'Carro', Shape> = {
  Hatch: { top: [[24, 112], [26, 97], [62, 88], [132, 80], [176, 57], [232, 53], [286, 57], [326, 80], [342, 96], [340, 112]], wheels: [90, 292], r: 21 },
  Carro: { top: [[20, 112], [22, 97], [60, 88], [136, 81], [180, 58], [234, 54], [282, 58], [322, 80], [356, 86], [358, 112]], wheels: [88, 304], r: 21 },
  Sedã: { top: [[14, 112], [17, 97], [58, 88], [140, 82], [186, 58], [236, 54], [276, 58], [318, 81], [372, 86], [376, 112]], wheels: [84, 318], r: 21 },
  SUV: { top: [[16, 110], [19, 88], [58, 78], [122, 72], [160, 45], [232, 41], [320, 43], [350, 52], [362, 80], [360, 110]], wheels: [90, 302], r: 25 },
  Picape: { top: [[14, 110], [17, 91], [56, 83], [118, 79], [152, 51], [206, 47], [234, 49], [242, 79], [374, 79], [376, 110]], wheels: [86, 318], r: 23 },
  Utilitário: { top: [[16, 112], [19, 94], [54, 86], [100, 81], [140, 57], [182, 49], [358, 47], [372, 51], [376, 80], [374, 112]], wheels: [84, 316], r: 21 },
  Monovolume: { top: [[20, 112], [23, 96], [56, 88], [104, 82], [154, 47], [222, 43], [298, 46], [334, 68], [346, 94], [344, 112]], wheels: [86, 296], r: 21 },
  Perua: { top: [[14, 112], [17, 97], [58, 88], [132, 81], [176, 58], [232, 54], [334, 56], [362, 70], [374, 90], [372, 112]], wheels: [84, 316], r: 21 },
};

/** Curva suave (Catmull-Rom) passando por todos os pontos */
function smooth(p: Pt[]) {
  let d = `M${p[0][0]},${p[0][1]}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] ?? p[i];
    const p1 = p[i];
    const p2 = p[i + 1];
    const p3 = p[i + 2] ?? p2;
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d;
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const mix = (a: Shape, b: Shape, t: number): Shape => ({
  top: a.top.map((p, i) => [lerp(p[0], b.top[i][0], t), lerp(p[1], b.top[i][1], t)] as Pt),
  wheels: [lerp(a.wheels[0], b.wheels[0], t), lerp(a.wheels[1], b.wheels[1], t)],
  r: lerp(a.r, b.r, t),
});

export function Silhouette({ body, className = '', glow = true }: { body?: Body; className?: string; glow?: boolean }) {
  const id = useId().replace(/:/g, '');
  const target = SHAPES[body ?? 'Carro'];
  const [shape, setShape] = useState<Shape>(target);
  const from = useRef<Shape>(target);
  const current = useRef<Shape>(target);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      current.current = target;
      setShape(target);
      return;
    }
    from.current = current.current;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 850);
      const e = 1 - Math.pow(1 - t, 4);
      const s = mix(from.current, target, e);
      current.current = s;
      setShape(s);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);

  const t = shape.top;
  // linha de cintura: o traço longo da logo, abaixo das janelas
  const belt = smooth([
    [lerp(t[1][0], t[2][0], 0.5), t[2][1] + 9],
    [lerp(t[3][0], t[4][0], 0.3), t[3][1] + 9],
    [lerp(t[6][0], t[7][0], 0.5), lerp(t[6][1], t[7][1], 0.5) + 16],
    [t[8][0] - 6, t[8][1] + 4],
  ]);
  const [w1, w2] = shape.wheels;
  const r = shape.r;
  // linha de baixo com as caixas de roda, centradas nas rodas
  const wy = 128 - r;
  const rock = wy + 3;
  const R = r + 6;
  const under = `M${t[0][0]},${t[0][1]} Q${t[0][0] + 2},${rock} ${t[0][0] + 14},${rock} L${w1 - R},${rock} A${R},${R} 0 0 1 ${w1 + R},${rock} L${w2 - R},${rock} A${R},${R} 0 0 1 ${w2 + R},${rock} L${t[9][0] - 14},${rock} Q${t[9][0] - 2},${rock} ${t[9][0]},${t[9][1]}`;

  return (
    <svg viewBox="0 0 400 150" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`g${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7d8187" />
          <stop offset="0.45" stopColor="#ffffff" />
          <stop offset="0.7" stopColor="#c6c9ce" />
          <stop offset="1" stopColor="#7d8187" />
        </linearGradient>
        <radialGradient id={`f${id}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.16" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>
      {glow && <ellipse cx="200" cy="131" rx="190" ry="10" fill={`url(#f${id})`} />}
      <path d={smooth(t)} fill="none" stroke={`url(#g${id})`} strokeWidth="2.4" strokeLinecap="round" />
      <path d={belt} fill="none" stroke={`url(#g${id})`} strokeWidth="1.3" strokeLinecap="round" opacity="0.8" />
      <path d={under} fill="none" stroke={`url(#g${id})`} strokeWidth="1.2" strokeLinecap="round" opacity="0.55" />
      <circle cx={w1} cy={wy} r={r} fill="none" stroke={`url(#g${id})`} strokeWidth="1.6" />
      <circle cx={w2} cy={wy} r={r} fill="none" stroke={`url(#g${id})`} strokeWidth="1.6" />
      <circle cx={w1} cy={wy} r={r * 0.42} fill="none" stroke="#8b8f97" strokeWidth="1" />
      <circle cx={w2} cy={wy} r={r * 0.42} fill="none" stroke="#8b8f97" strokeWidth="1" />
    </svg>
  );
}
