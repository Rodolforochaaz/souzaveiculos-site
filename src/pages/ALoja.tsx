import { Link } from 'react-router';
import { SERVICES, SITE } from '../data/site';
import { PageHead } from '../components/PageHead';
import { Photo } from '../components/Photo';
import { Reel } from '../components/Reel';
import { img } from '../lib/media';
import { waVisit } from '../lib/whatsapp';

const PATIO = ['cerato-1', 'patio-1', 'patio-2', 'patio-3', 'patio-4', 'patio-5', 'patio-6'];

export default function ALoja() {
  const photos = PATIO.map((k) => img(k)).filter(Boolean);
  return (
    <>
      <PageHead
        kicker={`${SITE.years} anos em ${SITE.city}`}
        title="Muito mais do que vendas"
        lead="Há mais de 19 anos, a Souza Veículos vive histórias: quase duas décadas atendendo com transparência, recebendo famílias e realizando sonhos."
      />
      <section className="container-site grid grid-cols-1 items-center gap-14 py-20 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:py-28">
        <div className="space-y-6 text-lg leading-relaxed text-mist">
          <p>Cada cliente que passa por aqui deixa um pedacinho da sua trajetória, e é isso que faz a nossa história valer a pena.</p>
          <p>Credibilidade não se conquista da noite para o dia. Ela é construída com respeito, compromisso e entrega real. E é assim que a loja segue: firme, responsável e pronta para oferecer o melhor.</p>
          <p className="text-white">Na Souza Veículos, você não escolhe apenas um carro. Você escolhe confiança.</p>
        </div>
        <Reel k="reel-loja" label="Showroom da Souza Veículos" sound className="mx-auto aspect-[9/16] w-full max-w-sm border border-line" />
      </section>

      <section className="border-y border-line bg-night">
        <div className="container-site grid grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => (
            <Link key={s.key} to={s.to} className={`group border-line py-10 pr-4 ${i % 2 === 0 ? 'border-r' : 'pl-5'} ${i < 2 ? 'border-b lg:border-b-0' : ''} ${i === 1 ? 'lg:border-r' : ''} ${i > 0 ? 'lg:pl-8' : ''}`}>
              <span className="display block text-[clamp(1.5rem,2.6vw,2.2rem)] text-silver group-hover:text-white">{s.title}</span>
              <span className="mt-3 block text-sm leading-relaxed text-ash">{s.text}</span>
            </Link>
          ))}
        </div>
      </section>

      {photos.length > 0 && (
        <section className="container-site py-20 lg:py-28" aria-labelledby="patio-h">
          <h2 id="patio-h" className="display text-[clamp(1.8rem,3.6vw,2.8rem)]">Showroom e pátio</h2>
          <p className="mt-4 max-w-lg text-mist">Fotos da loja publicadas no Instagram.</p>
          <div className="mt-10 columns-2 gap-4 md:columns-3 [&>*]:mb-4">
            {photos.map((p, i) => (
              <Photo key={p!.src} image={p} alt={`Showroom da Souza Veículos, foto ${i + 1}`} sizes="(min-width: 768px) 33vw, 50vw" className="w-full break-inside-avoid border border-line" />
            ))}
          </div>
        </section>
      )}

      <section className="border-t border-line">
        <div className="container-site flex flex-col items-start justify-between gap-8 py-20 lg:flex-row lg:items-center">
          <div>
            <h2 className="display text-[clamp(1.8rem,3.6vw,2.8rem)]">Visite a loja</h2>
            <p className="mt-3 text-mist">
              {SITE.street} - {SITE.district}, {SITE.city}-{SITE.state}, CEP {SITE.cep}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={waVisit()} target="_blank" rel="noopener" className="btn btn-silver">Agendar visita</a>
            <a href={SITE.maps} target="_blank" rel="noopener" className="btn btn-line">Como chegar</a>
          </div>
        </div>
      </section>
    </>
  );
}
