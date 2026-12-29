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
  // Weight visible ink more strongly than a translucent halo. Combine the
  // ink centroid with its bounds so long, thin tips do not dominate.
  function inkCenter(weights,width,height){
    let sum=0,sx=0,sy=0, left=width,right=0,top=height,bottom=0, peak=0;
    for (const w of weights) peak=Math.max(peak,w);
    for (let y=0;y<height;y++) for (let x=0;x<width;x++){
      const w=weights[y*width+x];
      sum+=w; sx+=w*(x+.5); sy+=w*(y+.5);
      if (w>peak*.12){
        left=Math.min(left,x); right=Math.max(right,x+1);
        top=Math.min(top,y); bottom=Math.max(bottom,y+1);
      }
    }
    if (!sum || !right) return {x:width/2,y:height/2};
    return {x:.65*sx/sum+.35*(left+right)/2, y:.65*sy/sum+.35*(top+bottom)/2};
  }
  function opticalOffset(data,width,height){
    const weights=new Float32Array(width*height);
    for (let p=0;p<weights.length;p++){
      const i=p*4, alpha=data[i+3]/255;
      // Dark opaque outlines still contribute to the shape.
      const brightness=luminance(data[i],data[i+1],data[i+2]);
      weights[p]=alpha*alpha*(.3+ .7*brightness/255);
    }
    const center=inkCenter(weights,width,height);
    return {x:clamp(width/2-center.x,-width*.12,width*.12),
      y:clamp(height/2-center.y,-height*.12,height*.12)};
  }
  // Measure the symbol inside each framed tile. Keep the original artwork
  // intact when drawing so its borders and shading remain crisp.
  function framedOffset(data,width,height,kind){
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
    const center=inkCenter(weights,width,height);
    // Tile edges are conspicuous. Limit movement to keep them on the grid.
    return {x:clamp(width/2-center.x,-width*.025,width*.025),
      y:clamp(height/2-center.y,-height*.04,height*.04)};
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
  root.IconLayout = Object.freeze({sources, bounds, opticalOffset, framedSource, frameKind, framedOffset, inkCenter, textCenter});
})(globalThis);
