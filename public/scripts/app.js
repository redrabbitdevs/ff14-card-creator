/* ---------- Game data (current as of Patch 7.56, Sept 2026; Evercold 8.0 jobs added as revealed) ---------- */
const WORLDS = {
  Aether:['Adamantoise','Cactuar','Faerie','Gilgamesh','Jenova','Midgardsormr','Sargatanas','Siren'],
  Crystal:['Balmung','Brynhildr','Coeurl','Diabolos','Goblin','Malboro','Mateus','Zalera'],
  Dynamis:['Cuchulainn','Golem','Halicarnassus','Kraken','Maduin','Marilith','Rafflesia','Seraph'],
  Primal:['Behemoth','Excalibur','Exodus','Famfrit','Hyperion','Lamia','Leviathan','Ultros'],
  Chaos:['Cerberus','Louisoix','Moogle','Omega','Phantom','Ragnarok','Sagittarius','Spriggan'],
  Light:['Alpha','Lich','Odin','Phoenix','Raiden','Shiva','Twintania','Zodiark'],
  Materia:['Bismarck','Ravana','Sephirot','Sophia','Zurvan'],
  Elemental:['Aegis','Atomos','Carbuncle','Garuda','Gungnir','Kujata','Tonberry','Typhon'],
  Gaia:['Alexander','Bahamut','Durandal','Fenrir','Ifrit','Ridill','Tiamat','Ultima'],
  Mana:['Anima','Asura','Chocobo','Hades','Ixion','Masamune','Pandaemonium','Titan'],
  Meteor:['Belias','Mandragora','Ramuh','Shinryu','Unicorn','Valefor','Yojimbo','Zeromus'],
};
const WORLD_DC = {}; for (const dc in WORLDS) WORLDS[dc].forEach(w => WORLD_DC[w.toLowerCase()] = [w, dc]);
const RACES = ['Hyur','Elezen','Lalafell',"Miqo'te",'Roegadyn','Au Ra','Hrothgar','Viera'];
const PROGRESS = ['A Realm Reborn','Heavensward','Stormblood','Shadowbringers','Endwalker','Dawntrail','All caught up'];
const ROLES = {
  tank:{c:'#3d6fd1',n:'Tanks'}, healer:{c:'#3c9a62',n:'Healers'}, dps:{c:'#b9403f',n:'DPS'},
  limited:{c:'#8a5cc7',n:'Limited jobs'}, doh:{c:'#b98330',n:'Crafters'}, dol:{c:'#6c962c',n:'Gatherers'}
};
const JOBS = [
 ['PLD','Paladin','tank'],['WAR','Warrior','tank'],['DRK','Dark Knight','tank'],['GNB','Gunbreaker','tank'],
 /* Evercold physical ranged DPS: add here once revealed (Fan Festival Tokyo, Oct 31 2026) */
 ['WHM','White Mage','healer'],['SCH','Scholar','healer'],['AST','Astrologian','healer'],['SGE','Sage','healer'],
 ['MNK','Monk','dps'],['DRG','Dragoon','dps'],['NIN','Ninja','dps'],['SAM','Samurai','dps'],['RPR','Reaper','dps'],['VPR','Viper','dps'],
 ['BRD','Bard','dps'],['MCH','Machinist','dps'],['DNC','Dancer','dps'],
 ['BLM','Black Mage','dps'],['SMN','Summoner','dps'],['RDM','Red Mage','dps'],['PCT','Pictomancer','dps'],
 ['BLU','Blue Mage','limited'],['BST','Beastmaster','limited'],
 ['CRP','Carpenter','doh'],['BSM','Blacksmith','doh'],['ARM','Armorer','doh'],['GSM','Goldsmith','doh'],
 ['LTW','Leatherworker','doh'],['WVR','Weaver','doh'],['ALC','Alchemist','doh'],['CUL','Culinarian','doh'],
 ['MIN','Miner','dol'],['BTN','Botanist','dol'],['FSH','Fisher','dol'],
];
const JOB = Object.fromEntries(JOBS.map(j => [j[0], {abbr:j[0], name:j[1], role:j[2], short:j[3]||j[0], note:j[4]||''}]));
const JOB_BY_NAME = Object.fromEntries(JOBS.map(j => [j[1].toLowerCase(), j[0]]));
const CAP = {tank:100, healer:100, dps:100, doh:100, dol:100, BLU:80, BST:50};
const capOf = a => CAP[a] || CAP[JOB[a].role] || 100;
const STYLES = ['Leveling','Raiding','PvP','Deep dungeons','Field ops','Treasure maps','The Hunt','Crafting','Gathering','Fishing','Gil making','Glamour','Housing','GPose','Role-play','Performance','Collecting','Mentoring'];
const LOOKING = ['Friends','Static','GPose buddies','Free Company','Prog partners','Chatting','Glam buddies'];
const CONTENT = ['Story','Extreme','Unreal','Chaotic','Savage','Ultimate'];
const SLOTS = ['Morning','Afternoon','Evening','Late night'];
const ACCENTS = [['Crystal','#6ec3e8'],['Garnet','#c9435f'],['Aventurine','#3faf7f'],['Topaz','#d9a441'],['Amethyst','#9b7be0']];
const FONTS = {
  cinzel:"'Cinzel', 'Times New Roman', serif",
  cormorant:"'Cormorant Garamond', Georgia, serif",
  outfit:"'Outfit', 'Segoe UI', sans-serif",
  maru:"'Zen Maru Gothic', 'Hiragino Maru Gothic ProN', sans-serif",
};
const BODY = "'Outfit', 'Zen Maru Gothic', system-ui, sans-serif";
const SERIF_I = "'Cormorant Garamond', Georgia, serif";

/* ---------- State ---------- */
const SAMPLE = () => ({
  id:null, design:'aetheryte', accent:'#6ec3e8', font:'cinzel',
  name:'Aurelie Vantienne', title:'Wandering Healer', world:'Cactuar', race:'Elezen', progress:'All caught up', pronouns:'she/her',
  mainJob:'WHM', subJobs:['SCH','SGE','BRD','CUL'], styles:['Raiding','Glamour','GPose','Role-play'],
  content:['Savage'], times:['wd-Evening','wd-Late night','we-Afternoon'],
  bio:'Tea enthusiast, part-time healer, full-time screenshot goblin. Always happy to help sprouts through roulettes.',
  fc:'Moonlit Lanterns', handle:'@aurelie.xiv', img:null, imgX:0, imgY:0, zoom:1,
  levels:{}, showLevels:false, lodestoneId:'',
  lookingFor:['Friends','GPose buddies'], dim:'black', dimAmt:.55,
  photoLayouts:{}, jobIcons:true, iconSet:'set4', themeBg:true, anim:'off', fxTypes:[], fxAmount:1, look:{b:1,w:0,s:1}, extra:[], collage:'hero', seamless:true, copyright:true,
  stickers:[{t:'sparkle', x:.045, y:.9, s:.07, r:0, c:'accent'},{t:'sparkle', x:.08, y:.84, s:.035, r:0, c:'white'}],
});
const BLANK = () => ({...SAMPLE(), name:'', title:'', world:'', race:'', progress:'', pronouns:'', mainJob:'', subJobs:[], styles:[], content:[], times:[], bio:'', fc:'', handle:'', levels:{}, showLevels:false, lodestoneId:'', stickers:[], headline:'', subhead:'', lookingFor:[], extra:[]});
let S = SAMPLE();
let IMG = null, EXTRA_IMG = [], FILE_SLOT = 0, ACTIVE_SLOT = 0;
async function loadAll(){ IMG = await loadImage(S.img); EXTRA_IMG = await Promise.all((S.extra||[]).map(e => e ? loadImage(e.src) : null)); }

const store = CardStore.create();

/* ---------- Colour helpers ---------- */
const hx = h => { h = h.replace('#',''); if (h.length===3) h = h.split('').map(c=>c+c).join(''); const n = parseInt(h,16); return [n>>16&255, n>>8&255, n&255]; };
const toHex = a => '#' + a.map(v => Math.round(Math.max(0,Math.min(255,v))).toString(16).padStart(2,'0')).join('');
const mix = (a,b,t) => { const A = hx(a), B = hx(b); return toHex(A.map((v,i) => v + (B[i]-v)*t)); };
const rgba = (h,a) => { const [r,g,b] = hx(h); return `rgba(${r},${g},${b},${a})`; };

/* ---------- Canvas helpers ---------- */
function rrPath(ctx,x,y,w,h,r){ r = Math.min(r,w/2,h/2); ctx.beginPath(); ctx.moveTo(x+r,y); ctx.arcTo(x+w,y,x+w,y+h,r); ctx.arcTo(x+w,y+h,x,y+h,r); ctx.arcTo(x,y+h,x,y,r); ctx.arcTo(x,y,x+w,y,r); ctx.closePath(); }
function spacing(ctx,px){ try { ctx.letterSpacing = px + 'px'; } catch {} }
function fitFont(ctx, text, maxW, size, min, weight, fam){
  while (size > min){ ctx.font = `${weight} ${size}px ${fam}`; if (ctx.measureText(text).width <= maxW) break; size -= 2; }
  ctx.font = `${weight} ${size}px ${fam}`; return size;
}
function ellip(ctx, t, w){ if (ctx.measureText(t).width <= w) return t; while (t.length && ctx.measureText(t+'…').width > w) t = t.slice(0,-1); return t + '…'; }
function wrap(ctx, text, x, y, maxW, lh, maxLines){
  const words = text.split(/\s+/).filter(Boolean); const lines = []; let cur = '';
  const push = w => { const test = cur ? cur + ' ' + w : w; if (ctx.measureText(test).width <= maxW) cur = test; else { if (cur) lines.push(cur); cur = w; } };
  for (const w of words){
    if (ctx.measureText(w).width > maxW){ for (const ch of w){ if (ctx.measureText(cur+ch).width > maxW){ lines.push(cur); cur = ch; } else cur += ch; } }
    else push(w);
  }
  if (cur) lines.push(cur);
  const out = lines.slice(0, maxLines);
  if (lines.length > maxLines && out.length) out[out.length-1] = ellip(ctx, out[out.length-1] + '…', maxW).replace(/……$/,'…');
  out.forEach((l,i) => ctx.fillText(l, x, y + i*lh));
  return y + out.length*lh;
}
/* chips: returns y below the last row, stops before maxY */
function chips(ctx, items, x, y, maxW, o){
  const h = o.h||40, pad = o.pad||16, gap = o.gap||10;
  let cx = x, cy = y, drawn = 0;
  for (const it of items){
    ctx.font=o.font;
    const ico = it.icon && S_render.jobIcons !== false && hasIcon(it.icon);
    const captionFont=it.caption ? `700 ${Math.max(8,Math.round(h*.23))}px ${BODY}` : null;
    let textW=ctx.measureText(it.text||'').width;
    if (captionFont){
      ctx.font=captionFont;
      textW=Math.max(textW,ctx.measureText(it.caption).width);
      ctx.font=o.font;
    }
    const w = ico ? (it.text || it.caption ? h + textW + pad*.7 : h) : textW + pad*2;
    if (cx + w > x + maxW && cx > x){ cx = x; cy += h + gap; }
    if (cy + h > o.maxY) break;
    if (!ico){
      rrPath(ctx, cx, cy, w, h, o.radius ?? h/2);
      if (it.fill || o.fill){ ctx.fillStyle = it.fill || o.fill; ctx.fill(); }
      if (o.stroke && !it.fill){ ctx.strokeStyle = o.stroke; ctx.lineWidth = 2; ctx.stroke(); }
    }
    const lines=it.caption
      ? [{text:it.caption,font:captionFont,baseline:cy+h*.38},{text:it.text,font:o.font,baseline:cy+h*.82}]
      : [{text:it.text||'',font:o.font,baseline:0}];
    const group=IconLayout.centerTextLines(ctx,lines,cy+h/2);
    if (ico) drawJobIcon(ctx,it.icon,cx+h/2,cy+h/2,h);
    ctx.save(); ctx.textBaseline='alphabetic'; ctx.textAlign='left';
    ctx.fillStyle=ico ? iconInk() : (it.color || o.color);
    const tx=ico ? cx+h+2 : cx+pad;
    for (const line of group){
      ctx.font=line.font; if (line.text) ctx.fillText(line.text,tx,line.baseline);
    }
    ctx.restore();
    cx += w + gap; drawn++;
  }
  ctx.textBaseline = 'alphabetic';
  return drawn ? cy + h : y;
}
// Text colour beside a bare job icon: light on dark designs, dark on light ones
function iconInk(){ const s = S_render, d = DESIGNS[s.design];
  const light = !d.dark || (s.design === 'namecard' && s.dim === 'white');
  return light ? '#1b2131' : '#ffffff'; }
