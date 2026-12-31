import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {runInNewContext} from 'node:vm';

const app=await readFile(new URL('../public/scripts/app.js',import.meta.url),'utf8');
const code=app.slice(app.indexOf('async function setImageFromSrc('),app.indexOf("$('file').onchange"));
test('main and collage uploads use lossless PNG encoding',async()=>{
  const encodings=[], sizes=[], image={width:3200,height:1800};
  const scope={S:{design:'collage',extra:[]},EXTRA_IMG:[],
    loadImage:async src=>src==='upload'?image:{src},
    document:{createElement:()=>({getContext:()=>({drawImage(){}}),
      toDataURL(type,...args){encodings.push([type,...args]); sizes.push([this.width,this.height]); return 'data:image/png;base64,test';}})},
    PhotoLayout:{reset(){}},renderSlots(){},syncPhotoControls(){},update(){}};
  runInNewContext(code+'; globalThis.upload=setImageFromSrc;',scope);
  assert.equal(await scope.upload('upload',0),true);
  assert.equal(await scope.upload('upload',1),true);
  assert.deepEqual(encodings,[['image/png'],['image/png']]);
  assert.deepEqual(sizes,[[1600,900],[1200,675]]);
  assert.equal(scope.S.img,'data:image/png;base64,test');
  assert.equal(scope.S.extra[0].src,'data:image/png;base64,test');
});
