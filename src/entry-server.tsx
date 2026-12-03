import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import App from './App';
import { CARS } from './data/cars';
import { headToString, seoFor } from './lib/seo';

export { CARS };

export const STATIC_ROUTES = ['/', '/estoque', '/financiamento', '/avaliacao', '/comparar', '/a-loja', '/contato', '/privacidade', '/termos', '/cookies', '/links', '/404'];
export const DYNAMIC_ROUTES = CARS.map((c) => `/estoque/${c.slug}`);

export function render(url: string) {
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
  return { html, head: headToString(seoFor(url)) };
}