const PRESETS = {
  none:'', bw:'grayscale(1) contrast(1.08)', noir:'grayscale(1) contrast(1.35) brightness(.9)',
  sepia:'sepia(.75) contrast(1.05)', vivid:'saturate(1.45) contrast(1.12)', faded:'contrast(.82) saturate(.75) brightness(1.08)',
};
function drawCover(ctx, img, r, ox, oy, zoom, tr){
  tr = tr || {};
  const rot = (tr.rot || 0) * Math.PI/180;
  // size is set by zoom only, not by rotation
  const sc = PhotoLayout.imageScale(r,img.width,img.height,zoom), dw = img.width*sc, dh = img.height*sc;
  const cx = r.x + r.w/2 + (ox||0)*r.w, cy = r.y + r.h/2 + (oy||0)*r.h;
  const L = S_render.look || {}, f = [];
  if (PRESETS[L.p]) f.push(PRESETS[L.p]);
  if ((L.b ?? 1) !== 1) f.push(`brightness(${L.b})`);
  if ((L.c ?? 1) !== 1) f.push(`contrast(${L.c})`);
  if ((L.s ?? 1) !== 1) f.push(`saturate(${L.s})`);
  if (L.blur) f.push(`blur(${(L.blur * Math.max(r.w, r.h) / 1000).toFixed(2)}px)`);
  const prev = ctx.filter || 'none';
  ctx.save();
  ctx.imageSmoothingEnabled=true;
  ctx.imageSmoothingQuality='high';
  if (f.length) try { ctx.filter = (prev !== 'none' ? prev + ' ' : '') + f.join(' '); } catch {}
  ctx.translate(cx, cy); ctx.rotate(rot); ctx.scale(tr.fh ? -1 : 1, tr.fv ? -1 : 1);
  ctx.drawImage(img, -dw/2, -dh/2, dw, dh);
  ctx.restore();
  try { ctx.filter = prev; } catch {}
  if (L.w){ ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.globalAlpha = Math.min(1, Math.abs(L.w) * .6); ctx.fillStyle = L.w > 0 ? '#ff9a3c' : '#3f7fe0'; ctx.fillRect(r.x, r.y, r.w, r.h); ctx.restore(); }
  if (L.v){ const g = ctx.createRadialGradient(r.x + r.w/2, r.y + r.h/2, Math.min(r.w, r.h)*.3, r.x + r.w/2, r.y + r.h/2, Math.hypot(r.w, r.h)*.6);
    g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${Math.min(.85, L.v)})`); ctx.fillStyle = g; ctx.fillRect(r.x, r.y, r.w, r.h); }
}
function copyNote(ctx, s, x, y, align, col, shadow){
  if (s.copyright === false) return;
  ctx.save(); ctx.font = `500 16px ${BODY}`; ctx.fillStyle = col; ctx.textAlign = align || 'left';
  if (shadow){ ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 4; }
  ctx.fillText('© SQUARE ENIX', x, y); ctx.restore();
}
const portraitBgOf = s => !s.portraitBg ? '' : s.portraitBg === 'accent' ? s.accent : s.portraitBg;
function drawPortrait(ctx, r, clip, dark){
  ctx.save(); clip(); ctx.clip();
  if (IMG && portraitBgOf(S_render)){ ctx.fillStyle = portraitBgOf(S_render); ctx.fillRect(r.x, r.y, r.w, r.h); }
  if (IMG){
    const p = PhotoLayout.get(S_render, S_render.design);
    drawCover(ctx, IMG, r, p.x, p.y, p.zoom, {rot:p.rot, fh:p.flipH, fv:p.flipV});
  } else {
    const g = ctx.createLinearGradient(r.x, r.y, r.x+r.w, r.y+r.h);
    g.addColorStop(0, mix(S_render.accent, dark ? '#0c1222' : '#ffffff', dark ? .55 : .55));
    g.addColorStop(1, mix(S_render.accent, dark ? '#0c1222' : '#dfe4ee', .85));
    ctx.fillStyle = g; ctx.fillRect(r.x, r.y, r.w, r.h);
    ctx.strokeStyle = rgba(dark ? '#ffffff' : '#1c2230', .35); ctx.lineWidth = 2;
    const cx = r.x + r.w/2, cy = r.y + r.h/2;
    ctx.beginPath(); ctx.moveTo(cx, cy-70); ctx.lineTo(cx+46, cy); ctx.lineTo(cx, cy+70); ctx.lineTo(cx-46, cy); ctx.closePath(); ctx.stroke();
    ctx.fillStyle = rgba(dark ? '#ffffff' : '#1c2230', .7); ctx.font = `500 28px ${BODY}`; ctx.textAlign = 'center';
    ctx.fillText(Locale.t('Add a screenshot'), cx, cy + 120); ctx.textAlign = 'left';
  }
  ctx.restore();
}
function diamond(ctx,x,y,s,fill){ ctx.beginPath(); ctx.moveTo(x,y-s); ctx.lineTo(x+s*.7,y); ctx.lineTo(x,y+s); ctx.lineTo(x-s*.7,y); ctx.closePath(); fill ? ctx.fill() : ctx.stroke(); }

/* ---------- Derived text ---------- */
let S_render = S;
const worldLine = s => { const m = WORLD_DC[(s.world||'').trim().toLowerCase()]; return m ? `${m[0]} (${m[1]})` : (s.world||'').trim(); };
function timeText(s){
  const part = (p, lbl) => { const t = SLOTS.filter(x => s.times.includes(p+'-'+x)).map(x=>Locale.t(x)); return t.length ? `${Locale.t(lbl.slice(0,-1))} ${t.join(', ')}` : ''; };
  return [part('wd','Weekdays:'), part('we','Weekends:')].filter(Boolean).join('   ');
}
const lvl = (s,j) => (s.showLevels && s.levels && s.levels[j]) ? ' ' + s.levels[j] : '';
const progressName = s => PROGRESS.includes(s.progress) ? Locale.t(s.progress) : s.progress;
const choices = (items, allowed) => (items || []).map(v => allowed.includes(v) ? Locale.t(v) : v);
const jobChip = (s, j, full) => {
  const caption=full && j===s.mainJob ? Locale.t('Main job').toUpperCase() : '';
  const icon=s.jobIcons !== false && hasIcon(j) ? j : null;
  const text=full ? Locale.t(JOB[j].name) + lvl(s,j) : icon ? lvl(s,j).trim() : JOB[j].short + lvl(s,j);
  return {icon, text, caption,
    fill:ROLES[JOB[j].role].c, color:'#fff'};
};
const badgeChips = s => choices(s.badges, BADGES).map(t => ({text:t, fill:s.accent, color:hx(s.accent).reduce((a,v)=>a+v,0) > 520 ? '#141a28' : '#ffffff'}));
const jobChips = s => s.subJobs.filter(j => j !== s.mainJob && JOB[j]).map(j => jobChip(s, j));
function optionPills(ctx,items,x,y,maxW,o){
  const reduction=Math.max(0,items.length-4), size=Math.max(14,Math.round(o.size-reduction*.35));
  const h=Math.max(24,Math.round(o.h-reduction*1.05)), pad=Math.max(7,Math.round(o.pad-reduction*.35));
  return chips(ctx,items,x,y,maxW,{...o,h,pad,gap:items.length>4?4:(o.gap||8),font:`${o.weight||500} ${size}px ${BODY}`});
}
function platePillLayout(ctx,items,maxW,o,maxRows=3){
  if(!items.length)return {size:o.size,h:o.h,pad:o.pad,gap:o.gap,rows:0,height:0};
  for(let size=o.size;size>=o.minSize;size--){
    const h=Math.max(o.minH,Math.round(o.h*size/o.size)),pad=Math.max(o.minPad,Math.round(o.pad*size/o.size)),gap=o.gap;
    ctx.font=`${o.weight||500} ${size}px ${BODY}`;let rows=1,cx=0;
    for(const text of items){const w=ctx.measureText(text).width+pad*2;if(cx&&cx+w>maxW){rows++;cx=0;}cx+=w+gap;}
    if(rows<=maxRows||size===o.minSize)return {size,h,pad,gap,rows,height:rows*h+(rows-1)*gap};
  }
}
function platePillHeight(ctx,items,maxW,o,maxRows=3){return platePillLayout(ctx,items,maxW,o,maxRows).height;}
function platePills(ctx,items,x,y,maxW,o,maxRows=3){
  const m=platePillLayout(ctx,items,maxW,o,maxRows);
  chips(ctx,items.map(text=>({text})),x,y,maxW,{...o,h:m.h,pad:m.pad,gap:m.gap,font:`${o.weight||500} ${m.size}px ${BODY}`,radius:m.h/2});
  return y+m.height;
}
function availabilityRows(ctx,s,x,y,maxW,o){
  const groups=[['Weekdays','wd'],['Weekends','we']].map(([label,prefix])=>[
    label,SLOTS.filter(slot=>s.times.includes(prefix+'-'+slot)).map(text=>({text}))
  ]).filter(([,items])=>items.length);
  const compact=!!o.compact, labelY=compact?15:18, lineGap=compact?27:31;
  for(const [label,items] of groups){
    ctx.fillStyle=o.accentText; ctx.font=`600 ${compact?15:17}px ${BODY}`; ctx.fillText(Locale.t(label),x,y+labelY);
    const labelW=Math.max(112,ctx.measureText(Locale.t(label)).width+12);
    const bottom=optionPills(ctx,items.map(it=>({text:Locale.t(it.text)})),x+labelW,y,maxW-labelW,{size:compact?14:16,h:compact?24:28,pad:compact?7:9,weight:500,fill:o.chipFill,stroke:o.chipStroke,color:o.chipText,maxY:o.maxY});
    y=Math.max(y+lineGap,bottom+(compact?3:6));
  }
  return y;
}
function wrappedLineCount(ctx,text,maxW){
  const words=text.split(/\s+/).filter(Boolean);let count=1,cur='';
  for(const word of words){
    if(ctx.measureText(word).width>maxW){
      if(cur){count++;cur='';}
      for(const ch of word){if(ctx.measureText(cur+ch).width>maxW){count++;cur=ch;}else cur+=ch;}
    }else{
      const test=cur?cur+' '+word:word;
      if(ctx.measureText(test).width<=maxW)cur=test;else{count++;cur=word;}
    }
  }
  return count;
}
function fitBio(ctx,text,x,y,maxW,maxY,color){
  const room=maxY-y;if(room<20)return;
  ctx.fillStyle=color;
  for(let size=24;size>=20;size--){
    const lineH=Math.ceil(size*1.22);ctx.font=`italic 500 ${size}px ${SERIF_I}`;
    const needed=wrappedLineCount(ctx,text,maxW),available=Math.floor((room-size-4)/lineH);
    if(needed<=available){wrap(ctx,text,x,y+size,maxW,lineH,needed);return;}
  }
  const size=20,lineH=25;ctx.font=`italic 500 ${size}px ${SERIF_I}`;
  wrap(ctx,text,x,y+size,maxW,lineH,Math.max(1,Math.floor((room-size-4)/lineH)));
}

/* Bio that flows around stickers: each line uses the widest stretch of the column not covered by a sticker */
function stickerRects(s){
  const d = DESIGNS[s.design], W = d.W, H = d.H, m = Math.min(W, H);
  return (s.stickers||[]).filter(st => st.t !== 'badge').map(st => { const r = (st.s||0)*m*.5 + 12; return {x0: st.x*W - r, x1: st.x*W + r, y0: st.y*H - r, y1: st.y*H + r}; });
}
function flowLines(ctx, text, x, y, maxW, maxY, lineH, size, rects, draw){
  const words = text.split(/\s+/).filter(Boolean); let i = 0, ly = y + size, lines = 0, lastEnd = null;
  while (i < words.length){
    if (ly > maxY) return {done:false, lines};
    const top = ly - size, bot = ly + lineH*.28;
    // free segments of [x, x+maxW] on this line
    let segs = [[x, x + maxW]];
    rects.filter(r => r.y1 > top && r.y0 < bot).forEach(r => { segs = segs.flatMap(([a,b]) => r.x1 <= a || r.x0 >= b ? [[a,b]] : [[a, Math.max(a, r.x0)], [Math.min(b, r.x1), b]].filter(([p,q]) => q - p > 0)); });
    const seg = segs.sort((p,q) => (q[1]-q[0]) - (p[1]-p[0]))[0];
    if (!seg || seg[1] - seg[0] < size*4){ ly += lineH; continue; }   // too narrow here: skip this line band
    const w = seg[1] - seg[0]; let line = '';
    while (i < words.length){
      const test = line ? line + ' ' + words[i] : words[i];
      if (ctx.measureText(test).width <= w) { line = test; i++; }
      else if (!line){ let part = ''; for (const ch of words[i]){ if (ctx.measureText(part + ch).width > w) break; part += ch; } line = part; words[i] = words[i].slice(part.length); if (!part) break; }
      else break;
    }
    if (draw){ if (i < words.length && ly + lineH > maxY){ line = ellip(ctx, line + '…', w); } ctx.fillText(line, seg[0], ly); }
    lines++; lastEnd = ly; ly += lineH;
  }
  return {done:true, lines, end:lastEnd};
}
function flowBio(ctx, s, text, x, y, maxW, maxY, color){
  if (maxY - y < 20) return; const rects = []; // stickers sit freely on top; the bio ignores them
  ctx.fillStyle = color;
  for (let size = 24; size >= 20; size--){
    const lineH = Math.ceil(size*1.22); ctx.font = `italic 500 ${size}px ${SERIF_I}`;
    if (flowLines(ctx, text, x, y, maxW, maxY, lineH, size, rects, false).done){ flowLines(ctx, text, x, y, maxW, maxY, lineH, size, rects, true); return; }
  }
  ctx.font = `italic 500 20px ${SERIF_I}`; flowLines(ctx, text, x, y, maxW, maxY, 25, 20, rects, true);
}

/* Shared body layout for landscape designs */
/* ---------- Shared details layout ----------
   Hierarchy, top to bottom: main job, other jobs grouped by role, badges, play style (quiet text),
   a two-column block (looking for + content | online-times grid), then the bio as a quote. */
function sectionLabel(ctx, text, x, y, col){ ctx.save(); ctx.fillStyle = col; ctx.font = `700 14px ${BODY}`; spacing(ctx, 2.4); ctx.fillText(Locale.t(text).toUpperCase(), x, y); ctx.restore(); }
function fullListHeight(ctx, items, maxW, maxLines, size, sep = ', ', minSz = 13){
  for (let sz = size; sz >= minSz; sz--){ ctx.font = `500 ${sz}px ${BODY}`; let n = 1, cur = '';
    for (const it of items){ const test = cur ? cur + sep + it : it; if (ctx.measureText(test).width <= maxW || !cur) cur = test; else { n++; cur = it; } }
    if (n <= maxLines || sz === minSz) return (n-1)*Math.round(sz*1.35); }
}
function fullList(ctx, items, x, y, maxW, maxLines, col, size, sep = ', ', minSz = 13){
  // shows every item: steps the font down until everything fits in maxLines
  for (let sz = size; sz >= minSz; sz--){
    ctx.font = `500 ${sz}px ${BODY}`; const lines = []; let cur = '';
    for (const it of items){ const test = cur ? cur + sep + it : it; if (ctx.measureText(test).width <= maxW || !cur) cur = test; else { lines.push(cur); cur = it; } }
    if (cur) lines.push(cur);
    if (lines.length <= maxLines || sz === minSz){ const lh = Math.round(sz*1.35); ctx.fillStyle = col; lines.forEach((l,i) => ctx.fillText(l, x, y + i*lh)); return y + (lines.length-1)*lh; }
  }
}
function textList(ctx, items, x, y, maxW, lh, maxLines, col, font, sep = '  ·  '){
  ctx.font = font; ctx.fillStyle = col; const lines = []; let cur = '';
  for (const it of items){ const test = cur ? cur + sep + it : it; if (ctx.measureText(test).width <= maxW || !cur) cur = test; else { lines.push(cur); cur = it; } }
  if (cur) lines.push(cur);
  const out = lines.slice(0, maxLines);
  if (lines.length > maxLines){ let shown = out.join(sep).split(sep).length, last = out[out.length-1];
    while (ctx.measureText(last + `  +${items.length - shown}`).width > maxW && last.includes(sep)){ last = last.slice(0, last.lastIndexOf(sep)); shown--; }
    out[out.length-1] = last + `  +${items.length - shown}`; }
  out.forEach((l, i) => ctx.fillText(l, x, y + i*lh)); return y + (out.length - 1)*lh;
}
/* Other jobs, grouped by role, sized so they fit in at most two rows */
/* Other jobs: one tidy row-wrapped strip, in the same order as the job picker */
function jobGroups(ctx, s, X, y, W, o){
  const order = JOBS.map(j => j[0]);
  const subs = (s.subJobs||[]).filter(j => j !== s.mainJob && JOB[j]).sort((a, b) => order.indexOf(a) - order.indexOf(b));
  if (!subs.length) return y;
  const icons = s.jobIcons !== false, showL = s.showLevels;
  const layout = size => {
    const gap = Math.round(size*.22), rows = [[]]; let x = 0;
    ctx.font = `700 ${Math.round(size*.42)}px ${BODY}`;
    subs.forEach(j => { const w = (icons && hasIcon(j)) ? size : Math.max(size, ctx.measureText(JOB[j].short).width + size*.5);
      if (x + w > W && x > 0){ rows.push([]); x = 0; } rows[rows.length-1].push({j, x, w}); x += w + gap; });
    return rows;
  };
  const rowH = sz => sz + (showL ? 18 : 0) + 10, hAt = (sz, R) => R.length*rowH(sz) - 10;
  const size=IconLayout.jobIconSize, rows=layout(size);
  if (o.measure) return hAt(size, rows);
  rows.forEach((row, ri) => {
    const ry = y + ri*rowH(size);
    row.forEach(it => {
      const cx = X + it.x + it.w/2, cy = ry + size/2;
      if (icons && hasIcon(it.j)) drawJobIcon(ctx, it.j, cx, cy, size);
      else { rrPath(ctx, X + it.x, ry + size*.12, it.w, size*.76, size*.38); ctx.fillStyle = ROLES[JOB[it.j].role].c; ctx.fill();
        ctx.fillStyle = '#fff'; ctx.font = `700 ${Math.round(size*.42)}px ${BODY}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(JOB[it.j].short, cx, cy + 1); ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; }
      if (showL && s.levels && s.levels[it.j]){ ctx.fillStyle = o.muted; ctx.font = `600 14px ${BODY}`; ctx.textAlign = 'center'; ctx.fillText(s.levels[it.j], cx, ry + size + 15); ctx.textAlign = 'left'; }
    });
  });
  return y + hAt(size, rows);
}
/* Weekday/weekend × time-of-day grid of dots */
function timeGrid(ctx, s, x, y, w, o){
  const cols = ['Morning','Afternoon','Evening','Night'].map(Locale.t), rh = 30;
  ctx.font = `500 17px ${BODY}`; const labW = Math.max(ctx.measureText(Locale.t('Weekdays')).width, ctx.measureText(Locale.t('Weekends')).width) + 16;
  const cw = Math.min(96, (w - labW)/4);
  let hs = 15; ctx.font = `600 ${hs}px ${BODY}`;
  while (hs > 11 && Math.max(...cols.map(c => ctx.measureText(c).width)) > cw - 6){ hs--; ctx.font = `600 ${hs}px ${BODY}`; }
  ctx.fillStyle = o.muted; ctx.textAlign = 'center';
  cols.forEach((c, i) => ctx.fillText(c, x + labW + cw*i + cw/2, y + 12));
  [['wd','Weekdays'],['we','Weekends']].forEach(([p, lab], r) => {
    const ry = y + 22 + r*rh; ctx.textAlign = 'left'; ctx.fillStyle = o.ink; ctx.font = `500 17px ${BODY}`; ctx.fillText(Locale.t(lab), x, ry + 16);
    SLOTS.forEach((sl, i) => { const on = s.times.includes(p + '-' + sl), cx = x + labW + cw*i + cw/2, cy = ry + 10;
      ctx.beginPath(); ctx.arc(cx, cy + 1, 9, 0, Math.PI*2);
      if (on){ ctx.fillStyle = s.accent; ctx.fill(); }
      else { ctx.strokeStyle = rgba(o.muted.startsWith('#') ? o.muted : '#9aa5c4', .55); ctx.lineWidth = 1.5; ctx.stroke(); } });
  });
  ctx.textAlign = 'left'; return y + 22 + rh*2 - 8;
}
/* Online grid, narrow form: times of day down the side, weekdays/weekends across */
function timeGridV(ctx, s, x, y, o){
  const compact=!!o.platePills, rowsL = ['Morning','Afternoon','Evening','Night'], rh = compact?24:27;
  ctx.font = `500 ${compact?14:16}px ${BODY}`; const labW = Math.max(...rowsL.map(v=>ctx.measureText(Locale.t(v)).width)) + (compact?12:18), cw = compact?76:92;
  ctx.fillStyle = o.muted; ctx.font = `600 ${compact?13:15}px ${BODY}`; ctx.textAlign = 'center';
  ['Weekdays','Weekends'].forEach((c, i) => ctx.fillText(Locale.t(c), x + labW + cw*i + cw/2, y + (compact?12:13)));
  SLOTS.forEach((sl, r) => {
    const ry = y + (compact?20:24) + r*rh; ctx.textAlign = 'left'; ctx.fillStyle = o.ink; ctx.font = `500 ${compact?14:16}px ${BODY}`; ctx.fillText(Locale.t(rowsL[r]), x, ry + (compact?13:14));
    ['wd','we'].forEach((p, i) => { const on = s.times.includes(p + '-' + sl), cx = x + labW + cw*i + cw/2, cy = ry + (compact?8:9);
      ctx.beginPath(); ctx.arc(cx, cy, compact?7:8, 0, Math.PI*2);
      if (on){ ctx.fillStyle = s.accent; ctx.fill(); } else { ctx.strokeStyle = rgba(o.muted.startsWith('#') ? o.muted : '#9aa5c4', .55); ctx.lineWidth = 1.5; ctx.stroke(); } });
  });
  ctx.textAlign = 'left'; return y + (compact?20:24) + rh*4 - 6;
}
const TIME_V_W = (ctx0,compact=false) => { ctx0.font = `500 ${compact?14:16}px ${BODY}`; return Math.max(...['Morning','Afternoon','Evening','Night'].map(v=>ctx0.measureText(Locale.t(v)).width)) + (compact?12:18) + (compact?152:184); };
function body(ctx, s, o){
  let y = o.y; const X = o.x, W = o.w, lab = o.accentText;
  if (s.progress && !o.storyInHeader){
    sectionLabel(ctx, 'Story', X, y + 16, lab);
    ctx.fillStyle = o.ink; ctx.font = `600 22px ${BODY}`; ctx.fillText(progressName(s), X + Math.max(84,ctx.measureText(Locale.t('Story')).width+18), y + 17); y += 40;
  }
  // ---- plan the space first so every section fits at a readable size ----
  const looking = choices(s.lookingFor, LOOKING), content = choices(s.content, CONTENT), styles = choices(s.styles, STYLES), hasTimes = s.times.length > 0, hasLists = looking.length || content.length;
  const gridW = hasTimes ? TIME_V_W(ctx,!!o.platePills) : 0, colGap = 32;
  const plateInfoColumns = !!o.platePills && hasTimes && hasLists;
  const listW = hasTimes && hasLists ? (plateInfoColumns ? (W - gridW - 40)/2 : W - gridW - 56) : (looking.length && content.length ? (W - colGap)/2 : W);
  const stacked = hasTimes && hasLists;           // lists stacked on the left, online grid on the right
  const listPillStyle = o.platePills ? {size:15,h:26,pad:8,gap:5,weight:500,minSize:12,minH:21,minPad:6} : {size:16,h:28,pad:10,gap:7,weight:500,minSize:12,minH:22,minPad:7};
  const listH = items => items.length ? (o.platePills ? 42 + platePillHeight(ctx, items, listW, listPillStyle, 3) : 42 + fullListHeight(ctx, items, listW, 3, 18) + 26) : 0;
  const listsH = plateInfoColumns ? Math.max(listH(looking), listH(content)) : stacked ? listH(looking) + listH(content) : Math.max(listH(looking), listH(content));
  const timeH = hasTimes ? 28 + (o.platePills?20:24) + (o.platePills?24:27)*4 - 6 + 14 : 0;
  const infoH = (hasLists || hasTimes) ? (plateInfoColumns || stacked ? Math.max(listsH, timeH) : listsH + timeH) + 6 : 0;
  let badgesH = 0;
  if ((s.badges||[]).length){ const badgePad=o.platePills?10:12,badgeH=o.platePills?28:30,badgeGap=6; ctx.font = `700 16px ${BODY}`; let rows = 1, bx = 0;
    for (const t of s.badges){ const w = ctx.measureText(t).width + badgePad*2; if (bx + w > W && bx > 0){ rows++; bx = 0; } bx += w + badgeGap; }
    badgesH = rows*(badgeH+badgeGap)-badgeGap+(o.platePills?12:18); }
  // main job with the other jobs beside it (or below if there's no room)
  const hasMain = s.mainJob && JOB[s.mainJob], hasSubs = !o.platePills && (s.subJobs||[]).some(j => j !== s.mainJob && JOB[j]);
  const subX=X, subW=W;
  const jobsAt = () => hasSubs ? jobGroups(ctx,s,subX,0,subW,{...o,measure:true}) : 0;
  const jobsBlock = () => (hasMain ? 80 : 0) + (hasSubs ? jobsAt()+20 : 0);
  let bioLines = 0; if (s.bio){ ctx.font = `italic 500 22px ${SERIF_I}`; bioLines = Math.min(5, wrappedLineCount(ctx, s.bio, W - 18)); }
  const bioH = n => n ? 12 + 26 + n*27 : 0;
  const stylePillStyle = o.platePills ? {size:17,h:29,pad:10,gap:6,weight:500,minSize:12,minH:21,minPad:7} : {size:18,h:31,pad:12,gap:7,weight:500,minSize:12,minH:22,minPad:7};
  const stylesH = n => styles.length ? (o.platePills ? 40 + platePillHeight(ctx, styles, W, stylePillStyle, n) : fullListHeight(ctx, styles, W, n, 18, '  ·  ', 15) + 40) : 0;
  const avail = o.maxY - y - badgesH - infoH;
  // Keep job icons at their design size while planning the remaining text.
  let plan = null;
  for (let bl=bioLines; bl>=Math.min(2,bioLines) && !plan; bl--) for (const sl of [3,2]){
    if (avail-bioH(bl)-stylesH(sl)>=jobsBlock()){ plan={bl,sl}; break; }
  }
  if (!plan) plan={bl:Math.min(1,bioLines),sl:2};
  // draw jobs
  const y0 = y;
  if (hasMain){
    drawMainJobGroup(ctx,s,{
      x:X, iconSize:64, gap:16, labelBaseline:y+22, nameBaseline:y+58,
      labelColor:lab, nameColor:o.ink
    });
  }
  if (hasSubs){
    const sy=y+(hasMain ? 80 : 0);
    const end=jobGroups(ctx,s,subX,sy,subW,o);
    y = Math.max(y0 + (hasMain ? 72 : 0), end) + 20;
  } else if (hasMain) y += 80;
  if ((s.badges||[]).length){
    y = chips(ctx, badgeChips(s), X, y, W, o.platePills ? {h:28,pad:10,gap:6,font:`700 16px ${BODY}`,maxY:o.maxY} : {h:30, pad:12, gap:6, font:`700 16px ${BODY}`, maxY:o.maxY}) + (o.platePills?12:18);
  }
  if (styles.length){
    if (o.platePills){ sectionLabel(ctx, 'Play styles', X, y + 14, lab); y = platePills(ctx, styles, X, y + 24, W, {...stylePillStyle,fill:o.chipFill,stroke:o.chipStroke,color:o.ink,maxY:o.maxY}, plan.sl) + 16; }
    else y = fullList(ctx, styles, X, y + 16, W, plan.sl, o.bioInk || o.ink, 18, '  ·  ', 15) + 22;
  }
  // looking for / content, with the online grid beside them.
  // The left column is only as wide as its text, so few options don't leave a big gap,
  // and whichever column is shorter is centred against the taller one.
  if (hasLists || hasTimes){
    y += 6; const top = y;
    const put = (label, items, x, yy, w) => { sectionLabel(ctx, label, x, yy + 14, lab); return o.platePills ? platePills(ctx, items, x, yy + 24, w, {...listPillStyle,fill:o.chipFill,stroke:o.chipStroke,color:o.ink,maxY:o.maxY}, 3) + 18 : fullList(ctx, items, x, yy + 42, w, 3, o.ink, 18) + 26; };
    if (plateInfoColumns){
      const gap = 20, middleX = X + listW + gap, gx = middleX + listW + gap;
      const ly = looking.length ? put('Looking for', looking, X, top, listW) : top;
      const cy = content.length ? put('Content', content, middleX, top, listW) : top;
      sectionLabel(ctx, 'Online', gx, top + 14, lab); const gy = timeGridV(ctx, s, gx, top + 28, o) + 14;
      ctx.strokeStyle = rgba(s.accent, .25); ctx.lineWidth = 1; [X + listW + gap/2, gx - gap/2].forEach(dx => { ctx.beginPath(); ctx.moveTo(dx, top); ctx.lineTo(dx, top + Math.max(listsH, timeH) - 12); ctx.stroke(); });
      y = Math.max(ly, cy, gy);
    } else if (stacked){
      ctx.save(); ctx.font = `700 14px ${BODY}`; spacing(ctx, 2.4); let textW = Math.max(ctx.measureText('LOOKING FOR').width, ctx.measureText('CONTENT').width); ctx.restore();
      ctx.font = `500 18px ${BODY}`;
      [looking, content].forEach(items => { if (items.length) textW = Math.max(textW, ctx.measureText(items.join(', ')).width); });
      const leftW = o.platePills ? listW : Math.min(listW, Math.ceil(textW) + 4), gap = 56;
      const leftH = listH(looking) + listH(content), rightH = timeH;
      const lOff = Math.max(0, (rightH - leftH)/2), rOff = Math.max(0, (leftH - rightH)/2);
      let ly = top + lOff;
      if (looking.length) ly = put('Looking for', looking, X, ly, leftW);
      if (content.length) ly = put('Content', content, X, ly, leftW);
      const gx = X + leftW + gap;
      sectionLabel(ctx, 'Online', gx, top + rOff + 12, lab); const gy = timeGridV(ctx, s, gx, top + rOff + 28, o) + 14;
      ctx.strokeStyle = rgba(s.accent, .25); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(gx - gap/2, top); ctx.lineTo(gx - gap/2, top + Math.max(leftH, rightH) - 12); ctx.stroke();
      y = Math.max(ly, gy);
    } else if (hasLists){
      const two = looking.length && content.length; let ly = y, ry = y;
      if (looking.length) ly = put('Looking for', looking, X, ly, listW);
      if (content.length) ry = put('Content', content, two ? X + listW + colGap : X, ry, listW);
      y = Math.max(ly, ry);
    } else { sectionLabel(ctx, 'Online', X, y + 12, lab); y = timeGridV(ctx, s, X, y + 28, o) + 14; }
  }
  // bio as a quote with an accent rule
  if (s.bio && y + 30 < o.maxY){
    const bioY = y + 10;
    ctx.fillStyle = rgba(s.accent, .8); ctx.fillRect(X, bioY + 4, 3, Math.min(64, o.maxY - bioY - 6));
    flowBio(ctx, s, s.bio, X + 18, bioY, W - 18, o.maxY, o.bioInk || o.ink);
  }
}
function footer(ctx, s, x, y, right, col){
  const parts = [s.fc && `«${s.fc}»`, s.handle].filter(Boolean);
  if (!parts.length) return;
  ctx.font = `500 21px ${BODY}`; ctx.fillStyle = col; ctx.textAlign = right ? 'right' : 'left';
  ctx.fillText(parts.join('    '), x, y); ctx.textAlign = 'left';
}

