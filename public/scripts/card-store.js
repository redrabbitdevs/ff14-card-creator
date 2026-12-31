// Keep full-resolution photos in IndexedDB, with localStorage as a fallback.
(function(root){
  function create(){
    let db=null;
    const cache=new Map(), pending=new Map();
    function localGet(key,fallback){
      try { const value=root.localStorage.getItem(key); return value===null ? fallback : JSON.parse(value); }
      catch { return fallback; }
    }
    async function init(){
      if (!root.indexedDB) return;
      db=await new Promise(resolve=>{
        try {
          const request=root.indexedDB.open('aethercard',1);
          request.onupgradeneeded=()=>request.result.createObjectStore('values');
          request.onerror=request.onblocked=()=>resolve(null);
          request.onsuccess=()=>resolve(request.result);
        } catch { resolve(null); }
      });
      if (!db) return;
      await new Promise(resolve=>{
        try {
          const tx=db.transaction('values','readonly'), cursor=tx.objectStore('values').openCursor();
          cursor.onsuccess=()=>{ const item=cursor.result; if (item){ cache.set(item.key,item.value); item.continue(); } };
          tx.oncomplete=()=>resolve();
          tx.onabort=()=>{ db.close(); db=null; cache.clear(); resolve(); };
        } catch { db.close(); db=null; cache.clear(); resolve(); }
      });
    }
    function get(key,fallback){ return cache.has(key) ? cache.get(key) : localGet(key,fallback); }
    function set(key,value){
      if (!db){
        try { root.localStorage.setItem(key,JSON.stringify(value)); return true; } catch { return false; }
      }
      try {
        const previous=cache.get(key), had=cache.has(key);
        const tx=db.transaction('values','readwrite');
        tx.objectStore('values').put(value,key);
        cache.set(key,value);
        const done=new Promise(resolve=>{
          tx.oncomplete=()=>resolve(true);
          tx.onabort=()=>{
            if (pending.get(key)===done){ if (had) cache.set(key,previous); else cache.delete(key); }
            resolve(false);
          };
        });
        pending.set(key,done);
        return true;
      } catch { return false; }
    }
    async function flush(key){ return pending.has(key) ? pending.get(key) : true; }
    return {init,get,set,flush};
  }
  root.CardStore=Object.freeze({create});
})(globalThis);
