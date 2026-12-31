import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';
import { inflateSync } from 'node:zlib';

const root = new URL('../public/', import.meta.url);
async function helper(name, globalName){
  const context = {};
  runInNewContext(await readFile(new URL('scripts/' + name, root), 'utf8'), context);
  return context[globalName];
}
const plain = value => JSON.parse(JSON.stringify(value));

test('photo scale reflects the actual crop and zoom', async()=>{
  const layout=await helper('photo-layout.js','PhotoLayout');
  assert.equal(layout.imageScale({w:760,h:900},1600,900,1),1);
  assert.equal(layout.imageScale({w:760,h:900},1600,900,1.5),1.5);
  assert.equal(layout.imageScale({w:760,h:900},3200,1800,1),.5);
});

test('photo transforms are independent across designs and collage slots', async () => {
  const layout = await helper('photo-layout.js', 'PhotoLayout');
  const card = {photoLayouts:{}};
  layout.set(card, 'aetheryte', 0, {x:.3, y:-.1, zoom:1.8, rot:90});
  layout.set(card, 'collage', 1, {zoom:2.2, x:.2});
  layout.set(card, 'collage', 0, {zoom:.8});
  assert.deepEqual(plain(layout.get(card, 'plate')), plain(layout.defaults()));
  assert.equal(layout.get(card, 'aetheryte').zoom, 1.8);
  assert.equal(layout.get(card, 'collage', 1).zoom, 2.2);
  layout.reset(card, 'collage', 0);
  assert.equal(layout.get(card, 'collage', 1).zoom, 2.2);
  assert.equal(layout.get(plain(card), 'aetheryte').rot, 90);
  assert.equal(layout.set(card, 'minimal', 0, {zoom:100}).zoom, 3);
});

test('legacy cards preserve their existing placement on migration', async () => {
  const layout = await helper('photo-layout.js', 'PhotoLayout');
  const card = {imgX:.2, imgY:-.3, zoom:1.4, rot:90, flipH:true, extra:[{x:.1,y:.2}]};
  layout.migrate(card, ['aetheryte','plate','collage']);
  assert.equal(layout.get(card, 'plate').zoom, 1.4);
  assert.equal(layout.get(card, 'collage', 1).y, .2);
  layout.set(card, 'plate', 0, {zoom:2});
  assert.equal(layout.get(card, 'aetheryte').zoom, 1.4);
  layout.migrate(card, ['plate']);
  assert.equal(layout.get(card, 'plate').zoom, 2);
});

test('each icon set uses its own sources and ignores uploaded overrides', async () => {
  const icons = await helper('icon-layout.js', 'IconLayout');
  const app = await readFile(new URL('scripts/app.js', root), 'utf8');
  const sets = JSON.parse(app.match(/const BUNDLED_ICON_SETS = (.*);/)[1]);
  const manifest = await readFile(new URL('scripts/icon-assets.js', root), 'utf8');
  const assets = JSON.parse(manifest.slice(manifest.indexOf(' = ') + 3).trim().replace(/;$/, ''));
  const pld = new Set();
  for (const [id, set] of Object.entries(sets)){
    const sources = icons.sources(id, sets, assets, {PLD:'custom.png'});
    for (const [job, key] of Object.entries(set)) assert.equal(sources[job], assets[key], id + ':' + job);
    pld.add(sources.PLD);
  }
  assert.equal(pld.size, 7);
  assert.equal(icons.sources('custom', sets, assets, {PLD:'custom.png'}).PLD, 'custom.png');
});

test('visible bounds center artwork on both axes', async () => {
  const icons = await helper('icon-layout.js', 'IconLayout');
  const pixels = new Uint8ClampedArray(4*4*4);
  pixels[(1*4+0)*4+3] = 255;
  pixels[(2*4+1)*4+3] = 255;
  assert.deepEqual(plain(icons.bounds(pixels, 4, 4)), {x:1,y:0});
  assert.deepEqual(plain(icons.bounds(new Uint8Array(64), 4, 4)), {x:0,y:0});
});

function crc32(bytes){
  let crc = 0xffffffff;
  for (const byte of bytes){
    crc ^= byte;
    for (let i=0; i<8; i++) crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
  }
  return (crc ^ 0xffffffff) >>> 0;
}
test('all bundled PNG chunks and compressed image streams are valid', async () => {
  const manifest = await readFile(new URL('scripts/icon-assets.js', root), 'utf8');
  const assets = JSON.parse(manifest.slice(manifest.indexOf(' = ') + 3).trim().replace(/;$/, ''));
  for (const path of Object.values(assets)){
    const bytes = await readFile(new URL(path, root));
    let offset=8, ended=false; const imageData=[];
    while (offset < bytes.length){
      assert.ok(offset+12 <= bytes.length, path);
      const length=bytes.readUInt32BE(offset), end=offset+12+length;
      assert.ok(end <= bytes.length, path);
      const chunk=bytes.subarray(offset+4, end-4), type=chunk.toString('ascii',0,4);
      assert.equal(crc32(chunk), bytes.readUInt32BE(end-4), path + ':' + type);
      if (type === 'IDAT') imageData.push(chunk.subarray(4));
      if (type === 'IEND') ended=true;
      offset=end;
    }
    assert.ok(ended && imageData.length, path);
    assert.ok(inflateSync(Buffer.concat(imageData)).length, path);
  }
});
