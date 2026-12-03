import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';

const EASE = [0.16, 1, 0.3, 1] as const;

/** Entrada suave quando o bloco aparece na tela (uma vez só) */
export function Reveal({ children, className = '', delay = 0, y = 22 }: { children: ReactNode; className?: string; delay?: number; y?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Grade cujos itens entram em sequência */
export function Stagger({ children, className = '', step = 0.08 }: { children: ReactNode[]; className?: string; step?: number }) {
  const reduce = useReducedMotion();
  return (
    <div className={className}>
      {children.map((c, i) => (
        <motion.div
          key={i}
          initial={reduce ? false : { opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '0px 0px -8% 0px' }}
          transition={{ duration: 0.85, delay: (i % 3) * step, ease: EASE }}
        >
          {c}
        </motion.div>
      ))}
    </div>
  );
}

/** Número que sobe de 0 até o valor quando entra na tela */
export function CountUp({ to, format = (n: number) => String(n), duration = 1.8, className = '' }: { to: number; format?: (n: number) => string; duration?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const reduce = useReducedMotion();
  const [v, setV] = useState(to);
  const started = useRef(false);
  useEffect(() => {
    if (reduce) return;
    if (!started.current) setV(0);
  }, [reduce]);
  useEffect(() => {
    if (!inView || reduce || started.current) return;
    started.current = true;
    const t0 = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const p = Math.min(1, (now - t0) / (duration * 1000));
      const e = 1 - Math.pow(1 - p, 4);
      setV(Math.round(to * e));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, to, duration]);
  return (
    <span ref={ref} className={`tabular ${className}`}>
      {format(v)}
    </span>
  );
}

/** Faixa infinita: os itens passam devagar em loop e param quando o cursor está em cima */
export function Marquee({ children, className = '', seconds = 60, reverse = false }: { children: ReactNode; className?: string; seconds?: number; reverse?: boolean }) {
  return (
    <div className={`marquee group/mq ${className}`}>
      <div className={`marquee-track ${reverse ? 'marquee-reverse' : ''}`} style={{ animationDuration: `${seconds}s` }}>
        <div className="marquee-set">{children}</div>
        <div className="marquee-set" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
