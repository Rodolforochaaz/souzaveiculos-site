import { Link } from 'react-router';
import { Logo } from '../components/Logo';
import { motion, useReducedMotion } from 'motion/react';
import { Marquee } from '../components/Motion';
import { Photo } from '../components/Photo';
import { CARS, shortName } from '../data/cars';
import { carPhotos, hasPhotos } from '../lib/media';
import { money } from '../lib/format';
import { useReady } from '../lib/ready';
import { SITE } from '../data/site';
import { waGeneral } from '../lib/whatsapp';

export default function Links() {
  const ready = useReady();
  const reduce = useReducedMotion();
  const strip = CARS.filter(hasPhotos).slice(0, 14);
  const links = [
    { href: '/estoque', label: 'Ver estoque', sub: `${CARS.length} seminovos com preço à vista`, main: true },
    { href: waGeneral(), label: 'Falar com vendedor', sub: `WhatsApp ${SITE.phoneDisplay}`, ext: true },
    { href: '/financiamento', label: 'Simular financiamento', sub: 'Escolha carro, entrada e prazo' },
    { href: '/avaliacao', label: 'Vender ou trocar meu carro', sub: 'Mensagem pronta para a equipe' },
    { href: SITE.maps, label: 'Como chegar', sub: `${SITE.street}, ${SITE.city}`, ext: true },
    { href: SITE.instagram, label: 'Instagram', sub: SITE.instagramHandle, ext: true },
  ];
  return (
    <main className="stage relative min-h-svh overflow-hidden px-5 py-14">
      <div className="relative mx-auto max-w-md">
        <Logo draw className="mx-auto w-64" />
        <p className="mt-6 text-center text-sm uppercase tracking-[0.2em] text-mist">Compra, vende, troca e financia</p>
        <p className="mt-2 text-center text-ash">{SITE.years} anos de experiência em {SITE.city}</p>
        <ul className="mt-10 space-y-3">
          {links.map((l, i) => {
            const cls = `block px-5 py-4 transition-colors ${l.main ? 'btn-silver' : 'border border-line bg-night/70 hover:border-mist'}`;
            const body = (
              <>
                <span className={`block text-sm font-medium uppercase tracking-[0.12em] ${l.main ? 'text-night' : ''}`}>{l.label}</span>
                <span className={`mt-0.5 block text-sm ${l.main ? 'text-night/70' : 'text-ash'}`}>{l.sub}</span>
              </>
            );
            return (
              <motion.li
                key={l.label}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={ready ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: 0.7, delay: 0.9 + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              >
                {l.ext ? (
                  <a href={l.href} target="_blank" rel="noopener" className={cls}>{body}</a>
                ) : (
                  <Link to={l.href} className={cls}>{body}</Link>
                )}
              </motion.li>
            );
          })}
        </ul>
      </div>
      <div className="relative -mx-5 mt-12">
        <Marquee seconds={50}>
          {strip.map((c) => {
            const [p] = carPhotos(c);
            return (
              <Link key={c.slug} to={`/estoque/${c.slug}`} className="mr-3 block w-40 shrink-0 border border-line bg-coal">
                <Photo image={p} alt={`${shortName(c)} ${c.year}`} sizes="10rem" className="aspect-[4/3] w-full" />
                <span className="block truncate px-3 pt-2 text-sm">{shortName(c)} {c.year}</span>
                <span className="block px-3 pb-2 text-xs tabular text-ash">{money(c.price)}</span>
              </Link>
            );
          })}
        </Marquee>
      </div>
      <div className="relative mx-auto max-w-md">
        <p className="mt-8 text-center text-xs text-ash">
          Desenvolvido por{' '}
          <a href={SITE.avory} target="_blank" rel="noopener" className="font-medium text-mist hover:text-white">Avory</a>
        </p>
      </div>
    </main>
  );
}