/* ---------- Story-progress backgrounds + animated effects (original, procedural) ---------- */
const rnd = (i, k) => { const v = Math.sin(i*12.9898 + k*78.233) * 43758.5453; return v - Math.floor(v); };
const THEMES = {
  'A Realm Reborn': {a:'#2a0f0c', b:'#0d1830', glow1:'#ff7a2e', glow2:'#58b7ff', motif:'rings', fx:'embers'},
  'Heavensward':    {a:'#0f1f33', b:'#243c58', glow1:'#cfe8ff', glow2:'#6f97c4', motif:'arches', fx:'snow'},
  'Stormblood':     {a:'#2b0a10', b:'#4a1520', glow1:'#e8424f', glow2:'#ffb3c4', motif:'sun', fx:'petals'},
  'Shadowbringers': {a:'#120c2a', b:'#2a1850', glow1:'#9f7bff', glow2:'#f2e6ff', motif:'shards', fx:'stars'},
  'Endwalker':      {a:'#05081a', b:'#10224a', glow1:'#f1d48a', glow2:'#7aa6ff', motif:'moon', fx:'stardust'},
  'Dawntrail':      {a:'#3a1a08', b:'#0d3a3f', glow1:'#ffab4a', glow2:'#46d1c4', motif:'dawn', fx:'motes'},
  'All caught up':  {a:'#141a33', b:'#23163a', glow1:'#7fe0ff', glow2:'#ff9ad5', motif:'prism', fx:'sparkle'},
};
const themeOf = s => (s.themeBg !== false && THEMES[s.progress]) || null;
/* Paints a layered story theme over (x,y,w,h). light = pale version for light designs. */
function paintTheme(ctx, s, x, y, w, h, light){
  const T = themeOf(s); if (!T) return false;
  ctx.save(); ctx.beginPath(); ctx.rect(x,y,w,h); ctx.clip();
  // the artwork is drawn for details-on-the-right; mirror it when the details are on the left
  const detailsLeft = DESIGNS[s.design] && DESIGNS[s.design].swappable ? !!s.swap : false;
  if (detailsLeft){ ctx.translate(2*x + w, 0); ctx.scale(-1, 1); }
  const A = light ? mix(T.a,'#ffffff',.92) : mix(T.a,'#07111e',.16);
  const B = light ? mix(T.b,'#ffffff',.88) : mix(T.b,'#050913',.12), al = light ? .62 : 1;
  let g = ctx.createLinearGradient(x,y,x+w,y+h); g.addColorStop(0,A); g.addColorStop(.48,mix(A,B,.42)); g.addColorStop(1,B); ctx.fillStyle=g; ctx.fillRect(x,y,w,h);
  const glow = (cx,cy,r,c,a) => { const rg=ctx.createRadialGradient(cx,cy,0,cx,cy,r); rg.addColorStop(0,rgba(c,a*al)); rg.addColorStop(1,rgba(c,0)); ctx.fillStyle=rg; ctx.fillRect(x,y,w,h); };
  glow(x+w*.82,y+h*.22,w*.56,T.glow1,.34);
  glow(x+w*.18,y+h*.82,w*.46,T.glow2,.23);
  g=ctx.createLinearGradient(x+w*.22,y,x+w*.82,y+h); g.addColorStop(0,rgba(T.glow1,0)); g.addColorStop(.52,rgba(T.glow2,light?.08:.065)); g.addColorStop(1,rgba(T.glow1,0)); ctx.fillStyle=g; ctx.fillRect(x,y,w,h);
  const line = light ? rgba(T.glow2,.26) : rgba(T.glow1,.22); ctx.strokeStyle=line; ctx.fillStyle=line; ctx.lineWidth=Math.max(1,w/900);
  const cx = x + w*.78, cy = y + h*.4;
  switch (T.motif){
    case 'rings': for (let i=1;i<=5;i++){ ctx.beginPath(); ctx.arc(cx, cy, 90*i, 0, Math.PI*2); ctx.stroke(); } break;
    case 'arches': for (let i=0;i<7;i++){ const ax = x + i*w/6 - 40, aw = 150, top = y + h*.55;
      ctx.beginPath(); ctx.moveTo(ax, y+h); ctx.lineTo(ax, top); ctx.quadraticCurveTo(ax, top-110, ax+aw/2, top-170); ctx.quadraticCurveTo(ax+aw, top-110, ax+aw, top); ctx.lineTo(ax+aw, y+h); ctx.stroke(); } break;
    case 'sun': { ctx.fillStyle = rgba(T.glow1, light ? .22 : .30); ctx.beginPath(); ctx.arc(cx, cy, h*.32, 0, Math.PI*2); ctx.fill();
      ctx.fillStyle = light ? rgba('#ffffff',.6) : rgba(T.a,.9); for (let i=0;i<5;i++) ctx.fillRect(x, cy + i*26 + 10, w, 6 + i*2); } break;
    case 'shards': for (let i=0;i<14;i++){ const sx = x + rnd(i,1)*w, sy = y + rnd(i,2)*h, sz = 20 + rnd(i,3)*60;
      ctx.beginPath(); ctx.moveTo(sx, sy-sz); ctx.lineTo(sx+sz*.35, sy); ctx.lineTo(sx, sy+sz); ctx.lineTo(sx-sz*.35, sy); ctx.closePath(); ctx.stroke(); } break;
    case 'moon': { ctx.fillStyle = rgba(T.glow1, light ? .35 : .22); ctx.beginPath(); ctx.arc(cx, cy, h*.26, 0, Math.PI*2); ctx.fill();
      ctx.fillStyle = rgba(B, .85); ctx.beginPath(); ctx.arc(cx + h*.1, cy - h*.06, h*.24, 0, Math.PI*2); ctx.fill();
      ctx.strokeStyle = rgba(T.glow1, light ? .4 : .2); ctx.beginPath(); ctx.ellipse(cx, cy, h*.62, h*.16, -.25, 0, Math.PI*2); ctx.stroke(); } break;
    case 'dawn': { ctx.fillStyle = rgba(T.glow1, light ? .3 : .35); ctx.beginPath(); ctx.arc(cx, y+h*.72, h*.2, Math.PI, 0); ctx.fill();
      ctx.strokeStyle = rgba(T.glow1, light ? .35 : .18); for (let i=0;i<12;i++){ const a = Math.PI + i*Math.PI/11; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a)*h*.26, y+h*.72 + Math.sin(a)*h*.26); ctx.lineTo(cx + Math.cos(a)*h*.5, y+h*.72 + Math.sin(a)*h*.5); ctx.stroke(); }
      ctx.fillStyle = light ? rgba(T.b,.25) : rgba('#06151a',.7); ctx.beginPath(); ctx.moveTo(x, y+h);
      for (let i=0;i<=10;i++) ctx.lineTo(x + i*w/10, y + h*.72 + (i%2 ? -1 : 1)*h*.05 + rnd(i,4)*h*.05); ctx.lineTo(x+w, y+h); ctx.closePath(); ctx.fill(); } break;
    case 'prism': { const pg = ctx.createLinearGradient(x, y, x+w, y); ['#7fe0ff','#b28cff','#ff9ad5','#ffd27a','#7fe0ff'].forEach((c,i,a) => pg.addColorStop(i/(a.length-1), rgba(c, light ? .22 : .12)));
      ctx.fillStyle = pg; ctx.beginPath(); ctx.moveTo(x, y+h*.62); ctx.bezierCurveTo(x+w*.3, y+h*.4, x+w*.6, y+h*.85, x+w, y+h*.5); ctx.lineTo(x+w, y+h*.62); ctx.bezierCurveTo(x+w*.6, y+h*.97, x+w*.3, y+h*.52, x, y+h*.74); ctx.closePath(); ctx.fill(); } break;
  }
  ctx.fillStyle=light?rgba(T.glow2,.24):rgba('#ffffff',.34);
  for(let i=0;i<Math.round(Math.min(150,w*h/15000));i++){
    const px=x+rnd(i,21)*w, py=y+rnd(i,22)*h, r=.7+rnd(i,23)*(w/1100);
    ctx.globalAlpha=(.18+rnd(i,24)*.48)*(light?.55:1); ctx.beginPath(); ctx.arc(px,py,r,0,Math.PI*2); ctx.fill();
  }
  ctx.globalAlpha=1;
  if(!light){
    const edge=ctx.createRadialGradient(x+w*.56,y+h*.46,Math.min(w,h)*.18,x+w*.56,y+h*.46,Math.max(w,h)*.78);
    edge.addColorStop(0,'rgba(3,7,16,0)'); edge.addColorStop(1,'rgba(3,7,16,.36)'); ctx.fillStyle=edge; ctx.fillRect(x,y,w,h);
  } else {
    ctx.strokeStyle=rgba(T.glow2,.28); ctx.lineWidth=Math.max(1,w/800); const len=Math.min(w,h)*.12;
    [[x+18,y+18,1,1],[x+w-18,y+18,-1,1],[x+18,y+h-18,1,-1],[x+w-18,y+h-18,-1,-1]].forEach(([px,py,sx,sy])=>{
      ctx.beginPath();ctx.moveTo(px+sx*len,py);ctx.lineTo(px,py);ctx.lineTo(px,py+sy*len);ctx.stroke();
    });
  }
  ctx.restore(); return true;
}
const FX_PERIOD = 6; // seconds; effects loop seamlessly
const FX_NAMES = {snow:'Snow', embers:'Embers', petals:'Petals', leaves:'Leaves', stars:'Twinkling stars', glints:'Shining stars', shooting:'Shooting stars',
  stardust:'Stardust', motes:'Glowing motes', sparkle:'Sparkles', rain:'Rain', bubbles:'Bubbles'};
