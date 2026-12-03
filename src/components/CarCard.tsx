import { Link } from 'react-router';
import { type Car, carName, shortName } from '../data/cars';
import { money } from '../lib/format';
import { carPhotos, hasPhotos } from '../lib/media';
import { Photo } from './Photo';
import { Silhouette } from './Silhouette';

/** Vitrine do carro: a foto quando existe, senão a silhueta prata no palco */
export function CarVisual({ car, className = '', priority = false, sizes }: { car: Car; className?: string; priority?: boolean; sizes?: string }) {
  const [main] = carPhotos(car);
  if (main) return <Photo image={main} alt={`${carName(car)} ${car.year}`} priority={priority} sizes={sizes} className={`h-full w-full ${className}`} />;
  return (
    <div className={`stage relative flex h-full w-full items-end justify-center overflow-hidden ${className}`}>
      <span className="pointer-events-none absolute left-1/2 top-[14%] -translate-x-1/2 whitespace-nowrap text-[clamp(2.6rem,7cqw,4.4rem)] font-light uppercase tracking-[0.12em] text-white/[0.045]">
        {car.brand}
      </span>
      <Silhouette body={car.body} className="relative mb-[6%] w-[84%]" />
    </div>
  );
}

export function CarCard({ car, priority = false }: { car: Car; priority?: boolean }) {
  const hasPhoto = carPhotos(car).length > 0;
  return (
    <article
      className="card-glow group relative [container-type:inline-size]"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
      }}
    >
      <Link to={`/estoque/${car.slug}`} className="block" aria-label={`${carName(car)} ${car.year}, ${money(car.price)}`}>
        <div className="photo-sweep relative aspect-[4/3] overflow-hidden bg-graphite">
          <CarVisual car={car} priority={priority} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]" />
          <span className="absolute left-3 top-3 border border-white/15 bg-night/70 px-2.5 py-1 text-xs tabular text-silver backdrop-blur">{car.year}</span>
          {hasPhoto && <span className="absolute right-3 top-3 bg-night/70 px-2.5 py-1 text-[11px] uppercase tracking-[0.14em] text-silver backdrop-blur">{hasPhotos(car) ? "Fotos" : "Vídeo"}</span>}
        </div>
        <div className="border-x border-b border-line bg-coal px-5 pb-5 pt-4 transition-colors duration-500 group-hover:bg-graphite">
          <p className="text-xs uppercase tracking-[0.18em] text-ash">{car.brand}</p>
          <h3 className="mt-1.5 truncate text-xl font-medium">{shortName(car)}</h3>
          <div className="mt-5 flex items-end justify-between gap-4">
            <p className="text-2xl font-light tabular">{money(car.price)}</p>
            <span className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-mist transition-colors group-hover:text-white">Ver detalhes<span aria-hidden="true" className="inline-block h-px w-4 bg-current transition-all duration-500 group-hover:w-7" /></span>
          </div>
        </div>
      </Link>
    </article>
  );
}
