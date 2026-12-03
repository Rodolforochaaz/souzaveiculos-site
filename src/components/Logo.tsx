import { useId } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { CAR_FILL, CAR_STROKE, LOGO_VIEWBOX, WORD_SOUZA, WORD_VEICULOS } from './brand-paths';

/** Prata com brilho da logo: gradiente horizontal com um ponto de luz */
function SilverStops() {
  return (
    <>
      <stop offset="0" stopColor="#9da1a7" />
      <stop offset="0.42" stopColor="#ffffff" />
      <stop offset="0.68" stopColor="#c9ccd1" />
      <stop offset="1" stopColor="#8d9096" />
    </>
  );
}

/**
 * Logo da Souza Veículos redesenhada em vetor.
 * draw: a linha do carro se desenha e o nome aparece depois (usado na abertura da home).
 */
export function Logo({ className = '', draw = false, title = 'Souza Veículos' }: { className?: string; draw?: boolean; title?: string }) {
  const id = useId().replace(/:/g, '');
  const reduce = useReducedMotion();
  const animate = draw && !reduce;
  return (
    <svg viewBox={LOGO_VIEWBOX} className={className} role="img" aria-label={title}>
      <defs>
        <linearGradient id={`s${id}`} x1="0" y1="0" x2="1" y2="0">
          <SilverStops />
        </linearGradient>
      </defs>
      {CAR_STROKE.map((s, i) => (
        <motion.path
          key={s.d}
          d={s.d}
          fill="none"
          stroke={`url(#s${id})`}
          strokeWidth={s.w}
          strokeLinecap="round"
          initial={animate ? { pathLength: 0, opacity: 0 } : false}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.6, delay: 0.2 + i * 0.25, ease: [0.16, 1, 0.3, 1] }}
        />
      ))}
      {CAR_FILL.map((d) => (
        <motion.path
          key={d}
          d={d}
          fill={`url(#s${id})`}
          initial={animate ? { opacity: 0, scaleX: 0.2 } : false}
          animate={{ opacity: 1, scaleX: 1 }}
          style={{ transformOrigin: '20% 50%' }}
          transition={{ duration: 1.2, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
        />
      ))}
      <motion.g initial={animate ? { opacity: 0, y: 3 } : false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.5 }}>
        <path d={WORD_SOUZA} fill={`url(#s${id})`} />
        <path d={WORD_VEICULOS} fill={`url(#s${id})`} />
      </motion.g>
    </svg>
  );
}
