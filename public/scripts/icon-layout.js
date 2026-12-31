// Icon sources and visible-pixel centering are shared by the picker and card renderer.
(function(root){
  function sources(setId, sets, assets, overrides={}){
    const base = {...sets['icon-set-1'], ...sets['icon-set-3']};
    const selected = setId === 'custom' ? base : {...base, ...sets[setId]};
    const result = Object.fromEntries(Object.entries(selected)
      .map(([job, key]) => [job, assets[key]]).filter(([,src]) => !!src));
    return setId === 'custom' ? {...result, ...overrides} : result;
  }
  function bounds(data, width, height, threshold=16){
    let left=width, top=height, right=0, bottom=0;
    for (let y=0; y<height; y++) for (let x=0; x<width; x++){
      if (data[(y*width+x)*4+3] <= threshold) continue;
      left=Math.min(left,x); top=Math.min(top,y);
      right=Math.max(right,x+1); bottom=Math.max(bottom,y+1);
    }
    return right ? {x:(width-left-right)/2, y:(height-top-bottom)/2} : {x:0,y:0};
  }
  function framedSource(src){
    return typeof src === 'string' && /-(?:3|4|10|10\.5)\.png(?:[?#]|$)/.test(src);
  }
  function frameKind(src){
    return typeof src === 'string' ? src.match(/-(3|4|10|10\.5)\.png(?:[?#]|$)/)?.[1] : undefined;
  }
  const luminance=(r,g,b) => .2126*r+.7152*g+.0722*b;
  const clamp=(v,lo,hi) => Math.max(lo,Math.min(hi,v));
  // Use the bounds of the strong symbol pixels. The centre of visual mass
  // can be far from the middle for icons with a thin stem or pointed tip.
  function inkCenter(weights,width,height){
    let peak=0, left=width,right=0,top=height,bottom=0;
    for (const w of weights) peak=Math.max(peak,w);
    if (!peak) return {x:width/2,y:height/2};
    for (let y=0;y<height;y++) for (let x=0;x<width;x++){
      if (weights[y*width+x]<peak*.5) continue;
      left=Math.min(left,x); right=Math.max(right,x+1);
      top=Math.min(top,y); bottom=Math.max(bottom,y+1);
    }
    return {x:(left+right)/2,y:(top+bottom)/2};
  }
  // Centre the solid silhouette. Faint glows and shadows can be asymmetric
  // and should not pull the visible symbol away from the text group.
  function opticalOffset(data,width,height){
    let peak=0;
    for (let i=3;i<data.length;i+=4) peak=Math.max(peak,data[i]);
    if (!peak) return {x:0,y:0};
    return bounds(data,width,height,peak*.9-0.001);
  }
  // Measure the symbol inside each framed tile. Keep the original artwork
  // intact when drawing so its borders and shading remain crisp.
  function framedCenter(data,width,height,kind){
    const edge=kind==='4' ? .055 : kind==='3' ? .17 : .12;
    const margin=kind==='4' ? .10 : kind==='3' ? .19 : .15;
    const verticalMargin=kind==='3' ? .17 : .11;
    const left=Math.round(width*edge), right=width-1-left;
    const weights=new Float32Array(width*height);
    for (let y=0;y<height;y++){
      const li=(y*width+left)*4, ri=(y*width+right)*4;
      if (y<height*verticalMargin || y>=height*(1-verticalMargin)) continue;
      for (let x=0;x<width;x++){
        if (x<width*margin || x>=width*(1-margin)) continue;
        const p=y*width+x, i=p*4, t=clamp((x-left)/(right-left),0,1);
        let diff=0;
        for (let c=0;c<3;c++) diff+=Math.abs(data[i+c]-(data[li+c]*(1-t)+data[ri+c]*t))/3;
        const brightness=luminance(data[i],data[i+1],data[i+2]);
        const ink=kind==='4' ? clamp((140-brightness)/35,0,1) : clamp((diff-25)/45,0,1);
        weights[p]=ink*data[i+3]/255;
      }
    }
    return inkCenter(weights,width,height);
  }
  function framedOffset(data,width,height,kind){
    const center=framedCenter(data,width,height,kind);
    // Move the complete tile so its measured symbol meets the text centre.
    return {x:width/2-center.x, y:height/2-center.y};
  }
  // Canvas text metrics describe the ink, including descenders.
  function textCenter(ctx, lines){
    ctx.save(); ctx.textBaseline='alphabetic';
    let top=Infinity, bottom=-Infinity;
    for (const {text,font,baseline} of lines){
      ctx.font=font;
      const m=ctx.measureText(text), size=Number(font.match(/([\d.]+)px/)?.[1]) || 16;
      const ascent=Number.isFinite(m.actualBoundingBoxAscent) ? m.actualBoundingBoxAscent : size*.75;
      const descent=Number.isFinite(m.actualBoundingBoxDescent) ? m.actualBoundingBoxDescent : size*.2;
      top=Math.min(top,baseline-ascent); bottom=Math.max(bottom,baseline+descent);
    }
    ctx.restore(); return (top+bottom)/2;
  }
  // Icon slots use design dimensions and never depend on translated text.
  const jobIconSize=34;
  function centerTextLines(ctx,lines,centerY){
    const shift=centerY-textCenter(ctx,lines);
    return lines.map(line => ({...line,baseline:line.baseline+shift}));
  }
  root.IconLayout = Object.freeze({sources, bounds, opticalOffset, framedSource, frameKind, framedCenter, framedOffset, inkCenter, textCenter, centerTextLines, jobIconSize});
})(globalThis);