function fxKinds(s){ const T = THEMES[s.progress] || THEMES['All caught up']; const k = (s.fxTypes||[]).filter(x => FX_NAMES[x]); return k.length ? k : [T.fx]; }
function drawFX(ctx, s, W, H, t){
  const mode = s.anim || 'off'; if (mode === 'off') return;
  const T = THEMES[s.progress] || THEMES['All caught up'];
  const amount = s.fxAmount ?? 1, base = (W*H)/(1600*900) * 80 * amount;
  ctx.save();
  fxKinds(s).forEach((kind, ki) => {
  const DENS = {glints:.25, shooting:.06, bubbles:.4, leaves:.5, rain:1.5};
  const n = Math.max(kind === 'shooting' ? 1 : 0, Math.round(base * (DENS[kind] ?? 1)));
  const ph = (i, speed=1) => { const v = (t/FX_PERIOD)*speed + rnd(i,9); return v - Math.floor(v); };
  for (let q = 0; q < n; q++){
    const i = q + ki*997;
    const sx = rnd(i,1), sz = rnd(i,2), p = ph(i, 1 + Math.floor(rnd(i,3)*2));
    let x, y, a = 1, r;
    switch (kind){
      case 'snow': r = 4 + sz*6; x = sx*W + Math.sin(p*Math.PI*2 + i)*24; y = -10 + p*(H+20); ctx.fillStyle = `rgba(255,255,255,${.5 + sz*.4})`; ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fill(); break;
      case 'embers': r = 3 + sz*4; x = sx*W + Math.sin(p*Math.PI*4 + i)*18; y = H + 10 - p*(H+20); a = Math.sin(p*Math.PI);
        ctx.fillStyle = rgba(T.glow1, a*.9); ctx.shadowColor = T.glow1; ctx.shadowBlur = 10; ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fill(); ctx.shadowBlur = 0; break;
      case 'petals': case 'leaves': { const leaf = kind === 'leaves'; r = (leaf ? 14 : 10) + sz*10; x = ((sx + p*.35) % 1)*W; y = -30 + p*(H+60);
        ctx.fillStyle = leaf ? ['#7fb24a','#c9a13b','#d9763a','#5f9a45'][i%4] : rgba(T.glow2, .75);
        ctx.save(); ctx.translate(x,y); ctx.rotate(p*Math.PI*4 + i); ctx.scale(1, .55 + .45*Math.sin(p*Math.PI*6 + i));
        if (leaf){ ctx.beginPath(); ctx.moveTo(-r,0); ctx.quadraticCurveTo(0,-r*.7,r,0); ctx.quadraticCurveTo(0,r*.7,-r,0); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-r,0); ctx.lineTo(r,0); ctx.stroke(); }
        else { ctx.beginPath(); ctx.ellipse(0,0,r,r*.6,0,0,Math.PI*2); ctx.fill(); }
        ctx.restore(); break; }
      case 'stars': case 'sparkle': { x = sx*W; y = rnd(i,4)*H; a = .15 + .85*Math.max(0, Math.sin(p*Math.PI*2)); r = 6 + sz*12;
        const col = kind === 'sparkle' ? ['#7fe0ff','#ff9ad5','#ffd27a','#ffffff'][i%4] : T.glow2; ctx.fillStyle = rgba(col, a);
        ctx.beginPath(); ctx.moveTo(x, y-r); ctx.quadraticCurveTo(x, y, x+r, y); ctx.quadraticCurveTo(x, y, x, y+r); ctx.quadraticCurveTo(x, y, x-r, y); ctx.quadraticCurveTo(x, y, x, y-r); ctx.fill(); break; }
      case 'glints': { // bright stars that flare and fade with long light rays
        x = sx*W; y = rnd(i,4)*H; const f = Math.pow(Math.max(0, Math.sin(p*Math.PI*2)), 3); if (f < .02) break;
        r = (14 + sz*26) * (.4 + .6*f);
        const g = ctx.createRadialGradient(x,y,0,x,y,r*.9); g.addColorStop(0, `rgba(255,255,255,${.9*f})`); g.addColorStop(.25, rgba(T.glow2, .5*f)); g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x,y,r*.9,0,Math.PI*2); ctx.fill();
        ctx.strokeStyle = `rgba(255,255,255,${.85*f})`; ctx.lineCap = 'round';
        [[r*2.2, 2.2],[r*1.2, 1.4]].forEach(([len, lw], k) => { ctx.lineWidth = lw; ctx.save(); ctx.translate(x,y); ctx.rotate(k*Math.PI/4 + p*.6);
          ctx.beginPath(); ctx.moveTo(-len,0); ctx.lineTo(len,0); ctx.moveTo(0,-len); ctx.lineTo(0,len); ctx.stroke(); ctx.restore(); });
        ctx.fillStyle = `rgba(255,255,255,${f})`; ctx.beginPath(); ctx.arc(x,y,2.5 + sz*2,0,Math.PI*2); ctx.fill(); break; }
      case 'shooting': { // each streak crosses during the first quarter of its cycle
        const life = p / .25; if (life > 1) break;
        const x0 = (.2 + sx*.9)*W, y0 = rnd(i,4)*H*.45, len = 180 + sz*220, dx = -Math.cos(.5), dy = Math.sin(.5), dist = W*.55;
        x = x0 + dx*dist*life; y = y0 + dy*dist*life; a = Math.sin(life*Math.PI);
        const g = ctx.createLinearGradient(x, y, x - dx*len, y - dy*len); g.addColorStop(0, `rgba(255,255,255,${a})`); g.addColorStop(.3, rgba(T.glow2, a*.6)); g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.strokeStyle = g; ctx.lineWidth = 3 + sz*2; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x - dx*len, y - dy*len); ctx.stroke();
        ctx.fillStyle = `rgba(255,255,255,${a})`; ctx.shadowColor = '#ffffff'; ctx.shadowBlur = 14; ctx.beginPath(); ctx.arc(x,y,3 + sz*2,0,Math.PI*2); ctx.fill(); ctx.shadowBlur = 0; break; }
      case 'stardust': r = 2.5 + sz*3.5; x = ((sx + p*.2) % 1)*W; y = ((rnd(i,4) + p*.12) % 1)*H; a = .3 + .7*Math.abs(Math.sin(p*Math.PI*2)); ctx.fillStyle = rgba(T.glow1, a); ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fill(); break;
      case 'motes': r = 4 + sz*5; x = sx*W + Math.sin(p*Math.PI*2 + i)*30; y = H + 10 - p*(H+20); a = Math.sin(p*Math.PI)*.8;
        ctx.fillStyle = rgba(T.glow1, a); ctx.shadowColor = T.glow1; ctx.shadowBlur = 14; ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fill(); ctx.shadowBlur = 0; break;
      case 'rain': { const pr = ph(i, 3); x = ((sx + pr*.12) % 1)*W; y = -60 + pr*(H+120); const len = 30 + sz*40;
        ctx.strokeStyle = `rgba(200,220,255,${.25 + sz*.3})`; ctx.lineWidth = 1.5 + sz; ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x - len*.2, y - len); ctx.stroke(); break; }
      case 'bubbles': r = 6 + sz*16; x = sx*W + Math.sin(p*Math.PI*4 + i)*20; y = H + 30 - p*(H+60); a = .5 + .3*Math.sin(p*Math.PI);
        ctx.strokeStyle = `rgba(255,255,255,${a})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.stroke();
        ctx.fillStyle = `rgba(255,255,255,${a*.5})`; ctx.beginPath(); ctx.arc(x - r*.35, y - r*.35, r*.22, 0, Math.PI*2); ctx.fill(); break;
    }
  }
  });
  if (mode === 'shine'){
    const p = (t/FX_PERIOD) % 1, bx = (p*1.8 - .4)*W, g = ctx.createLinearGradient(bx - 260, 0, bx + 260, H*.35);
    g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,255,255,.16)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = g; ctx.fillRect(0,0,W,H);
  }
  ctx.restore();
}

/* ---------- Designs ---------- */
const DESIGNS = {
  aetheryte:{ label:'Aetheryte', W:1600, H:900, swappable:true, get portrait(){ return S_render.swap ? {x:840,y:0,w:760,h:900} : {x:0,y:0,w:760,h:900}; }, dark:true, draw(ctx,s){
    const R = !!s.swap, mx = v => R ? 1600 - v : v;
    const W=1600,H=900, A=s.accent;
    const g = ctx.createLinearGradient(0,0,W,H); g.addColorStop(0, mix(A,'#0b1020',.78)); g.addColorStop(1,'#090e1b');
    ctx.fillStyle = g; ctx.fillRect(0,0,W,H);
    if (!paintTheme(ctx, s, 0, 0, W, H, false)){
      ctx.strokeStyle = rgba(A,.10); ctx.lineWidth = 2;
      for (let i=0;i<6;i++){ ctx.beginPath(); ctx.moveTo(mx(1180+i*70), 0); ctx.lineTo(mx(1600), 260+i*90); ctx.stroke(); }
    }
    const clip = () => { ctx.beginPath(); ctx.moveTo(mx(0),0); ctx.lineTo(mx(760),0); ctx.lineTo(mx(640),900); ctx.lineTo(mx(0),900); ctx.closePath(); };
    drawPortrait(ctx, this.portrait, clip, true);
    ctx.strokeStyle = A; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(mx(760),0); ctx.lineTo(mx(640),900); ctx.stroke();
    ctx.strokeStyle = rgba(A,.35); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(mx(784),0); ctx.lineTo(mx(664),900); ctx.stroke();
    const X = R ? 60 : 820, Wc = 720, OX = X + Wc - 12;
    ctx.fillStyle = A; diamond(ctx, OX, 70, 22, true);
    ctx.strokeStyle = rgba(A,.6); ctx.lineWidth = 2; diamond(ctx, OX, 70, 34, false);
    const wl = worldLine(s);
    const head = [wl, progressName(s)].filter(Boolean).map(t => t.toUpperCase()).join('   ◆   ');
    if (head){ ctx.fillStyle = mix(A,'#ffffff',.25); ctx.font = `600 20px ${BODY}`; spacing(ctx,3); ctx.fillText(ellip(ctx, head, Wc - 80), X, 84); spacing(ctx,0); }
    ctx.fillStyle = '#f4f6fb'; fitFont(ctx, s.name || 'Your name', Wc - 70, 84, 44, 700, FONTS[s.font]);
    ctx.fillText(s.name || 'Your name', X, 162);
    let y = 162;
    if (s.title){ ctx.fillStyle = mix(A,'#ffffff',.45); ctx.font = `italic 500 38px ${SERIF_I}`; ctx.fillText(ellip(ctx,s.title,Wc), X, y + 46); y += 46; }
    y += 24; ctx.strokeStyle = rgba(A,.5); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X+18,y); ctx.lineTo(X+Wc,y); ctx.stroke();
    ctx.fillStyle = A; diamond(ctx, X+6, y, 9, true);
    body(ctx, s, {x:X, y:y+22, w:Wc, maxY:848, storyInHeader:true, ink:'#eef1f8', muted:'#9aa5c4', accentText:mix(A,'#ffffff',.3),
      chipFill:rgba(A,.16), chipStroke:rgba(A,.55), chipText:'#eef1f8', bioInk:'#d4dbeb'});
    footer(ctx, s, X + Wc, 866, true, '#8e98b8'); copyNote(ctx, s, R ? 1576 : 24, 880, R ? 'right' : 'left', 'rgba(255,255,255,.85)', true);
  }},
  plate:{ label:'Adventurer plate', W:1600, H:900, swappable:true, get portrait(){ return S_render.swap ? {x:1010,y:80,w:500,h:740} : {x:90,y:80,w:500,h:740}; }, dark:true, draw(ctx,s){
    const R = !!s.swap;
    const W=1600,H=900, A=s.accent, G='#cfae68';
    ctx.fillStyle = mix(A,'#0f1427',.86); ctx.fillRect(0,0,W,H);
    const rg = ctx.createRadialGradient(480,300,40,480,300,900); rg.addColorStop(0, rgba(A,.20)); rg.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle = rg; ctx.fillRect(0,0,W,H);
    if (paintTheme(ctx, s, 0, 0, W, H, false)){ ctx.fillStyle = 'rgba(8,10,20,.25)'; ctx.fillRect(0,0,W,H); }
    ctx.strokeStyle = rgba(G,.05); ctx.lineWidth = 1;
    for (let i=-H;i<W;i+=26){ ctx.beginPath(); ctx.moveTo(i,0); ctx.lineTo(i+H,H); ctx.stroke(); }
    ctx.strokeStyle = G; ctx.lineWidth = 3; ctx.strokeRect(26,26,W-52,H-52);
    ctx.strokeStyle = rgba(G,.55); ctx.lineWidth = 1.5; ctx.strokeRect(38,38,W-76,H-76);
    [[26,26],[W-26,26],[26,H-26],[W-26,H-26]].forEach(([x,y]) => { ctx.fillStyle = G; diamond(ctx,x,y,12,true); });
    const p = this.portrait, r = p.w/2;
    const arch = (o=0) => { ctx.beginPath(); ctx.moveTo(p.x-o, p.y+p.h+o); ctx.lineTo(p.x-o, p.y+r); ctx.arc(p.x+r, p.y+r, r+o, Math.PI, 0); ctx.lineTo(p.x+p.w+o, p.y+p.h+o); ctx.closePath(); };
    drawPortrait(ctx, p, () => arch(0), true);
    ctx.strokeStyle = G; ctx.lineWidth = 3; arch(0); ctx.stroke();
    ctx.strokeStyle = rgba(G,.5); ctx.lineWidth = 1.5; arch(14); ctx.stroke();
    const X = R ? 104 : 670, Wc = 826;
    const wl = worldLine(s);
    const head = [wl, progressName(s)].filter(Boolean).map(t => t.toUpperCase()).join('   ◆   ');
    if (head){ ctx.fillStyle = G; ctx.font = `600 20px ${BODY}`; spacing(ctx,3); ctx.fillText(ellip(ctx, head, Wc), X, 122); spacing(ctx,0); }
    ctx.fillStyle = '#f6f1e6'; fitFont(ctx, s.name || 'Your name', Wc, 80, 42, 700, FONTS[s.font]);
    ctx.fillText(s.name || 'Your name', X, 206);
    let y = 206;
    if (s.title){
      ctx.font = `600 24px ${BODY}`; spacing(ctx,1.5); const t = ellip(ctx, s.title, Wc - 60); const tw = ctx.measureText(t).width + 56;
      y += 26; ctx.fillStyle = A; ctx.beginPath(); ctx.moveTo(X,y); ctx.lineTo(X+tw,y); ctx.lineTo(X+tw-14,y+23); ctx.lineTo(X+tw,y+46); ctx.lineTo(X,y+46); ctx.closePath(); ctx.fill();
      ctx.fillStyle = mix(A,'#000000',.8); ctx.fillText(t, X + 20, y + 31); spacing(ctx,0); y += 46;
    }
    y += 34;
    body(ctx, s, {x:X, y, w:Wc, maxY:818, storyInHeader:true, ink:'#f1ece0', muted:'#b6a987', accentText:G,
      chipFill:'rgba(255,255,255,.04)', chipStroke:rgba(G,.55), chipText:'#f1ece0', bioInk:'#e3d9c2', platePills:true});
    footer(ctx, s, X, 852, false, '#b6a987'); copyNote(ctx, s, R ? 1260 : 340, 852, 'center', '#b6a987');
  }},
  glamour:{ label:'Glamour', W:1080, H:1350, portrait:{x:0,y:0,w:1080,h:1350}, dark:true, draw(ctx,s){
    const W=1080,H=1350, A=s.accent, p=this.portrait;
    drawPortrait(ctx, p, () => { ctx.beginPath(); ctx.rect(0,0,W,H); }, true);
    let g = ctx.createLinearGradient(0,H*.42,0,H); g.addColorStop(0,'rgba(8,10,20,0)'); g.addColorStop(.45,'rgba(8,10,20,.72)'); g.addColorStop(1,'rgba(8,10,20,.95)');
    ctx.fillStyle = g; ctx.fillRect(0,0,W,H);
    g = ctx.createLinearGradient(0,0,0,220); g.addColorStop(0,'rgba(8,10,20,.55)'); g.addColorStop(1,'rgba(8,10,20,0)'); ctx.fillStyle = g; ctx.fillRect(0,0,W,220);
    const wl = worldLine(s), hasMain=s.mainJob && JOB[s.mainJob];
    if (wl){ ctx.font = `600 24px ${BODY}`; spacing(ctx,2.5); const t = ellip(ctx,wl.toUpperCase(),hasMain?430:W-160); const tw = ctx.measureText(t).width;
      ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 2; rrPath(ctx, 56, 56, tw + 44, 52, 26); ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.fillText(t, 78, 90); spacing(ctx,0); }
    if (hasMain) drawMainJobGroup(ctx,s,{
      x:W-54, align:'right', iconSize:92, gap:12, centerY:82,
      labelBaseline:70, nameBaseline:103, nameFont:`600 28px ${BODY}`,
      labelColor:'#fff', nameColor:'#fff'
    });
    const X = 64, Wc = W - 128;
    let y = 900;
    if (s.title){ ctx.fillStyle = mix(A,'#ffffff',.35); ctx.font = `italic 500 42px ${SERIF_I}`; ctx.fillText(ellip(ctx,s.title,Wc), X, y); y += 18; }
    ctx.fillStyle = '#fff'; const nm = s.name || 'Your name'; const size = fitFont(ctx, nm, Wc, 112, 52, 700, FONTS[s.font]);
    y += size; ctx.fillText(nm, X, y);
    ctx.fillStyle = A; ctx.fillRect(X, y + 22, 120, 5);
    y += 56;
    const meta = [progressName(s)].filter(Boolean).join('   /   ');
    if (meta){ ctx.fillStyle = '#d5dbea'; ctx.font = `500 26px ${BODY}`; ctx.fillText(ellip(ctx,meta,Wc), X, y + 10); y += 36; }
    const jobs = jobChips(s);
    if (jobs.length) y = chips(ctx, jobs, X, y + 8, Wc, {h:44, pad:16, gap:8, font:`700 22px ${BODY}`, maxY:H-60}) + 14;
    if ((s.badges||[]).length) y = chips(ctx, badgeChips(s), X, y, Wc, {h:42, pad:16, gap:8, font:`700 22px ${BODY}`, maxY:H-60}) + 14;
    if (s.styles.length) y = chips(ctx, choices(s.styles, STYLES).map(text=>({text})), X, y, Wc, {h:42, pad:16, gap:8, font:`500 22px ${BODY}`, fill:'rgba(255,255,255,.1)', stroke:rgba(A,.7), color:'#fff', maxY:H-60}) + 14;
    const extra = [(s.lookingFor||[]).length && Locale.t('Looking for') + ' ' + choices(s.lookingFor, LOOKING).join(', '), s.content.length && choices(s.content, CONTENT).join(', '), timeText(s)].filter(Boolean).join('     ');
    if (extra && y < H-100){ ctx.fillStyle = mix(A,'#ffffff',.4); ctx.font = `500 22px ${BODY}`; ctx.fillText(ellip(ctx,extra,Wc), X, y + 22); y += 36; }
    if (s.bio && y < H-110){ ctx.fillStyle = '#e1e6f2'; ctx.font = `italic 500 29px ${SERIF_I}`; wrap(ctx, s.bio, X, y + 30, Wc, 36, Math.max(1, Math.min(3, Math.floor((H-70-y)/36)))); }
    footer(ctx, s, W-64, H-34, true, 'rgba(255,255,255,.65)'); copyNote(ctx, s, 64, H-34, 'left', 'rgba(255,255,255,.65)');
  }},
  minimal:{ label:'Minimal', W:1600, H:900, swappable:true, get portrait(){ return S_render.swap ? {x:932,y:48,w:620,h:804} : {x:48,y:48,w:620,h:804}; }, dark:false, draw(ctx,s){
    const R = !!s.swap;
    const W=1600,H=900, A=s.accent, INK='#1b2131', AD = mix(A,'#1b2131',.35);
    ctx.fillStyle = '#f3f5f9'; ctx.fillRect(0,0,W,H); paintTheme(ctx, s, 0, 0, W, H, true);
    ctx.fillStyle = A; ctx.fillRect(0,0,W,8);
    const p = this.portrait;
    drawPortrait(ctx, p, () => rrPath(ctx,p.x,p.y,p.w,p.h,26), false);
    const X = R ? 60 : 740, Wc = 800;
    const wl = worldLine(s);
    const head = [wl, progressName(s)].filter(Boolean).join('   ◆   ');
    if (head){ ctx.fillStyle = AD; ctx.font = `600 22px ${BODY}`; spacing(ctx,2); ctx.fillText(ellip(ctx, head, Wc), X, 108); spacing(ctx,0); }
    ctx.fillStyle = INK; fitFont(ctx, s.name || 'Your name', Wc, 80, 42, 700, FONTS[s.font]); ctx.fillText(s.name || 'Your name', X, 190);
    let y = 190;
    if (s.title){ ctx.fillStyle = '#4d566e'; ctx.font = `italic 500 36px ${SERIF_I}`; ctx.fillText(ellip(ctx,s.title,Wc), X, y + 48); y += 48; }
    y += 30; ctx.fillStyle = A; ctx.fillRect(X, y, 64, 4);
    body(ctx, s, {x:X, y:y+24, w:Wc, maxY:850, storyInHeader:true, ink:INK, muted:'#6a738c', accentText:AD,
      chipFill:'#ffffff', chipStroke:rgba(A,.8), chipText:INK, bioInk:'#394157'});
    footer(ctx, s, X + Wc, 866, true, '#6a738c'); copyNote(ctx, s, R ? 932 : 48, 882, 'left', '#6a738c');
  }},
  collage:{ label:'Collage', W:1600, H:900, portrait:{x:0,y:0,w:960,h:640}, dark:false, cells:true, draw(ctx,s){
    const W=1600,H=900, A=s.accent, TH=themeOf(s), BG=TH ? mix(TH.a,'#ffffff',.9) : mix(A,'#fffaf3',.9), INK='#2a2233', SUB='#6e6478';
    ctx.fillStyle = BG; ctx.fillRect(0,0,W,H); paintTheme(ctx, s, 0, 560, W, 340, true);
    const cells = collageCells(s), F = 70;
    cells.forEach((c,i) => {
      const im = slotImg(i), pos = slotPos(s,i);
      if (s.seamless !== false){
        const l = c.e.includes('l'), t = c.e.includes('t'), r = c.e.includes('r'), b = c.e.includes('b');
        const ex = {x:c.x-(l?F:0), y:c.y-(t?F:0)}; ex.w = c.w+(l?F:0)+(r?F:0); ex.h = c.h+(t?F:0)+(b?F:0);
        const off = document.createElement('canvas'); off.width = Math.ceil(ex.w); off.height = Math.ceil(ex.h); const o = off.getContext('2d');
        cellFill(o, im, {x:0,y:0,w:ex.w,h:ex.h}, pos, i, A);
        o.globalCompositeOperation = 'destination-in';
        const fade = (x0,y0,x1,y1) => { const g = o.createLinearGradient(x0,y0,x1,y1); g.addColorStop(0,'rgba(0,0,0,0)'); g.addColorStop(1,'#000'); o.fillStyle = g; o.fillRect(0,0,ex.w,ex.h); };
        if (l) fade(0,0,F*2,0); if (t) fade(0,0,0,F*2);
        ctx.drawImage(off, ex.x, ex.y);
      } else {
        ctx.save(); rrPath(ctx, c.x, c.y, c.w, c.h, 18); ctx.clip(); cellFill(ctx, im, c, pos, i, A); ctx.restore();
      }
    });
    if (s.seamless !== false){ const g = ctx.createLinearGradient(0,470,0,570); g.addColorStop(0, rgba(BG,0)); g.addColorStop(1, BG); ctx.fillStyle = g; ctx.fillRect(0,470,W,100); }
    // info band
    const X = 64;
    if (s.title){ ctx.fillStyle = mix(A,'#2a2233',.35); ctx.font = `italic 500 30px ${SERIF_I}`; ctx.fillText(ellip(ctx,s.title,860), X, 590); }
    ctx.fillStyle = INK; fitFont(ctx, s.name || 'Your name', 860, 62, 38, 700, FONTS[s.font]); ctx.fillText(s.name || 'Your name', X, 642);
    const meta = [worldLine(s)].filter(Boolean).join('   /   ');
    if (meta){ ctx.fillStyle = SUB; ctx.font = `500 19px ${BODY}`; ctx.fillText(ellip(ctx,meta,860), X, 678); }
    const jobs = []; if (s.mainJob && JOB[s.mainJob]) jobs.push(jobChip(s, s.mainJob, true));
    jobs.push(...jobChips(s));
    const manyJobs=jobs.length>12, jobH=manyJobs?26:36;
    let leftY=jobs.length?chips(ctx,jobs,X,700,880,{h:jobH,pad:manyJobs?6:12,gap:manyJobs?4:6,font:`700 ${manyJobs?14:18}px ${BODY}`,maxY:850})+8:700;
    if ((s.content||[]).length){
      ctx.fillStyle=SUB;ctx.font=`700 14px ${BODY}`;ctx.fillText(Locale.t('Content').toUpperCase(),X,leftY+13);
      const bottom=optionPills(ctx,choices(s.content, CONTENT).map(text=>({text})),X,leftY+18,880,{size:16,h:26,pad:8,weight:500,fill:'#ffffff',stroke:rgba(A,.65),color:INK,maxY:858});
      leftY=Math.max(leftY+18,bottom)+4;
    }
    if (s.times.length) leftY=availabilityRows(ctx,s,X,leftY,880,{compact:true,accentText:SUB,chipFill:'#ffffff',chipStroke:rgba(A,.65),chipText:INK,maxY:858});
    const RX = 1000, RW = 536;
    let y=574;
    const looking=choices(s.lookingFor, LOOKING);
    const sections=[
      ['LOOKING FOR',looking.map(text=>({text})),{size:18,h:34,pad:12,weight:600,fill:A,color:hx(A).reduce((a,v)=>a+v,0)>520?INK:'#fff'}],
      ['BADGES',badgeChips(s),{size:19,h:34,pad:12,weight:700}],
      ['PLAY STYLE',choices(s.styles, STYLES).map(text=>({text})),{size:18,h:34,pad:12,weight:500,fill:'#ffffff',stroke:rgba(A,.7),color:INK}],
    ].filter(([,items])=>items.length);
    for(const [label,items,style] of sections){
      ctx.fillStyle=SUB;ctx.font=`700 14px ${BODY}`;ctx.fillText(Locale.t(label).toUpperCase(),RX,y+13);
      const bottom=optionPills(ctx,items,RX,y+18,RW,{...style,gap:4,maxY:852});
      y=Math.max(y+20,bottom)+5;
    }
    if (s.bio)fitBio(ctx,s.bio,RX,y+5,RW,850,'#4a4153');
    footer(ctx, s, 1536, 882, true, SUB); copyNote(ctx, s, X, 882, 'left', SUB);
  }},
  namecard:{ label:'Namecard', W:1600, H:900, portrait:{x:0,y:0,w:1600,h:900}, dark:true, back:true, draw(ctx,s,side){
    const W=1600,H=900, A=s.accent, p=this.portrait;
    const light = s.dim === 'white', amt = s.dimAmt ?? .55;
    const shade = light ? '#f6f7fa' : '#070a12', INK = light ? '#141a28' : '#ffffff', SUB = light ? '#3d465e' : 'rgba(255,255,255,.78)';
    const AT = light ? mix(A,'#141a28',.45) : mix(A,'#ffffff',.35);
    if (side === 'back'){
      ctx.save(); try { ctx.filter = 'blur(28px)'; } catch {}
      drawPortrait(ctx, {x:-60,y:-60,w:W+120,h:H+120}, () => { ctx.beginPath(); ctx.rect(0,0,W,H); }, !light);
      ctx.restore();
      ctx.fillStyle = rgba(shade, .55 + amt*.35); ctx.fillRect(0,0,W,H);
      ctx.strokeStyle = rgba(A,.7); ctx.lineWidth = 2; ctx.strokeRect(40,40,W-80,H-80);
      ctx.textAlign = 'left';
      ctx.fillStyle = INK; fitFont(ctx, s.name || 'Your name', 900, 60, 36, 700, FONTS[s.font]); ctx.fillText(s.name || 'Your name', 100, 128);
      const wl = [worldLine(s), progressName(s)].filter(Boolean).join('   ◆   '); if (wl){ ctx.fillStyle = SUB; ctx.font = `500 24px ${BODY}`; ctx.fillText(wl, 100, 168); }
      ctx.fillStyle = A; ctx.fillRect(100, 196, 80, 4);
      body(ctx, s, {x:100, y:226, w:1400, maxY:830, storyInHeader:true, ink:INK, muted:light ? '#5a6278' : 'rgba(255,255,255,.62)', accentText:AT,
        chipFill:light ? 'rgba(255,255,255,.7)' : 'rgba(255,255,255,.08)', chipStroke:rgba(A,.75), chipText:INK, bioInk:INK});
      footer(ctx, s, W-90, 824, true, SUB); copyNote(ctx, s, 100, 824, 'left', SUB);
      return;
    }
    drawPortrait(ctx, p, () => { ctx.beginPath(); ctx.rect(0,0,W,H); }, !light);
    let g = ctx.createLinearGradient(0,0,W*.75,0); g.addColorStop(0, rgba(shade, amt*.95)); g.addColorStop(1, rgba(shade, 0));
    ctx.fillStyle = g; ctx.fillRect(0,0,W,H);
    g = ctx.createLinearGradient(0,H*.45,0,H); g.addColorStop(0, rgba(shade,0)); g.addColorStop(1, rgba(shade, amt*.9));
    ctx.fillStyle = g; ctx.fillRect(0,0,W,H);
    ctx.fillStyle = rgba(shade, amt*.18); ctx.fillRect(0,0,W,H);
    // looking-for badge
    if ((s.lookingFor||[]).length){
      const t = Locale.t('Looking for') + ' ' + choices(s.lookingFor.slice(0,3), LOOKING).join(' / ');
      ctx.font = `700 24px ${BODY}`; const tw = Math.min(ctx.measureText(t).width, 620);
      rrPath(ctx, W-80-tw-48, 70, tw+48, 54, 27); ctx.fillStyle = A; ctx.fill();
      ctx.fillStyle = hx(A).reduce((a,v)=>a+v,0) > 520 ? '#141a28' : '#ffffff'; ctx.fillText(ellip(ctx,t,620), W-80-tw-24, 106);
    }
    // name block, bottom-left
    let y = 640;
    if (s.title){ ctx.fillStyle = AT; ctx.font = `italic 500 40px ${SERIF_I}`; ctx.fillText(ellip(ctx,s.title,900), 80, y); }
    ctx.fillStyle = INK; const size = fitFont(ctx, s.name || 'Your name', 1000, 116, 56, 700, FONTS[s.font]);
    y += size + 6; ctx.fillText(s.name || 'Your name', 80, y);
    y += 58;
    const bits = [worldLine(s)].filter(Boolean).join('     ');
    ctx.fillStyle = SUB; ctx.font = `500 28px ${BODY}`; if (bits) ctx.fillText(bits, 80, y);
    if (s.mainJob && JOB[s.mainJob]){
      ctx.font = `500 28px ${BODY}`; const bx = 80 + (bits ? ctx.measureText(bits).width + 30 : 0);
      chips(ctx, [jobChip(s, s.mainJob, true)], bx, y - 30, 600, {h:42, pad:16, font:`700 22px ${BODY}`, maxY:H});
    }
    footer(ctx, s, W-80, H-60, true, SUB); copyNote(ctx, s, 80, H-28, 'left', SUB, !light);
  }},
};

/* ---------- Embedded Gamer Escape icon sets with optional browser-stored overrides ---------- */
const DEFAULT_ICON_SET = 'icon-set-3';
/* Icon art: https://ffxiv.gamerescape.com/wiki/Dictionary_of_Icons */
/* Icon art: https://ffxiv.gamerescape.com/wiki/Dictionary_of_Icons */
/* Icon art: https://ffxiv.gamerescape.com/wiki/Dictionary_of_Icons */

const BUNDLED_ICON_SETS = {"icon-set-1":{"PLD":"PLD:4","WAR":"WAR:4","DRK":"DRK:4","GNB":"GNB:4","WHM":"WHM:4","SCH":"SCH:4","AST":"AST:4","SGE":"SGE:4","MNK":"MNK:4","DRG":"DRG:4","NIN":"NIN:4","SAM":"SAM:4","RPR":"RPR:4","VPR":"VPR:4","BRD":"BRD:4","MCH":"MCH:4","DNC":"DNC:4","BLM":"BLM:4","SMN":"SMN:4","RDM":"RDM:4","PCT":"PCT:4","BLU":"BLU:4","BST":"BST:4","CRP":"CRP:4","BSM":"BSM:4","ARM":"ARM:4","GSM":"GSM:4","LTW":"LTW:4","WVR":"WVR:4","ALC":"ALC:4","CUL":"CUL:4","MIN":"MIN:4","BTN":"BTN:4","FSH":"FSH:4"},"icon-set-2":{"PLD":"PLD:3","WAR":"WAR:3","DRK":"DRK:3","GNB":"GNB:3","WHM":"WHM:3","SCH":"SCH:3","AST":"AST:3","SGE":"SGE:3","MNK":"MNK:3","DRG":"DRG:3","NIN":"NIN:3","SAM":"SAM:3","RPR":"RPR:3","VPR":"VPR:3","BRD":"BRD:3","MCH":"MCH:3","DNC":"DNC:3","BLM":"BLM:3","SMN":"SMN:3","RDM":"RDM:3","PCT":"PCT:3","BLU":"BLU:3","BST":"BST:3","CRP":"CRP:3","BSM":"BSM:3","ARM":"ARM:3","GSM":"GSM:3","LTW":"LTW:3","WVR":"WVR:3","ALC":"ALC:3","CUL":"CUL:3","MIN":"MIN:3","BTN":"BTN:3","FSH":"FSH:3"},"icon-set-3":{"PLD":"PLD:1","WAR":"WAR:1","DRK":"DRK:1","GNB":"GNB:1","WHM":"WHM:1","SCH":"SCH:1","AST":"AST:1","SGE":"SGE:1","MNK":"MNK:1","DRG":"DRG:1","NIN":"NIN:1","SAM":"SAM:1","RPR":"RPR:1","VPR":"VPR:1","BRD":"BRD:1","MCH":"MCH:1","DNC":"DNC:1","BLM":"BLM:1","SMN":"SMN:1","RDM":"RDM:1","PCT":"PCT:1","BLU":"BLU:1","BST":"BST:1","CRP":"CRP:1","BSM":"BSM:1","ARM":"ARM:1","GSM":"GSM:1","LTW":"LTW:1","WVR":"WVR:1","ALC":"ALC:1","CUL":"CUL:1","MIN":"MIN:1","BTN":"BTN:1","FSH":"FSH:1"},"icon-set-4":{"PLD":"PLD:7","WAR":"WAR:7","DRK":"DRK:7","GNB":"GNB:7","WHM":"WHM:7","SCH":"SCH:7","AST":"AST:7","SGE":"SGE:7","MNK":"MNK:7","DRG":"DRG:7","NIN":"NIN:7","SAM":"SAM:7","RPR":"RPR:7","VPR":"VPR:7","BRD":"BRD:7","MCH":"MCH:7","DNC":"DNC:7","BLM":"BLM:7","SMN":"SMN:7","RDM":"RDM:7","PCT":"PCT:7","BLU":"BLU:7","BST":"BST:7","CRP":"CRP:8","BSM":"BSM:8","ARM":"ARM:8","GSM":"GSM:8","LTW":"LTW:8","WVR":"WVR:8","ALC":"ALC:8","CUL":"CUL:8","MIN":"MIN:8","BTN":"BTN:8","FSH":"FSH:8"},"icon-set-5":{"PLD":"PLD:8","WAR":"WAR:8","DRK":"DRK:8","GNB":"GNB:8","WHM":"WHM:8","SCH":"SCH:8","AST":"AST:8","SGE":"SGE:8","MNK":"MNK:8","DRG":"DRG:8","NIN":"NIN:8","SAM":"SAM:8","RPR":"RPR:8","VPR":"VPR:8","BRD":"BRD:8","MCH":"MCH:8","DNC":"DNC:8","BLM":"BLM:8","SMN":"SMN:8","RDM":"RDM:8","PCT":"PCT:8","BLU":"BLU:8","CRP":"CRP:9","BSM":"BSM:9","ARM":"ARM:9","GSM":"GSM:9","LTW":"LTW:9","WVR":"WVR:9","ALC":"ALC:9","CUL":"CUL:9","MIN":"MIN:9","BTN":"BTN:9","FSH":"FSH:9"},"icon-set-6":{"PLD":"PLD:10","WAR":"WAR:10","DRK":"DRK:10","GNB":"GNB:10","WHM":"WHM:10","SCH":"SCH:10","AST":"AST:10","SGE":"SGE:10","MNK":"MNK:10","DRG":"DRG:10","NIN":"NIN:10","SAM":"SAM:10","RPR":"RPR:10","VPR":"VPR:10","BRD":"BRD:10","MCH":"MCH:10","DNC":"DNC:10","BLM":"BLM:10","SMN":"SMN:10","RDM":"RDM:10","PCT":"PCT:10","BLU":"BLU:10","BST":"BST:10","CRP":"CRP:10","BSM":"BSM:10","ARM":"ARM:10","GSM":"GSM:10","LTW":"LTW:10","WVR":"WVR:10","ALC":"ALC:10","CUL":"CUL:10","MIN":"MIN:10","BTN":"BTN:10","FSH":"FSH:10"},"icon-set-7":{"PLD":"PLD:10.5","WAR":"WAR:10.5","DRK":"DRK:10.5","GNB":"GNB:10.5","WHM":"WHM:10.5","SCH":"SCH:10.5","AST":"AST:10.5","SGE":"SGE:10.5","MNK":"MNK:10.5","DRG":"DRG:10.5","NIN":"NIN:10.5","SAM":"SAM:10.5","RPR":"RPR:10.5","VPR":"VPR:10.5","BRD":"BRD:10.5","MCH":"MCH:10.5","DNC":"DNC:10.5","BLM":"BLM:10.5","SMN":"SMN:10.5","RDM":"RDM:10.5","PCT":"PCT:10.5","BLU":"BLU:10.5","CRP":"CRP:10.5","BSM":"BSM:10.5","ARM":"ARM:10.5","GSM":"GSM:10.5","LTW":"LTW:10.5","WVR":"WVR:10.5","ALC":"ALC:10.5","CUL":"CUL:10.5","MIN":"MIN:10.5","BTN":"BTN:10.5","FSH":"FSH:10.5"}};
let JOB_ICON = {}, ICON_SRC = {}, iconLoadVersion = 0;
const iconLoads = new Map(), iconOffsets = new WeakMap();
function normalizeIconSet(value){
  if (value === 'custom' || BUNDLED_ICON_SETS[value]) return value;
  const legacy={set2:'icon-set-1',set3:'icon-set-2',set4:'icon-set-3',set5:'icon-set-4',set9:'icon-set-5',set10:'icon-set-6',set10large:'icon-set-7',set11:DEFAULT_ICON_SET};
  return legacy[value] || DEFAULT_ICON_SET;
}
function loadIconImage(src){
  if (!iconLoads.has(src)) iconLoads.set(src, loadImage(src));
  return iconLoads.get(src);
}
async function loadIcons(){
  const version = ++iconLoadVersion;
  S.iconSet = normalizeIconSet(S.iconSet);
  const sources = IconLayout.sources(S.iconSet, BUNDLED_ICON_SETS, BUNDLED_ICON_ASSETS, store.get('aethercard.icons', {}) || {});
  const loaded = await Promise.all(Object.entries(sources).map(async ([job,src]) => [job, await loadIconImage(src)]));
  if (version !== iconLoadVersion) return false;
  ICON_SRC = sources;
  JOB_ICON = Object.fromEntries(loaded.filter(([,im]) => im));
  return true;
}
const hasIcon = a => !!JOB_ICON[a];
function drawAlignedIcon(ctx, im, cx, cy, size, src){
  const width = im.naturalWidth || im.width, height = im.naturalHeight || im.height;
  if (!width || !height) return false;
  if (!iconOffsets.has(im)){
    let offset={x:0,y:0};
    try {
      const canvas=document.createElement('canvas'); canvas.width=width; canvas.height=height;
      const context=canvas.getContext('2d',{willReadFrequently:true}); context.drawImage(im,0,0);
      const pixels=context.getImageData(0,0,width,height).data, kind=IconLayout.frameKind(src);
      offset=kind ? IconLayout.framedOffset(pixels,width,height,kind) : IconLayout.opticalOffset(pixels,width,height);
    } catch {}
    iconOffsets.set(im,offset);
  }
  const offset=iconOffsets.get(im), scale=size/Math.max(width,height);
  ctx.drawImage(im,cx-width*scale/2+offset.x*scale,cy-height*scale/2+offset.y*scale,width*scale,height*scale);
  return true;
}
function drawJobIcon(ctx, job, cx, cy, size){
  return JOB_ICON[job] ? drawAlignedIcon(ctx, JOB_ICON[job], cx, cy, size, ICON_SRC[job]) : false;
}
// Draw the caption and job name as one text group beside a fixed-size icon.
function drawMainJobGroup(ctx,s,o){
  const j=JOB[s.mainJob]; if (!j) return;
  const label=(Locale.t('Main job')+(lvl(s,s.mainJob).trim() ? `  ·  Lv. ${lvl(s,s.mainJob).trim()}` : '')).toUpperCase();
  const labelFont=`700 14px ${BODY}`, nameFont=o.nameFont || `600 32px ${BODY}`;
  let lines=[{text:label,font:labelFont,baseline:o.labelBaseline},
    {text:Locale.t(j.name),font:nameFont,baseline:o.nameBaseline}];
  if (Number.isFinite(o.centerY)) lines=IconLayout.centerTextLines(ctx,lines,o.centerY);
  const center=IconLayout.textCenter(ctx,lines), right=o.align==='right';
  const iconX=o.x+(right ? -1 : 1)*o.iconSize/2;
  const textX=o.x+(right ? -1 : 1)*(o.iconSize+o.gap);
  jobDisc(ctx,s,s.mainJob,iconX,center,o.iconSize/2);
  ctx.save(); ctx.textBaseline='alphabetic'; ctx.textAlign=right?'right':'left';
  ctx.font=labelFont; ctx.fillStyle=o.labelColor; spacing(ctx,2.4);
  ctx.fillText(lines[0].text,textX,lines[0].baseline);
  spacing(ctx,0); ctx.font=nameFont; ctx.fillStyle=o.nameColor;
  ctx.fillText(lines[1].text,textX,lines[1].baseline); ctx.restore();
}
function jobDisc(ctx, s, abbr, cx, cy, r){
  const j = JOB[abbr], rc = ROLES[j.role].c;
  if (s.jobIcons !== false && hasIcon(abbr)){ drawJobIcon(ctx, abbr, cx, cy, r*2); return; }
  ctx.fillStyle = rc; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI*2); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.lineWidth = Math.max(1.5, r*.05); ctx.beginPath(); ctx.arc(cx, cy, r*.82, 0, Math.PI*2); ctx.stroke();
  const long = j.short.length > 3; ctx.fillStyle = '#fff'; ctx.font = `700 ${Math.round(r*(long ? .4 : .63))}px ${BODY}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(long ? j.short.toUpperCase() : j.abbr, cx, cy + 1); ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
}

