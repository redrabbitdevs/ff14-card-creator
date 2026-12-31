import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';

const publicRoot = new URL('../public/', import.meta.url);
const read = path => readFile(new URL(path, publicRoot), 'utf8');
const tags = '\n\n#FF14 #FF14キャラカード';
const site = 'https://redrabbitdevs.github.io/ff14-card-creator/';

test('header links to the creator’s Ko-fi page', async () => {
  const html = await read('index.html');
  const header = html.match(/<header class="top">([\s\S]*?)<\/header>/)?.[1];
  assert.match(header, /class="btn kofi-link" href="https:\/\/ko-fi\.com\/redrabbitdevs" target="_blank" rel="noopener noreferrer"/);
  assert.match(header, /Support on Ko-fi/);
});

test('social metadata points to a bundled 1200 by 630 PNG', async () => {
  const html = await read('index.html');
  const meta = key => html.match(new RegExp('<meta (?:property|name)="' + key + '" content="([^"]+)"'))?.[1];
  assert.equal(meta('twitter:card'), 'summary_large_image');
  assert.equal(meta('og:url'), site);
  assert.equal(meta('og:image'), meta('twitter:image'));
  assert.ok(meta('og:title') && meta('og:description') && meta('twitter:image:alt'));
  const image = new URL(meta('og:image'));
  assert.ok(image.href.startsWith(site));
  const png = await readFile(new URL(image.href.slice(site.length), publicRoot));
  assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  assert.equal(png.readUInt32BE(16), 1200);
  assert.equal(png.readUInt32BE(20), 630);
  assert.ok(png.length < 5 * 1024 * 1024);
});

test('sharing prepares the visible side locally and supports native and copy actions', async () => {
  const app = await read('scripts/app.js');
  const code = app.slice(app.indexOf('// Prepare a PNG locally'), app.indexOf('// Export\n'));
  const elements = new Map(), revoked = [], shared = [], copied = [], renders = [];
  function element(id) {
    if (!elements.has(id)) elements.set(id, {
      href: 'https://x.com/intent/tweet?text=' + encodeURIComponent(tags),
      handlers: {}, hidden: true, open: false, attributes: {},
      addEventListener(type, fn) { this.handlers[type] = fn; },
      showModal() { this.open = true; },
      removeAttribute(key) { delete this[key]; delete this.attributes[key]; },
      setAttribute(key, value) { this.attributes[key] = value; }
    });
    return elements.get(id);
  }
  class TestFile { constructor(parts, name, options) { Object.assign(this, {parts, name, ...options}); } }
  class TestClipboardItem { constructor(data) { this.data = data; } }
  const png = {type:'image/png'};
  const scope = {
    $: element, URL: { createObjectURL: () => 'blob:preview', revokeObjectURL: url => revoked.push(url) },
    // URL parsing and object URL lifecycle are both used by the application.
    Locale: {t: s => s}, File: TestFile, ClipboardItem: TestClipboardItem,
    navigator: { canShare: () => true, share: async data => shared.push(data),
      clipboard: {write: async data => copied.push(data)} },
    document: {fonts: {ready: Promise.resolve()}, createElement: () => ({toBlob: cb => cb(png)})},
    S: {name:'Test Character', design:'two', anim:'off'}, SIDE:'back',
    DESIGNS: {two: {back:true}}, renderTo: (...args) => renders.push(args)
  };
  scope.URL = class extends URL {
    static createObjectURL() { return 'blob:preview'; }
    static revokeObjectURL(url) { revoked.push(url); }
  };
  runInNewContext(code, scope);
  let prevented = false;
  await element('shareX').handlers.click({preventDefault() { prevented = true; }});
  assert.ok(prevented);
  assert.equal(renders[0][4], 'back');
  assert.equal(element('shareDownload').download, 'Test-Character-card-back.png');
  assert.equal(element('shareNative').hidden, false);
  await element('shareNative').onclick();
  assert.equal(shared[0].text, tags);
  assert.equal('url' in shared[0], false);
  assert.equal(shared[0].files[0].type, 'image/png');
  await element('shareCopy').onclick();
  assert.equal(copied[0][0].data['image/png'], png);
  assert.equal(element('shareOpenXLabel').textContent, 'Copy image and open X');
  assert.equal(element('sharePasteHint').hidden, false);
  element('shareOpenX').handlers.click();
  assert.equal(copied[1][0].data['image/png'], png);
  element('shareDialog').handlers.close();
  assert.deepEqual(revoked, ['blob:preview']);
  assert.equal(element('shareCopy').disabled, true);
});
