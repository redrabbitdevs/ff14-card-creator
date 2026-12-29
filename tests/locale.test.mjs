import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';

const root=new URL('../public/',import.meta.url);
const source=await readFile(new URL('scripts/locale.js',root),'utf8');
function load(storage){
  const context={localStorage:{getItem:k=>storage[k]||null,setItem:(k,v)=>{storage[k]=v;}}};
  runInNewContext(source,context);
  return context.Locale;
}
test('language selection persists and can return to English',()=>{
  const storage={}, locale=load(storage);
  assert.equal(locale.get(),'en');
  assert.equal(locale.set('ja'),true);
  assert.equal(locale.t('White Mage'),'白魔道士');
  assert.equal(load(storage).get(),'ja');
  assert.equal(locale.set('unsupported'),false);
  locale.set('en');
  assert.equal(locale.t('White Mage'),'White Mage');
});
test('core labels and every bundled job have translations in all supported languages',async()=>{
  const app=await readFile(new URL('scripts/app.js',root),'utf8');
  const jobNames=[...app.matchAll(/\['[A-Z]+','([^']+)','(?:tank|healer|dps|limited|doh|dol)'/g)].map(m=>m[1]);
  assert.ok(jobNames.length>=30);
  const rows=new Map(source.match(/const rows = `([\s\S]*?)`;/)[1].split('\n')
    .map(row=>row.split('|')).map(([key,...values])=>[key,values]));
  const locale=load({});
  for (const lang of ['ja','fr','de']){
    locale.set(lang);
    for (const label of [...jobNames,'Main job','Story progress','White Mage','Looking for','Weekdays','Aetheryte','Upload screenshot']){
      const translated=locale.t(label);
      assert.ok(rows.has(label), 'Missing translation: '+label);
      assert.equal(translated,rows.get(label)[['ja','fr','de'].indexOf(lang)],lang+': '+label);
    }
    assert.equal(locale.t('A name supplied by a player'),'A name supplied by a player');
  }
});
test('localized option labels retain stable stored values',async()=>{
  const app=await readFile(new URL('scripts/app.js',root),'utf8');
  const html=await readFile(new URL('index.html',root),'utf8');
  assert.ok(app.includes('<option value="${o}">${o}</option>'));
  for (const lang of ['en','ja','fr','de']) assert.ok(html.includes('value="'+lang+'" lang="'+lang+'"'));
});
