const KEY = 'souza-consent-v1';
export type Consent = 'all' | 'essential';
export function readConsent(): Consent | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'all' || v === 'essential' ? v : null;
  } catch {
    return null;
  }
}
export function writeConsent(v: Consent) {
  try {
    localStorage.setItem(KEY, v);
  } catch {
    /* sem armazenamento: o aviso volta na próxima visita */
  }
}
