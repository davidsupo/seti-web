// Copia el contenido de dist/ al clon local del repositorio de publicación
// (por ejemplo seti-dist), conservando .git y eliminando archivos viejos.
//
// Uso:
//   npm run publish:dist -- "C:\ruta\al\clone\seti-dist"
//
// No hace commit ni push: solo deja los archivos listos.
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.join(projectRoot, 'dist');
const targetArg = process.argv[2];

if (!targetArg) {
  console.error(`
Uso: npm run publish:dist -- "C:\\ruta\\al\\clone\\seti-dist"

Primero compila con "npm run build" y verifica con "npm run serve".
`);
  process.exit(1);
}

const target = path.resolve(targetArg);

const fail = (message) => {
  console.error(`\n✖ ${message}\n`);
  process.exit(1);
};

// ── Comprobaciones de seguridad ─────────────────────────────────────────────
if (target === projectRoot || target.startsWith(projectRoot + path.sep)) {
  fail('La carpeta destino no puede estar dentro del proyecto.');
}
if (target === path.parse(target).root) {
  fail('No se puede usar la raíz de la unidad como destino.');
}

try {
  await fs.access(source);
} catch {
  fail('No existe dist/. Ejecuta "npm run build" primero.');
}

try {
  await fs.access(path.join(target, '.git'));
} catch {
  fail(`"${target}" no parece un repositorio git (falta .git). Clónalo primero:\n   git clone https://github.com/davidsupo/seti-dist.git`);
}

// ── Limpieza (todo menos .git) ──────────────────────────────────────────────
const entries = await fs.readdir(target, { withFileTypes: true });
for (const entry of entries) {
  if (entry.name === '.git') continue;
  await fs.rm(path.join(target, entry.name), { recursive: true, force: true });
}

// ── Copia ───────────────────────────────────────────────────────────────────
await fs.cp(source, target, { recursive: true, force: true });

const count = async (dir) => {
  let total = 0;
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    if (entry.name === '.git') continue;
    total += entry.isDirectory()
      ? await count(path.join(dir, entry.name))
      : 1;
  }
  return total;
};

console.log(`
✔ dist/ copiado en ${target}
  Archivos: ${await count(target)}
  Incluye .nojekyll: ${(await fs.readdir(target)).includes('.nojekyll') ? 'sí' : 'NO (revisa el build)'}

Siguiente paso:
  cd "${target}"
  git add -A
  git commit -m "Publicar sitio SETI Technology"
  git push
`);
