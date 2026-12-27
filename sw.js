/* Online immer die neueste Fassung, offline die zuletzt geladene */
const C='heldenreise-1',KERN=['./','manifest.webmanifest','icons/icon-180.png','icons/icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(KERN)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('heldenreise-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 const schrift=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(u.origin!==location.origin&&!schrift)return;
 const holen=()=>fetch(r).then(a=>{if(a.ok||a.type==='opaque'){const k=a.clone();e.waitUntil(caches.open(C).then(c=>c.put(r.mode==='navigate'?'./':r,k)))}return a});
 const lager=()=>caches.match(r.mode==='navigate'?'./':r);
 e.respondWith(schrift?lager().then(a=>a||holen()):holen().catch(()=>lager().then(a=>a||Response.error())))});
