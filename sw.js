// Hanya menyimpan tampilan, bukan data atau foto. Jaringan selalu diutamakan.
const C='lds-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r).then(x=>{if(x.ok){const s=x.clone();caches.open(C).then(c=>c.put(r,s))}return x}).catch(()=>caches.match(r)));
});
