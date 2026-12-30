/**
 * Resolución de la ruta base del sitio (una sola fuente de verdad).
 *
 * Prioridad:
 *   1. BASE_PATH (variable de entorno)
 *   2. GITHUB_REPOSITORY (GitHub Actions)
 *   3. deploy.config.json  ← lo escribe `npm run deploy:repo -- <nombre>`
 *   4. REPO_FALLBACK
 *
 * Un repositorio llamado `usuario.github.io` se sirve en la raíz ("/").
 */
import { readFileSync } from 'node:fs';

export const REPO_FALLBACK = 'seti-web';

const normalizeBase = (value) => {
  if (!value) return '/';
  const clean = value.trim().replace(/^\/+|\/+$/g, '');
  return clean ? `/${clean}/` : '/';
};

const isUserSite = (repo) => repo.endsWith('.github.io');

const readConfig = () => {
  try {
    return JSON.parse(readFileSync(new URL('./deploy.config.json', import.meta.url), 'utf8'));
  } catch {
    return {};
  }
};

export function resolveDeploy() {
  const config = readConfig();
  const [owner, repoFromEnv] = (process.env.GITHUB_REPOSITORY ?? '').split('/');

  let base;
  if (process.env.BASE_PATH) {
    base = normalizeBase(process.env.BASE_PATH);
  } else if (repoFromEnv) {
    base = isUserSite(repoFromEnv) ? '/' : normalizeBase(repoFromEnv);
  } else if (config.base) {
    base = normalizeBase(config.base);
  } else if (config.repo) {
    base = isUserSite(config.repo) ? '/' : normalizeBase(config.repo);
  } else {
    base = isUserSite(REPO_FALLBACK) ? '/' : normalizeBase(REPO_FALLBACK);
  }

  const site =
    process.env.SITE_URL ??
    (owner ? `https://${owner}.github.io` : config.site) ??
    'https://davidsupo.github.io';

  return { base, site: site.replace(/\/+$/, ''), config };
}
