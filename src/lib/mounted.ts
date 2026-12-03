import { useEffect, useState } from 'react';
/** true só depois da hidratação: use para relógio, parâmetros de URL e armazenamento local. */
export function useMounted() {
  const [m, setM] = useState(false);
  useEffect(() => setM(true), []);
  return m;
}
