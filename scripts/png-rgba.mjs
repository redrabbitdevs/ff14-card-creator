import assert from 'node:assert/strict';
import {inflateSync} from 'node:zlib';

function paeth(a,b,c){
  const p=a+b-c, da=Math.abs(p-a), db=Math.abs(p-b), dc=Math.abs(p-c);
  return da<=db && da<=dc ? a : db<=dc ? b : c;
}
// The bundled images are non-interlaced 8-bit RGBA PNGs.
export function decodePng(bytes){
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
