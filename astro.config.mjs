// @ts-check
import { defineConfig } from 'astro/config';

// URL final do site (usada em links absolutos e no sitemap).
// Troque pelo domínio real.
export default defineConfig({
  site: 'https://jogos.exemplo.edu.br',
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
});
