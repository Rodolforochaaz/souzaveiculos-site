import type { ReactNode } from 'react';

export function PageHead({ kicker, title, lead, children }: { kicker?: string; title: string; lead?: string; children?: ReactNode }) {
  return (
    <section className="stage relative overflow-hidden pb-14 pt-32 lg:pb-20 lg:pt-48">
      <div className="container-site">
        {kicker && <p className="text-sm text-ash">{kicker}</p>}
        <h1 className="display silver-text sheen mt-3 text-[clamp(2.3rem,7vw,5.6rem)] [overflow-wrap:anywhere]">{title}</h1>
        {lead && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mist">{lead}</p>}
        {children}
      </div>
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-line to-transparent" />
    </section>
  );
}