/* ---------- Collage cells ---------- */
const COLLAGE = {
  hero:[{x:0,y:0,w:.6,h:1,e:'r'},{x:.6,y:0,w:.4,h:.5,e:'lb'},{x:.6,y:.5,w:.4,h:.5,e:'lt'}],
  row3:[{x:0,y:0,w:1/3,h:1,e:'r'},{x:1/3,y:0,w:1/3,h:1,e:'lr'},{x:2/3,y:0,w:1/3,h:1,e:'l'}],
  grid4:[{x:0,y:0,w:.5,h:.5,e:'rb'},{x:.5,y:0,w:.5,h:.5,e:'lb'},{x:0,y:.5,w:.5,h:.5,e:'rt'},{x:.5,y:.5,w:.5,h:.5,e:'lt'}],
};
function collageCells(s){
  const seam = s.seamless !== false, R = seam ? {x:0,y:0,w:1600,h:560} : {x:24,y:24,w:1552,h:536}, g = seam ? 0 : 6;
  return (COLLAGE[s.collage] || COLLAGE.hero).map(c => ({x:R.x + c.x*R.w + g, y:R.y + c.y*R.h + g, w:c.w*R.w - g*2, h:c.h*R.h - g*2, e:c.e}));
}
const slotImg = i => i === 0 ? IMG : EXTRA_IMG[i-1];
const slotPos = (s,i) => {
  const p = PhotoLayout.get(s, 'collage', i);
  return {x:p.x, y:p.y, z:p.zoom, tr:{rot:p.rot, fh:p.flipH, fv:p.flipV}};
};
function cellFill(ctx, im, r, pos, i, A){
  if (im){ const bg = portraitBgOf(S_render); if (bg){ ctx.fillStyle = bg; ctx.fillRect(r.x, r.y, r.w, r.h); } return drawCover(ctx, im, r, pos.x, pos.y, pos.z, pos.tr); }
  ctx.fillStyle = mix(A,'#ffffff',.72); ctx.fillRect(r.x, r.y, r.w, r.h);
  ctx.fillStyle = mix(A,'#2a2233',.3); ctx.font = `600 26px ${BODY}`; ctx.textAlign = 'center';
  ctx.fillText(Locale.t('Photo') + ' ' + (i+1), r.x + r.w/2, r.y + r.h/2); ctx.font = `400 20px ${BODY}`; ctx.fillText(Locale.t('Tap to add'), r.x + r.w/2, r.y + r.h/2 + 32); ctx.textAlign = 'left';
}

/* ---------- Stickers (original vector shapes, drawn in a 100×100 box centred on 0,0) ---------- */
const STK_COLORS = {accent:null, white:'#ffffff', gold:'#e2bd6b', rose:'#f08bb0', ink:'#1b2131'};
const starPts = (n, R, r) => { const p = []; for (let i=0;i<n*2;i++){ const a = -Math.PI/2 + i*Math.PI/n, rad = i%2 ? r : R; p.push([Math.cos(a)*rad, Math.sin(a)*rad]); } return p; };
const poly = (ctx, pts) => { ctx.beginPath(); pts.forEach(([x,y],i) => i ? ctx.lineTo(x,y) : ctx.moveTo(x,y)); ctx.closePath(); };
const SHAPES = {
  sparkle(ctx,c){ ctx.fillStyle=c; ctx.beginPath(); ctx.moveTo(0,-50); ctx.quadraticCurveTo(6,-6,50,0); ctx.quadraticCurveTo(6,6,0,50); ctx.quadraticCurveTo(-6,6,-50,0); ctx.quadraticCurveTo(-6,-6,0,-50); ctx.fill(); },
  star(ctx,c){ ctx.fillStyle=c; ctx.lineJoin='round'; ctx.strokeStyle=c; ctx.lineWidth=6; poly(ctx, starPts(5,48,21).map(([x,y])=>[x,y+4])); ctx.fill(); ctx.stroke(); },
  heart(ctx,c){ ctx.fillStyle=c; ctx.beginPath(); ctx.moveTo(0,44); ctx.bezierCurveTo(-62,4,-44,-46,0,-18); ctx.bezierCurveTo(44,-46,62,4,0,44); ctx.fill(); },
  moon(ctx,c){ ctx.fillStyle=c; ctx.beginPath(); ctx.arc(0,0,44,0,Math.PI*2); ctx.fill(); ctx.globalCompositeOperation='destination-out'; ctx.beginPath(); ctx.arc(20,-14,38,0,Math.PI*2); ctx.fill(); ctx.globalCompositeOperation='source-over'; },
  crystal(ctx,c){ ctx.fillStyle=c; poly(ctx,[[0,-50],[30,-12],[0,50],[-30,-12]]); ctx.fill(); ctx.strokeStyle='rgba(255,255,255,.65)'; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(-30,-12); ctx.lineTo(0,2); ctx.lineTo(30,-12); ctx.moveTo(0,-50); ctx.lineTo(0,50); ctx.stroke(); },
  flower(ctx,c){ ctx.fillStyle=c; for(let i=0;i<5;i++){ const a=-Math.PI/2+i*2*Math.PI/5; ctx.beginPath(); ctx.arc(Math.cos(a)*24,Math.sin(a)*24,22,0,Math.PI*2); ctx.fill(); } ctx.fillStyle='rgba(255,255,255,.9)'; ctx.beginPath(); ctx.arc(0,0,13,0,Math.PI*2); ctx.fill(); },
  paw(ctx,c){ ctx.fillStyle=c; ctx.beginPath(); ctx.ellipse(0,18,26,22,0,0,Math.PI*2); ctx.fill(); [[-34,-6],[-14,-30],[14,-30],[34,-6]].forEach(([x,y])=>{ ctx.beginPath(); ctx.ellipse(x,y,11,14,x/80,0,Math.PI*2); ctx.fill(); }); },
  crown(ctx,c){ ctx.fillStyle=c; poly(ctx,[[-46,30],[-46,-24],[-22,4],[0,-36],[22,4],[46,-24],[46,30]]); ctx.fill(); ctx.fillRect(-46,34,92,10); },
  note(ctx,c){ ctx.fillStyle=c; ctx.beginPath(); ctx.ellipse(-24,30,15,11,-.4,0,Math.PI*2); ctx.ellipse(26,20,15,11,-.4,0,Math.PI*2); ctx.fill(); ctx.fillRect(-12,-38,7,68); ctx.fillRect(38,-48,7,68); poly(ctx,[[-12,-38],[45,-48],[45,-32],[-12,-22]]); ctx.fill(); },
  swirl(ctx,c){ ctx.strokeStyle=c; ctx.lineWidth=8; ctx.lineCap='round'; ctx.beginPath(); for(let t=0;t<14;t+=.1){ const r=3+t*3.1; const x=Math.cos(t)*r, y=Math.sin(t)*r; t? ctx.lineTo(x,y):ctx.moveTo(x,y);} ctx.stroke(); },
};
const BADGES = ['LFG','RP friendly','Sprout friendly','Mentor','Savage raider','GPose addict','Fishing forever','Glam > meta'];
const stkColor = (st, s) => /^#[0-9a-f]{3,8}$/i.test(st.c || '') ? st.c : (st.c === 'accent' || !STK_COLORS[st.c] ? s.accent : STK_COLORS[st.c]);
let STK_BOUNDS = [];
function drawStickers(ctx, s, W, H, selIdx){
  STK_BOUNDS = [];
  const m = Math.min(W, H);
  (s.stickers||[]).forEach((st, i) => {
    const size = st.s * m, col = stkColor(st, s), cx = st.x*W, cy = st.y*H;
    ctx.save(); ctx.translate(cx, cy); ctx.rotate((st.r||0) * Math.PI/180);
    let hw, hh;
    if (st.t === 'badge'){
      const fs = size*0.34; ctx.font = `700 ${fs}px ${BODY}`; const tw = ctx.measureText(st.text||'').width;
      hw = tw/2 + fs*0.8; hh = fs*0.95;
      ctx.shadowColor = 'rgba(0,0,0,.25)'; ctx.shadowBlur = fs*.4; ctx.shadowOffsetY = fs*.12;
      rrPath(ctx, -hw, -hh, hw*2, hh*2, hh); ctx.fillStyle = col; ctx.fill(); ctx.shadowColor = 'transparent';
      ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = Math.max(2, fs*.08); rrPath(ctx, -hw+fs*.18, -hh+fs*.18, hw*2-fs*.36, hh*2-fs*.36, hh); ctx.stroke();
      const light = hx(col).reduce((a,v)=>a+v,0) > 520;
      ctx.fillStyle = light ? '#1b2131' : '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(st.text||'', 0, fs*.05);
      ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
    } else if (SHAPES[st.t]){
      // draw on an offscreen layer so cut-outs (moon) don't punch through the card
      const px = Math.max(8, Math.ceil(size*1.3)), off = document.createElement('canvas'); off.width = off.height = px;
      const o = off.getContext('2d'); o.translate(px/2, px/2); o.scale(size/100, size/100); SHAPES[st.t](o, col);
      ctx.shadowColor = 'rgba(0,0,0,.28)'; ctx.shadowBlur = size*.08; ctx.shadowOffsetY = size*.03;
      ctx.drawImage(off, -px/2, -px/2); hw = hh = size/2;
    }
    if (i === selIdx){ ctx.shadowColor = 'transparent'; ctx.setLineDash([10,8]); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.strokeRect(-hw-10, -hh-10, hw*2+20, hh*2+20); ctx.strokeStyle = '#1b2131'; ctx.lineDashOffset = 9; ctx.strokeRect(-hw-10, -hh-10, hw*2+20, hh*2+20); }
    ctx.restore();
    STK_BOUNDS[i] = {cx, cy, hw, hh, r:(st.r||0)*Math.PI/180};
  });
}

function renderTo(canvas, s, scale=1, selIdx=-1, side='front', fxT=null){
  const d = DESIGNS[s.design]; S_render = s;
  canvas.width = Math.round(d.W*scale); canvas.height = Math.round(d.H*scale);
  const ctx = canvas.getContext('2d'); ctx.setTransform(scale,0,0,scale,0,0);
  ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
  d.draw(ctx, s, side);
  if (fxT !== null) drawFX(ctx, s, d.W, d.H, fxT);
  const keep = STK_BOUNDS; if (side === 'front') drawStickers(ctx, s, d.W, d.H, selIdx); else STK_BOUNDS = []; if (canvas !== STATIC) STK_BOUNDS = keep;
  S_render = S;
}

/* ---------- UI ---------- */
const $ = id => document.getElementById(id);
const preview = $('preview');
const STATIC = document.createElement('canvas');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
let animId = 0, lastFrame = 0;
function blit(t){
  if (preview.width !== STATIC.width || preview.height !== STATIC.height){ preview.width = STATIC.width; preview.height = STATIC.height; }
  const c = preview.getContext('2d'); c.drawImage(STATIC, 0, 0);
  if ((S.anim||'off') !== 'off' && !reduceMotion) drawFX(c, S, STATIC.width, STATIC.height, t);
}
function paintPreview(){ renderTo(STATIC, S, 1, SEL, SIDE); blit(performance.now()/1000); ensureAnim(); }
function ensureAnim(){ if (animId || (S.anim||'off') === 'off' || reduceMotion) return; animId = requestAnimationFrame(loop); }
function loop(ts){
  if ((S.anim||'off') === 'off' || document.hidden){ animId = 0; return; }
  if (ts - lastFrame > 32){ lastFrame = ts; blit(ts/1000); }
  animId = requestAnimationFrame(loop);
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) ensureAnim(); });
let raf = 0, thumbTimer = 0, draftTimer = 0, draftStorageFailed = false, SEL = -1, SIDE = 'front';
function syncSides(){ const b = !!DESIGNS[S.design].back; if (!b) SIDE = 'front'; $('sides').classList.toggle('on', b); $('sides').querySelectorAll('.chip').forEach(x => x.setAttribute('aria-pressed', x.dataset.side === SIDE)); }
$('sides').querySelectorAll('.chip').forEach(x => x.onclick = () => { SIDE = x.dataset.side; SEL = -1; syncToolbar(); syncSides(); update(); });
function update(){
  $('removeImg').disabled = !photoSource(activePhotoSlot());
  syncPhotoResolutionHint();
  cancelAnimationFrame(raf);
  raf = requestAnimationFrame(() => paintPreview());
  clearTimeout(thumbTimer); thumbTimer = setTimeout(drawThumbs, 300);
  clearTimeout(draftTimer); draftTimer=setTimeout(persistDraft,300);
  counts();
}
async function persistDraft(){
  clearTimeout(draftTimer); draftTimer=0;
  const ok=store.set('aethercard.draft',{...S}) && await store.flush('aethercard.draft');
  if (!ok && !draftStorageFailed) toast('Couldn’t save the draft in this browser. Save a ZIP to keep a copy.');
  draftStorageFailed=!ok;
}
window.addEventListener('pagehide',()=>{ if (draftTimer) persistDraft(); });
function counts(){
  $('jobCount').textContent = (S.mainJob ? 1 : 0) + S.subJobs.length ? `${(S.mainJob?1:0) + S.subJobs.filter(j=>j!==S.mainJob).length} selected` : '';
  $('styleCount').textContent = S.styles.length ? `${S.styles.length} selected` : '';
  $('bioCount').textContent = `${S.bio.length}/240`;
  $('stkCount').textContent = (S.stickers||[]).length ? `${S.stickers.length} on card` : '';
  const m = WORLD_DC[(S.world||'').trim().toLowerCase()];
  $('dcOut').textContent = m ? `${m[1]} data center` : '';
}

