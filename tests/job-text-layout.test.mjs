import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';

const root=new URL('../public/scripts/',import.meta.url);
const app=await readFile(new URL('app.js',root),'utf8');
const icons=await readFile(new URL('icon-layout.js',root),'utf8');
const locale=await readFile(new URL('locale.js',root),'utf8');
const jobData=app.slice(app.indexOf('const ROLES ='),app.indexOf('const JOB_BY_NAME'));
const groupCode=app.slice(app.indexOf('function drawMainJobGroup('),app.indexOf('function jobDisc('));
const jobsCode=app.slice(app.indexOf('function jobGroups('),app.indexOf('/* Weekday/weekend'));
const chipsCode=app.slice(app.indexOf('function chips('),app.indexOf('// Text colour beside'));
function setup(){
  const calls=[], texts=[];
  const scope={BODY:'sans-serif', localStorage:{getItem(){return null},setItem(){}},
    spacing(){}, lvl:(s,j)=>s.showLevels && s.levels?.[j] ? ' '+s.levels[j] : '',
    jobDisc:(_ctx,_s,j,x,y,r)=>calls.push({j,x,y,size:r*2}),
    drawJobIcon:(_ctx,j,x,y,size)=>calls.push({j,x,y,size}),
    hasIcon:()=>true, iconInk:()=>'white', rrPath(){}, S_render:{jobIcons:true}};
  runInNewContext(icons,scope);
  runInNewContext(locale,scope);
  runInNewContext(jobData+'; globalThis.jobs=JOBS; globalThis.jobMap=JOB; globalThis.roles=ROLES;',scope);
  scope.JOBS=scope.jobs; scope.JOB=scope.jobMap; scope.ROLES=scope.roles;
  runInNewContext(groupCode+jobsCode+chipsCode+'; globalThis.groups={drawMainJobGroup,jobGroups,chips};',scope);
  const stack=[];
  const ctx={font:'',textAlign:'left',textBaseline:'alphabetic',
    save(){stack.push({font:this.font,textAlign:this.textAlign,textBaseline:this.textBaseline})},
    restore(){Object.assign(this,stack.pop())},
    measureText(text){
      const size=Number(this.font.match(/([\d.]+)px/)?.[1])||16;
      const japanese=/[\u3000-\u9fff]/.test(text);
      return {width:text.length*size*(japanese?1:.55),actualBoundingBoxAscent:text?size*(japanese?.88:.75):0,
        actualBoundingBoxDescent:text?size*(/[gjpqy]/i.test(text)?.22:.04):0};
    },
    fillText(text,x,y){texts.push({text,x,y,font:this.font,metrics:this.measureText(text)})},
    fill(){},stroke(){}};
  return {scope,ctx,calls,texts,groups:scope.groups,Locale:scope.Locale};
}
function assertGroupCenter(call,texts){
  const top=Math.min(...texts.map(t=>t.y-t.metrics.actualBoundingBoxAscent));
  const bottom=Math.max(...texts.map(t=>t.y+t.metrics.actualBoundingBoxDescent));
  assert.ok(Math.abs(call.y-(top+bottom)/2)<1e-6);
}
test('main job caption and name share an icon centre and fixed size in every language',()=>{
  const {scope,ctx,calls,texts,groups,Locale}=setup();
  for (const lang of ['en','ja','fr','de']){
    Locale.set(lang);
    for (const j of scope.JOBS) for (const config of [
      {x:100,iconSize:64,gap:16,labelBaseline:22,nameBaseline:58},
      {x:1026,align:'right',iconSize:92,gap:12,centerY:82,labelBaseline:70,nameBaseline:103,nameFont:'600 28px sans-serif'}
    ]){
      calls.length=0; texts.length=0;
      groups.drawMainJobGroup(ctx,{mainJob:j[0],showLevels:true,levels:{[j[0]]:100}}, {...config,labelColor:'white',nameColor:'white'});
      assert.equal(calls.length,1); assert.equal(texts.length,2);
      assert.equal(calls[0].size,config.iconSize,lang+':'+j[0]);
      assert.equal(calls[0].x,config.x+(config.align==='right'?-1:1)*config.iconSize/2);
      assertGroupCenter(calls[0],texts);
    }
  }
});
test('secondary icons retain the same size even when translated content leaves little room',()=>{
  const {scope,ctx,calls,groups,Locale}=setup();
  const subs=scope.JOBS.map(j=>j[0]);
  for (const lang of ['en','ja','fr','de']){
    Locale.set(lang); calls.length=0;
    groups.jobGroups(ctx,{subJobs:subs,showLevels:true},0,0,300,{maxY:1,minSize:12,maxSize:90});
    assert.equal(calls.length,subs.length);
    assert.ok(calls.every(c=>c.size===scope.IconLayout.jobIconSize),lang);
  }
});
test('main job chips centre both translated lines without resizing their icons',()=>{
  const {ctx,calls,texts,groups,Locale}=setup();
  for (const lang of ['en','ja','fr','de']){
    Locale.set(lang); calls.length=0; texts.length=0;
    groups.chips(ctx,[{icon:'SGE',caption:Locale.t('Main job').toUpperCase(),text:Locale.t('Sage')}],
      0,0,500,{h:44,pad:12,font:'700 22px sans-serif',maxY:100});
    assert.equal(calls[0].size,44);
    assertGroupCenter(calls[0],texts);
  }
});

test('asymmetric artwork is centred in both axes without changing its scale',()=>{
  const pixels=new Uint8Array(20*10*4);
  for (let y=1;y<4;y++) for (let x=2;x<6;x++) pixels[(y*20+x)*4+3]=255;
  const scope={iconOffsets:new WeakMap(),document:{createElement(){return {getContext(){return {
    drawImage(){},getImageData(){return {data:pixels}}
  }}}}}};
  runInNewContext(icons,scope);
  runInNewContext(app.slice(app.indexOf('function drawAlignedIcon('),app.indexOf('function drawJobIcon('))+
    '; globalThis.draw=drawAlignedIcon;',scope);
  const image={naturalWidth:20,naturalHeight:10}, draws=[];
  const ctx={drawImage(_image,x,y,w,h){draws.push({x,y,w,h})}};
  for (const lang of ['en','ja','fr','de']){
    assert.equal(scope.draw(ctx,image,100,80,64,'custom.png'),true);
    const {x,y,w,h}=draws.at(-1);
    assert.equal(w,64,lang); assert.equal(h,32,lang);
    assert.ok(Math.abs(x+4*(64/20)-100)<1e-6,lang+' horizontal');
    assert.ok(Math.abs(y+2.5*(64/20)-80)<1e-6,lang+' vertical');
  }
});
