import { CARS, carName, findCar, type Car } from '../data/cars';
import { SITE } from '../data/site';
import { moneyPlain as money } from './format';
import { carPhotos } from './media';

export const ORIGIN = __ORIGIN__;

export interface SeoData {
  title: string;
  description: string;
  path: string;
  image?: string;
  noindex?: boolean;
  jsonld?: object[];
}

export const PAGES: Record<string, Omit<SeoData, 'path'>> = {
  '/': { title: 'Souza Veículos | Seminovos em Guarulhos há 19 anos', description: SITE.description },
  '/estoque': {
    title: `Estoque de seminovos em Guarulhos | ${CARS.length} carros | Souza Veículos`,
    description: `Corolla, HR-V, Kardian, Saveiro Cross, Onix, Argo e mais: ${CARS.length} seminovos com preço à vista na Souza Veículos, em Guarulhos.`,
  },
  '/financiamento': {
    title: 'Financiamento de veículos | Souza Veículos Guarulhos',
    description: 'Escolha o carro, a entrada e o prazo e peça a simulação de financiamento à equipe da Souza Veículos.',
  },
  '/avaliacao': {
    title: 'Venda ou troque seu carro | Souza Veículos Guarulhos',
    description: 'A Souza Veículos compra e aceita seu carro na troca. Mande os dados e receba o contato da equipe.',
  },
  '/comparar': { title: 'Comparar carros | Souza Veículos', description: 'Compare lado a lado preço, ano e tipo dos seminovos da Souza Veículos.' },
  '/a-loja': {
    title: 'A loja | Souza Veículos, 19 anos em Guarulhos',
    description: `Há 19 anos comprando, vendendo, trocando e financiando carros. ${SITE.street}, ${SITE.city}-${SITE.state}.`,
  },
  '/contato': {
    title: 'Contato e endereço | Souza Veículos Guarulhos',
    description: `WhatsApp ${SITE.phoneDisplay}, e-mail e endereço: ${SITE.street} - ${SITE.district}, ${SITE.city}-${SITE.state}.`,
  },
  '/privacidade': { title: 'Política de privacidade | Souza Veículos', description: 'Como a Souza Veículos trata os dados enviados pelo site.' },
  '/termos': { title: 'Termos de uso | Souza Veículos', description: 'Condições de uso do site da Souza Veículos.' },
  '/cookies': { title: 'Política de cookies | Souza Veículos', description: 'Quais cookies o site da Souza Veículos usa.' },
  '/links': { title: 'Souza Veículos | Links', description: 'Estoque, WhatsApp, financiamento, avaliação do seu carro e endereço da Souza Veículos.' },
};

const dealer = () => ({
  '@context': 'https://schema.org',
  '@type': 'AutoDealer',
  '@id': `${ORIGIN}/#loja`,
  name: SITE.name,
  description: SITE.description,
  url: ORIGIN,
  logo: `${ORIGIN}/brand/icon-512.png`,
  image: `${ORIGIN}/og/default.png`,
  telephone: `+${SITE.phone}`,
  email: SITE.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.street,
    addressLocality: SITE.city,
    addressRegion: SITE.state,
    postalCode: SITE.cep,
    addressCountry: 'BR',
  },
  sameAs: [SITE.instagram],
});

const vehicle = (c: Car) => ({
  '@context': 'https://schema.org',
  '@type': 'Car',
  name: `${carName(c)} ${c.year}`,
  brand: { '@type': 'Brand', name: c.brand },
  model: c.model,
  vehicleModelDate: c.year,
  itemCondition: 'https://schema.org/UsedCondition',
  ...(c.body ? { bodyType: c.body } : {}),
  image: carPhotos(c).map((p) => `${ORIGIN}${p.src}`),
  url: `${ORIGIN}/estoque/${c.slug}`,
  offers: {
    '@type': 'Offer',
    price: c.price,
    priceCurrency: 'BRL',
    availability: 'https://schema.org/InStock',
    seller: { '@id': `${ORIGIN}/#loja` },
  },
});

export function seoFor(path: string): SeoData {
  const clean = path.replace(/\/+$/, '') || '/';
  const m = clean.match(/^\/estoque\/([^/]+)$/);
  if (m) {
    const c = findCar(m[1]);
    if (c) {
      return {
        path: clean,
        title: `${carName(c)} ${c.year} por ${money(c.price)} | Souza Veículos Guarulhos`,
        description: `${carName(c)} ${c.year}${c.body ? `, ${c.body.toLowerCase()}` : ''}, por ${money(c.price)} à vista na Souza Veículos. Financiamento e troca. ${SITE.city}-${SITE.state}.`,
        image: `/og/carro/${c.slug}.png`,
        jsonld: [vehicle(c)],
      };
    }
  }
  const p = PAGES[clean];
  if (!p) return { path: clean, title: 'Página não encontrada | Souza Veículos', description: SITE.description, noindex: true };
  const jsonld: object[] = ['/', '/a-loja', '/contato'].includes(clean) ? [dealer()] : [];
  if (clean === '/estoque') {
    jsonld.push({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      itemListElement: CARS.map((c, i) => ({ '@type': 'ListItem', position: i + 1, url: `${ORIGIN}/estoque/${c.slug}` })),
    });
  }
  return { path: clean, ...p, jsonld };
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export function headToString(s: SeoData) {
  const url = `${ORIGIN}${s.path === '/' ? '' : s.path}`;
  const image = `${ORIGIN}${s.image ?? '/og/default.png'}`;
  return [
    `<title>${esc(s.title)}</title>`,
    `<meta name="description" content="${esc(s.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    s.noindex ? '<meta name="robots" content="noindex" />' : '',
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="pt_BR" />`,
    `<meta property="og:site_name" content="Souza Veículos" />`,
    `<meta property="og:title" content="${esc(s.title)}" />`,
    `<meta property="og:description" content="${esc(s.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    ...(s.jsonld ?? []).map((j) => `<script type="application/ld+json">${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`),
  ]
    .filter(Boolean)
    .join('\n    ');
}

export function applySeo(s: SeoData) {
  document.title = s.title;
  const set = (sel: string, attr: string, val: string) => document.head.querySelector(sel)?.setAttribute(attr, val);
  const url = `${ORIGIN}${s.path === '/' ? '' : s.path}`;
  set('meta[name="description"]', 'content', s.description);
  set('link[rel="canonical"]', 'href', url);
  set('meta[property="og:title"]', 'content', s.title);
  set('meta[property="og:description"]', 'content', s.description);
  set('meta[property="og:url"]', 'content', url);
}
