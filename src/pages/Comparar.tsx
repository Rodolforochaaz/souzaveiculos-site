import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { CARS, carName, findCar, type Car } from '../data/cars';
import { PageHead } from '../components/PageHead';
import { CarVisual } from '../components/CarCard';
import { carPhotos } from '../lib/media';
import { money } from '../lib/format';
import { waCar } from '../lib/whatsapp';
import { useMounted } from '../lib/mounted';

export default function Comparar() {
  const mounted = useMounted();
  const [params, setParams] = useSearchParams();
  const [sel, setSel] = useState<string[]>(['toyota-corolla-xei-2013', 'kia-cerato-2013']);
  useEffect(() => {
    if (!mounted) return;
    const q = (params.get('c') ?? '').split(',').filter((s) => findCar(s));
    if (q.length >= 2) setSel(q.slice(0, 3));
  }, [mounted, params]);
  const cars = sel.map((s) => findCar(s)).filter(Boolean) as Car[];
  const change = (i: number, slug: string) => {
    const next = [...sel];
    next[i] = slug;
    setSel(next);
    setParams({ c: next.join(',') }, { replace: true });
  };
  const minPrice = Math.min(...cars.map((c) => c.price));
  const maxYear = Math.max(...cars.map((c) => Number(c.year)));
  const rows: { l: string; v: (c: Car) => string; win?: (c: Car) => boolean }[] = [
    { l: 'Preço à vista', v: (c) => money(c.price), win: (c) => c.price === minPrice },
    { l: 'Ano', v: (c) => c.year, win: (c) => Number(c.year) === maxYear },
    { l: 'Marca', v: (c) => c.brand },
    { l: 'Versão', v: (c) => c.version || 'Não informada' },
    { l: 'Carroceria', v: (c) => c.body ?? 'Não informada' },
    { l: 'Destaques', v: (c) => c.notes?.join(', ') || 'Consultar' },
    { l: 'Fotos no site', v: (c) => (carPhotos(c).length ? 'Sim' : 'Pedir pelo WhatsApp') },
  ];
  const sorted = [...CARS].sort((a, b) => a.brand.localeCompare(b.brand) || a.model.localeCompare(b.model));
  return (
    <>
      <PageHead kicker="Lado a lado" title="Comparar" lead="Escolha até três carros. O menor preço e o ano mais novo ficam marcados." />
      <section className="container-site pb-28 pt-10">
        <div className="relative overflow-x-auto">
          <table className="w-full min-w-[46rem] table-fixed text-left text-sm">
            <thead>
              <tr>
                <th className="w-40 pb-5" />
                {sel.map((s, i) => {
                  const c = findCar(s)!;
                  return (
                    <th key={i} className="px-3 pb-5 align-top font-normal">
                      <label htmlFor={`cmp-${i}`} className="sr-only">Carro {i + 1}</label>
                      <select id={`cmp-${i}`} className="field mb-3 text-sm" value={s} onChange={(e) => change(i, e.target.value)}>
                        {sorted.map((x) => (
                          <option key={x.slug} value={x.slug}>{carName(x)} {x.year}</option>
                        ))}
                      </select>
                      <div className="aspect-[4/3] border border-line [container-type:inline-size]">
                        <CarVisual car={c} sizes="30vw" />
                      </div>
                    </th>
                  );
                })}
                {sel.length < 3 && (
                  <th className="px-3 pb-5 align-top">
                    <button type="button" className="btn btn-line w-full text-xs" onClick={() => setSel([...sel, CARS.find((c) => !sel.includes(c.slug))!.slug])}>
                      Adicionar carro
                    </button>
                  </th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-line tabular">
              {rows.map((r) => (
                <tr key={r.l}>
                  <th scope="row" className="py-4 pr-3 font-normal text-ash">{r.l}</th>
                  {cars.map((c, i) => (
                    <td key={i} className={`px-3 py-4 ${r.win && r.win(c) ? 'text-white' : 'text-mist'}`}>
                      {r.v(c)}
                      {r.win && r.win(c) && <span className="ml-2 border border-silver/50 px-1.5 py-0.5 text-[10px] uppercase tracking-[0.12em] text-silver">melhor</span>}
                    </td>
                  ))}
                  {sel.length < 3 && <td />}
                </tr>
              ))}
              <tr>
                <th scope="row" />
                {cars.map((c, i) => (
                  <td key={i} className="space-y-2 px-3 pt-6">
                    <a href={waCar(c)} target="_blank" rel="noopener" className="btn btn-silver w-full text-xs">Tenho interesse</a>
                    <Link to={`/estoque/${c.slug}`} className="btn btn-line w-full text-xs">Ver detalhes</Link>
                  </td>
                ))}
                {sel.length < 3 && <td />}
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
