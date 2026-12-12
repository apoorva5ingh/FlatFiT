// © 2026 Apoorva Deep Singh. All rights reserved.
const CACHE='flatfit-shell-v2';
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(['/','/logo.svg','/manifest.webmanifest'])).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
  const url=new URL(event.request.url);
  if(event.request.method!=='GET'||url.origin!==location.origin||url.pathname.startsWith('/api')||url.pathname.startsWith('/socket.io'))return;
  event.respondWith(fetch(event.request).then(response=>{
    if(response.ok&&(url.pathname.startsWith('/assets/')||event.request.mode==='navigate')){
      const copy=response.clone();
      caches.open(CACHE).then(cache=>cache.put(event.request.mode==='navigate'?'/':event.request,copy)).catch(()=>{});
    }
    return response;
  }).catch(()=>caches.match(event.request.mode==='navigate'?'/':event.request).then(response=>response||Response.error())));
});
