import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';

const source=await readFile(new URL('../public/scripts/card-store.js',import.meta.url),'utf8');
function backend(){
  const records=new Map(); let fail=false;
  const db={close(){},transaction(_name,mode){
    const tx={objectStore(){return {
      openCursor(){const req={}; queueMicrotask(()=>{req.result=null; req.onsuccess(); tx.oncomplete();}); return req},
      put(value,key){const copy=structuredClone(value); queueMicrotask(()=>{
        if (fail) tx.onabort(); else { records.set(key,copy); tx.oncomplete(); }
      });}
    }}};
    return tx;
  }};
  return {records,fail(){fail=true},indexedDB:{open(){const req={result:db}; queueMicrotask(()=>req.onsuccess()); return req}}};
}
function setup(indexedDB){
  const local=new Map([['aethercard.cards',JSON.stringify([{id:'legacy'}])]]);
  const scope={indexedDB,localStorage:{getItem:k=>local.get(k)??null,setItem:(k,v)=>local.set(k,v)}};
  runInNewContext(source,scope);
  return {store:scope.CardStore.create(),local};
}
test('IndexedDB accepts large photos and preserves legacy cards',async()=>{
  const idb=backend(), {store}=setup(idb.indexedDB); await store.init();
  assert.equal(store.get('aethercard.cards',[])[0].id,'legacy');
  const cards=[{id:'new',img:'data:image/png;base64,'+'x'.repeat(6_000_000)}];
  assert.equal(store.set('aethercard.cards',cards),true);
  assert.equal(await store.flush('aethercard.cards'),true);
  assert.equal(idb.records.get('aethercard.cards')[0].img.length,cards[0].img.length);
});
test('failed writes are reported and the cached value is restored',async()=>{
  const idb=backend(), {store}=setup(idb.indexedDB); await store.init();
  store.set('key',{v:1}); await store.flush('key'); idb.fail();
  store.set('key',{v:2}); assert.equal(await store.flush('key'),false);
  assert.equal(store.get('key').v,1);
});
test('localStorage remains available when IndexedDB is unavailable',async()=>{
  const {store,local}=setup(undefined); await store.init();
  assert.equal(store.set('key',{v:3}),true); assert.equal(await store.flush('key'),true);
  assert.equal(local.get('key'),'{"v":3}');
});