// Design picker
const designsEl = $('designs');
for (const key in DESIGNS){
  const b = document.createElement('button'); b.type = 'button'; b.className = 'design'; b.setAttribute('role','radio'); b.dataset.k = key;
  b.innerHTML = `<canvas></canvas><span>${DESIGNS[key].label}</span>`;
  b.onclick = () => { S.design = key; ACTIVE_SLOT = 0; syncDesign(); update(); };
  designsEl.append(b);
}
function syncDesign(){ syncSides(); syncSwap(); syncPhotoControls(); designsEl.querySelectorAll('.design').forEach(b => b.setAttribute('aria-checked', b.dataset.k === S.design)); }
function drawThumbs(){
  designsEl.querySelectorAll('.design').forEach(b => { const c = b.querySelector('canvas'); const d = DESIGNS[b.dataset.k]; renderTo(c, {...S, design:b.dataset.k}, 150/d.W * (d.H > d.W ? 0.62 : 1)); });
}

// Accent swatches
const swEl = $('swatches');
ACCENTS.forEach(([n,c]) => { const b = document.createElement('button'); b.type='button'; b.className='sw'; b.style.background=c; b.title=n; b.setAttribute('role','radio'); b.setAttribute('aria-label',n); b.dataset.c=c; b.onclick=()=>{S.accent=c; syncAccent(); update();}; swEl.append(b); });
const cust = document.createElement('label'); cust.className='sw custom'; cust.title='Custom colour'; cust.innerHTML='<input type="color" aria-label="Custom accent colour">'; swEl.append(cust);
cust.querySelector('input').oninput = e => { S.accent = e.target.value; syncAccent(); update(); };
function syncAccent(){ let hit=false; swEl.querySelectorAll('.sw[data-c]').forEach(b => { const on = b.dataset.c === S.accent; hit ||= on; b.setAttribute('aria-checked', on); }); cust.setAttribute('aria-checked', !hit); if(!hit) cust.querySelector('input').value = S.accent; }

// Selects
const fillSelect = (el, opts, ph) => { el.innerHTML = `<option value="">${ph}</option>` + opts.map(o => `<option value="${o}">${o}</option>`).join(''); };
fillSelect($('progress'), PROGRESS, '—');
$('mainJob').innerHTML = '<option value="">—</option>' + Object.entries(ROLES).map(([r,v]) => `<optgroup label="${v.n}">` + JOBS.filter(j=>j[2]===r).map(j=>`<option value="${j[0]}">${j[1]}${j[4] ? ' (Evercold)' : ''}</option>`).join('') + '</optgroup>').join('');
const REGION = {Aether:'North America', Crystal:'North America', Dynamis:'North America', Primal:'North America', Chaos:'Europe', Light:'Europe', Materia:'Oceania', Elemental:'Japan', Gaia:'Japan', Mana:'Japan', Meteor:'Japan'};
$('world').innerHTML = '<option value="">—</option>' + Object.keys(WORLDS).sort().map(dc =>
  `<optgroup label="${dc} (${REGION[dc]})">` + [...WORLDS[dc]].sort().map(w => `<option value="${w}">${w}</option>`).join('') + '</optgroup>').join('');

// Sub-job chips
const subEl = $('subJobs');
for (const [r,v] of Object.entries(ROLES)){
  const h = document.createElement('div'); h.className='rolehead'; h.textContent=v.n; subEl.append(h);
  const wrapEl = document.createElement('div'); wrapEl.className='chips';
  JOBS.filter(j=>j[2]===r).forEach(j => { const b = document.createElement('button'); b.type='button'; b.className='chip job'; b.dataset.label = j[3]||j[0]; b.textContent = j[3]||j[0]; b.title=j[1] + (j[4] ? ' — ' + j[4] : ''); b.dataset.j=j[0]; b.style.setProperty('--rc', v.c);
    b.onclick = () => { S.subJobs = S.subJobs.includes(j[0]) ? S.subJobs.filter(x=>x!==j[0]) : [...S.subJobs, j[0]]; syncChips(); update(); };
    wrapEl.append(b); });
  subEl.append(wrapEl);
}
function toggleChips(el, list, key){
  list.forEach(t => { const b = document.createElement('button'); b.type='button'; b.className='chip'; b.textContent=t; b.dataset.v=t;
    b.onclick = () => { S[key] = S[key].includes(t) ? S[key].filter(x=>x!==t) : [...S[key], t]; syncChips(); update(); }; el.append(b); });
}
toggleChips($('lookingFor'), LOOKING, 'lookingFor'); toggleChips($('styles'), STYLES, 'styles'); toggleChips($('content'), CONTENT, 'content');
const tg = $('times'); tg.innerHTML = '<span></span>' + SLOTS.map(s=>`<span class="sub" style="text-align:center">${s}</span>`).join('');
[['wd','Weekdays'],['we','Weekends']].forEach(([p,l]) => { const lab = document.createElement('span'); lab.textContent=l; tg.append(lab);
  SLOTS.forEach(sl => { const k = p+'-'+sl; const b = document.createElement('button'); b.type='button'; b.className='chip'; b.dataset.v=k; b.setAttribute('aria-label', `${l} ${sl}`); b.textContent='✓';
    b.onclick = () => { S.times = S.times.includes(k) ? S.times.filter(x=>x!==k) : [...S.times, k]; syncChips(); update(); }; tg.append(b); }); });
function syncChips(){
  subEl.querySelectorAll('.chip').forEach(b => { const j=b.dataset.j; b.disabled = j===S.mainJob; b.setAttribute('aria-pressed', S.subJobs.includes(j) && j!==S.mainJob); });
  $('styles').querySelectorAll('.chip').forEach(b => b.setAttribute('aria-pressed', S.styles.includes(b.dataset.v)));
  $('content').querySelectorAll('.chip').forEach(b => b.setAttribute('aria-pressed', S.content.includes(b.dataset.v)));
  $('lookingFor').querySelectorAll('.chip').forEach(b => b.setAttribute('aria-pressed', (S.lookingFor||[]).includes(b.dataset.v)));
  $('dimTabs').querySelectorAll('.chip').forEach(b => b.setAttribute('aria-pressed', (S.dim||'black') === b.dataset.dim));
  tg.querySelectorAll('.chip').forEach(b => { const on = S.times.includes(b.dataset.v); b.setAttribute('aria-pressed', on); b.style.color = on ? '' : 'transparent'; });
}

// Placement is independent for every design and every collage photo.
function hydrateCard(raw){
  const card = {...BLANK(), ...raw};
  if (!JOB[card.mainJob]) card.mainJob = '';
  card.subJobs = (Array.isArray(card.subJobs) ? card.subJobs : []).filter(j => JOB[j]);
  card.levels = Object.fromEntries(Object.entries(card.levels || {}).filter(([j]) => JOB[j]));
  if (!Object.hasOwn(raw, 'photoLayouts')) delete card.photoLayouts;
  return PhotoLayout.migrate(card, Object.keys(DESIGNS));
}
function activePhotoSlot(){ return S.design === 'collage' ? ACTIVE_SLOT : 0; }
function photoSource(slot){ return slot === 0 ? S.img : S.extra?.[slot-1]?.src; }
function syncPhotoResolutionHint(){
  const slot=activePhotoSlot(), image=slotImg(slot);
  const rect=S.design==='collage' ? collageCells(S)[slot] : DESIGNS[S.design].portrait;
  const zoom=PhotoLayout.get(S,S.design,slot).zoom;
  const enlarged=image && rect && PhotoLayout.imageScale(rect,image.width,image.height,zoom)>1.01;
  $('photoResolutionHint').hidden=!enlarged;
}
function syncPhotoControls(){
  const collage = S.design === 'collage';
  const count = collage ? (COLLAGE[S.collage] || COLLAGE.hero).length : 1;
  if (ACTIVE_SLOT >= count || !collage) ACTIVE_SLOT = 0;
  $('photoTargetRow').hidden = !collage;
  $('photoTarget').value = String(ACTIVE_SLOT);
  [...$('photoTarget').options].forEach(o => { o.hidden = o.disabled = Number(o.value) >= count; });
  const p = PhotoLayout.get(S, S.design, activePhotoSlot());
  $('zoom').value = p.zoom; $('rot').value = p.rot; $('rotOut').textContent = p.rot + '°';
  $('flipH').setAttribute('aria-pressed', p.flipH); $('flipV').setAttribute('aria-pressed', p.flipV);
  $('removeImg').disabled = !photoSource(activePhotoSlot());
  $('uploadPhoto').textContent = collage ? 'Upload selected photo' : 'Upload screenshot';
  syncPhotoResolutionHint();
}
$('photoTarget').onchange = e => { ACTIVE_SLOT = Number(e.target.value); syncPhotoControls(); };
$('uploadPhoto').onclick = () => { FILE_SLOT = activePhotoSlot(); };

// Text inputs
const TEXT = ['name','title','bio','fc','handle'];
$('dimTabs').querySelectorAll('.chip').forEach(b => b.onclick = () => { S.dim = b.dataset.dim; syncChips(); update(); });
$('dimAmt').oninput = e => { S.dimAmt = +e.target.value; update(); };
TEXT.forEach(k => $(k).addEventListener('input', e => { S[k] = e.target.value; update(); }));
$('showLevels').onchange = e => { S.showLevels = e.target.checked; update(); };
$('themeBg').onchange = e => { S.themeBg = e.target.checked; update(); };
$('swap').onchange = e => { S.swap = e.target.checked; (S.stickers||[]).forEach(st => st.x = 1 - st.x); /* keep stickers on the same side as the screenshot */ update(); };
function syncSwap(){ const ok = !!DESIGNS[S.design].swappable; $('swap').checked = !!S.swap; $('swap').disabled = !ok; $('swapRow').style.opacity = ok ? 1 : .5; $('swapRow').title = ok ? '' : 'This design uses the screenshot as the whole background'; }
function syncAnim(){
  $('animTabs').querySelectorAll('.chip').forEach(b => b.setAttribute('aria-pressed', (S.anim||'off') === b.dataset.a));
  const on = (S.anim||'off') !== 'off';
  $('btnVideo').hidden = !on || typeof MediaRecorder === 'undefined';
  const T = THEMES[S.progress] || THEMES['All caught up'];
  $('fxBox').style.display = on ? 'grid' : 'none';
  const auto = !(S.fxTypes||[]).length;
  $('fxTypes').querySelectorAll('.chip').forEach(b => b.setAttribute('aria-pressed', b.dataset.fx === 'auto' ? auto : (S.fxTypes||[]).includes(b.dataset.fx)));
  const autoChip = $('fxTypes').querySelector('[data-fx=auto]'); if (autoChip) autoChip.textContent = `Match story (${FX_NAMES[T.fx]})`;
  $('fxAmount').value = S.fxAmount ?? 1;
  $('animNote').textContent = reduceMotion && on ? 'Your device asks for reduced motion, so the preview stays still. The video export still animates.'
    : on ? 'PNG export captures one frame of the animation.' : '';
}
$('animTabs').querySelectorAll('.chip').forEach(b => b.onclick = () => { S.anim = b.dataset.a; syncAnim(); update(); });
['auto', ...Object.keys(FX_NAMES)].forEach(k => { const b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.dataset.fx = k; b.textContent = k === 'auto' ? 'Match story' : FX_NAMES[k];
  b.onclick = () => { if (k === 'auto') S.fxTypes = []; else { const cur = S.fxTypes || []; S.fxTypes = cur.includes(k) ? cur.filter(x => x !== k) : [...cur, k]; } syncAnim(); update(); };
  $('fxTypes').append(b); });
$('fxAmount').oninput = e => { S.fxAmount = +e.target.value; update(); };
$('progress').addEventListener('change', syncAnim);
$('jobIcons').onchange = e => { S.jobIcons = e.target.checked; update(); };
$('iconSet').onchange = async e => {
  S.iconSet = e.target.value;
  if (await loadIcons()){ renderPickerIcons(); update(); }
};
['world','progress','mainJob','font'].forEach(k => $(k).addEventListener('change', e => { S[k] = e.target.value; if(k==='mainJob') syncChips(); update(); }));

function syncForm(){
  TEXT.forEach(k => $(k).value = S[k] || '');
  { const m = WORLD_DC[(S.world||'').trim().toLowerCase()]; S.world = m ? m[0] : ''; }
  ['world','progress','mainJob','font'].forEach(k => $(k).value = S[k] || '');
  S.content = (S.content || []).map(c => c === 'Story only' ? 'Story' : c); // renamed option
  S.badges = S.badges || [];
  if ((S.stickers||[]).some(st => st.t === 'badge')){ S.stickers.filter(st => st.t === 'badge').forEach(st => { if (st.text && !S.badges.includes(st.text)) S.badges.push(st.text); }); S.stickers = S.stickers.filter(st => st.t !== 'badge'); }
  renderBadges();
  S.look = S.look || {b:1,w:0,s:1}; S.extra = S.extra || []; S.collage = S.collage || 'hero'; if (S.seamless === undefined) S.seamless = true; if (S.copyright === undefined) S.copyright = true; if (S.jobIcons === undefined) S.jobIcons = true; if (S.themeBg === undefined) S.themeBg = true; S.anim = S.anim || 'off'; S.iconSet = normalizeIconSet(S.iconSet); $('iconSet').value = S.iconSet; $('themeBg').checked = S.themeBg !== false; syncAnim(); $('jobIcons').checked = S.jobIcons !== false;
  $('lookB').value = S.look.b ?? 1; $('lookW').value = S.look.w ?? 0; $('lookS').value = S.look.s ?? 1;
  $('lookC').value = S.look.c ?? 1; $('lookBlur').value = S.look.blur ?? 0; $('lookV').value = S.look.v ?? 0;
  $('presets').querySelectorAll('.chip').forEach(b => b.setAttribute('aria-pressed', (S.look.p || 'none') === b.dataset.p));
  $('seamless').checked = S.seamless !== false; $('copyright').checked = S.copyright !== false; renderSlots();
  syncPhotoControls(); syncPbg(); $('dimAmt').value = S.dimAmt ?? .55; S.lookingFor = S.lookingFor || []; $('showLevels').checked = !!S.showLevels; if (S.lodestoneId && !$('lsId').value) { $('lsId').value = S.lodestoneId; lsLink(); }
  SEL = -1; syncToolbar();
  syncDesign(); syncAccent(); syncChips();
}

// Image handling
function loadImage(src){ return new Promise(res => { if (!src) return res(null); const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = src; }); }
async function setImageFromFile(file, slot=0){
  if (!file || !file.type.startsWith('image/')) { toast('That file isn’t an image. Try a PNG or JPG.'); return; }
  let url, ok=false;
  try {
    if (file.type === 'image/png'){
      url=await new Promise((resolve,reject)=>{ const reader=new FileReader();
        reader.onload=()=>resolve(reader.result); reader.onerror=()=>reject(reader.error); reader.readAsDataURL(file); });
    } else url=URL.createObjectURL(file);
    ok=await setImageFromSrc(url,slot);
  } catch {} finally { if (url?.startsWith('blob:')) URL.revokeObjectURL(url); }
  if (!ok) toast('Couldn’t read that image. Try a PNG or JPG.');
}
async function setImageFromSrc(src, slot=0){
  const design = S.design;
  const im = await loadImage(src); if (!im) return false;
  // Keep PNG bytes intact. Convert other formats at their native resolution.
  let data=typeof src === 'string' && /^data:image\/png[;,]/i.test(src) ? src : null;
  if (!data){
    const c=document.createElement('canvas'); c.width=im.naturalWidth||im.width; c.height=im.naturalHeight||im.height;
    c.getContext('2d').drawImage(im,0,0); data=c.toDataURL('image/png');
    if (!data.startsWith('data:image/png')) return false;
  }
  const decoded=data===src ? im : await loadImage(data); if (!decoded) return false;
  PhotoLayout.reset(S, design, slot);
  if (slot){ S.extra = S.extra || []; S.extra[slot-1] = {src:data}; EXTRA_IMG[slot-1] = decoded; renderSlots(); }
  else { S.img = data; IMG = decoded; }
  syncPhotoControls(); update(); return true;
}
$('file').onchange = e => { const slot = FILE_SLOT; FILE_SLOT = 0; setImageFromFile(e.target.files[0], slot); e.target.value = ''; };
function pickFile(slot){ FILE_SLOT = slot; $('file').click(); }
function renderSlots(){
  const box = $('slots'); box.innerHTML = '';
  for (let i = 1; i <= 3; i++){
    const e = (S.extra||[])[i-1], b = document.createElement('div');
    b.className = 'slot' + (e ? ' filled' : ''); b.setAttribute('role','button'); b.tabIndex = 0;
    b.setAttribute('aria-label', e ? `Replace photo ${i+1}` : `Add photo ${i+1}`);
    if (e) b.style.backgroundImage = `url(${e.src})`; else b.textContent = `+ Photo ${i+1}`;
    b.onclick = () => pickFile(i); b.onkeydown = ev => { if (ev.key === 'Enter' || ev.key === ' '){ ev.preventDefault(); pickFile(i); } };
    if (e){ const x = document.createElement('button'); x.type = 'button'; x.className = 'x'; x.textContent = '×'; x.setAttribute('aria-label', `Remove photo ${i+1}`);
      x.onclick = ev => { ev.stopPropagation(); S.extra[i-1] = null; EXTRA_IMG[i-1] = null; renderSlots(); update(); }; b.append(x); }
    box.append(b);
  }
  $('collageTabs').querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', (S.collage||'hero') === c.dataset.c));
}
$('collageTabs').querySelectorAll('.chip').forEach(c => c.onclick = () => { S.collage = c.dataset.c; if (S.design !== 'collage'){ S.design = 'collage'; ACTIVE_SLOT = 0; } syncDesign(); renderSlots(); update(); });
$('seamless').onchange = e => { S.seamless = e.target.checked; update(); };
$('copyright').onchange = e => { S.copyright = e.target.checked; update(); };
const lookIn = (id, k) => $(id).oninput = e => { S.look = {...(S.look||{b:1,w:0,s:1}), [k]:+e.target.value}; update(); };
lookIn('lookB','b'); lookIn('lookW','w'); lookIn('lookS','s'); lookIn('lookC','c'); lookIn('lookBlur','blur'); lookIn('lookV','v');
$('presets').querySelectorAll('.chip').forEach(b => b.onclick = () => { S.look = {...(S.look||{}), p:b.dataset.p}; syncForm(); update(); });
function editPhoto(patch){
  PhotoLayout.set(S, S.design, activePhotoSlot(), patch);
  syncPhotoControls(); update();
}
const setRot = v => editPhoto({rot:((Math.round(v) + 540) % 360) - 180});
$('rot').oninput = e => setRot(+e.target.value);
$('rotL').onclick = () => setRot(PhotoLayout.get(S, S.design, activePhotoSlot()).rot - 90);
$('rotR').onclick = () => setRot(PhotoLayout.get(S, S.design, activePhotoSlot()).rot + 90);
$('flipH').onclick = () => editPhoto({flipH:!PhotoLayout.get(S, S.design, activePhotoSlot()).flipH});
$('flipV').onclick = () => editPhoto({flipV:!PhotoLayout.get(S, S.design, activePhotoSlot()).flipV});
$('zoom').oninput = e => editPhoto({zoom:+e.target.value});
$('resetLook').onclick = () => { S.look = {b:1,w:0,s:1,c:1,blur:0,v:0,p:'none'}; syncForm(); update(); };
function syncPbg(){ const v = S.portraitBg || '', custom = /^#/.test(v) && !['#000000','#ffffff'].includes(v);
  $('pbgRow').querySelectorAll('[data-pbg]').forEach(b => { const on = b.dataset.pbg === v; b.setAttribute(b.classList.contains('chip') ? 'aria-pressed' : 'aria-checked', on); });
  $('pbgPick').setAttribute('aria-checked', custom); $('pbgPick').style.boxShadow = custom ? '0 0 0 2px var(--ink)' : ''; if (custom) $('pbgPick').querySelector('input').value = v; }
$('pbgRow').querySelectorAll('[data-pbg]').forEach(b => b.onclick = () => { S.portraitBg = b.dataset.pbg; syncPbg(); update(); });
$('pbgPick').querySelector('input').oninput = e => { S.portraitBg = e.target.value; syncPbg(); update(); };
$('resetImg').onclick = () => { PhotoLayout.reset(S, S.design, activePhotoSlot()); syncPhotoControls(); update(); };
$('removeImg').onclick = () => {
  const slot = activePhotoSlot();
  if (slot) { S.extra[slot-1] = null; EXTRA_IMG[slot-1] = null; renderSlots(); }
  else { S.img = null; IMG = null; }
  PhotoLayout.reset(S, S.design, slot); syncPhotoControls(); update();
};
const stage = $('stage');
['dragenter','dragover'].forEach(ev => stage.addEventListener(ev, e => { e.preventDefault(); stage.classList.add('drop-on'); }));
['dragleave','drop'].forEach(ev => stage.addEventListener(ev, e => { e.preventDefault(); stage.classList.remove('drop-on'); }));
stage.addEventListener('drop', e => { const f = e.dataTransfer.files[0]; if (f) setImageFromFile(f, activePhotoSlot()); });

// Pointer: drag stickers, otherwise pan the screenshot; wheel zooms
let drag = null;
function cardPoint(e){ const d = DESIGNS[S.design], r = preview.getBoundingClientRect(); return {x:(e.clientX - r.left) * d.W / r.width, y:(e.clientY - r.top) * d.H / r.height, k:d.W / r.width}; }
function hitSticker(pt){
  for (let i = STK_BOUNDS.length - 1; i >= 0; i--){ const b = STK_BOUNDS[i]; if (!b) continue;
    const dx = pt.x - b.cx, dy = pt.y - b.cy, c = Math.cos(-b.r), sn = Math.sin(-b.r);
    const lx = dx*c - dy*sn, ly = dx*sn + dy*c; if (Math.abs(lx) <= b.hw + 12 && Math.abs(ly) <= b.hh + 12) return i; }
  return -1;
}
function select(i){ SEL = i; syncToolbar(); cancelAnimationFrame(raf); raf = requestAnimationFrame(() => paintPreview()); }
// Colour sampler: click anywhere on the card to use that colour behind the photo
let SAMPLING = false;
const toHex2 = d => '#' + [d[0], d[1], d[2]].map(v => v.toString(16).padStart(2, '0')).join('');
function sampleAt(e){ const pt = cardPoint(e), x = Math.max(0, Math.min(STATIC.width - 1, Math.round(pt.x))), y = Math.max(0, Math.min(STATIC.height - 1, Math.round(pt.y)));
  return toHex2(STATIC.getContext('2d').getImageData(x, y, 1, 1).data); }
