self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;
e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open('ant').then(x=>x.put(e.request,c));return r})
.catch(()=>caches.match(e.request,{ignoreSearch:true})))});
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open('ant').then(c=>c.addAll(['./','manifest.json','icon-192.png','icon-512.png'])))});
