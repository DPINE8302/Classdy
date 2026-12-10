import { URL } from 'node:url';
import { createHash } from 'node:crypto';
import { readFile, readdir, writeFile } from 'node:fs/promises';
const dist = new URL('../dist/', import.meta.url);
const assets = (await readdir(new URL('assets/', dist))).map(path => `assets/${path}`).sort();
const files = ['index.html', 'manifest.json', 'icon.svg', 'icon-192.png', 'icon-512.png', ...assets];
const hash = createHash('sha256');
for (const file of [...files, 'sw.js']) {
  hash.update(file).update(await readFile(new URL(file, dist)));
}
const worker = new URL('sw.js', dist);
const source = await readFile(worker, 'utf8');
await writeFile(worker, source.replace('__BUILD_ID__', hash.digest('hex').slice(0, 16)).replace(/\/\* __BUILD_ASSETS__ \*\/ \[[^\]]*\]/u, JSON.stringify(files)));