function setSampling(on){ SAMPLING = on; preview.classList.toggle('sampling', on); $('pbgSample').setAttribute('aria-pressed', on);
  $('pbgSample').lastChild.textContent = on ? 'Click the card…' : 'Sample from card'; if (!on) $('pbgSampleDot').style.background = 'transparent';
  if (on){ toast('Click anywhere on the card to pick a colour. Press Esc to cancel.'); if (matchMedia('(max-width:860px)').matches) window.scrollTo({top:0, behavior:'smooth'}); } }
$('pbgSample').onclick = () => setSampling(!SAMPLING);
document.addEventListener('keydown', e => { if (SAMPLING && e.key === 'Escape') setSampling(false); });
preview.addEventListener('pointermove', e => { if (SAMPLING) $('pbgSampleDot').style.background = sampleAt(e); });
preview.addEventListener('pointerdown', e => {
  if (SAMPLING){ e.preventDefault(); e.stopImmediatePropagation(); S.portraitBg = sampleAt(e); setSampling(false); syncPbg(); update(); toast('Background colour picked'); return; }
  const pt = cardPoint(e), hit = hitSticker(pt);
  if (hit >= 0){ select(hit); const st = S.stickers[hit]; drag = {mode:'stk', x:e.clientX, y:e.clientY, sx:st.x, sy:st.y}; }
  else {
    if (SEL >= 0) select(-1);
    if (DESIGNS[S.design].cells){
      const cells = collageCells(S), ci = cells.findIndex(c => pt.x >= c.x && pt.x <= c.x + c.w && pt.y >= c.y && pt.y <= c.y + c.h);
      if (ci < 0) return;
      ACTIVE_SLOT = ci; syncPhotoControls();
      if (!slotImg(ci)){ pickFile(ci); return; }
      const ps = PhotoLayout.get(S, 'collage', ci);
      drag = {mode:'photo', design:S.design, slot:ci, x:e.clientX, y:e.clientY, ix:ps.x, iy:ps.y, cw:cells[ci].w, ch:cells[ci].h};
      preview.setPointerCapture(e.pointerId); preview.classList.add('dragging'); return;
    }
    if (!IMG){ pickFile(0); return; }
    const ps = PhotoLayout.get(S, S.design), p = DESIGNS[S.design].portrait;
    drag = {mode:'photo', design:S.design, slot:0, x:e.clientX, y:e.clientY, ix:ps.x, iy:ps.y, cw:p.w, ch:p.h};
  }
  preview.setPointerCapture(e.pointerId); preview.classList.add('dragging');
});
preview.addEventListener('pointermove', e => {
  if (!drag) return;
  const d = DESIGNS[S.design], k = d.W / preview.getBoundingClientRect().width;
  const dx = (e.clientX - drag.x) * k, dy = (e.clientY - drag.y) * k;
  if (drag.mode === 'stk'){ const st = S.stickers[SEL]; st.x = Math.min(1, Math.max(0, drag.sx + dx/d.W)); st.y = Math.min(1, Math.max(0, drag.sy + dy/d.H)); }
  else if (drag.mode === 'photo'){
    PhotoLayout.set(S, drag.design, drag.slot, {x:drag.ix + dx/drag.cw, y:drag.iy + dy/drag.ch});
  }
  cancelAnimationFrame(raf); raf = requestAnimationFrame(() => paintPreview());
});
const endDrag = () => { if (drag){ drag = null; preview.classList.remove('dragging'); update(); } };
preview.addEventListener('pointerup', endDrag); preview.addEventListener('pointercancel', endDrag);
preview.addEventListener('wheel', e => {
  e.preventDefault();
  if (SEL >= 0){ const st = S.stickers[SEL]; st.s = Math.min(.6, Math.max(.03, st.s * (e.deltaY < 0 ? 1.06 : .94))); update(); return; }
  if (S.design === 'collage'){
    const pt = cardPoint(e), cells = collageCells(S);
    const ci = cells.findIndex(c => pt.x >= c.x && pt.x <= c.x+c.w && pt.y >= c.y && pt.y <= c.y+c.h);
    if (ci < 0) return;
    ACTIVE_SLOT = ci; syncPhotoControls();
  }
  if (!photoSource(activePhotoSlot())) return;
  const p = PhotoLayout.get(S, S.design, activePhotoSlot());
  editPhoto({zoom:Math.min(3, Math.max(.3, p.zoom - e.deltaY*0.0015))});
}, {passive:false});

// Sticker palette + toolbar
const palette = $('stkPalette');
Object.keys(SHAPES).forEach(t => {
  const b = document.createElement('button'); b.type = 'button'; b.className = 'stk'; b.setAttribute('aria-label', 'Add ' + t + ' sticker');
  const c = document.createElement('canvas'); c.width = c.height = 80; const x = c.getContext('2d'); x.translate(40,40); x.scale(.62,.62); SHAPES[t](x, '#8b93ad'); b.append(c);
  b.onclick = () => addSticker({t, s:.12, c:'accent'}); palette.append(b);
});
function renderBadges(){
  const box = $('badgePalette'); box.innerHTML = ''; S.badges = S.badges || [];
  const all = [...BADGES, ...S.badges.filter(b => !BADGES.includes(b))];
  all.forEach(txt => { const b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = txt;
    if (!BADGES.includes(txt)) b.dataset.userText = '';
    b.setAttribute('aria-pressed', S.badges.includes(txt));
    b.onclick = () => { S.badges = S.badges.includes(txt) ? S.badges.filter(x => x !== txt) : [...S.badges, txt]; renderBadges(); update(); };
    box.append(b); });
  $('badgeCount').textContent = S.badges.length ? `${S.badges.length} on card` : '';
}
const addBadge = () => { const v = $('badgeNew').value.trim(); if (!v) return; S.badges = S.badges || []; if (!S.badges.includes(v)) S.badges.push(v); $('badgeNew').value = ''; renderBadges(); update(); };
$('badgeAdd').onclick = addBadge; $('badgeNew').onkeydown = e => { if (e.key === 'Enter'){ e.preventDefault(); addBadge(); } };
function addSticker(o){
  S.stickers = S.stickers || [];
  const n = S.stickers.length; S.stickers.push({x:.5 + (n%4)*.04, y:.45 + (n%4)*.05, r:0, ...o});
  SEL = S.stickers.length - 1; syncToolbar(); update();
  if (matchMedia('(max-width:860px)').matches) window.scrollTo({top:0, behavior:'smooth'});
}
Object.entries(STK_COLORS).forEach(([k,v]) => { const b = document.createElement('button'); b.type='button'; b.className='sw'; b.dataset.k = k; b.setAttribute('aria-label', k === 'accent' ? 'Card accent colour' : k); b.style.background = v || 'conic-gradient(from 45deg, var(--crystal), var(--gold), var(--crystal))';
  b.onclick = () => { if (SEL < 0) return; S.stickers[SEL].c = k; syncToolbar(); update(); }; $('stkColors').append(b); });
