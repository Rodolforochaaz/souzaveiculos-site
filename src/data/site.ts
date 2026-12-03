// Dados do Instagram @souzaveiculos.gru, do catálogo do WhatsApp e da mensagem do Rodolfo.
export const SITE = {
  name: 'Souza Veículos',
  tagline: 'Compra, vende, troca e financia',
  description:
    'Souza Veículos: há 19 anos comprando, vendendo, trocando e financiando seminovos em Guarulhos. Estoque com preços, financiamento e avaliação do seu carro.',
  years: 19,
  street: 'Av. Marcial Lourenço Serôdio, 554',
  district: 'Cidade Serôdio',
  city: 'Guarulhos',
  state: 'SP',
  cep: '07151-370',
  phone: '551124674207',
  phoneDisplay: '(11) 2467-4207',
  email: 'souzaveiculos14@hotmail.com',
  instagram: 'https://www.instagram.com/souzaveiculos.gru/',
  instagramHandle: '@souzaveiculos.gru',
  catalog: 'https://wa.me/c/551124674207',
  maps: 'https://www.google.com/maps/search/?api=1&query=Av.+Marcial+Louren%C3%A7o+Ser%C3%B4dio%2C+554+-+Cidade+Ser%C3%B4dio%2C+Guarulhos+-+SP%2C+07151-370',
  mapsEmbed: 'https://www.google.com/maps?q=Av.+Marcial+Louren%C3%A7o+Ser%C3%B4dio,+554,+Guarulhos+-+SP,+07151-370&output=embed',
  avory: 'https://www.avorybr.com/',
} as const;

export const fullAddress = `${SITE.street} - ${SITE.district}, ${SITE.city} - ${SITE.state}, ${SITE.cep}`;

/** Os quatro serviços da bio, na ordem dela */
export const SERVICES = [
  { key: 'compra', title: 'Compra', text: 'Compramos o seu carro. Mande os dados e receba o contato da equipe.', to: '/avaliacao?tipo=vender' },
  { key: 'vende', title: 'Vende', text: 'Seminovos com preço à vista no site, do popular à picape.', to: '/estoque' },
  { key: 'troca', title: 'Troca', text: 'Use o seu carro como parte do pagamento do próximo.', to: '/avaliacao?tipo=trocar' },
  { key: 'financia', title: 'Financia', text: 'Escolha o carro, a entrada e o prazo e peça a simulação.', to: '/financiamento' },
] as const;
