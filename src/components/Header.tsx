import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { Menu, X, MapPin, Phone } from 'lucide-react';
import { Logo } from './Logo';
import { SITE } from '../data/site';
import { waGeneral } from '../lib/whatsapp';

export const NAV = [
  { to: '/estoque', label: 'Estoque' },
  { to: '/financiamento', label: 'Financiamento' },
  { to: '/avaliacao', label: 'Venda ou troque' },
  { to: '/a-loja', label: 'A loja' },
  { to: '/contato', label: 'Contato' },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [prog, setProg] = useState(0);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const on = () => {
      setSolid(window.scrollY > 30);
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setProg(h > 0 ? Math.min(1, window.scrollY / h) : 0);
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${solid || open ? 'bg-night/92 shadow-[0_1px_0_#303237] backdrop-blur-md' : 'bg-gradient-to-b from-night/85 to-transparent'}`}>
      <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left bg-gradient-to-r from-white/0 via-white/70 to-white" style={{ transform: `scaleX(${prog})`, opacity: solid ? 1 : 0 }} />
      <div className={`hidden border-b border-line/60 transition-all duration-500 lg:block ${solid ? 'h-0 overflow-hidden border-transparent opacity-0' : 'h-9 opacity-100'}`}>
        <div className="container-site flex h-9 items-center justify-between text-[13px] text-ash">
          <a href={SITE.maps} target="_blank" rel="noopener" className="flex items-center gap-2 hover:text-white">
            <MapPin size={13} /> {SITE.street}, {SITE.city}
          </a>
          <div className="flex items-center gap-6">
            <span>{SITE.years} anos comprando, vendendo, trocando e financiando</span>
            <a href={`tel:+${SITE.phone}`} className="flex items-center gap-2 hover:text-white tabular">
              <Phone size={13} /> {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
      <div className="container-site flex h-16 items-center justify-between gap-6 lg:h-20">
        <Link to="/" aria-label="Souza Veículos, página inicial" className="shrink-0">
          <Logo className="h-9 w-auto lg:h-11" title="" />
        </Link>
        <nav className="hidden items-center gap-8 xl:flex 2xl:gap-10" aria-label="Principal">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={({ isActive }) =>
                `relative whitespace-nowrap py-2 text-[13px] font-medium uppercase tracking-[0.14em] transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-silver after:transition-transform after:duration-500 ${isActive ? 'text-white after:scale-x-100' : 'text-mist after:scale-x-0 hover:text-white hover:after:scale-x-100'}`
              }
            >
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={waGeneral()} target="_blank" rel="noopener" className="btn btn-silver hidden min-h-11 whitespace-nowrap px-5 text-[12px] sm:inline-flex">
            Falar com vendedor
          </a>
          <button
            type="button"
            className="grid size-11 place-items-center border border-line xl:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="menu-mobile" className="h-[calc(100dvh-4rem)] overflow-y-auto lg:h-[calc(100dvh-5rem)] border-t border-line bg-night xl:hidden" aria-label="Menu">
          <ul className="container-site py-6">
            {NAV.map((n) => (
              <li key={n.to}>
                <NavLink to={n.to} className={({ isActive }) => `display flex border-b border-line py-5 text-2xl ${isActive ? 'text-white' : 'text-mist'}`}>
                  {n.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="container-site space-y-3 pb-10">
            <a href={waGeneral()} target="_blank" rel="noopener" className="btn btn-silver w-full">
              Falar com vendedor
            </a>
            <a href={SITE.maps} target="_blank" rel="noopener" className="block text-sm text-ash">
              {SITE.street}, {SITE.district}, {SITE.city}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
