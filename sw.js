const C="shift-v18";
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(["./","./index.html","./manifest.webmanifest","./icon.svg"])).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("shift-")&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
 const url=new URL(e.request.url);
 const isAppDocument=e.request.mode==="navigate"||url.pathname.endsWith("/index.html")||url.pathname==="/shift-manager/";
 if(isAppDocument){
  e.respondWith(fetch(e.request).then(response=>{
   if(response&&response.ok){const copy=response.clone();caches.open(C).then(cache=>cache.put(e.request,copy));}
   return response;
  }).catch(()=>caches.match(e.request).then(cached=>cached||caches.match("./index.html"))));
  return;
 }
 e.respondWith(caches.match(e.request).then(cached=>cached||fetch(e.request)));
});