import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {inflateSync} from 'node:zlib';
import {runInNewContext} from 'node:vm';

const root=new URL('../public/',import.meta.url);
const context={};
runInNewContext(await readFile(new URL('scripts/icon-layout.js',root),'utf8'),context);
const layout=context.IconLayout;
function paeth(a,b,c){
  const p=a+b-c, da=Math.abs(p-a), db=Math.abs(p-b), dc=Math.abs(p-c);
  return da<=db && da<=dc ? a : db<=dc ? b : c;
}
// The bundled images are non-interlaced 8-bit RGBA PNGs.
function decodePng(bytes){
  const width=bytes.readUInt32BE(16), height=bytes.readUInt32BE(20);
  assert.deepEqual([...bytes.subarray(24,29)],[8,6,0,0,0]);
  const chunks=[];
  for (let i=8;i<bytes.length;){
    const length=bytes.readUInt32BE(i), type=bytes.toString('ascii',i+4,i+8);
    if (type==='IDAT') chunks.push(bytes.subarray(i+8,i+8+length));
    i+=length+12;
  }
  const raw=inflateSync(Buffer.concat(chunks)), stride=width*4, data=new Uint8Array(stride*height);
  for (let y=0;y<height;y++){
    const filter=raw[y*(stride+1)];
    assert.ok(filter<=4);
    for (let x=0;x<stride;x++){
      const i=y*stride+x, a=x>=4?data[i-4]:0, b=y?data[i-stride]:0, c=y&&x>=4?data[i-stride-4]:0;
      const prediction=[0,a,b,Math.floor((a+b)/2),paeth(a,b,c)][filter];
      data[i]=(raw[y*(stride+1)+1+x]+prediction)&255;
    }
  }
  return {width,height,data};
}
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
test('main-job icon is anchored to the job name, excluding the caption',async()=>{
  const app=await readFile(new URL('scripts/app.js',root),'utf8');
  const start=app.indexOf('// The small MAIN JOB caption');
  const end=app.indexOf('jobDisc(ctx, s, s.mainJob',start);
  assert.ok(start>=0 && end>start);
  const block=app.slice(start,end);
  assert.match(block,/IconLayout\.textCenter\(ctx, \[\s*\{text:Locale\.t\(j\.name\),[\s\S]*?baseline:y\+58\}\s*\]\)/);
  assert.doesNotMatch(block,/text:label/);
});
test('every icon in every bundled set has a bounded optical correction',async()=>{
  const app=await readFile(new URL('scripts/app.js',root),'utf8');
  const sets=JSON.parse(app.match(/const BUNDLED_ICON_SETS = (.*);/)[1]);
  const manifest=await readFile(new URL('scripts/icon-assets.js',root),'utf8');
  const assets=JSON.parse(manifest.split(' = ')[1].trim().replace(/;$/,''));
  let checked=0;
  for (const [set,entries] of Object.entries(sets)){
    for (const [job,key] of Object.entries(entries)){
      const src=assets[key], {width,height,data}=decodePng(await readFile(new URL(src,root)));
      const framed=layout.framedSource(src), offset=layout.opticalOffset(data,width,height,framed);
      const limit=framed ? .06 : .12;
      assert.ok(Number.isFinite(offset.x) && Math.abs(offset.x)<=width*limit+.001,set+':'+job);
      assert.ok(Number.isFinite(offset.y) && Math.abs(offset.y)<=height*limit+.001,set+':'+job);
      checked++;
    }
  }
  assert.ok(checked>=220);
});
