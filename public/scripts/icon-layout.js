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
  root.IconLayout = Object.freeze({sources, bounds});
})(globalThis);
