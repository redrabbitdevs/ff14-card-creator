import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { Script } from 'node:vm';

const publicRoot = new URL('../public/', import.meta.url);
const read = path => readFile(new URL(path, publicRoot), 'utf8');

test('application scripts parse as classic browser scripts', async () => {
  for (const path of ['scripts/icon-assets.js', 'scripts/icon-layout.js', 'scripts/photo-layout.js', 'scripts/locale.js', 'scripts/app.js']) {
    new Script(await read(path), { filename: path });
  }
});

test('every bundled icon is a valid PNG file', async () => {
  const manifest = await read('scripts/icon-assets.js');
  const entries = JSON.parse(manifest.slice(manifest.indexOf(' = ') + 3).trim().replace(/;$/, ''));
  assert.equal(Object.keys(entries).length, 236);
  for (const [key, path] of Object.entries(entries)) {
    const bytes = await readFile(new URL(path, publicRoot));
    assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', key);
  }
});

test('entry point references existing local styles and scripts', async () => {
  const html = await read('index.html');
  const paths = [...html.matchAll(/(?:src|href)="([^"]+)"/g)]
    .map(match => match[1]).filter(path => /^(styles|scripts)\//.test(path));
  assert.equal(paths.length, 6);
  for (const path of paths) assert.ok((await stat(new URL(path, publicRoot))).isFile());
});