function syncToolbar(){
  const on = SEL >= 0 && S.stickers && S.stickers[SEL];
  $('stkBar').classList.toggle('on', !!on); $('stageHint').hidden = !!on;
  if (!on) return;
  const st = S.stickers[SEL];
  const custom = /^#/.test(st.c || '');
  $('stkColors').querySelectorAll('.sw[data-k]').forEach(b => b.setAttribute('aria-checked', !custom && b.dataset.k === (st.c||'accent')));
  stkPick.setAttribute('aria-checked', custom); stkPick.style.boxShadow = custom ? '0 0 0 2px var(--ink)' : '';
  stkPick.querySelector('input').value = custom && st.c.length === 7 ? st.c : '#ffffff';
  if (document.activeElement !== $('stkRot')) $('stkRot').value = st.r || 0; $('stkRotOut').textContent = Math.round(st.r || 0) + '°';
}
const tweak = f => () => { if (SEL < 0) return; f(S.stickers[SEL]); update(); };
$('stkSmaller').onclick = tweak(st => st.s = Math.max(.03, st.s * .85));
$('stkBigger').onclick = tweak(st => st.s = Math.min(.6, st.s * 1.18));
$('stkRot').oninput = e => { if (SEL < 0) return; S.stickers[SEL].r = +e.target.value; $('stkRotOut').textContent = e.target.value + '°'; update(); };
const stkPick = document.createElement('label'); stkPick.className = 'sw custom'; stkPick.title = 'Any colour'; stkPick.innerHTML = '<input type="color" aria-label="Pick any sticker colour">';
$('stkColors').append(stkPick);
stkPick.querySelector('input').oninput = e => { if (SEL < 0) return; S.stickers[SEL].c = e.target.value; syncToolbar(); update(); };
$('stkFront').onclick = () => { if (SEL < 0) return; const [st] = S.stickers.splice(SEL, 1); S.stickers.push(st); SEL = S.stickers.length - 1; update(); };
$('stkDel').onclick = () => { if (SEL < 0) return; S.stickers.splice(SEL, 1); select(-1); update(); };
$('stkDone').onclick = () => select(-1);
document.addEventListener('keydown', e => {
  if (SEL < 0 || /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
  if (e.key === 'Delete' || e.key === 'Backspace'){ e.preventDefault(); $('stkDel').click(); }
  if (e.key === 'Escape') select(-1);
});

// ---------- Lodestone import ----------
// Runs on the Lodestone page itself (as a bookmark). Keep explicit semicolons: it is collapsed to one line.
async function lsBookmarklet(messages){
  const q = s => document.querySelector(s);
  const t = s => ((q(s) && q(s).innerText) || '').trim();
  const m = location.href.match(/lodestone\/character\/(\d+)/);
  if (!m) { alert(messages.open); return; }
  const d = {v:1, id:m[1], name:t('.frame__chara__name'), title:t('.frame__chara__title'), world:t('.frame__chara__world'),
    race:(t('.character-block__name').split('\n')[0] || ''), bio:t('.character__selfintroduction'), fc:t('.character__freecompany__name h4 a'), jobs:{}};
  document.querySelectorAll('.character__level__list li, .character__job li').forEach(li => {
    const im = li.querySelector('img'); const ne = li.querySelector('.character__job__name'); const le = li.querySelector('.character__job__level');
    const n = ((ne && ne.innerText) || (im && (im.getAttribute('data-tooltip') || im.alt)) || '').split(/[\/(]/)[0].trim();
    const l = parseInt(((le && le.innerText) || li.innerText || '').replace(/[^\d]+/g, ' ').trim().split(' ')[0], 10);
    if (n && l > 0) { d.jobs[n] = l; }
  });
  const p = q('.js__image_popup img') || q('.character__detail__image img');
  if (p) { d.portraitUrl = p.src; try { const b = await (await fetch(p.src)).blob(); d.portrait = await new Promise(r => { const f = new FileReader(); f.onload = () => r(f.result); f.readAsDataURL(b); }); } catch (e) {} }
  const s = 'AETHERCARD:' + JSON.stringify(d);
  try { await navigator.clipboard.writeText(s); alert(messages.copied); }
  catch (e) { prompt(messages.copy, s); }
}
function refreshBookmarklet(){
  const messages={
    open:Locale.t('Open your character page on the Lodestone first, then click this bookmark again.'),
    copied:Locale.t('Copied! Go back to Aethercard and paste into the import box.'),
    copy:Locale.t('Copy all of this, then paste it into Aethercard:')
  };
  const code='('+lsBookmarklet.toString().replace(/\s+/g,' ')+')('+JSON.stringify(messages)+');';
  $('bmCode').textContent='javascript:'+code;
  $('bmLink').href='javascript:'+encodeURIComponent(code);
}
refreshBookmarklet();
$('bmLink').onclick = e => { e.preventDefault(); toast('Drag this button to your bookmarks bar instead of clicking it.'); };

document.querySelectorAll('#lsTabs .chip').forEach(b => b.onclick = () => {
  document.querySelectorAll('#lsTabs .chip').forEach(x => x.setAttribute('aria-pressed', x === b));
  $('stepsPc').hidden = b.dataset.m !== 'pc'; $('stepsPhone').hidden = b.dataset.m === 'pc';
});
if (matchMedia('(pointer: coarse)').matches) document.querySelector('#lsTabs .chip[data-m=phone]').click();

function lsParseId(v){ const m = String(v||'').match(/character\/(\d+)/) || String(v||'').trim().match(/^(\d{1,12})$/); return m ? m[1] : ''; }
function lsLink(){
  const id = lsParseId($('lsId').value), a = $('lsOpen');
  if (id){ a.href = `https://na.finalfantasyxiv.com/lodestone/character/${id}/`; a.removeAttribute('aria-disabled'); $('lsHelp').textContent = `Character ${id}`; }
  else { a.href = '#'; a.setAttribute('aria-disabled','true'); $('lsHelp').textContent = $('lsId').value ? 'That doesn’t look like a Lodestone ID. It’s the number in your character page’s address.' : 'Find the number at the end of your character page’s address.'; }
}
$('lsId').addEventListener('input', lsLink);
$('lsOpen').addEventListener('click', e => { if ($('lsOpen').getAttribute('aria-disabled')){ e.preventDefault(); $('lsId').focus(); lsStatus('Enter your Lodestone ID first.', 'err'); } });
function lsStatus(msg, kind){ const el = $('lsStatus'); el.className = 'status ' + (kind||''); el.textContent = msg; }

const esc = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const norm = x => String(x||'').toLowerCase().replace(/[’`]/g, "'").trim();
function findWorld(str){
  const low = norm(str);
  for (const k in WORLD_DC) if (new RegExp('\\b' + esc(k) + '\\b').test(low)) return WORLD_DC[k][0];
  return '';
}
// Best-effort reading of text copied from a Lodestone page (phone route)
function parseText(raw){
  const lines = raw.split(/\r?\n/).map(l => l.trim()).filter(Boolean), d = {jobs:{}};
  const dcs = Object.keys(WORLDS).join('|');
  const wi = lines.findIndex(l => new RegExp(`^(\\S+)\\s*[\\[(]\\s*(${dcs})\\s*[\\])]`, 'i').test(l) && findWorld(l));
  if (wi >= 0){ d.world = lines[wi]; if (wi > 0) d.name = lines[wi-1]; }
  const rm = raw.match(new RegExp(`(${RACES.map(esc).join('|')})\\s*\\n?\\s*[^\\n]*\\/\\s*[♀♂]`, 'i')); if (rm) d.race = rm[1];
  const id = raw.match(/lodestone\/character\/(\d+)/); if (id) d.id = id[1];
  for (const [, name] of JOBS){
    const a = raw.match(new RegExp(`(?:^|\\n)\\s*(\\d{1,3})\\s*\\n\\s*${esc(name)}\\b`, 'i')) || raw.match(new RegExp(`${esc(name)}(?:\\s*\\/\\s*[A-Za-z]+)?\\s*\\n\\s*(\\d{1,3})\\s*(?:\\n|$)`, 'i'));
    if (a && +a[1] > 0 && +a[1] <= 110) d.jobs[name] = +a[1];
  }
  return d;
}
let AI = null;


function applyImport(d){
  const got = [];
  if (d.name){ S.name = String(d.name).slice(0,40); got.push('name'); }
  if (d.title) S.title = String(d.title).slice(0,48);
  const w = d.world && findWorld(d.world); if (w){ S.world = w; got.push('world'); }
  if (d.bio && String(d.bio).trim() !== '-') { S.bio = String(d.bio).trim().slice(0,240); got.push('bio'); }
  if (d.fc){ S.fc = String(d.fc).slice(0,30); got.push('Free Company'); }
  const levels = {};
  for (const [n,l] of Object.entries(d.jobs || {})){ const a = JOB_BY_NAME[norm(n).replace(/\(.*\)/,'').trim()]; if (a && +l > 0) levels[a] = +l; }
  const keys = Object.keys(levels);
  if (keys.length){
    S.levels = levels; S.showLevels = true;
    const combat = keys.filter(a => ['tank','healer','dps'].includes(JOB[a].role)).sort((a,b) => levels[b] - levels[a]);
    if (combat.length) S.mainJob = (S.mainJob && levels[S.mainJob] === levels[combat[0]]) ? S.mainJob : combat[0];
    const order = JOBS.map(j => j[0]);
    let subs = keys.filter(a => a !== S.mainJob && levels[a] >= capOf(a)).sort((a,b) => order.indexOf(a) - order.indexOf(b));
    if (!subs.length) subs = keys.filter(a => a !== S.mainJob).sort((a,b) => levels[b] - levels[a]).slice(0,5);
    S.subJobs = subs.slice(0, 10); got.push(`${keys.length} job levels`);
  }
  if (d.id) S.lodestoneId = d.id;
  return got;
}
$('lsImport').onclick = async () => {
  const raw = $('lsPaste').value.trim(), btn = $('lsImport');
  if (!raw){ lsStatus('Paste what you copied from your Lodestone page first.', 'err'); return; }
  let d;
  const i = raw.indexOf('AETHERCARD:');
  if (i >= 0){
    try { d = JSON.parse(raw.slice(i + 11)); }
    catch { lsStatus('That import text is cut off. Click the bookmark again and paste all of it.', 'err'); return; }
  } else {
    d = parseText(raw);
    if (AI){
      btn.disabled = true; lsStatus('Reading your Lodestone page…');
      try {
        const ai = await AI.json(`Extract a Final Fantasy XIV character from this text copied from their Lodestone profile page. Reply with JSON only: {"name":string,"title":string,"world":string,"race":string,"fc":string,"bio":string,"jobs":{"<English job name>":<level number>}}. Use "" or {} for anything not present. The name is the character's full name, the title is an in-game title shown with it (not the name), world is the home World (ignore the data center), race is one of ${RACES.join(', ')}. Only include jobs with a numeric level.\n\nTEXT:\n${raw.slice(0, 20000)}`, {modelTier:'quick'});
        if (ai && typeof ai === 'object') d = {...d, ...Object.fromEntries(Object.entries(ai).filter(([k,v]) => v && k !== 'jobs')), jobs:{...d.jobs, ...(ai.jobs || {})}};
      } catch (e) { /* fall back to the local reading */ }
      btn.disabled = false;
    }
  }
  const got = applyImport(d);
  let portraitMsg = '';
  if (d.portrait && /^data:image\//.test(d.portrait)){ if (await setImageFromSrc(d.portrait)) portraitMsg = ' and portrait'; }
  syncForm(); update();
  if (!got.length){ lsStatus('Couldn’t find character details in that text. On a computer, the bookmark works best; on a phone, copy the whole profile page.', 'err'); return; }
  lsStatus(`Imported ${got.join(', ')}${portraitMsg}. Check the details below and adjust anything you like.`, 'ok');
  if (!portraitMsg && d.portraitUrl){
    const a = document.createElement('a'); a.href = d.portraitUrl; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Open your Lodestone portrait';
    $('lsStatus').append(' ', a, ' — save it, then upload it under Portrait.');
  }
  $('lsPaste').value = '';
};

// ---------- Official icon import ----------
const squash = x => String(x).toLowerCase().replace(/[^a-z]/g, '');
const BY_LEN = [...JOBS].sort((a,b) => b[1].length - a[1].length);
function matchJob(path){
  const base = path.split('/').pop().replace(/\.[^.]+$/, '');
  const sq = squash(base);
  for (const j of BY_LEN) if (sq.includes(squash(j[1]))) return j[0];
  const toks = base.toUpperCase().split(/[^A-Z]+/);
  for (const j of JOBS) if (toks.includes(j[0])) return j[0];
  return null;
}
function iconScore(path, size){
  const low = path.toLowerCase(); let sc = 0;
  if (/action|pvp|pve|trait|status/.test(low)) return -1;
  if (/job/.test(low)) sc += 1e9;
  return sc + (size || 0);
}
async function toIconData(blob){
  const url = URL.createObjectURL(blob); const im = await loadImage(url); URL.revokeObjectURL(url); if (!im) return null;
  const sc = Math.min(1, 160 / Math.max(im.width, im.height)), c = document.createElement('canvas');
  c.width = Math.round(im.width*sc); c.height = Math.round(im.height*sc); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
  return c.toDataURL('image/png');
}
function loadJSZip(){ return window.JSZip ? Promise.resolve(window.JSZip) : new Promise((res, rej) => { const sc = document.createElement('script'); sc.src = 'vendor/jszip.min.js'; sc.onload = () => res(window.JSZip); sc.onerror = () => rej(new Error('JSZip is unavailable. Run the build step first.')); document.head.append(sc); }); }
function iconStatus(msg, kind){ const el = $('iconStatus'); el.className = 'status ' + (kind||''); el.textContent = msg; }
$('iconFiles').onchange = async e => {
  const files = [...e.target.files]; e.target.value = ''; if (!files.length) return;
  const best = {}; // abbr -> {score, getBlob}
  const consider = (path, size, getBlob) => { if (!/\.(png|webp|jpe?g)$/i.test(path)) return; const a = matchJob(path); if (!a) return; const sc = iconScore(path, size); if (sc < 0) return; if (!best[a] || sc > best[a].score) best[a] = {score:sc, getBlob}; };
  try {
    for (const f of files){
      if (/\.zip$/i.test(f.name) || f.type.includes('zip')){
        iconStatus('Opening the ZIP…');
        const JSZip = await loadJSZip(); const zip = await JSZip.loadAsync(f);
        zip.forEach((path, entry) => { if (!entry.dir) consider(path, entry._data && entry._data.uncompressedSize, () => entry.async('blob')); });
      } else consider(f.name, f.size, async () => f);
    }
    const found = Object.keys(best);
    if (!found.length){ iconStatus('No job icons found. Pick the job icon images, or the Fan Kit ZIP; file names should include the job name (for example “Paladin”).', 'err'); return; }
    iconStatus(`Reading ${found.length} icons…`);
    const next = {...ICON_SRC};
    for (const a of found){ const d = await toIconData(await best[a].getBlob()); if (d) next[a] = d; }
    if (!store.set('aethercard.icons', {...store.get('aethercard.icons', {}), ...Object.fromEntries(found.map(a => [a,next[a]]))}) || !await store.flush('aethercard.icons')){ iconStatus('Your browser storage is full. Delete a saved card and try again.', 'err'); return; }
    S.iconSet = 'custom'; $('iconSet').value = 'custom';
    await loadIcons(); S.jobIcons = true; $('jobIcons').checked = true; renderPickerIcons(); update();
    const missing = JOBS.filter(j => !JOB_ICON[j[0]]).map(j => j[1]);
    iconStatus(`Added ${found.length} job icons.` + (missing.length ? ` Still using letters for: ${missing.join(', ')}.` : ''), 'ok');
  } catch (err){ iconStatus('Couldn’t read those files. Try the Fan Kit ZIP again, or pick the icon images directly.', 'err'); }
};
$('iconClear').onclick = async () => {
  if (!Object.keys(store.get('aethercard.icons', {})).length) return;
  if (!confirm(Locale.t('Remove imported icon overrides?'))) return;
  if (!store.set('aethercard.icons', {}) || !await store.flush('aethercard.icons')){ iconStatus('Couldn’t remove imported icons. Please try again.', 'err'); return; }
  if (S.iconSet === 'custom') S.iconSet = DEFAULT_ICON_SET;
  $('iconSet').value = S.iconSet;
  await loadIcons(); renderPickerIcons(); update();
  iconStatus('Uploaded icons removed. Bundled sets remain available.');
};
function renderPickerIcons(){
  subEl.querySelectorAll('.chip.job').forEach(b => {
    b.textContent = ''; const im = JOB_ICON[b.dataset.j];
    if (im){
      const canvas = document.createElement('canvas'); canvas.width = canvas.height = 40;
      canvas.setAttribute('aria-hidden', 'true');
      drawAlignedIcon(canvas.getContext('2d'), im, 20, 20, 38, ICON_SRC[b.dataset.j]);
      b.append(canvas);
    }
    b.append(b.dataset.label);
  });
  const n = Object.keys(JOB_ICON).length;
  if (n && !$('iconStatus').textContent) iconStatus(`${n} job icons loaded.`, 'ok');
}

// Library
const LIB = 'aethercard.cards';
const lib = () => [...store.get(LIB, [])];
// Keep a compact fingerprint so photos are not duplicated in browser storage.
function cardFingerprint(card){
  const {id,thumb,saved,...content}=card;
  const json=JSON.stringify(content,(_key,value) => value && typeof value === 'object' && !Array.isArray(value)
    ? Object.fromEntries(Object.keys(value).sort().map(k => [k,value[k]])) : value);
  let a=2166136261, b=5381;
  for (let i=0;i<json.length;i++){ const c=json.charCodeAt(i); a=Math.imul(a^c,16777619); b=Math.imul(b,33)^c; }
  return json.length+':'+(a>>>0)+':'+(b>>>0);
}
let cleanCardKey = null;
function setCleanCardKey(key){ cleanCardKey=key; store.set('aethercard.clean', {key}); }
function hasUnsavedChanges(){ return cleanCardKey === null || cardFingerprint(S) !== cleanCardKey; }
function libCount(){ const n = lib().length; $('libCount').textContent = n ? `(${n})` : ''; }
function thumb(s){ const c = document.createElement('canvas'); renderTo(c, s, 360/DESIGNS[s.design].W); return c.toDataURL('image/jpeg', .75); }
async function saveCurrentCard(){
  const current=S;
  const cards=lib(), id=S.id || 'c'+Date.now().toString(36);
  let entry;
  try { entry={...S,id,thumb:thumb(S),saved:Date.now()}; }
  catch { toast('Couldn’t save the card. Please try again.'); return false; }
  const i=cards.findIndex(c => c.id === id); if (i >= 0) cards[i]=entry; else cards.unshift(entry);
  if (!store.set(LIB,cards) || !await store.flush(LIB)){ toast('Storage is full. Delete a saved card and try again.'); return false; }
  if (S === current){ S.id=id; setCleanCardKey(cardFingerprint(entry)); }
  toast(i >= 0 ? 'Card updated' : 'Card saved to My cards');
  store.set('aethercard.draft', {...S});
  libCount();
  return true;
}
$('btnSave').onclick = saveCurrentCard;
function openLib(){
  const grid = $('savedGrid'), cards = lib(); grid.innerHTML = '';
  if (!cards.length){ grid.innerHTML = '<div class="empty">No saved cards yet. Press “Save card” to keep one here — each of your characters can have its own.</div>'; }
  cards.forEach(c => {
    const f = document.createElement('figure');
    f.innerHTML = `<img alt=""><figcaption><div class="nm"></div><div class="sub"></div><div class="row"><button class="btn small primary" data-a="open">Open</button><button class="btn small" data-a="dup">Duplicate</button><button class="btn small danger" data-a="del">Delete</button></div></figcaption>`;
    f.querySelector('img').src = c.thumb; f.querySelector('.nm').textContent = c.name || 'Untitled';
    f.querySelector('.nm').dataset.userText = '';
    f.querySelector('.sub').dataset.userText = '';
    f.querySelector('.sub').textContent = Locale.t(DESIGNS[c.design]?.label || '') + (c.id === S.id ? ' — ' + Locale.t('editing now') : '');
    const open = async (copy) => { const {thumb:_, saved:__, ...st} = c; S = hydrateCard(st); ACTIVE_SLOT = 0; if (copy){ S.id = null; S.name = (S.name||'Untitled') + ' (copy)'; } await loadAll(); await loadIcons(); renderPickerIcons(); syncForm(); setCleanCardKey(copy ? null : cardFingerprint(S)); update(); $('libDialog').close(); toast(copy ? 'Duplicated — save to keep it' : 'Card opened'); };
    f.querySelector('img').onclick = () => open(false);
    f.querySelector('[data-a=open]').onclick = () => open(false);
    f.querySelector('[data-a=dup]').onclick = () => open(true);
    f.querySelector('[data-a=del]').onclick = async () => { if (!confirm(`Delete “${c.name || 'Untitled'}”?`)) return;
      if (!store.set(LIB,lib().filter(x=>x.id!==c.id)) || !await store.flush(LIB)){ toast('Couldn’t delete the card. Please try again.'); return; }
      if (S.id===c.id){ S.id=null; setCleanCardKey(null); } libCount(); openLib(); };
    grid.append(f);
  });
  if (!$('libDialog').open) $('libDialog').showModal();
}
$('btnLibrary').onclick = openLib;
document.querySelectorAll('[data-close]').forEach(b => b.onclick = () => b.closest('dialog').close());
function createNewCard(){
  S = {...BLANK(), design:S.design, accent:S.accent, font:S.font, iconSet:S.iconSet};
  IMG=null; EXTRA_IMG=[]; ACTIVE_SLOT=0; syncForm(); setCleanCardKey(cardFingerprint(S)); update(); toast('New blank card');
}
$('btnNew').onclick = () => { if (hasUnsavedChanges()) $('newCardDialog').showModal(); else createNewCard(); };
$('newCardCancel').onclick = () => $('newCardDialog').close();
$('newCardDiscard').onclick = () => { $('newCardDialog').close(); createNewCard(); };
$('newCardSave').onclick = async () => { const saved=await saveCurrentCard(); $('newCardDialog').close(); if (saved) createNewCard(); };
$('btnClear').onclick = () => { S = {...BLANK(), id:S.id, stickers:S.stickers, design:S.design, accent:S.accent, font:S.font, img:S.img, extra:S.extra, photoLayouts:S.photoLayouts, iconSet:S.iconSet, look:S.look, collage:S.collage, seamless:S.seamless, copyright:S.copyright}; syncForm(); update(); };

// Prepare a PNG locally for sharing the currently visible card side.
let shareBlob = null, shareUrl = null, shareFile = null, shareGeneration = 0;
const sharePostText = new URL($('shareX').href).searchParams.get('text');
function shareStatus(message){ $('shareStatus').textContent = Locale.t(message); }
function clearSharePreview(){
  ++shareGeneration;
  shareBlob = null; shareFile = null;
  if (shareUrl) URL.revokeObjectURL(shareUrl);
  shareUrl = null;
  $('sharePreview').hidden = true; $('sharePreview').removeAttribute('src');
  $('shareDownload').removeAttribute('href'); $('shareDownload').setAttribute('aria-disabled','true');
  $('shareCopy').disabled = true; $('shareNative').hidden = true;
  $('sharePasteHint').hidden = true; $('shareOpenXLabel').textContent = 'Open X composer';
}
$('shareDialog').addEventListener('close', clearSharePreview);
$('shareX').addEventListener('click', async event => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  clearSharePreview();
  const generation = shareGeneration, dialog = $('shareDialog'), card = S, side = SIDE;
  dialog.showModal(); shareStatus('Preparing your card…');
  try {
    await document.fonts.ready;
    if (!dialog.open || generation !== shareGeneration) return;
    const canvas = document.createElement('canvas');
    renderTo(canvas, card, 1, -1, side, (card.anim || 'off') !== 'off' ? 1.2 : null);
    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
    if (!dialog.open || generation !== shareGeneration) return;
    if (!blob) throw new Error('PNG unavailable');
    shareBlob = blob; shareUrl = URL.createObjectURL(blob);
    const base = ((card.name || 'character').replace(/[^\p{L}\p{N}'\- ]/gu,'').trim().replace(/\s+/g,'-') || 'character');
    const filename = base + '-card' + (DESIGNS[card.design].back ? '-' + side : '') + '.png';
    $('sharePreview').src = shareUrl; $('sharePreview').hidden = false;
    $('shareDownload').href = shareUrl; $('shareDownload').download = filename;
    $('shareDownload').setAttribute('aria-disabled','false');
    $('shareCopy').disabled = !(navigator.clipboard?.write && typeof ClipboardItem !== 'undefined');
    if (!$('shareCopy').disabled){
      $('shareOpenXLabel').textContent = 'Copy image and open X';
      $('sharePasteHint').hidden = false;
    }
    if (typeof File !== 'undefined') {
      shareFile = new File([blob], filename, {type:'image/png'});
      const data = {files:[shareFile], title:'Aethercard', text:sharePostText};
      try { $('shareNative').hidden = !(navigator.share && navigator.canShare && navigator.canShare(data)); } catch {}
    }
    shareStatus('Card ready to share.');
  } catch {
    if (dialog.open && generation === shareGeneration) shareStatus('Couldn’t prepare the card. Please try again.');
  }
});
$('shareNative').onclick = async () => {
  if (!shareFile) return;
  try { await navigator.share({files:[shareFile], title:'Aethercard', text:sharePostText}); }
  catch (error) {
    if (error.name !== 'AbortError') shareStatus('Sharing isn’t available. Copy or download the image instead.');
  }
};
$('shareCopy').onclick = async () => {
  if (!shareBlob) return;
  try {
    await navigator.clipboard.write([new ClipboardItem({'image/png':shareBlob})]);
    shareStatus('Image copied. Open X and paste it into the post.');
  } catch { shareStatus('Couldn’t copy the image. Download the PNG instead.'); }
};
$('shareOpenX').addEventListener('click', () => {
  if (!shareBlob || $('shareCopy').disabled) return;
  // Start the clipboard write during the click. The link opens X normally.
  try {
    navigator.clipboard.write([new ClipboardItem({'image/png':shareBlob})])
      .then(() => shareStatus('Image copied. Open X and paste it into the post.'))
      .catch(() => shareStatus('Couldn’t copy the image. Download the PNG instead.'));
  } catch { shareStatus('Couldn’t copy the image. Download the PNG instead.'); }
});

// Export
let DL = null;

$('btnExport').onclick = async () => {
  await document.fonts.ready;
  const base = ((S.name || 'character').replace(/[^\p{L}\p{N}'\- ]/gu,'').trim().replace(/\s+/g,'-') || 'character');
  const sides = DESIGNS[S.design].back ? ['front','back'] : ['front'];
  const files = [];
  for (const side of sides){
    const c = document.createElement('canvas'); renderTo(c, S, 1, -1, side, (S.anim||'off') !== 'off' ? 1.2 : null);
    files.push({filename: base + (sides.length > 1 ? `-card-${side}.png` : '-card.png'), data: await new Promise(r => c.toBlob(r, 'image/png'))});
  }
  if (DL){
    try { for (const f of files) await DL.save(f); toast(files.length > 1 ? 'Front and back exported' : 'Card exported'); return; }
    catch (e){ if (e && e.code === 'declined') return; }
  }
  const box = $('exportImgs'); box.innerHTML = '';
  files.forEach(f => { const im = document.createElement('img'); im.alt = f.filename; im.src = URL.createObjectURL(f.data); box.append(im); });
  $('exportDialog').showModal();
};

// Video export: records one seamless loop of the animation
$('btnVideo').onclick = async () => {
  const btn = $('btnVideo'); if (btn.disabled) return;
  await document.fonts.ready;
  const side = SIDE, base = document.createElement('canvas'); renderTo(base, S, 1, -1, side);
  const rec = document.createElement('canvas'); rec.width = base.width; rec.height = base.height; const rc = rec.getContext('2d');
  const types = ['video/mp4;codecs=avc1','video/mp4','video/webm;codecs=vp9','video/webm'];
  const type = types.find(t => MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t));
  if (!type || !rec.captureStream){ toast('Your browser can’t record video. Try Chrome, Edge or Safari.'); return; }
  const stream = rec.captureStream(30), mr = new MediaRecorder(stream, {mimeType:type, videoBitsPerSecond:8e6}), chunks = [];
  mr.ondataavailable = e => e.data.size && chunks.push(e.data);
  btn.disabled = true; btn.textContent = 'Recording… 0%';
  const draw = t => { rc.drawImage(base, 0, 0); drawFX(rc, S, rec.width, rec.height, t); };
  draw(0); mr.start();
  const t0 = performance.now();
  await new Promise(res => { const step = now => { const t = (now - t0)/1000; draw(t); btn.textContent = `Recording… ${Math.min(99, Math.round(t/FX_PERIOD*100))}%`; if (t < FX_PERIOD) requestAnimationFrame(step); else res(); }; requestAnimationFrame(step); });
  await new Promise(res => { mr.onstop = res; mr.stop(); });
  btn.disabled = false; btn.textContent = 'Export video';
  const blob = new Blob(chunks, {type:type.split(';')[0]}), ext = type.includes('mp4') ? 'mp4' : 'webm';
  const name = ((S.name || 'character').replace(/[^\p{L}\p{N}'\- ]/gu,'').trim().replace(/\s+/g,'-') || 'character') + `-card.${ext}`;
  if (DL){ try { await DL.save({filename:name, data:blob}); toast('Video exported'); return; } catch (e){ if (e && e.code === 'declined') return; } }
  const box = $('exportImgs'); box.innerHTML = ''; const v = document.createElement('video'); v.src = URL.createObjectURL(blob); v.controls = true; v.loop = true; v.autoplay = true; v.muted = true; v.style.cssText = 'max-width:100%;border-radius:6px;display:block;margin:0 auto 12px'; box.append(v);
  $('exportDialog').showModal();
};

// ---------- ZIP save / load (card.json + every image asset) ----------
const MIME_EXT = {'image/jpeg':'jpg','image/png':'png','image/webp':'webp','image/gif':'gif'};
const EXT_MIME = {jpg:'image/jpeg', jpeg:'image/jpeg', png:'image/png', webp:'image/webp', gif:'image/gif'};
function splitDataURL(d){ const m = /^data:([^;,]+);base64,(.*)$/.exec(d || ''); return m ? {mime:m[1], b64:m[2], ext:MIME_EXT[m[1]] || 'bin'} : null; }
// Bundled icons are URLs. ZIP packages embed their bytes alongside imported images.
async function imageSourceAsDataUrl(src){
  if (!src || src.startsWith('data:')) return src;
  const response = await fetch(src);
  if (!response.ok) throw new Error('Could not read a bundled icon.');
  const blob = await response.blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}
async function saveFile(name, blob){
  if (DL){ try { await DL.save({filename:name, data:blob}); return true; } catch (e){ if (e && e.code === 'declined') return false; } }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000); return true;
}
$('btnZipSave').onclick = async () => {
  const btn = $('btnZipSave'); if (btn.disabled) return; btn.disabled = true; btn.textContent = 'Packing…';
  try {
    const JSZip = await loadJSZip(); await document.fonts.ready;
    const zip = new JSZip(), assets = {portrait:null, extra:[], icons:{}};
    const card = JSON.parse(JSON.stringify(S)); delete card.img; delete card.id;
    const p = splitDataURL(S.img);
    if (p){ assets.portrait = `assets/portrait.${p.ext}`; zip.file(assets.portrait, p.b64, {base64:true}); }
    card.extra = (S.extra || []).map((e, i) => {
      const d = e && splitDataURL(e.src); if (!d){ assets.extra.push(null); return null; }
      const path = `assets/photo-${i+2}.${d.ext}`; zip.file(path, d.b64, {base64:true}); assets.extra.push(path);
      return {};
    });
    for (const j of new Set([S.mainJob, ...(S.subJobs || [])].filter(Boolean))){
      const d = splitDataURL(await imageSourceAsDataUrl(ICON_SRC[j])); if (d){ const path = `icons/${j}.${d.ext}`; zip.file(path, d.b64, {base64:true}); assets.icons[j] = path; }
    }
    const sides = DESIGNS[S.design].back ? ['front','back'] : ['front'];
    for (const side of sides){
      const c = document.createElement('canvas'); renderTo(c, S, 1, -1, side, (S.anim||'off') !== 'off' ? 1.2 : null);
      zip.file(`preview-${side}.png`, await new Promise(r => c.toBlob(r, 'image/png')));
    }
    zip.file('card.json', JSON.stringify({app:'Aethercard', version:1, savedAt:new Date().toISOString(), card, assets}, null, 2));
    zip.file('README.txt', 'Aethercard card package.\nOpen Aethercard and press "Load ZIP" to rebuild this card.\ncard.json holds the layout and text; assets/ holds your photos; icons/ holds the job icons you added; preview-*.png are rendered copies.\n');
    const blob = await zip.generateAsync({type:'blob', compression:'DEFLATE'});
    const base = ((S.name || 'character').replace(/[^\p{L}\p{N}'\- ]/gu,'').trim().replace(/\s+/g,'-') || 'character');
    if (await saveFile(`${base}-aethercard.zip`, blob)) toast('Card saved as ZIP');
  } catch (e){ console.error('Card ZIP export failed', e); toast('Couldn’t create the ZIP. Please try again.'); }
  btn.disabled = false; btn.textContent = 'Save as ZIP';
};
$('zipIn').onchange = async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  try {
    const JSZip = await loadJSZip(); const zip = await JSZip.loadAsync(f);
    const jf = zip.file('card.json') || zip.file(/(^|\/)card\.json$/)[0];
    if (!jf){ toast('That ZIP isn’t an Aethercard save (no card.json inside).'); return; }
    const root = jf.name.replace(/card\.json$/, '');
    const pkg = JSON.parse(await jf.async('string'));
    if (!pkg || pkg.app !== 'Aethercard' || !pkg.card){ toast('That card.json isn’t from Aethercard.'); return; }
    const readImg = async path => { if (!path) return null; const z = zip.file(root + path); if (!z) return null;
      const ext = path.split('.').pop().toLowerCase(); return `data:${EXT_MIME[ext] || 'image/png'};base64,` + await z.async('base64'); };
    const A = pkg.assets || {}, card = pkg.card;
    const next = hydrateCard({...card, id:null});
    next.img = await readImg(A.portrait);
    next.extra = [];
    for (let i = 0; i < 3; i++){ const src = await readImg((A.extra || [])[i]); next.extra[i] = src ? {src} : null; }
    if (!DESIGNS[next.design]) next.design = 'aetheryte';
    let addedIcons = 0;
    const icons = {...(store.get('aethercard.icons', {}) || {})};
    for (const [j, path] of Object.entries(A.icons || {})){ if (!JOB[j]) continue; const d = await readImg(path); if (d){ icons[j] = d; addedIcons++; } }
    if (addedIcons && next.iconSet === 'custom') store.set('aethercard.icons', icons);
    S = next; SIDE = 'front'; SEL = -1; ACTIVE_SLOT = 0;
    await loadAll(); await loadIcons(); renderPickerIcons(); syncForm(); setCleanCardKey(null); update();
    const missing = [!next.img && A.portrait ? 'portrait' : ''].filter(Boolean);
    toast(`Card loaded${addedIcons ? ` with ${addedIcons} job icons` : ''}${missing.length ? ' (some images were missing)' : ''}. Press Save card to keep it in My cards.`);
  } catch (err){ toast('Couldn’t open that ZIP. Make sure it was saved from Aethercard.'); }
};

// Toast
let tt = 0; function toast(m){ const t = $('toast'); t.textContent = Locale.t(m); t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), Math.max(2200, m.length * 55)); }

Locale.start();
document.addEventListener('aethercard:language', () => {
  refreshBookmarklet(); renderBadges(); syncPhotoControls(); syncAnim(); update();
});

// Boot
(async () => {
  await store.init();
  const draft = store.get('aethercard.draft', null);
  if (draft) S = hydrateCard(draft);
  if (!DESIGNS[S.design]) S.design = 'aetheryte';
  await loadAll(); await loadIcons(); renderPickerIcons();
  syncForm();
  const clean=store.get('aethercard.clean', null);
  if (!draft) setCleanCardKey(cardFingerprint(S));
  else if (clean && Object.hasOwn(clean,'key')) cleanCardKey=clean.key;
  else {
    const saved=S.id && lib().find(c => c.id === S.id);
    setCleanCardKey(saved ? cardFingerprint(hydrateCard(saved)) : null);
  }
  libCount(); update();
  const fams = ['700 40px Cinzel','600 40px "Cormorant Garamond"','italic 500 40px "Cormorant Garamond"','400 20px Outfit','500 20px Outfit','600 20px Outfit','700 20px Outfit','700 40px "Zen Maru Gothic"'];
  try { await Promise.all(fams.map(f => document.fonts.load(f))); } catch {}
  update();
})();
