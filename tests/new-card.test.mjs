import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';

const app=await readFile(new URL('../public/scripts/app.js',import.meta.url),'utf8');
function setup(){
  const elements=Object.fromEntries(['btnNew','btnSave','newCardDialog','newCardCancel','newCardDiscard','newCardSave']
    .map(id=>[id,{open:false,showModal(){this.open=true},close(){this.open=false}}]));
  const storage={}, messages=[];
  const scope={S:{name:'Original',design:'aetheryte',accent:'blue',font:'cinzel',iconSet:'set4'},
    $:id=>elements[id],store:{set(k,v){if(scope.full)return false; storage[k]=structuredClone(v); return true},async flush(){return true}},
    lib:()=>structuredClone(storage.cards||[]),LIB:'cards',thumb:()=>'thumbnail',libCount(){},
    toast:m=>messages.push(m),BLANK:()=>({name:'',id:null}),syncForm(){},update(){},
    IMG:null,EXTRA_IMG:[],ACTIVE_SLOT:0};
  const state=app.slice(app.indexOf('function cardFingerprint('),app.indexOf('function libCount('));
  const save=app.slice(app.indexOf('async function saveCurrentCard('),app.indexOf('function openLib('));
  const actions=app.slice(app.indexOf('function createNewCard('),app.indexOf("$('btnClear').onclick"));
  runInNewContext(state+save+actions+'; globalThis.markClean=()=>setCleanCardKey(cardFingerprint(S));',scope);
  scope.markClean();
  return {scope,elements,storage,messages};
}
test('new card prompts only for changes and cancel preserves the card',()=>{
  const {scope,elements}=setup();
  scope.S.name='Edited'; elements.btnNew.onclick(); assert.equal(elements.newCardDialog.open,true);
  elements.newCardCancel.onclick(); assert.equal(scope.S.name,'Edited');
  scope.S.name='Original'; elements.btnNew.onclick(); assert.equal(scope.S.name,'');
  assert.equal(elements.newCardDialog.open,false);
  elements.btnNew.onclick(); assert.equal(elements.newCardDialog.open,false);
});
test('save and discard create a new card, and failed saves preserve edits',async()=>{
  const {scope,elements,storage}=setup();
  scope.S.name='Edited'; elements.btnNew.onclick(); scope.full=true; await elements.newCardSave.onclick();
  assert.equal(scope.S.name,'Edited'); assert.equal(elements.newCardDialog.open,false);
  scope.full=false; elements.btnNew.onclick(); await elements.newCardSave.onclick();
  assert.equal(storage.cards[0].name,'Edited'); assert.equal(scope.S.name,'');
  scope.S.name='Discard me'; elements.btnNew.onclick(); elements.newCardDiscard.onclick();
  assert.equal(scope.S.name,''); assert.equal(storage.cards.length,1);
});
test('fingerprints ignore storage metadata and key order but detect photo edits',()=>{
  const {scope}=setup();
  scope.S.id='saved'; scope.S.thumb='x'; assert.equal(scope.hasUnsavedChanges(),false);
  scope.S.photoLayouts={b:2,a:1}; scope.markClean();
  scope.S.photoLayouts={a:1,b:2}; assert.equal(scope.hasUnsavedChanges(),false);
  scope.S.photoLayouts.a=3; assert.equal(scope.hasUnsavedChanges(),true);
});
