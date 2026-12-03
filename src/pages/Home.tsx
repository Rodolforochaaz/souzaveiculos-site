import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { motion, useReducedMotion } from 'motion/react';
import { BODIES, BRANDS, CARS, MIN_PRICE, carName, findCar, shortName, type Body, type Car } from '../data/cars';
import { SERVICES, SITE } from '../data/site';
import { CarCard } from '../components/CarCard';
import { Silhouette } from '../components/Silhouette';
import { Photo } from '../components/Photo';
import { Reel } from '../components/Reel';
import { CAR_FILL, CAR_STROKE } from '../components/brand-paths';
import { carPhotos, hasPhotos, img } from '../lib/media';
import { useReady } from '../lib/ready';
import { CountUp, Marquee, Reveal, Stagger } from '../components/Motion';
import { money } from '../lib/format';
import { waGeneral, waVisit } from '../lib/whatsapp';

const PRICE_STEPS = [30000, 40000, 50000, 60000, 80000, 100000];
export const PLURAL: Record<Body, string> = {
  Hatch: 'hatches',
  Sedã: 'sedãs',
  SUV: 'SUVs',
  Picape: 'picapes',
  Utilitário: 'utilitários',
  Monovolume: 'monovolumes',
  Perua: 'peruas',
};
const FEATURED = ['renault-kardian-2025', 'volkswagen-saveiro-cross-2022', 'kia-cerato-2013', 'honda-hr-v-2016', 'fiat-cronos-drive-2024', 'honda-fit-2013'];

/** A linha do carro da logo, gigante, se desenhando atrás do título */
function HeroLine() {
  const reduce = useReducedMotion();
  const ready = useReady();
  return (
    <svg
      viewBox="4 0 147 35"
      className="pointer-events-none absolute -right-[30%] top-[10%] w-[150%] opacity-[0.2] lg:-right-[6%] lg:top-[12%] lg:w-[86%]"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="heroline" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.35" stopColor="#ffffff" />
          <stop offset="1" stopColor="#9da1a7" />
        </linearGradient>
      </defs>
      {CAR_STROKE.map((s, i) => (
        <motion.path
          key={s.d}
          d={s.d}
          fill="none"
          stroke="url(#heroline)"
          strokeWidth={s.w * 0.5}
          strokeLinecap="round"
          initial={reduce ? false : { pathLength: 0 }}
          animate={ready ? { pathLength: 1 } : undefined}
          transition={{ duration: 2.2, delay: 0.15 + i * 0.3, ease: [0.16, 1, 0.3, 1] }}
        />
      ))}
      {CAR_FILL.map((d) => (
        <motion.path key={d} d={d} fill="url(#heroline)" initial={reduce ? false : { opacity: 0 }} animate={ready ? { opacity: 0.9 } : undefined} transition={{ duration: 1.6, delay: 1.2 }} />
      ))}
    </svg>
  );
}

