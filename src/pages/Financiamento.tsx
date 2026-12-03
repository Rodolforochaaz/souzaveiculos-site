import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { CARS, carName, findCar } from '../data/cars';
import { PageHead } from '../components/PageHead';
import { CarVisual } from '../components/CarCard';
import { money, pct } from '../lib/format';
import { useMounted } from '../lib/mounted';
import { waLines } from '../lib/whatsapp';

const TERMS = [12, 24, 36, 48, 60];

export default function Financiamento() {
  const mounted = useMounted();
  const [params] = useSearchParams();
  const sorted = useMemo(() => [...CARS].sort((a, b) => a.brand.localeCompare(b.brand) || a.model.localeCompare(b.model)), []);
  const [slug, setSlug] = useState(CARS[0].slug);
  const car = findCar(slug) ?? CARS[0];
  const [down, setDown] = useState(Math.round(car.price * 0.3 / 1000) * 1000);
  const [term, setTerm] = useState(48);
  const [trade, setTrade] = useState(false);

  useEffect(() => {
    if (!mounted) return;
    const c = findCar(params.get('c') ?? '');
    if (c) {
      setSlug(c.slug);
      setDown(Math.round(c.price * 0.3 / 1000) * 1000);
    }
  }, [mounted, params]);

  const financed = Math.max(0, car.price - down);
  const downPct = (down / car.price) * 100;
  const msg = waLines('Olá, Souza Veículos! Quero simular um financiamento pelo site:', [
    `Carro: ${carName(car)} ${car.year} (${money(car.price)})`,
    `Entrada: ${money(down)} (${pct(downPct, 0)})`,
    `Valor a financiar: ${money(financed)}`,
    `Prazo desejado: ${term} meses`,
    trade && 'Tenho um carro para dar como parte da entrada.',
  ]);

  return (
    <>
      <PageHead
        kicker="Financia"
        title="Financiamento"
        lead="Escolha o carro, quanto quer dar de entrada e em quantos meses. A equipe faz a análise de crédito e responde com as parcelas e condições."
      />
      <section className="container-site grid grid-cols-1 gap-10 pb-28 pt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
        <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label htmlFor="carro" className="label">Carro</label>
            <select
              id="carro"
              className="field"
              value={slug}
              onChange={(e) => {
                const c = findCar(e.target.value)!;
                setSlug(c.slug);
                setDown(Math.round(c.price * 0.3 / 1000) * 1000);
              }}
            >
              {sorted.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {carName(c)} {c.year}, {money(c.price)}
                </option>
              ))}
            </select>
          </div>
          <div>
            <div className="flex items-baseline justify-between">
              <label htmlFor="entrada" className="label">Entrada</label>
              <span className="tabular text-lg">{money(down)}</span>
            </div>
            <input id="entrada" type="range" className="range" min={0} max={Math.round(car.price * 0.9 / 1000) * 1000} step={1000} value={down} onChange={(e) => setDown(Number(e.target.value))} />
            <div className="mt-1 flex justify-between text-xs text-ash tabular">
              <span>Sem entrada</span>
              <span>{pct(downPct, 0)} do valor</span>
            </div>
          </div>
          <fieldset>
            <legend className="label">Prazo</legend>
            <div className="grid grid-cols-5 gap-px border border-line bg-line">
              {TERMS.map((t) => (
                <button
                  key={t}
                  type="button"
                  aria-pressed={term === t}
                  onClick={() => setTerm(t)}
                  className={`py-3 text-sm tabular transition-colors ${term === t ? 'bg-silver text-night' : 'bg-coal text-mist hover:text-white'}`}
                >
                  {t}x
                </button>
              ))}
            </div>
          </fieldset>
          <label className="flex cursor-pointer items-center gap-3 text-mist">
            <input type="checkbox" checked={trade} onChange={(e) => setTrade(e.target.checked)} className="size-4 accent-[#dfe1e5]" />
            Tenho um carro para dar como parte da entrada
          </label>
          {trade && (
            <p className="text-sm text-ash">
              Depois de enviar, preencha também a <Link to={`/avaliacao?tipo=trocar&c=${car.slug}`} className="text-white underline-offset-4 hover:underline">avaliação do seu carro</Link>.
            </p>
          )}
        </form>

        <div className="min-w-0 border border-line bg-coal" aria-live="polite">
          <div className="aspect-[16/9] border-b border-line [container-type:inline-size]">
            <CarVisual car={car} sizes="(min-width: 1024px) 45vw, 100vw" />
          </div>
          <div className="p-6 lg:p-8">
            <p className="text-sm text-ash">{carName(car)} {car.year}</p>
            <p className="mt-1 text-3xl font-light tabular">{money(car.price)}</p>
            <div className="mt-6 flex h-2 overflow-hidden bg-line" aria-hidden="true">
              <div className="h-full bg-gradient-to-r from-[#e9ebee] to-[#a6a9af] transition-[width] duration-500" style={{ width: `${downPct}%` }} />
            </div>
            <dl className="mt-6 space-y-3 text-sm">
              <div className="flex justify-between"><dt className="text-ash">Entrada</dt><dd className="tabular">{money(down)}</dd></div>
              <div className="flex justify-between"><dt className="text-ash">Valor a financiar</dt><dd className="text-lg tabular">{money(financed)}</dd></div>
              <div className="flex justify-between"><dt className="text-ash">Prazo desejado</dt><dd className="tabular">{term} meses</dd></div>
            </dl>
            <a href={msg} target="_blank" rel="noopener" className="btn btn-silver mt-8 w-full">
              Enviar simulação no WhatsApp
            </a>
            <p className="mt-4 text-xs leading-relaxed text-ash">Taxa e valor da parcela dependem da análise de crédito. O site não pede CPF nem dados bancários: tudo é combinado com a equipe.</p>
          </div>
        </div>
      </section>
    </>
  );
}
