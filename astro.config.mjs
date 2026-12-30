// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { resolveDeploy } from './deploy.config.mjs';

/* ────────────────────────────────────────────────────────────────────────────
   RUTA BASE DEL SITIO
   GitHub Pages publica los repositorios de proyecto en /NOMBRE-REPO/, no en la raíz.
   La base se resuelve en deploy.config.mjs, en este orden:
     1. BASE_PATH (entorno)          4. deploy.config.json  (`npm run deploy:repo`)
     2. GITHUB_REPOSITORY (Actions)  5. REPO_FALLBACK
   Para cambiarla:  npm run deploy:repo -- nombre-del-repo
   ──────────────────────────────────────────────────────────────────────────── */

const { base, site } = resolveDeploy();

// https://astro.build/config
export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
  build: {
    inlineStylesheets: 'auto',
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport',
  },
  devToolbar: { enabled: false },
});
