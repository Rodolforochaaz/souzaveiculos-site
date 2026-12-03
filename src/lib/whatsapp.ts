import { SITE } from '../data/site';
import { type Car, carName } from '../data/cars';
import { moneyPlain as money } from './format';

export const wa = (text: string) => `https://wa.me/${SITE.phone}?text=${encodeURIComponent(text)}`;

export const waGeneral = () => wa('Olá, Souza Veículos! Vim pelo site e gostaria de atendimento.');
export const waCar = (c: Car) =>
  wa(`Olá, Souza Veículos! Tenho interesse no ${carName(c)} ${c.year} anunciado no site por ${money(c.price)}. Ainda está disponível?`);
export const waVisit = (c?: Car) =>
  wa(c ? `Olá, Souza Veículos! Quero agendar uma visita para ver o ${carName(c)} ${c.year}. Qual o melhor horário?` : 'Olá, Souza Veículos! Quero agendar uma visita à loja. Qual o melhor horário?');
export const waLines = (title: string, lines: (string | false | undefined)[]) =>
  wa([title, ...lines.filter(Boolean)].join('\n'));