function SearchPanel() {
  const nav = useNavigate();
  const [brand, setBrand] = useState('');
  const [body, setBody] = useState('');
  const [max, setMax] = useState('');
  const count = useMemo(
    () => CARS.filter((c) => (!brand || c.brand === brand) && (!body || c.body === body) && (!max || c.price <= Number(max))).length,
    [brand, body, max],
  );
  const go = () => {
    const p = new URLSearchParams();
    if (brand) p.set('marca', brand);
    if (body) p.set('tipo', body);
    if (max) p.set('ate', max);
    const q = p.toString();
    nav(`/estoque${q ? `?${q}` : ''}`);
  };
  const cell = 'bg-night/90 px-4 py-3 backdrop-blur';
  const lab = 'block text-[11px] uppercase tracking-[0.18em] text-ash';
  const sel = 'mt-1 w-full cursor-pointer bg-transparent py-1 text-white outline-none';
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        go();
      }}
      className="grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-3 lg:grid-cols-[1fr_1fr_1fr_auto]"
      aria-label="Buscar no estoque"
    >
      <label className={cell}>
        <span className={lab}>Marca</span>
        <select value={brand} onChange={(e) => setBrand(e.target.value)} className={sel}>
          <option value="" className="bg-night">Todas</option>
          {BRANDS.map((b) => (
            <option key={b} value={b} className="bg-night">{b}</option>
          ))}
        </select>
      </label>
      <label className={cell}>
        <span className={lab}>Tipo</span>
        <select value={body} onChange={(e) => setBody(e.target.value)} className={sel}>
          <option value="" className="bg-night">Todos</option>
          {BODIES.filter((b) => CARS.some((c) => c.body === b)).map((b) => (
            <option key={b} value={b} className="bg-night">{b}</option>
          ))}
        </select>
      </label>
      <label className={cell}>
        <span className={lab}>Preço até</span>
        <select value={max} onChange={(e) => setMax(e.target.value)} className={`${sel} tabular`}>
          <option value="" className="bg-night">Qualquer valor</option>
          {PRICE_STEPS.map((v) => (
            <option key={v} value={v} className="bg-night">{money(v)}</option>
          ))}
        </select>
      </label>
      <button type="submit" className="btn btn-silver min-h-14 rounded-none sm:col-span-3 lg:col-span-1 lg:px-8" disabled={count === 0}>
        {count === 0 ? 'Nenhum carro' : `Ver ${count} ${count === 1 ? 'carro' : 'carros'}`}
      </button>
    </form>
  );
}

