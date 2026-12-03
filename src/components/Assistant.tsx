import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { MessageCircle, Send, X } from 'lucide-react';
import { localAnswer, type Answer } from '../lib/answers';
import { findCar, carName } from '../data/cars';
import { money } from '../lib/format';
import { waGeneral } from '../lib/whatsapp';

interface Msg extends Answer {
  role: 'user' | 'assistant';
}

const SUGGESTIONS = ['Quais SUVs vocês têm?', 'Carros até 40 mil', 'Vocês financiam?', 'Aceitam meu carro na troca?'];

export function Assistant() {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [input, setInput] = useState('');
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: 'assistant', reply: 'Olá! Sou o atendente do site da Souza Veículos. Pergunte sobre carros, preços, financiamento ou troca.' },
  ]);
  const list = useRef<HTMLDivElement>(null);
  useEffect(() => {
    list.current?.scrollTo({ top: list.current.scrollHeight, behavior: 'smooth' });
  }, [msgs, busy]);

  async function ask(text: string) {
    const q = text.trim();
    if (!q || busy) return;
    setInput('');
    const next: Msg[] = [...msgs, { role: 'user', reply: q }];
    setMsgs(next);
    setBusy(true);
    let answer: Answer;
    try {
      const r = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ messages: next.slice(-8).map((m) => ({ role: m.role, content: m.reply })) }),
      });
      if (!r.ok) throw new Error(String(r.status));
      answer = (await r.json()) as Answer;
      if (!answer.reply) throw new Error('vazio');
    } catch {
      answer = localAnswer(q);
    }
    setMsgs((m) => [...m, { role: 'assistant', ...answer }]);
    setBusy(false);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="atendente"
        className="fixed bottom-4 right-4 z-40 flex items-center gap-2 rounded-full border border-line bg-graphite/95 py-3 pl-4 pr-5 text-sm font-semibold shadow-[0_10px_40px_rgb(0_0_0/0.6)] backdrop-blur transition-colors hover:border-mist sm:bottom-6 sm:right-6"
      >
        {open ? <X size={18} /> : <MessageCircle size={18} className="text-silver" />}
        {open ? 'Fechar' : 'Dúvidas? Pergunte'}
      </button>
      {open && (
        <section
          id="atendente"
          aria-label="Atendente do site"
          className="fixed inset-x-3 bottom-20 z-40 flex max-h-[min(36rem,calc(100dvh-7rem))] flex-col border border-line bg-coal shadow-[0_20px_80px_rgb(0_0_0/0.7)] sm:inset-x-auto sm:right-6 sm:bottom-24 sm:w-[24rem]"
        >
          <header className="flex items-center justify-between border-b border-line px-4 py-3">
            <div>
              <p className="font-medium">Atendente Souza Veículos</p>
              <p className="text-xs text-ash">Respostas com os dados do site</p>
            </div>
            <a href={waGeneral()} target="_blank" rel="noopener" className="text-xs font-semibold text-silver underline-offset-4 hover:underline">
              Falar com a equipe
            </a>
          </header>
          <div ref={list} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
            {msgs.map((m, i) => (
              <div key={i} className={m.role === 'user' ? 'flex justify-end' : ''}>
                <div className={`max-w-[85%] whitespace-pre-line px-3.5 py-2.5 text-sm leading-relaxed ${m.role === 'user' ? 'bg-silver text-night' : 'bg-graphite text-white'}`}>
                  {m.reply}
                </div>
                {m.cars && m.cars.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {m.cars.map((s) => {
                      const c = findCar(s);
                      return c ? (
                        <Link key={s} to={`/estoque/${s}`} onClick={() => setOpen(false)} className="border border-line px-2.5 py-1.5 text-xs hover:border-mist">
                          {carName(c)}, {money(c.price)}
                        </Link>
                      ) : null;
                    })}
                  </div>
                )}
              </div>
            ))}
            {busy && <p className="text-sm text-ash">Digitando…</p>}
            {msgs.length === 1 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {SUGGESTIONS.map((s) => (
                  <button key={s} type="button" onClick={() => ask(s)} className="border border-line px-3 py-1.5 text-left text-xs text-mist hover:border-ash hover:text-white">
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>
          <form
            className="flex gap-2 border-t border-line p-3"
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
          >
            <label htmlFor="pergunta" className="sr-only">Sua pergunta</label>
            <input id="pergunta" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Escreva sua pergunta" className="field min-h-11 flex-1" maxLength={400} autoComplete="off" />
            <button type="submit" className="btn btn-silver min-h-11 px-3" aria-label="Enviar pergunta" disabled={busy}>
              <Send size={18} />
            </button>
          </form>
        </section>
      )}
    </>
  );
}
