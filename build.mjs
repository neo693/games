import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, rmSync, writeFileSync, copyFileSync } from 'node:fs';
import { join } from 'node:path';

const DIST = 'dist';
const ASSETS_DIR = join(DIST, 'assets');

rmSync(DIST, { recursive: true, force: true });
mkdirSync(ASSETS_DIR, { recursive: true });

const ASSETS = [
  { src: 'styles.css', base: 'styles', ext: 'css' },
  { src: 'games.js', base: 'games', ext: 'js' },
  { src: 'app.js', base: 'app', ext: 'js' },
];

let html = readFileSync('index.html', 'utf8');

for (const { src, base, ext } of ASSETS) {
  const buf = readFileSync(src);
  const hash = createHash('sha256').update(buf).digest('hex').slice(0, 8);
  const outName = `${base}.${hash}.${ext}`;
  writeFileSync(join(ASSETS_DIR, outName), buf);
  html = html.replaceAll(`./${src}`, `./assets/${outName}`);
  console.log(`${src} -> assets/${outName}`);
}

writeFileSync(join(DIST, 'index.html'), html);
copyFileSync('favicon.svg', join(DIST, 'favicon.svg'));
copyFileSync('_headers', join(DIST, '_headers'));
console.log('Built dist/ successfully.');
