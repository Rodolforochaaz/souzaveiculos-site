const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
const num = new Intl.NumberFormat('pt-BR');
export const money = (v: number) => brl.format(v).replace(/\s/g, '\u00a0');
export const moneyPlain = (v: number) => brl.format(v).replace(/\s/g, ' ');
export const km = (v: number) => `${num.format(v)} km`;
export const thousands = (v: number) => {
  const k = v / 1000;
  return `R$ ${Number.isInteger(k) ? k : k.toFixed(1).replace('.', ',')} mil`;
};
export const pct = (v: number, d = 1) => `${v.toFixed(d).replace('.', ',')}%`;
