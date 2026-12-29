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
  // Estimate the visible symbol's centre independently for each image. Framed
  // icons use the local tile colour as a background estimate.
  function opticalOffset(data, width, height, framed=false){
    let weight=0, sx=0, sy=0;
    const left=Math.round(width*.14), right=Math.round(width*.86);
    for (let y=0; y<height; y++){
      const li=(y*width+left)*4, ri=(y*width+right)*4;
      for (let x=0; x<width; x++){
        const i=(y*width+x)*4, alpha=data[i+3]/255;
        let w;
        if (framed){
          if (x<left || x>right || y<height*.13 || y>=height*.87) continue;
          const t=(x-left)/(right-left);
          let diff=0;
          for (let c=0; c<3; c++) diff+=Math.abs(data[i+c]-(data[li+c]*(1-t)+data[ri+c]*t));
          w=Math.pow(Math.max(0,diff/3-12),1.5)*alpha;
        } else {
          w=alpha*alpha;
        }
        weight+=w; sx+=w*(x+.5); sy+=w*(y+.5);
      }
    }
    if (!weight) return bounds(data,width,height);
    const limit=framed ? .06 : .12;
    const clamp=(v, extent) => Math.max(-extent*limit, Math.min(extent*limit, v));
    return {x:clamp(width/2-sx/weight,width), y:clamp(height/2-sy/weight,height)};
  }
  function framedSource(src){
    return typeof src === 'string' && /-(?:3|4|10|10\.5)\.png(?:[?#]|$)/.test(src);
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
  root.IconLayout = Object.freeze({sources, bounds, opticalOffset, framedSource, textCenter});
})(globalThis);
