import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';

const app=await readFile(new URL('../public/scripts/app.js',import.meta.url),'utf8');
const code=app.slice(app.indexOf('async function setImageFromSrc('),app.indexOf("$('file').onchange"));
test('PNG uploads retain their original bytes and full resolution in every slot',async()=>{
  const image={width:3840,height:2160};
  const scope={S:{design:'collage',extra:[]},EXTRA_IMG:[],
    loadImage:async()=>image,document:{createElement(){throw Error('PNG must bypass canvas encoding')}},
    PhotoLayout:{reset(){}},renderSlots(){},syncPhotoControls(){},update(){}};
  runInNewContext(code+'; globalThis.upload=setImageFromSrc;',scope);
  const png='data:image/png;base64,original';
  assert.equal(await scope.upload(png,0),true);
  assert.equal(await scope.upload(png,1),true);
  assert.equal(scope.S.img,png);
  assert.equal(scope.S.extra[0].src,png);
});
test('other formats convert to PNG at native dimensions',async()=>{
  const encodings=[], sizes=[], image={width:3840,height:2160};
  const scope={S:{design:'collage',extra:[]},EXTRA_IMG:[],
    loadImage:async src=>src==='upload'?image:{src},
    document:{createElement:()=>({getContext:()=>({drawImage(){}}),
      toDataURL(type,...args){encodings.push([type,...args]); sizes.push([this.width,this.height]); return 'data:image/png;base64,test';}})},
    PhotoLayout:{reset(){}},renderSlots(){},syncPhotoControls(){},update(){}};
  runInNewContext(code+'; globalThis.upload=setImageFromSrc;',scope);
  assert.equal(await scope.upload('upload',0),true);
  assert.equal(await scope.upload('upload',1),true);
  assert.deepEqual(encodings,[['image/png'],['image/png']]);
  assert.deepEqual(sizes,[[3840,2160],[3840,2160]]);
  assert.equal(scope.S.img,'data:image/png;base64,test');
  assert.equal(scope.S.extra[0].src,'data:image/png;base64,test');
});

test('portrait drawing requests high-quality interpolation',()=>{
  const draw=app.slice(app.indexOf('function drawCover('),app.indexOf('function copyNote('));
  const scope={S_render:{look:{}},PRESETS:{},PhotoLayout:{imageScale:(r,w,h,z)=>Math.max(r.w/w,r.h/h)*z}};
  runInNewContext(draw+'; globalThis.cover=drawCover;',scope);
  let quality;
  const ctx={save(){},restore(){},translate(){},rotate(){},scale(){},drawImage(){quality=this.imageSmoothingQuality}};
  scope.cover(ctx,{width:100,height:100},{x:0,y:0,w:200,h:200},0,0,1);
  assert.equal(quality,'high'); assert.equal(ctx.imageSmoothingEnabled,true);
});
