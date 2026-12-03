import { useSyncExternalStore } from 'react';

/** Avisa quando a tela de carregamento saiu, para as animações de entrada começarem na hora certa */
let ready = false;
const subs = new Set<() => void>();

export function setReady() {
  if (ready) return;
  ready = true;
  subs.forEach((f) => f());
}

export function useReady() {
  return useSyncExternalStore(
    (f) => {
      subs.add(f);
      return () => subs.delete(f);
    },
    () => ready,
    () => false,
  );
}
