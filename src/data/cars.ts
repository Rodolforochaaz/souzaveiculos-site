// Estoque do catálogo do WhatsApp Business da Souza Veículos (lido em 02/12/2026), na ordem do catálogo.
// Preço à vista exatamente como no catálogo. Tipo de carroceria pelo modelo; o Yaris XLS fica sem tipo (existe hatch e sedã).

export type Body = 'Hatch' | 'Sedã' | 'SUV' | 'Picape' | 'Utilitário' | 'Monovolume' | 'Perua';

export interface Car {
  slug: string;
  brand: string;
  model: string;
  version: string;
  year: string;
  price: number;
  order: number;
  body?: Body;
  notes?: string[];
  /** chave das fotos em media-manifest.json */
  media?: string;
  /** chave do vídeo em media-manifest.json */
  video?: string;
  instagram?: string;
}

export const CARS: Car[] = [
  {
    "slug": "toyota-rav4-2013",
    "brand": "Toyota",
    "model": "RAV4",
    "version": "",
    "year": "2013",
    "price": 75000,
    "order": 0,
    "body": "SUV"
  },
  {
    "slug": "fiat-palio-economy-fire-2010",
    "brand": "Fiat",
    "model": "Palio",
    "version": "Economy Fire",
    "year": "2010",
    "price": 26000,
    "order": 1,
    "body": "Hatch"
  },
  {
    "slug": "fiat-cronos-drive-2024",
    "brand": "Fiat",
    "model": "Cronos",
    "version": "Drive",
    "year": "2024",
    "price": 82000,
    "order": 2,
    "body": "Sedã"
  },
  {
    "slug": "chevrolet-onix-joy-2018",
    "brand": "Chevrolet",
    "model": "Onix",
    "version": "Joy",
    "year": "2018",
    "price": 45000,
    "order": 3,
    "body": "Hatch"
  },
  {
    "slug": "kia-cerato-2013",
    "brand": "Kia",
    "model": "Cerato",
    "version": "",
    "year": "2013",
    "price": 55000,
    "order": 4,
    "body": "Sedã",
    "media": "cerato",
    "notes": [],
    "instagram": "https://www.instagram.com/souzaveiculos.gru/p/DeeoeDvEUeA/"
  },
  {
    "slug": "fiat-fiorino-2020",
    "brand": "Fiat",
    "model": "Fiorino",
    "version": "",
    "year": "2020",
    "price": 72000,
    "order": 5,
    "body": "Utilitário"
  },
  {
    "slug": "chevrolet-corsa-pick-up-2003",
    "brand": "Chevrolet",
    "model": "Corsa Pick-up",
    "version": "",
    "year": "2003",
    "price": 30000,
    "order": 6,
    "body": "Picape"
  },
  {
    "slug": "fiat-idea-elx-2007",
    "brand": "Fiat",
    "model": "Idea",
    "version": "ELX",
    "year": "2007",
    "price": 25000,
    "order": 7,
    "body": "Monovolume"
  },
  {
    "slug": "chevrolet-s10-2009",
    "brand": "Chevrolet",
    "model": "S10",
    "version": "",
    "year": "2009",
    "price": 55000,
    "order": 8,
    "body": "Picape"
  },
  {
    "slug": "toyota-corolla-xei-2012",
    "brand": "Toyota",
    "model": "Corolla",
    "version": "XEi",
    "year": "2012",
    "price": 65000,
    "order": 9,
    "body": "Sedã"
  },
  {
    "slug": "fiat-strada-locker-cabine-dupla-2012",
    "brand": "Fiat",
    "model": "Strada",
    "version": "Locker Cabine Dupla",
    "year": "2012",
    "price": 55000,
    "order": 10,
    "body": "Picape"
  },
  {
    "slug": "volkswagen-crossfox-2011",
    "brand": "Volkswagen",
    "model": "CrossFox",
    "version": "",
    "year": "2011",
    "price": 39000,
    "order": 11,
    "body": "Hatch"
  },
  {
    "slug": "chevrolet-onix-lt-2015",
    "brand": "Chevrolet",
    "model": "Onix",
    "version": "LT",
    "year": "2015",
    "price": 49000,
    "order": 12,
    "body": "Hatch"
  },
  {
    "slug": "hyundai-hb20-sedan-2014",
    "brand": "Hyundai",
    "model": "HB20 Sedan",
    "version": "",
    "year": "2014",
    "price": 42000,
    "order": 13,
    "body": "Sedã"
  },
  {
    "slug": "renault-sandero-stepway-2022",
    "brand": "Renault",
    "model": "Sandero",
    "version": "Stepway",
    "year": "2022",
    "price": 65000,
    "order": 14,
    "body": "Hatch"
  },
  {
    "slug": "fiat-argo-drive-2026",
    "brand": "Fiat",
    "model": "Argo",
    "version": "Drive",
    "year": "2026",
    "price": 78000,
    "order": 15,
    "body": "Hatch",
    "notes": [
      "Cor branca"
    ]
  },
  {
    "slug": "toyota-corolla-xei-2013",
    "brand": "Toyota",
    "model": "Corolla",
    "version": "XEi",
    "year": "2013",
    "price": 67000,
    "order": 16,
    "body": "Sedã"
  },
  {
    "slug": "hyundai-i30-automatico-2010",
    "brand": "Hyundai",
    "model": "i30",
    "version": "Automático",
    "year": "2010",
    "price": 49000,
    "order": 17,
    "body": "Hatch",
    "notes": [
      "Automático"
    ]
  },
  {
    "slug": "volkswagen-fox-plus-2009",
    "brand": "Volkswagen",
    "model": "Fox",
    "version": "Plus",
    "year": "2009",
    "price": 31000,
    "order": 18,
    "body": "Hatch"
  },
  {
    "slug": "fiat-idea-attractive-2013",
    "brand": "Fiat",
    "model": "Idea",
    "version": "Attractive",
    "year": "2013",
    "price": 33000,
    "order": 19,
    "body": "Monovolume",
    "notes": [
      "Flex"
    ]
  },
  {
    "slug": "volkswagen-spacefox-2009",
    "brand": "Volkswagen",
    "model": "SpaceFox",
    "version": "",
    "year": "2009",
    "price": 34000,
    "order": 20,
    "body": "Perua"
  },
  {
    "slug": "renault-kardian-2025",
    "brand": "Renault",
    "model": "Kardian",
    "version": "",
    "year": "2025",
    "price": 96000,
    "order": 21,
    "body": "SUV"
  },
  {
    "slug": "volkswagen-fox-2010",
    "brand": "Volkswagen",
    "model": "Fox",
    "version": "",
    "year": "2010",
    "price": 28000,
    "order": 22,
    "body": "Hatch"
  },
  {
    "slug": "volkswagen-saveiro-cross-2022",
    "brand": "Volkswagen",
    "model": "Saveiro",
    "version": "Cross",
    "year": "2022",
    "price": 87500,
    "order": 23,
    "body": "Picape",
    "notes": [
      "Motor 1.6",
      "Cabine dupla",
      "Completa de opcionais",
      "Central multimídia",
      "Suspensão elevada"
    ]
  },
  {
    "slug": "hyundai-hb20-sedan-2019",
    "brand": "Hyundai",
    "model": "HB20 Sedan",
    "version": "",
    "year": "2019",
    "price": 56000,
    "order": 24,
    "body": "Sedã"
  },
  {
    "slug": "fiat-mobi-2024",
    "brand": "Fiat",
    "model": "Mobi",
    "version": "",
    "year": "2024",
    "price": 57000,
    "order": 25,
    "body": "Hatch"
  },
  {
    "slug": "honda-civic-lxs-2009",
    "brand": "Honda",
    "model": "Civic",
    "version": "LXS",
    "year": "2009",
    "price": 44000,
    "order": 26,
    "body": "Sedã"
  },
  {
    "slug": "chevrolet-onix-lt-2025",
    "brand": "Chevrolet",
    "model": "Onix",
    "version": "LT",
    "year": "2025",
    "price": 73000,
    "order": 27,
    "body": "Hatch"
  },
  {
    "slug": "fiat-palio-2015",
    "brand": "Fiat",
    "model": "Palio",
    "version": "",
    "year": "2015",
    "price": 38000,
    "order": 28,
    "body": "Hatch"
  },
  {
    "slug": "toyota-yaris-xls-2019",
    "brand": "Toyota",
    "model": "Yaris",
    "version": "XLS",
    "year": "2019",
    "price": 78000,
    "order": 29
  },
  {
    "slug": "fiat-strada-working-hard-2020",
    "brand": "Fiat",
    "model": "Strada",
    "version": "Working Hard",
    "year": "2020",
    "price": 58000,
    "order": 30,
    "body": "Picape"
  },
  {
    "slug": "fiat-argo-2026",
    "brand": "Fiat",
    "model": "Argo",
    "version": "",
    "year": "2026",
    "price": 78000,
    "order": 31,
    "body": "Hatch"
  },
  {
    "slug": "hyundai-i30-2012",
    "brand": "Hyundai",
    "model": "i30",
    "version": "",
    "year": "2012",
    "price": 44000,
    "order": 32,
    "body": "Hatch"
  },
  {
    "slug": "honda-fit-2013",
    "brand": "Honda",
    "model": "Fit",
    "version": "",
    "year": "2013",
    "price": 56000,
    "order": 33,
    "body": "Hatch",
    "video": "reel-fit",
    "notes": [
      "Automático",
      "Flex"
    ],
    "instagram": "https://www.instagram.com/souzaveiculos.gru/reel/Df0ZXYMhQ0w/"
  },
  {
    "slug": "volkswagen-gol-g2-mi-1998",
    "brand": "Volkswagen",
    "model": "Gol",
    "version": "G2 Mi",
    "year": "1998",
    "price": 15000,
    "order": 34,
    "body": "Hatch"
  },
  {
    "slug": "volkswagen-fox-trend-2012",
    "brand": "Volkswagen",
    "model": "Fox",
    "version": "Trend",
    "year": "2012",
    "price": 36000,
    "order": 35,
    "body": "Hatch"
  },
  {
    "slug": "volkswagen-saveiro-2000",
    "brand": "Volkswagen",
    "model": "Saveiro",
    "version": "",
    "year": "2000",
    "price": 28000,
    "order": 36,
    "body": "Picape"
  },
  {
    "slug": "honda-hr-v-2016",
    "brand": "Honda",
    "model": "HR-V",
    "version": "",
    "year": "2016",
    "price": 84000,
    "order": 37,
    "body": "SUV"
  }
];

export const BODIES: Body[] = ['Hatch', 'Sedã', 'SUV', 'Picape', 'Utilitário', 'Monovolume', 'Perua'];
export const BRANDS = [...new Set(CARS.map((c) => c.brand))].sort();
export const carName = (c: Car) => [c.brand, c.model, c.version].filter(Boolean).join(' ');
export const shortName = (c: Car) => [c.model, c.version].filter(Boolean).join(' ');
export const findCar = (slug: string) => CARS.find((c) => c.slug === slug);
export const MIN_PRICE = Math.min(...CARS.map((c) => c.price));
export const MAX_PRICE = Math.max(...CARS.map((c) => c.price));
