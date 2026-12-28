const CACHE="upsc-v1";
const LIB="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js";
const SHELL=["./","manifest.webmanifest","icon-192.png","icon-512.png",LIB];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)))});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("upsc-")&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
/* Network first, so updates show at once. Supabase data is never cached. */
self.addEventListener("fetch",e=>{const q=e.request,u=new URL(q.url);
  if(q.method!=="GET"||(u.origin!==location.origin&&q.url!==LIB))return;
  e.respondWith(fetch(q).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(q,copy))}return r})
    .catch(()=>caches.match(q,{ignoreSearch:true}).then(m=>m||(q.mode==="navigate"?caches.match("./"):Response.error()))))});
