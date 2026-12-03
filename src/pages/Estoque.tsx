import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { Search, X } from 'lucide-react';
import { BODIES, BRANDS, CARS, MAX_PRICE, MIN_PRICE, carName, type Car } from '../data/cars';
import { CarCard } from '../components/CarCard';
import { PageHead } from '../components/PageHead';
import { money } from '../lib/format';
import { useMounted } from '../lib/mounted';
import { waGeneral } from '../lib/whatsapp';

type Sort = 'recent' | 'price-asc' | 'price-desc' | 'year-desc';
const SORTS: { v: Sort; l: string }[] = [
  { v: 'recent', l: 'Ordem do catálogo' },
  { v: 'price-asc', l: 'Menor preço' },
  { v: 'price-desc', l: 'Maior preço' },
  { v: 'year-desc', l: 'Mais novos' },
];
const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const step = 1000;
const ceil = Math.ceil(MAX_PRICE / 5000) * 5000;

export default function Estoque() {
  const mounted = useMounted();
  const reduce = useReducedMotion();
  const [params] = useSearchParams();
  const [q, setQ] = useState('');
  const [brand, setBrand] = useState('');
  const [body, setBody] = useState('');
  const [max, setMax] = useState(ceil);
  const [sort, setSort] = useState<Sort>('recent');
  const [pick, setPick] = useState<string[]>([]);

  useEffect(() => {
    if (!mounted) return;
    const b = params.get('marca');
    const t = params.get('tipo');
    const a = Number(params.get('ate'));
    if (b && BRANDS.includes(b)) setBrand(b);
    if (t && (BODIES as string[]).includes(t)) setBody(t);
    if (a) setMax(Math.min(ceil, a));
  }, [mounted, params]);

  const list = useMemo(() => {
    const words = norm(q).split(/\s+/).filter(Boolean);
    const l = CARS.filter(
      (c) =>
        (!brand || c.brand === brand) &&
        (!body || c.body === body) &&
        c.price <= max &&
        words.every((w) => norm(`${carName(c)} ${c.year}`).includes(w)),
    );
    const by: Record<Sort, (a: Car, b: Car) => number> = {
      recent: (a, b) => a.order - b.order,
      'price-asc': (a, b) => a.price - b.price,
      'price-desc': (a, b) => b.price - a.price,
      'year-desc': (a, b) => Number(b.year) - Number(a.year) || b.price - a.price,
    };
    return [...l].sort(by[sort]);
  }, [q, brand, body, max, sort]);

  const active = Boolean(q || brand || body || max < ceil);
  const clear = () => {
    setQ('');
    setBrand('');
    setBody('');
    setMax(ceil);
  };
  const toggle = (s: string) => setPick((p) => (p.includes(s) ? p.filter((x) => x !== s) : p.length >= 3 ? [...p.slice(1), s] : [...p, s]));

  return (
    <>
      <PageHead
        kicker={`${CARS.length} seminovos de ${money(MIN_PRICE)} a ${money(MAX_PRICE)}`}
        title="Estoque"
        lead="Preços à vista do catálogo da loja. Disponibilidade, fotos extras e condições você confirma direto com a equipe."
      />
      <section className="container-site pb-28 pt-10">
        <div className="grid grid-cols-1 gap-px border border-line bg-line md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr_1fr]">
          <label className="relative flex items-center bg-coal px-4">
            <Search size={16} className="shrink-0 text-ash" />
            <span className="sr-only">Buscar modelo</span>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Buscar modelo, versão ou ano"
              className="min-h-14 w-full bg-transparent px-3 text-white outline-none placeholder:text-ash"
            />
          </label>
          <label className="bg-coal px-4 py-2.5">
            <span className="block text-[11px] uppercase tracking-[0.16em] text-ash">Marca</span>
            <select value={brand} onChange={(e) => setBrand(e.target.value)} className="w-full cursor-pointer bg-transparent py-1 outline-none">
              <option value="" className="bg-night">Todas</option>
              {BRANDS.map((b) => (
                <option key={b} className="bg-night">{b}</option>
              ))}
            </select>
          </label>
          <label className="bg-coal px-4 py-2.5">
            <span className="block text-[11px] uppercase tracking-[0.16em] text-ash">Tipo</span>
            <select value={body} onChange={(e) => setBody(e.target.value)} className="w-full cursor-pointer bg-transparent py-1 outline-none">
              <option value="" className="bg-night">Todos</option>
              {BODIES.filter((b) => CARS.some((c) => c.body === b)).map((b) => (
                <option key={b} className="bg-night">{b}</option>
              ))}
            </select>
          </label>
          <label className="bg-coal px-4 py-2.5">
            <span className="flex justify-between text-[11px] uppercase tracking-[0.16em] text-ash">
              Preço até <span className="tabular normal-case tracking-normal text-white">{money(max)}</span>
            </span>
            <input type="range" className="range mt-2" min={MIN_PRICE} max={ceil} step={step} value={max} onChange={(e) => setMax(Number(e.target.value))} />
          </label>
          <label className="bg-coal px-4 py-2.5">
            <span className="block text-[11px] uppercase tracking-[0.16em] text-ash">Ordenar</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="w-full cursor-pointer bg-transparent py-1 outline-none">
              {SORTS.map((s) => (
                <option key={s.v} value={s.v} className="bg-night">{s.l}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="mt-5 flex min-h-8 flex-wrap items-center justify-between gap-3 text-sm text-ash" aria-live="polite">
          <p>
            {list.length} {list.length === 1 ? 'carro encontrado' : 'carros encontrados'}
          </p>
          {active && (
            <button type="button" onClick={clear} className="flex items-center gap-1.5 text-mist hover:text-white">
              <X size={14} /> Limpar filtros
            </button>
          )}
        </div>

        {list.length ? (
          <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout" initial={false}>
            {list.map((c, i) => (
              <motion.div
                key={c.slug}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
                viewport={{ once: true, margin: '0px 0px -6% 0px' }}
                transition={{ duration: 0.7, delay: (i % 3) * 0.06, ease: [0.16, 1, 0.3, 1] }}
              >
                <CarCard car={c} priority={i < 3} />
                <label className="mt-3 flex cursor-pointer items-center gap-2.5 text-sm text-ash hover:text-mist">
                  <input type="checkbox" checked={pick.includes(c.slug)} onChange={() => toggle(c.slug)} className="size-4 accent-[#dfe1e5]" />
                  Comparar
                </label>
              </motion.div>
            ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="mt-10 border border-line bg-coal p-10 text-center">
            <p className="text-lg">Nenhum carro com esses filtros.</p>
            <p className="mt-2 text-mist">Aumente o preço máximo ou peça para a equipe avisar quando chegar o que você procura.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button type="button" onClick={clear} className="btn btn-line">Limpar filtros</button>
              <a href={waGeneral()} target="_blank" rel="noopener" className="btn btn-silver">Falar com vendedor</a>
            </div>
          </div>
        )}
      </section>

      {pick.length > 0 && (
        <div className="fixed inset-x-3 bottom-20 z-30 mx-auto flex max-w-xl items-center justify-between gap-4 border border-mist/40 bg-graphite/95 px-5 py-3 backdrop-blur sm:bottom-24">
          <p className="text-sm">
            {pick.length} {pick.length === 1 ? 'carro escolhido' : 'carros escolhidos'}
            <span className="block text-xs text-ash">Escolha até 3</span>
          </p>
          <Link
            to={`/comparar?c=${pick.join(',')}`}
            className={`btn btn-silver min-h-10 px-4 text-xs ${pick.length < 2 ? 'pointer-events-none opacity-40' : ''}`}
            aria-disabled={pick.length < 2}
          >
            Comparar
          </Link>
        </div>
      )}
    </>
  );
}
