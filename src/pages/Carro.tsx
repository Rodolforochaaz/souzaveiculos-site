import { CountUp } from '../components/Motion';
import { useRef, useState } from 'react';
import { Link, useParams } from 'react-router';
import { CARS, carName, findCar, shortName } from '../data/cars';
import { CarCard, CarVisual } from '../components/CarCard';
import { Photo } from '../components/Photo';
import { Reel } from '../components/Reel';
import { Silhouette } from '../components/Silhouette';
import { carPhotos } from '../lib/media';
import { money } from '../lib/format';
import { wa, waCar, waVisit } from '../lib/whatsapp';
import NotFound from './NotFound';

export default function Carro() {
  const { slug = '' } = useParams();
  const car = findCar(slug);
  const [idx, setIdx] = useState(0);
  const rail = useRef<HTMLDivElement>(null);
  if (!car) return <NotFound />;
  const photos = carPhotos(car);
  const hasVideo = Boolean(car.video);
  const portrait = photos.length > 0 && photos[0].h > photos[0].w;
  const others = CARS.filter((c) => c.slug !== car.slug)
    .sort((a, b) => Number(b.body === car.body) - Number(a.body === car.body) || Math.abs(a.price - car.price) - Math.abs(b.price - car.price))
    .slice(0, 3);

  const go = (i: number) => {
    setIdx(i);
    const el = rail.current;
    if (el) el.scrollTo({ left: el.clientWidth * i, behavior: 'smooth' });
  };
  const specs: [string, string][] = [
    ['Marca', car.brand],
    ['Modelo', car.model],
    ...(car.version ? ([['Versão', car.version]] as [string, string][]) : []),
    ['Ano', car.year],
    ...(car.body ? ([['Carroceria', car.body]] as [string, string][]) : []),
  ];

  return (
    <>
      <div className="stage pt-24 lg:pt-36">
        <div className="container-site">
          <nav aria-label="Caminho" className="text-sm text-ash">
            <Link to="/estoque" className="hover:text-white">Estoque</Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <span className="text-mist">{shortName(car)}</span>
          </nav>
        </div>

        <section className="container-site grid grid-cols-1 gap-10 pb-20 pt-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-16">
          <div className="min-w-0">
            {photos.length > 1 ? (
              <>
                <div className="relative">
                  <div
                    ref={rail}
                    className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto border border-line bg-graphite"
                    onScroll={(e) => {
                      const el = e.currentTarget;
                      const i = Math.round(el.scrollLeft / el.clientWidth);
                      if (i !== idx) setIdx(i);
                    }}
                  >
                    {photos.map((p, i) => (
                      <div key={p.src} className="w-full shrink-0 snap-center">
                        <Photo image={p} alt={`${carName(car)} ${car.year}, foto ${i + 1}`} priority={i === 0} sizes="(min-width: 1024px) 55vw, 100vw" className={`w-full ${portrait ? 'aspect-[4/5]' : 'aspect-[4/5] sm:aspect-[4/3]'}`} />
                      </div>
                    ))}
                  </div>
                  <span className="absolute bottom-3 right-3 bg-night/75 px-2.5 py-1 text-xs tabular text-silver backdrop-blur">
                    {idx + 1} / {photos.length}
                  </span>
                </div>
                <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto">
                  {photos.map((p, i) => (
                    <button
                      key={p.src}
                      type="button"
                      onClick={() => go(i)}
                      aria-label={`Ver foto ${i + 1}`}
                      aria-current={i === idx}
                      className={`relative w-20 shrink-0 overflow-hidden border sm:w-24 ${i === idx ? 'border-silver' : 'border-transparent opacity-60 hover:opacity-100'}`}
                    >
                      <Photo image={p} alt="" sizes="96px" className="aspect-square w-full" />
                    </button>
                  ))}
                </div>
                {hasVideo && (
                  <div className="mt-6 grid grid-cols-[minmax(0,14rem)_1fr] items-end gap-5">
                    <Reel k={car.video!} label={`Vídeo do ${carName(car)} ${car.year}`} className="aspect-[9/16] border border-line" />
                    <p className="text-sm text-mist">Vídeo do carro, publicado pela loja.</p>
                  </div>
                )}
              </>
            ) : hasVideo ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)]">
                <Reel k={car.video!} label={`Vídeo do ${carName(car)} ${car.year}`} className="aspect-[9/16] border border-line" />
                <div className="stage flex flex-col justify-end gap-6 border border-line p-6 text-mist">
                  <Silhouette body={car.body} className="w-full" />
                  <p>Vídeo publicado pela loja no Instagram.</p>
                  {car.instagram && (
                    <a href={car.instagram} target="_blank" rel="noopener" className="mt-3 text-white underline-offset-4 hover:underline">
                      Ver no Instagram
                    </a>
                  )}
                </div>
              </div>
            ) : (
              <div className="relative">
                <div className="aspect-[4/3] border border-line [container-type:inline-size]">
                  <CarVisual car={car} />
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border border-line bg-coal px-5 py-4">
                  <p className="text-sm text-mist">As fotos e o vídeo deste carro a equipe envia pelo WhatsApp.</p>
                  <a
                    href={wa(`Olá, Souza Veículos! Podem me mandar fotos e vídeo do ${carName(car)} ${car.year}?`)}
                    target="_blank"
                    rel="noopener"
                    className="text-sm uppercase tracking-[0.12em] text-white underline-offset-4 hover:underline"
                  >
                    Pedir fotos
                  </a>
                </div>
              </div>
            )}
          </div>

          <div className="min-w-0 lg:pt-2">
            <p className="text-sm uppercase tracking-[0.2em] text-ash">{car.brand}</p>
            <h1 className="display silver-text mt-3 text-[clamp(2.4rem,5vw,4rem)]">{car.model}</h1>
            <p className="mt-2 text-xl font-light text-mist">
              {[car.version, car.year].filter(Boolean).join(' ')}
            </p>
            <div className="mt-8 border-y border-line py-6">
              <p className="text-xs uppercase tracking-[0.18em] text-ash">Preço à vista</p>
              <p className="mt-1 text-[clamp(2.4rem,5vw,3.4rem)] font-light tabular">
                <CountUp key={car.slug} to={car.price} duration={1.3} format={money} />
              </p>
            </div>
            {car.notes && car.notes.length > 0 && (
              <ul className="mt-6 flex flex-wrap gap-2">
                {car.notes.map((n) => (
                  <li key={n} className="border border-line px-3 py-1.5 text-sm text-silver">
                    {n}
                  </li>
                ))}
              </ul>
            )}
            <dl className="mt-6 divide-y divide-line border-b border-line">
              {specs.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-6 py-3 text-sm">
                  <dt className="text-ash">{k}</dt>
                  <dd className="text-right">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 grid grid-cols-1 gap-3">
              <a href={waCar(car)} target="_blank" rel="noopener" className="btn btn-silver">
                Tenho interesse
              </a>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Link to={`/financiamento?c=${car.slug}`} className="btn btn-line">
                  Simular financiamento
                </Link>
                <Link to={`/avaliacao?tipo=trocar&c=${car.slug}`} className="btn btn-line">
                  Dar meu carro na troca
                </Link>
              </div>
              <a href={waVisit(car)} target="_blank" rel="noopener" className="py-2 text-center text-sm text-mist underline-offset-4 hover:text-white hover:underline">
                Agendar visita para ver este carro
              </a>
            </div>
          </div>
        </section>
      </div>

      <section className="border-t border-line">
        <div className="container-site py-20 lg:py-24">
          <h2 className="display text-[clamp(1.8rem,3.6vw,2.8rem)]">Você também pode gostar</h2>
          <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((c) => (
              <CarCard key={c.slug} car={c} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
