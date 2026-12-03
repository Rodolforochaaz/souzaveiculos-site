import { useEffect, useState } from 'react';
import { Link } from 'react-router';
import { readConsent, writeConsent } from '../lib/consent';

export function CookieBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => setShow(readConsent() === null), []);
  if (!show) return null;
  const choose = (v: 'all' | 'essential') => {
    writeConsent(v);
    setShow(false);
  };
  return (
    <div role="dialog" aria-label="Aviso de cookies" className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-xl border border-line bg-graphite/95 p-5 backdrop-blur sm:inset-x-6">
      <p className="text-sm leading-relaxed text-mist">
        Usamos só o necessário para o site funcionar e lembrar suas escolhas neste navegador. Veja a{' '}
        <Link to="/cookies" className="text-white underline underline-offset-4">política de cookies</Link>.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" className="btn btn-silver min-h-10 px-4 text-sm" onClick={() => choose('all')}>
          Aceitar
        </button>
        <button type="button" className="btn btn-line min-h-10 px-4 text-sm" onClick={() => choose('essential')}>
          Só o essencial
        </button>
      </div>
    </div>
  );
}
