// keeps a copy of the game, so it still opens without internet after the first time
const C='atd-1',CDN=/cdnjs\.cloudflare\.com|fonts\.(googleapis|gstatic)\.com/;
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.json','icon-192.png','icon-512.png'])));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!=C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET'||u.origin!=location.origin&&!CDN.test(u.host))return;const save=x=>{if(x&&(x.ok||x.type=='opaque')){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x};
if(CDN.test(u.host))e.respondWith(caches.match(r).then(m=>m||fetch(r).then(save)));else e.respondWith(fetch(r).then(save).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./'))))});