function Hero() {
  const reduce = useReducedMotion();
  const ready = useReady();
  const on = <T,>(v: T) => (ready ? v : undefined);
  const showroom = img('cerato-1');
  return (
    <section className="stage relative isolate overflow-hidden pt-16 lg:pt-28">
      <HeroLine />
      <div className="container-site relative grid min-h-[calc(100svh-4rem)] grid-cols-1 items-center gap-12 pb-12 pt-14 lg:min-h-[calc(100svh-7rem)] lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:gap-16 lg:pb-16 lg:pt-6">
        <div className="min-w-0">
          <motion.p
            className="text-sm uppercase tracking-[0.22em] text-mist"
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={on({ opacity: 1, y: 0 })}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            Há {SITE.years} anos em {SITE.city}
          </motion.p>
          <h1 className={`display silver-text mt-5 text-[clamp(2.2rem,4.7vw,4.5rem)] ${ready ? 'sheen' : ''}`}>
            Você não escolhe só um carro. Escolhe confiança.
          </h1>
          <motion.p
            className="mt-7 max-w-xl text-lg leading-relaxed text-mist"
            initial={reduce ? false : { opacity: 0 }}
            animate={on({ opacity: 1 })}
            transition={{ duration: 1, delay: 0.8 }}
          >
            Seminovos com preço à vista, financiamento e o seu carro aceito na troca, com o atendimento de quem recebe famílias há quase duas décadas.
          </motion.p>
          <motion.div className="mt-10" initial={reduce ? false : { opacity: 0, y: 12 }} animate={on({ opacity: 1, y: 0 })} transition={{ duration: 0.9, delay: 1.05 }}>
            <SearchPanel />
          </motion.div>
        </div>
        <motion.figure
          className="relative hidden lg:block"
          initial={reduce ? false : { opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
          animate={on({ opacity: 1, clipPath: 'inset(0 0 0% 0)' })}
          transition={{ duration: 1.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="relative aspect-[3/4] overflow-hidden border border-line">
            <div className="kenburns h-full w-full">
              <Photo image={showroom} alt="Showroom da Souza Veículos em Guarulhos" priority sizes="32vw" className="h-full w-full" />
            </div>
            <span className="absolute left-4 top-4 flex items-center gap-2 bg-night/75 px-3 py-1.5 text-[11px] uppercase tracking-[0.16em] text-silver backdrop-blur">
              <span className="pulse-dot size-1.5 rounded-full bg-white" aria-hidden="true" />
              {CARS.length} carros no pátio
            </span>
            <div className="absolute inset-0 bg-gradient-to-t from-night/70 via-transparent to-transparent" />
          </div>
          <figcaption className="mt-3 flex items-start justify-between gap-4 text-xs uppercase tracking-[0.16em] text-ash">
            <span>Showroom</span>
            <span className="text-right">
              {SITE.district}, {SITE.city}
            </span>
          </figcaption>
        </motion.figure>
      </div>
    </section>
  );
}


/** Números da loja, contando quando aparecem */
function Numbers() {
  const items = [
    { n: SITE.years, label: 'anos no mercado de Guarulhos' },
    { n: CARS.length, label: 'carros no estoque agora' },
    { n: BRANDS.length, label: 'marcas diferentes no pátio' },
    { n: MIN_PRICE, label: 'o mais em conta, à vista', money: true },
  ];
  return (
    <section className="border-t border-line bg-night" aria-label="A loja em números">
      <div className="container-site grid grid-cols-2 lg:grid-cols-4">
        {items.map((it, i) => (
          <Reveal
            key={it.label}
            delay={i * 0.08}
            className={`border-line py-10 lg:py-14 ${i % 2 === 0 ? 'border-r pr-4' : 'pl-5'} ${i < 2 ? 'border-b lg:border-b-0' : ''} ${i === 1 ? 'lg:border-r lg:pr-4' : ''} ${i >= 1 ? 'lg:pl-8' : ''}`}
          >
            <p className="display silver-text text-[clamp(2.2rem,5vw,4rem)] leading-none">
              {it.money ? (
                <>
                  <span className="mr-1 text-[0.45em] align-top text-mist">R$</span>
                  <CountUp to={it.n} format={(v) => v.toLocaleString('pt-BR')} />
                </>
              ) : (
                <CountUp to={it.n} />
              )}
            </p>
            <p className="mt-4 max-w-[14rem] text-sm leading-relaxed text-ash">{it.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/** Faixa de carros passando em loop, cada um leva para a página dele */
function Patio() {
  const withPhotos = CARS.filter(hasPhotos);
  const half = Math.ceil(withPhotos.length / 2);
  const rows = [withPhotos.slice(0, half), withPhotos.slice(half)];
  return (
    <section className="overflow-hidden border-t border-line py-20 lg:py-28" aria-labelledby="patio-h">
      <Reveal className="container-site flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="flex items-center gap-2 text-sm uppercase tracking-[0.2em] text-mist">
            <span className="pulse-dot size-1.5 rounded-full bg-white" aria-hidden="true" /> Fotos do pátio
          </p>
          <h2 id="patio-h" className="display mt-4 text-[clamp(2rem,4.6vw,3.8rem)]">
            Passe o olho no estoque
          </h2>
        </div>
        <p className="max-w-md text-mist">Toque em qualquer carro para ver as fotos, o preço e simular o financiamento.</p>
      </Reveal>
      <div className="mt-12 space-y-4">
        {rows.map((row, r) => (
          <Marquee key={r} seconds={row.length * 5.5} reverse={r === 1}>
            {row.map((c) => {
              const [p] = carPhotos(c);
              return (
                <Link
                  key={c.slug}
                  to={`/estoque/${c.slug}`}
                  className="group relative mr-4 block w-[15rem] shrink-0 overflow-hidden border border-line bg-coal sm:w-[18rem]"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <Photo image={p} alt={`${carName(c)} ${c.year}`} sizes="18rem" className="h-full w-full transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.06]" />
                  </div>
                  <div className="flex items-end justify-between gap-3 px-4 py-3">
                    <span className="min-w-0">
                      <span className="block text-[11px] uppercase tracking-[0.16em] text-ash">{c.brand} · {c.year}</span>
                      <span className="mt-0.5 block truncate">{shortName(c)}</span>
                    </span>
                    <span className="shrink-0 tabular text-silver">{money(c.price)}</span>
                  </div>
                </Link>
              );
            })}
          </Marquee>
        ))}
      </div>
    </section>
  );
}

/** O elemento da marca: um palco em que a silhueta prata muda de carroceria conforme o tipo escolhido */
function Showroom() {
  const types = BODIES.filter((b) => CARS.some((c) => c.body === b));
  const [sel, setSel] = useState<Body>('Sedã');
  const list = CARS.filter((c) => c.body === sel).sort((a, b) => a.price - b.price);
  const min = list[0]?.price ?? 0;
  const max = list[list.length - 1]?.price ?? 0;
  return (
    <section className="border-y border-line bg-night" aria-labelledby="showroom-h">
      <div className="container-site py-24 lg:py-32">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 id="showroom-h" className="display text-[clamp(2rem,4.6vw,3.8rem)]">
            Escolha pelo tipo
          </h2>
          <p className="max-w-md text-mist">Toque em um tipo de carroceria e veja quantos temos, a faixa de preço e os mais em conta.</p>
        </Reveal>
        <div className="relative">
          <div
            className="no-scrollbar -mx-[clamp(1.1rem,4vw,2.75rem)] mt-10 flex gap-1 overflow-x-auto px-[clamp(1.1rem,4vw,2.75rem)]"
            role="tablist"
            aria-label="Tipos de carroceria"
          >
            {types.map((t) => {
              const n = CARS.filter((c) => c.body === t).length;
              return (
                <button
                  key={t}
                  type="button"
                  role="tab"
                  aria-selected={sel === t}
                  onClick={() => setSel(t)}
                  className={`shrink-0 border-b-2 px-5 py-4 text-left transition-colors ${sel === t ? 'border-silver text-white' : 'border-line text-ash hover:text-white'}`}
                >
                  <span className="block text-sm uppercase tracking-[0.14em]">{t}</span>
                  <span className="mt-0.5 block text-xs tabular text-ash">
                    {n} {n === 1 ? 'carro' : 'carros'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
        <div className="mt-2 grid grid-cols-1 gap-px bg-line lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <div className="stage relative flex min-h-[17rem] items-end justify-center overflow-hidden px-6 pb-10 pt-16 lg:min-h-[28rem]">
            <span className="pointer-events-none absolute left-1/2 top-8 -translate-x-1/2 whitespace-nowrap text-[clamp(3rem,11vw,9rem)] font-light uppercase leading-none tracking-[0.1em] text-white/[0.045]">
              {sel}
            </span>
            <Silhouette body={sel} className="relative w-full max-w-[44rem]" />
          </div>
          <div className="flex flex-col bg-coal p-6 lg:p-10" aria-live="polite">
            <p className="text-sm text-ash">
              {list.length} {list.length === 1 ? 'opção' : 'opções'} de {PLURAL[sel]}
            </p>
            <p className="mt-2 text-2xl font-light tabular xl:text-3xl">
              {list.length > 1 ? (
                <>
                  <span className="whitespace-nowrap">{money(min)}</span> <span className="text-ash">a</span>{' '}
                  <span className="whitespace-nowrap">{money(max)}</span>
                </>
              ) : (
                <span className="whitespace-nowrap">{money(min)}</span>
              )}
            </p>
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {list.slice(0, 4).map((c) => (
                <li key={c.slug}>
                  <Link to={`/estoque/${c.slug}`} className="flex items-center justify-between gap-4 py-3.5 transition-colors hover:text-white">
                    <span className="min-w-0 truncate">
                      <span className="text-ash">{c.brand} </span>
                      {shortName(c)} <span className="tabular text-ash">{c.year}</span>
                    </span>
                    <span className="shrink-0 tabular text-mist">{money(c.price)}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link to={`/estoque?tipo=${encodeURIComponent(sel)}`} className="btn btn-line mt-8 self-start lg:mt-auto">
              Ver todos os {PLURAL[sel]}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

const MotionLink = motion.create(Link);

export default function Home() {
  const reduceAll = useReducedMotion();
  const featured = FEATURED.map((s) => findCar(s)).filter((c): c is Car => Boolean(c));
  return (
    <>
      <Hero />
      <Numbers />

      <section className="border-t border-line" aria-label="Serviços">
        <div className="container-site grid grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((s, i) => (
            <MotionLink
              initial={reduceAll ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 0.8, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              key={s.key}
              to={s.to}
              className={`group border-line py-8 pr-4 lg:py-12 lg:pr-8 ${i % 2 === 0 ? 'border-r' : 'pl-5'} ${i < 2 ? 'border-b lg:border-b-0' : ''} ${i === 1 ? 'lg:border-r' : ''} ${i === 2 ? 'lg:pl-8' : ''} ${i === 1 || i === 3 ? 'lg:pl-8' : ''}`}
            >
              <span className="display block text-[clamp(1.5rem,3vw,2.6rem)] text-silver transition-colors group-hover:text-white">{s.title}</span>
              <span className="mt-3 block max-w-[17rem] text-sm leading-relaxed text-ash">{s.text}</span>
            </MotionLink>
          ))}
        </div>
      </section>

      <Patio />

      <Showroom />

      <section className="container-site py-24 lg:py-32" aria-labelledby="dest-h">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 id="dest-h" className="display text-[clamp(2rem,4.6vw,3.8rem)]">
              Em destaque
            </h2>
            <p className="mt-4 max-w-lg text-mist">Alguns dos {CARS.length} carros do estoque, com o preço à vista do catálogo.</p>
          </div>
          <Link to="/estoque" className="btn btn-line self-start md:self-auto">
            Ver estoque completo
          </Link>
        </Reveal>
        <Stagger className="mt-12 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((c) => (
            <CarCard key={c.slug} car={c} />
          ))}
        </Stagger>
      </section>

      <section className="border-y border-line bg-night" aria-labelledby="volta-h">
        <div className="container-site grid grid-cols-1 items-center gap-14 py-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:py-32">
          <Reveal>
            <h2 id="volta-h" className="display silver-text text-[clamp(2rem,4.6vw,3.8rem)]">
              Clientes que voltam
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-mist">
              Nossa maior conquista é a confiança de quem sempre volta. O Sr. Luiz já escolheu a Souza Veículos quatro vezes, e o Pastor Elcy já levou quatro carros daqui.
            </p>
            <p className="mt-6 max-w-lg text-mist">Credibilidade não se conquista da noite para o dia. É construída com respeito, compromisso e entrega real.</p>
            <a href={SITE.instagram} target="_blank" rel="noopener" className="btn btn-line mt-10">
              Mais histórias no Instagram
            </a>
          </Reveal>
          <Reveal delay={0.15} className="grid grid-cols-2 gap-4 sm:gap-6">
            <figure>
              <Reel k="reel-luiz" label="Sr. Luiz, cliente que escolheu a Souza Veículos quatro vezes" className="aspect-[9/16]" />
              <figcaption className="mt-3 text-sm text-ash">Sr. Luiz, 4 vezes cliente</figcaption>
            </figure>
            <figure className="mt-12">
              <Reel k="reel-elcy" label="Pastor Elcy, cliente que adquiriu quatro carros na Souza Veículos" className="aspect-[9/16]" />
              <figcaption className="mt-3 text-sm text-ash">Pastor Elcy, 4 carros</figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="visita-h">
        <div className="container-site grid grid-cols-1 items-center gap-12 py-24 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:py-32">
          <Reveal>
            <Reel k="reel-loja" label="Showroom da Souza Veículos" sound={false} className="mx-auto aspect-[9/16] w-full max-w-sm" />
          </Reveal>
          <Reveal delay={0.12}>
            <h2 id="visita-h" className="display text-[clamp(2rem,4.6vw,3.8rem)]">
              Venha ver de perto
            </h2>
            <address className="mt-6 text-lg not-italic leading-relaxed text-mist">
              {SITE.street}
              <br />
              {SITE.district}, {SITE.city}-{SITE.state}, CEP {SITE.cep}
            </address>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href={waVisit()} target="_blank" rel="noopener" className="btn btn-silver">
                Agendar visita
              </a>
              <a href={SITE.maps} target="_blank" rel="noopener" className="btn btn-line">
                Como chegar
              </a>
            </div>
            <p className="mt-8 text-sm text-ash">
              Prefere falar antes?{' '}
              <a href={waGeneral()} target="_blank" rel="noopener" className="text-white underline-offset-4 hover:underline">
                WhatsApp {SITE.phoneDisplay}
              </a>
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
