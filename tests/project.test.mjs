import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { Script, runInNewContext } from 'node:vm';

const publicRoot = new URL('../public/', import.meta.url);
const read = path => readFile(new URL(path, publicRoot), 'utf8');

test('removed jobs cannot be selected or restored from older cards', async () => {
  const app=await read('scripts/app.js');
  const jobData=app.slice(app.indexOf('const ROLES ='),app.indexOf('const JOB_BY_NAME'));
  const hydrate=app.slice(app.indexOf('function hydrateCard('),app.indexOf('function activePhotoSlot('));
  const scope={BLANK:()=>({mainJob:'',subJobs:[],levels:{}}),DESIGNS:{},PhotoLayout:{migrate:card=>card}};
  runInNewContext(jobData+'; globalThis.jobs=JOB;',scope);
  scope.JOB=scope.jobs;
  runInNewContext(hydrate+'; globalThis.restore=hydrateCard;',scope);
  assert.equal(scope.JOB.BAS,undefined);
  const card=scope.restore({mainJob:'BAS',subJobs:['BAS','SGE'],levels:{BAS:90,SGE:100}});
  assert.equal(card.mainJob,'');
  assert.deepEqual(Array.from(card.subJobs),['SGE']);
  assert.deepEqual(Object.keys(card.levels),['SGE']);
  assert.equal(scope.restore({mainJob:'WHM'}).mainJob,'WHM');
});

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
  assert.equal(paths.length, 7);
  for (const path of paths) assert.ok((await stat(new URL(path, publicRoot))).isFile());
});

test('X sharing opens a composer with hashtags and no site URL', async () => {
  const html=await read('index.html');
  const link=html.match(/<a class="btn share-x" href="([^"]+)"([^>]*)>/);
  assert.ok(link);
  const url=new URL(link[1]);
  assert.equal(url.origin+url.pathname,'https://x.com/intent/tweet');
  assert.equal(url.searchParams.get('text'),'\n\n#FF14 #FF14キャラカード');
  assert.equal(url.searchParams.has('url'),false);
  const composer=html.match(/id="shareOpenX" href="([^"]+)"/);
  assert.equal(new URL(composer[1]).href,url.href);
  assert.match(link[2],/target="_blank"/);
  assert.match(link[2],/rel="noopener noreferrer"/);
  const actions=html.match(/<div class="actions">([\s\S]*?)<\/div>/)[1];
  assert.ok(actions.indexOf('id="btnSave"') < actions.indexOf('class="btn share-x"'));
  assert.ok(actions.indexOf('class="btn share-x"') < actions.indexOf('id="btnExport"'));
  assert.ok(!html.includes('character cards for Eorzea'));
});
