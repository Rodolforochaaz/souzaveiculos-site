import { Link } from 'react-router';
import { Logo } from './Logo';
import { SITE } from '../data/site';
import { waGeneral } from '../lib/whatsapp';

export function Footer() {
  return (
    <footer className="border-t border-line bg-night">
      <div className="container-site grid grid-cols-1 gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <Logo className="h-14 w-auto" />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-ash">
            Há {SITE.years} anos comprando, vendendo, trocando e financiando carros em {SITE.city}. Confiabilidade e qualidade.
          </p>
        </div>
        <div>
          <h2 className="text-xs font-medium uppercase tracking-[0.18em] text-silver">Veículos</h2>
          <ul className="mt-5 space-y-3 text-sm text-ash">
            <li><Link className="hover:text-white" to="/estoque">Estoque completo</Link></li>
            <li><Link className="hover:text-white" to="/comparar">Comparar carros</Link></li>
            <li><Link className="hover:text-white" to="/financiamento">Financiamento</Link></li>
            <li><Link className="hover:text-white" to="/avaliacao">Venda ou troque seu carro</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="text-xs font-medium uppercase tracking-[0.18em] text-silver">Atendimento</h2>
          <ul className="mt-5 space-y-3 text-sm text-ash">
            <li><a className="hover:text-white tabular" href={waGeneral()} target="_blank" rel="noopener">WhatsApp {SITE.phoneDisplay}</a></li>
            <li><a className="hover:text-white" href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            <li><a className="hover:text-white" href={SITE.instagram} target="_blank" rel="noopener">Instagram {SITE.instagramHandle}</a></li>
          </ul>
        </div>
        <div>
          <h2 className="text-xs font-medium uppercase tracking-[0.18em] text-silver">Loja</h2>
          <address className="mt-5 text-sm not-italic leading-relaxed text-ash">
            {SITE.street}
            <br />
            {SITE.district}, {SITE.city}-{SITE.state}
            <br />
            CEP {SITE.cep}
          </address>
          <a href={SITE.maps} target="_blank" rel="noopener" className="mt-3 inline-block text-sm text-white underline-offset-4 hover:underline">
            Abrir no mapa
          </a>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="container-site flex flex-col gap-3 py-6 text-xs text-ash sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date(__BUILD_TIME__).getFullYear()} Souza Veículos. Preços à vista sujeitos a confirmação.{' '}
            <Link to="/privacidade" className="hover:text-white">Privacidade</Link>{'  '}
            <Link to="/termos" className="ml-3 hover:text-white">Termos</Link>
            <Link to="/cookies" className="ml-3 hover:text-white">Cookies</Link>
          </p>
          <p>
            Desenvolvido por{' '}
            <a href={SITE.avory} target="_blank" rel="noopener" className="font-medium text-mist underline-offset-4 hover:text-white hover:underline">
              Avory
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
