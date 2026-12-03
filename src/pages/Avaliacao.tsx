import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router';
import { CARS, carName, findCar } from '../data/cars';
import { PageHead } from '../components/PageHead';
import { money } from '../lib/format';
import { useMounted } from '../lib/mounted';
import { wa } from '../lib/whatsapp';

type Mode = 'vender' | 'trocar';

export default function Avaliacao() {
  const mounted = useMounted();
  const [params] = useSearchParams();
  const [mode, setMode] = useState<Mode>('vender');
  const [f, setF] = useState({ modelo: '', ano: '', km: '', cambio: 'Manual', estado: 'Bom estado', situacao: 'Quitado', obs: '', interesse: '' });
  const sorted = useMemo(() => [...CARS].sort((a, b) => a.brand.localeCompare(b.brand) || a.model.localeCompare(b.model)), []);

  useEffect(() => {
    if (!mounted) return;
    if (params.get('tipo') === 'trocar') setMode('trocar');
    const c = findCar(params.get('c') ?? '');
    if (c) setF((s) => ({ ...s, interesse: c.slug }));
  }, [mounted, params]);

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF((s) => ({ ...s, [k]: e.target.value }));
  const target = findCar(f.interesse);
  const ok = f.modelo.trim().length > 1 && /\d{4}/.test(f.ano);
  const lines = [
    mode === 'vender' ? 'Olá, Souza Veículos! Quero vender meu carro:' : 'Olá, Souza Veículos! Quero dar meu carro na troca:',
    `Carro: ${f.modelo}`,
    `Ano: ${f.ano}`,
    f.km && `Quilometragem: ${f.km} km`,
    `Câmbio: ${f.cambio}`,
    `Estado: ${f.estado}`,
    `Situação: ${f.situacao}`,
    f.obs && `Observações: ${f.obs}`,
    mode === 'trocar' && target && `Tenho interesse no ${carName(target)} ${target.year} (${money(target.price)})`,
    'Posso mandar fotos por aqui.',
  ].filter(Boolean) as string[];

  return (
    <>
      <PageHead
        kicker="Compra e troca"
        title="Venda ou troque"
        lead="A Souza Veículos compra o seu carro e aceita como parte do pagamento do próximo. Preencha os dados e a mensagem vai pronta para a equipe."
      />
      <section className="container-site grid grid-cols-1 gap-10 pb-28 pt-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-16">
        <form
          className="space-y-6"
          onSubmit={(e) => {
            e.preventDefault();
            if (ok) window.open(wa(lines.join('\n')), '_blank', 'noopener');
          }}
        >
          <div className="grid grid-cols-2 gap-px border border-line bg-line" role="radiogroup" aria-label="O que você quer fazer">
            {(['vender', 'trocar'] as Mode[]).map((m) => (
              <button
                key={m}
                type="button"
                role="radio"
                aria-checked={mode === m}
                onClick={() => setMode(m)}
                className={`py-4 text-sm uppercase tracking-[0.14em] transition-colors ${mode === m ? 'bg-silver text-night' : 'bg-coal text-mist hover:text-white'}`}
              >
                {m === 'vender' ? 'Quero vender' : 'Quero trocar'}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="modelo" className="label">Marca, modelo e versão</label>
              <input id="modelo" className="field" placeholder="Ex.: Chevrolet Onix LT 1.0" value={f.modelo} onChange={set('modelo')} required />
            </div>
            <div>
              <label htmlFor="ano" className="label">Ano</label>
              <input id="ano" className="field" inputMode="numeric" placeholder="Ex.: 2019/2020" value={f.ano} onChange={set('ano')} required />
            </div>
            <div>
              <label htmlFor="km" className="label">Quilometragem</label>
              <input id="km" className="field" inputMode="numeric" placeholder="Ex.: 60.000" value={f.km} onChange={set('km')} />
            </div>
            <div>
              <label htmlFor="cambio" className="label">Câmbio</label>
              <select id="cambio" className="field" value={f.cambio} onChange={set('cambio')}>
                <option>Manual</option>
                <option>Automático</option>
              </select>
            </div>
            <div>
              <label htmlFor="estado" className="label">Estado</label>
              <select id="estado" className="field" value={f.estado} onChange={set('estado')}>
                <option>Muito bom</option>
                <option>Bom estado</option>
                <option>Precisa de reparos</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="situacao" className="label">Situação</label>
              <select id="situacao" className="field" value={f.situacao} onChange={set('situacao')}>
                <option>Quitado</option>
                <option>Ainda financiado</option>
              </select>
            </div>
            {mode === 'trocar' && (
              <div className="sm:col-span-2">
                <label htmlFor="interesse" className="label">Carro que você quer do estoque</label>
                <select id="interesse" className="field" value={f.interesse} onChange={set('interesse')}>
                  <option value="">Ainda não escolhi</option>
                  {sorted.map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {carName(c)} {c.year}, {money(c.price)}
                    </option>
                  ))}
                </select>
              </div>
            )}
            <div className="sm:col-span-2">
              <label htmlFor="obs" className="label">Observações</label>
              <textarea id="obs" rows={3} className="field" placeholder="Único dono, revisões, pneus, detalhes..." value={f.obs} onChange={set('obs')} />
            </div>
          </div>
          <button type="submit" className="btn btn-silver w-full sm:w-auto" disabled={!ok}>
            Enviar no WhatsApp
          </button>
          {!ok && <p className="text-sm text-ash">Preencha o modelo e o ano para enviar.</p>}
        </form>
        <aside className="h-fit border border-line bg-coal p-6 lg:sticky lg:top-28 lg:p-8">
          <h2 className="text-xs uppercase tracking-[0.18em] text-ash">Prévia da mensagem</h2>
          <pre className="mt-4 whitespace-pre-wrap font-sans text-sm leading-relaxed text-mist">{lines.join('\n')}</pre>
          <p className="mt-6 text-xs leading-relaxed text-ash">Nada é enviado pelo site: os dados vão só na mensagem que você manda do seu WhatsApp.</p>
        </aside>
      </section>
    </>
  );
}
