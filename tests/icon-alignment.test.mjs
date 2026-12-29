import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {decodePng} from '../scripts/png-rgba.mjs';
import {runInNewContext} from 'node:vm';

const root=new URL('../public/',import.meta.url);
const context={};
runInNewContext(await readFile(new URL('scripts/icon-layout.js',root),'utf8'),context);
const layout=context.IconLayout;
test('optical alignment accounts for the position of the symbol inside its grid',()=>{
  const pixels=new Uint8Array(10*10*4);
  for (let y=1;y<3;y++) for (let x=2;x<4;x++) pixels[(y*10+x)*4+3]=255;
  const offset=layout.opticalOffset(pixels,10,10);
  assert.ok(offset.x>0 && offset.y>0);
  assert.equal(layout.framedSource('assets/icons/whm-10.5.png'),true);
  assert.equal(layout.framedSource('assets/icons/whm-1.png'),false);
});
test('text centre uses both label and name ink, including descenders',()=>{
  const ctx={font:'',textBaseline:'',save(){},restore(){},
    measureText(text){return text==='MAIN JOB' ? {actualBoundingBoxAscent:10,actualBoundingBoxDescent:0}
      : {actualBoundingBoxAscent:24,actualBoundingBoxDescent:7};}};
  assert.equal(layout.textCenter(ctx,[{text:'MAIN JOB',font:'700 14px sans-serif',baseline:22},
    {text:'White Mage',font:'600 32px sans-serif',baseline:58}]),38.5);
});
test('main-job icon is anchored to the combined caption and name for every set',async()=>{
  const app=await readFile(new URL('scripts/app.js',root),'utf8');
  const start=app.indexOf('// Align the icon with the combined visible bounds');
  const end=app.indexOf('jobDisc(ctx, s, s.mainJob',start);
  assert.ok(start>=0 && end>start);
  const block=app.slice(start,end);
  assert.match(block,/IconLayout\.textCenter\(ctx, \[\s*\{text:label, font:labelFont, baseline:y\+22\},\s*\{text:name, font:nameFont, baseline:y\+58\}\s*\]\)/);
  assert.match(app,/const label = \(Locale\.t\('Main job'\)[\s\S]*?\.toUpperCase\(\);/);
  assert.match(app,/function jobDisc\(ctx, s, abbr, cx, cy, r\)[\s\S]*?drawJobIcon\(ctx, abbr, cx, cy, r\*2\)/);
});
test('framed symbols are measured independently of their tile edges',()=>{
  const width=100,height=100,pixels=new Uint8Array(width*height*4);
  for (let i=0;i<pixels.length;i+=4) pixels.set([220,210,190,255],i);
  for (let y=20;y<40;y++) for (let x=40;x<60;x++) pixels.set([35,35,35,255],(y*width+x)*4);
  const offset=layout.framedOffset(pixels,width,height,'4');
  assert.ok(offset.y>0 && offset.x===0);
  assert.equal(offset.y,4);
});
test('every resolved icon in every bundled set has a finite bounded correction',async()=>{
  const app=await readFile(new URL('scripts/app.js',root),'utf8');
  const sets=JSON.parse(app.match(/const BUNDLED_ICON_SETS = (.*);/)[1]);
  const manifest=await readFile(new URL('scripts/icon-assets.js',root),'utf8');
  const assets=JSON.parse(manifest.split(' = ')[1].trim().replace(/;$/,''));
  const decoded=new Map();
  let checked=0;
  for (const set of Object.keys(sets)){
    const sources=layout.sources(set,sets,assets);
    assert.equal(Object.keys(sources).length,34,set);
    const corrections=new Set();
    for (const [job,src] of Object.entries(sources)){
      if (!decoded.has(src)) decoded.set(src,decodePng(await readFile(new URL(src,root))));
      const {width,height,data}=decoded.get(src), kind=layout.frameKind(src);
      const offset=kind ? layout.framedOffset(data,width,height,kind) : layout.opticalOffset(data,width,height);
      const maxX=kind ? .025 : .12, maxY=kind ? .04 : .12;
      assert.ok(Number.isFinite(offset.x) && Math.abs(offset.x)<=width*maxX+.001,set+':'+job);
      assert.ok(Number.isFinite(offset.y) && Math.abs(offset.y)<=height*maxY+.001,set+':'+job);
      corrections.add((offset.y/height).toFixed(3));
      checked++;
    }
    assert.ok(corrections.size>3,set+' should use individual corrections');
  }
  assert.equal(checked,238);
});
