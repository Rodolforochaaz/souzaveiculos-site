import { useEffect, useRef, useState } from 'react';
import { Logo } from './Logo';
import { setReady } from '../lib/ready';

/**
 * Tela de carregamento: a logo com um brilho passando e a porcentagem real do carregamento
 * (imagens da página, fontes e o evento load), com um tempo mínimo para o efeito aparecer.
 */
export function Loader() {
  const [pct, setPct] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);
  const shown = useRef(0);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem('souza-loader') === '1';
      sessionStorage.setItem('souza-loader', '1');
    } catch {
      /* navegação privada: segue com o tempo normal */
    }
    const minMs = reduce ? 250 : seen ? 650 : 1500;
    const maxMs = 4500;
    const start = performance.now();
    document.documentElement.style.overflow = 'hidden';

    const imgs = Array.from(document.images).filter((i) => i.loading !== 'lazy');
    let loaded = document.readyState === 'complete';
    const onLoad = () => (loaded = true);
    window.addEventListener('load', onLoad);
    let fonts = false;
    document.fonts?.ready.then(() => (fonts = true)).catch(() => (fonts = true));

    let raf = 0;
    const tick = (now: number) => {
      const t = now - start;
      const done = imgs.filter((i) => i.complete).length;
      const assets = (done + (fonts ? 1 : 0) + (loaded ? 1 : 0)) / (imgs.length + 2);
      const time = Math.min(1, t / minMs);
      const target = Math.min(assets, time) * 100;
      // o número sobe suave em direção ao alvo, nunca volta
      shown.current = Math.max(shown.current, shown.current + (target - shown.current) * 0.12);
      if (t > maxMs) shown.current = 100;
      const v = Math.min(100, Math.round(shown.current >= 99.5 ? 100 : shown.current));
      setPct(v);
      if (v >= 100) {
        setLeaving(true);
        setReady();
        document.documentElement.style.overflow = '';
        window.setTimeout(() => setGone(true), reduce ? 200 : 900);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('load', onLoad);
      document.documentElement.style.overflow = '';
    };
  }, []);

  if (gone) return null;
  return (
    <div className={`loader ${leaving ? 'loader-out' : ''}`} role="status" aria-live="polite" aria-label={`Carregando, ${pct}%`}>
      <div className="loader-logo">
        <Logo className="h-full w-auto" title="" />
        <Logo className="loader-shine h-full w-auto" title="" solid />
      </div>
      <div className="mt-10 w-[min(16rem,60vw)]">
        <div className="h-px w-full bg-white/10">
          <div className="h-px bg-gradient-to-r from-white/20 via-white to-white/60" style={{ width: `${pct}%` }} />
        </div>
        <div className="mt-3 flex items-baseline justify-between text-[11px] uppercase tracking-[0.22em] text-ash">
          <span>Carregando</span>
          <span className="tabular text-silver">{String(pct).padStart(2, '0')}%</span>
        </div>
      </div>
    </div>
  );
}
