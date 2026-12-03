import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { vid } from '../lib/media';

/** Vídeo vertical do Instagram: toca sem som quando aparece na tela; o botão liga o som */
export function Reel({ k, label, className = '', sound = true }: { k: string; label: string; className?: string; sound?: boolean }) {
  const v = vid(k);
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? el.play().catch(() => {}) : el.pause()), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  if (!v) return null;
  return (
    <div className={`relative overflow-hidden bg-graphite ${className}`}>
      <video ref={ref} src={v.src} poster={v.poster} muted={muted} loop playsInline preload="none" className="h-full w-full object-cover" aria-label={label} />
      {sound && (
        <button
          type="button"
          onClick={() => {
            const el = ref.current;
            setMuted((m) => !m);
            if (el && el.paused) el.play().catch(() => {});
          }}
          className="absolute bottom-3 right-3 flex items-center gap-2 bg-night/75 px-3 py-2 text-xs uppercase tracking-[0.12em] text-silver backdrop-blur hover:text-white"
          aria-label={muted ? 'Ativar som do vídeo' : 'Desativar som do vídeo'}
        >
          {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
          {muted ? 'Ativar som' : 'Som ligado'}
        </button>
      )}
    </div>
  );
}
