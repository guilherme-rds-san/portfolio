import { defineConfig } from 'astro/config';

// Portfólio 100% estático: o build gera HTML/CSS em dist/, servido pelo nginx.
// `site`: endereço final, usado no canonical e no Open Graph.
export default defineConfig({
  site: 'https://guilherme.techgrb.com',
  output: 'static',
  trailingSlash: 'ignore',
  build: { inlineStylesheets: 'auto' },
});
