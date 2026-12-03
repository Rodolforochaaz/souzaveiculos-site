import { Link } from 'react-router';
import { Logo } from '../components/Logo';
import { Silhouette } from '../components/Silhouette';
import { CARS } from '../data/cars';
import { SITE } from '../data/site';
import { waGeneral } from '../lib/whatsapp';

export default function Links() {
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
          {links.map((l) => {
            const cls = `block px-5 py-4 transition-colors ${l.main ? 'btn-silver' : 'border border-line bg-night/70 hover:border-mist'}`;
            const body = (
              <>
                <span className={`block text-sm font-medium uppercase tracking-[0.12em] ${l.main ? 'text-night' : ''}`}>{l.label}</span>
                <span className={`mt-0.5 block text-sm ${l.main ? 'text-night/70' : 'text-ash'}`}>{l.sub}</span>
              </>
            );
            return (
              <li key={l.label}>
                {l.ext ? (
                  <a href={l.href} target="_blank" rel="noopener" className={cls}>{body}</a>
                ) : (
                  <Link to={l.href} className={cls}>{body}</Link>
                )}
              </li>
            );
          })}
        </ul>
        <Silhouette body="SUV" className="mx-auto mt-12 w-56 opacity-60" />
        <p className="mt-8 text-center text-xs text-ash">
          Desenvolvido por{' '}
          <a href={SITE.avory} target="_blank" rel="noopener" className="font-medium text-mist hover:text-white">Avory</a>
        </p>
      </div>
    </main>
  );
}
