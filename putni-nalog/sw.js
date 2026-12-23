const cache='putni-12.3',home=self.registration.scope,assets=['index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(assets)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('putni-')&&k!==cache)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);if(e.request.method!=='GET'||!u.href.startsWith(home))return;
 const key=u.pathname.slice(new URL(home).pathname.length)||'index.html';
 if(!assets.includes(key))return;
 e.respondWith(fetch(e.request).catch(()=>caches.open(cache).then(c=>c.match(home+key))))
});
