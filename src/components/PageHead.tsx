import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useReady } from '../lib/ready';

export function PageHead({ kicker, title, lead, children }: { kicker?: string; title: string; lead?: string; children?: ReactNode }) {
  const ready = useReady();
  const reduce = useReducedMotion();
  const enter = (delay: number) => ({
    initial: reduce ? false : ({ opacity: 0, y: 16 } as const),
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] as const },
  });
  return (
    <section className="stage relative overflow-hidden pb-14 pt-32 lg:pb-20 lg:pt-48">
      <div className="container-site">
        {kicker && (
          <motion.p className="text-sm text-ash" {...enter(0.05)}>
            {kicker}
          </motion.p>
        )}
        <motion.h1 className={`display silver-text mt-3 text-[clamp(2.3rem,7vw,5.6rem)] [overflow-wrap:anywhere] ${ready ? 'sheen' : ''}`} {...enter(0.12)}>
          {title}
        </motion.h1>
        {lead && (
          <motion.p className="mt-6 max-w-2xl text-lg leading-relaxed text-mist" {...enter(0.25)}>
            {lead}
          </motion.p>
        )}
        {children && <motion.div {...enter(0.35)}>{children}</motion.div>}
      </div>
      <motion.div
        className="absolute inset-x-0 bottom-0 h-px origin-center bg-gradient-to-r from-transparent via-silver/50 to-transparent"
        initial={reduce ? false : { scaleX: 0 }}
        animate={ready ? { scaleX: 1 } : undefined}
        transition={{ duration: 1.4, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      />
    </section>
  );
}
