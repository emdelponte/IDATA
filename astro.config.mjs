import { defineConfig } from 'astro/config';

// Troque pelo endereço definitivo quando o site for publicado.
export default defineConfig({
  site: 'https://idata.ufv.br',
  build: { inlineStylesheets: 'always' },
});
