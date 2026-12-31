// Shared photo files have independent placement for each design and collage slot.
(function(root){
  const defaults = () => ({x:0, y:0, zoom:1, rot:0, flipH:false, flipV:false});
  const finite = (v, fallback) => Number.isFinite(v) ? v : fallback;
  const normalize = p => ({
    x:finite(p?.x, 0), y:finite(p?.y, 0),
    zoom:Math.min(3, Math.max(.3, finite(p?.zoom, 1))),
    rot:finite(p?.rot, 0), flipH:!!p?.flipH, flipV:!!p?.flipV
  });
  function get(card, design, slot=0){
    return normalize(card.photoLayouts?.[design]?.[slot]);
  }
  function set(card, design, slot, patch){
    const layouts = card.photoLayouts || (card.photoLayouts = {});
    const slots = layouts[design] || (layouts[design] = {});
    slots[slot] = normalize({...get(card, design, slot), ...patch});
    return slots[slot];
  }
  function reset(card, design, slot=0){
    return set(card, design, slot, defaults());
  }
  function imageScale(rect,width,height,zoom=1){
    return Math.max(rect.w/width,rect.h/height)*(zoom||1);
  }
  function migrate(card, designs){
    if (card.photoLayouts && typeof card.photoLayouts === 'object') return card;
    card.photoLayouts = {};
    const main = {x:card.imgX || 0, y:card.imgY || 0, zoom:card.zoom ?? 1,
      rot:card.rot || 0, flipH:card.flipH, flipV:card.flipV};
    for (const design of designs) set(card, design, 0, main);
    (card.extra || []).forEach((photo, i) => {
      if (photo) set(card, 'collage', i+1, {x:photo.x || 0, y:photo.y || 0});
    });
    return card;
  }
  root.PhotoLayout = Object.freeze({get, set, reset, migrate, defaults, imageScale});
})(globalThis);
