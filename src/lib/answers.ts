// Motor local do atendente: responde com os dados reais do site quando a IA não está disponível.
import { CARS, carName, type Car } from '../data/cars.js';
import { SITE } from '../data/site.js';
import { moneyPlain as money } from './format.js';

export interface Answer {
  reply: string;
  cars?: string[];
}

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const line = (c: Car) => `${carName(c)} ${c.year}: ${money(c.price)}`;
const top = (l: Car[], n = 4) => l.slice(0, n);

export function localAnswer(question: string): Answer {
  const q = norm(question);
  const has = (...w: string[]) => w.some((x) => q.includes(x));

  const named = CARS.filter((c) => {
    const model = norm(c.model).split(/[\s-]/)[0];
    return model.length > 1 && new RegExp(`\\b${model}\\b`).test(q);
  });
  if (named.length) {
    const l = top(named, 5);
    return { reply: `${l.map(line).join('\n')}\n\nConfirme a disponibilidade no WhatsApp ${SITE.phoneDisplay}.`, cars: l.map((c) => c.slug) };
  }
  const brand = CARS.filter((c) => q.includes(norm(c.brand)));
  if (brand.length) {
    const l = [...brand].sort((a, b) => a.price - b.price);
    return { reply: `Da ${brand[0].brand} temos ${l.length} no site:\n${top(l, 6).map(line).join('\n')}`, cars: top(l, 3).map((c) => c.slug) };
  }
  const price = q.match(/(\d{2,3})\s*(mil|k)/);
  if (price || has('ate ', 'barat', 'menor preco', 'em conta')) {
    const max = price ? Number(price[1]) * 1000 : 40000;
    const l = CARS.filter((c) => c.price <= max).sort((a, b) => b.price - a.price);
    if (l.length) return { reply: `Até ${money(max)}:\n${top(l, 6).map(line).join('\n')}`, cars: top(l, 3).map((c) => c.slug) };
  }
  for (const [word, body] of [['suv', 'SUV'], ['picape', 'Picape'], ['pickup', 'Picape'], ['sedan', 'Sedã'], ['seda', 'Sedã'], ['hatch', 'Hatch'], ['utilitario', 'Utilitário'], ['furgao', 'Utilitário']] as const) {
    if (q.includes(word)) {
      const l = CARS.filter((c) => c.body === body).sort((a, b) => a.price - b.price);
      return { reply: `${body}: ${l.length} no estoque.\n${top(l, 6).map(line).join('\n')}`, cars: top(l, 3).map((c) => c.slug) };
    }
  }
  if (has('financ', 'parcel', 'entrada')) {
    return { reply: 'Sim, a Souza Veículos financia. Na página Financiamento você escolhe o carro, a entrada e o prazo, e a simulação vai direto para a equipe no WhatsApp.' };
  }
  if (has('troca', 'vender meu', 'vendo meu', 'compram', 'avalia')) {
    return { reply: 'A Souza compra e aceita seu carro na troca. Na página Venda ou troque, preencha modelo, ano e quilometragem que a mensagem vai pronta para o WhatsApp.' };
  }
  if (has('onde', 'endereco', 'local', 'fica', 'chegar')) {
    return { reply: `Estamos na ${SITE.street} - ${SITE.district}, ${SITE.city}-${SITE.state}, CEP ${SITE.cep}.` };
  }
  if (has('horario', 'abre', 'fecha', 'funciona', 'cnpj', 'garantia')) {
    return { reply: `Essa informação a equipe confirma pelo WhatsApp ${SITE.phoneDisplay}.` };
  }
  return {
    reply: `Temos ${CARS.length} carros no site, de ${money(Math.min(...CARS.map((c) => c.price)))} a ${money(Math.max(...CARS.map((c) => c.price)))}. Pergunte por modelo, marca, tipo ou faixa de preço.`,
  };
}

export const SYSTEM_PROMPT = `Você é o atendente virtual do site da Souza Veículos, loja de seminovos em Guarulhos-SP há 19 anos (compra, vende, troca e financia).
Responda em português do Brasil, curto (até 5 linhas), cordial, sem emojis, sem inventar dados.
Endereço: ${SITE.street} - ${SITE.district}, ${SITE.city}-${SITE.state}, ${SITE.cep}. WhatsApp ${SITE.phoneDisplay}. E-mail ${SITE.email}.
Estoque do site (preço à vista; disponibilidade se confirma no WhatsApp):
${CARS.map((c) => `- ${line(c)}${c.body ? `; tipo ${c.body}` : ''}${c.notes?.length ? `; ${c.notes.join(', ')}` : ''}; página /estoque/${c.slug}`).join('\n')}
Não temos no site: quilometragem, câmbio e cor da maioria dos carros, horário, CNPJ, taxas de financiamento, garantia. Para isso, oriente a chamar no WhatsApp.
Financiamento: página /financiamento. Vender ou trocar o carro: página /avaliacao.
Use o tipo exatamente como está na lista. Só quando recomendar carros específicos, termine com uma linha "CARROS: slug1,slug2" (no máximo 3).`;
