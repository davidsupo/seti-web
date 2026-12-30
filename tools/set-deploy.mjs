// Configura el repositorio destino del despliegue.
//
//   npm run deploy:repo -- mi-repo        → https://USUARIO.github.io/mi-repo/
//   npm run deploy:repo -- --root         → https://TU-DOMINIO/  (raíz)
//
// Escribe deploy.config.json, que usan el build y el servidor local.
import { writeFileSync, rmSync, existsSync } from 'node:fs';
import { resolveDeploy } from '../deploy.config.mjs';

const arg = process.argv[2];

if (!arg) {
  const current = resolveDeploy();
  console.log(`
Uso:
  npm run deploy:repo -- <nombre-del-repositorio>   (páginas de proyecto)
  npm run deploy:repo -- --root                     (usuario.github.io o dominio propio)
  npm run deploy:repo -- --reset                    (volver al valor por defecto)

Base actual: ${current.base}
`);
  process.exit(0);
}

const file = new URL('../deploy.config.json', import.meta.url);

if (arg === '--reset') {
  if (existsSync(file)) rmSync(file);
  console.log(`deploy.config.json eliminado. Base por defecto: ${resolveDeploy().base}`);
  process.exit(0);
}

const config = arg === '--root' ? { base: '/' } : { repo: arg.replace(/^\/+|\/+$/g, '') };
writeFileSync(file, `${JSON.stringify(config, null, 2)}\n`, 'utf8');

const { base } = resolveDeploy();
console.log(`
✔ deploy.config.json actualizado
  Base del sitio: ${base}
  Ejecuta "npm run build" y publica el contenido de dist/ en ese repositorio.
  Para revisar en local: npm run serve
`);
